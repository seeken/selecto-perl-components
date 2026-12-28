package Selecto::Components::Controller::Lookups;

use Mojo::Base -base, -signatures;
use Selecto::Components::Actions ();
use Selecto::Lookup ();

sub _run_action_lookup ($controller, $explorer) {
    my $config = $explorer->config->for_request($controller);
    my $query = $controller->param('q');
    $query = '' unless defined($query) && !ref($query);
    $query = "$query";
    $query =~ s/\A\s+|\s+\z//g;
    return _lookup_response($controller, 422, {
        error => 'The lookup query is too long.', results => [],
    }) if length($query) > 100 || $query =~ /\0/;

    my $target = Selecto::Components::Actions->canonical_target($config, $controller->every_param('selected_id'));
    return _lookup_response($controller, 422, {error => 'Invalid selected rows.', results => []})
        if @{$target->{errors}};
    my @selected_ids = @{$target->{ids}};

    my $action_id = $controller->stash('selecto_action_id') // '';
    my $input_id = $controller->stash('selecto_input_id') // '';
    my ($engine, $domain, $resolved);
    my $discovery_ok = eval {
        $engine = $config->engine($controller);
        $domain = $engine->domain;
        $resolved = Selecto::Components::Actions->find(
            $config, $domain, $controller, $action_id, 'lookup',
            {ids => \@selected_ids}, $engine,
        );
        1;
    };
    unless ($discovery_ok) {
        $controller->app->log->error("Selecto action lookup discovery failed: $@");
        return _lookup_response($controller, 500, {
            error => 'The lookup could not be prepared.', results => [],
        });
    }
    return _lookup_response($controller, 404, {
        error => 'That lookup is not available.', results => [],
    }) unless $resolved && ($resolved->{decision}{status} // '') eq 'enabled';

    my $form = Selecto::Components::Actions->input_form($resolved->{action},
        Selecto::Components::Actions->submitted_inputs($controller));
    # A selector lookup must work before the user has selected a variant.
    # Other inputs still require an unambiguous effective form.
    my %selectors;
    $selectors{$_} = 1 for map { keys %{$_->{when}} } @{$resolved->{action}{variants} // []};
    my ($selector) = grep { $_->{id} eq $input_id && $selectors{$input_id} }
        @{$resolved->{action}{inputs}};
    return _lookup_response($controller, 422, {
        error => join(' ', @{$form->{errors}}), results => [],
    }) if @{$form->{errors}} && !$selector;
    my @inputs = (
        ($selector ? ($selector) : ()),
        @{$form->{inputs}},
        @{$resolved->{action}{selection}{group_inputs} // []},
    );
    my ($input) = grep {
        ($_->{id} // '') eq $input_id && ($_->{type} // '') eq 'lookup'
    } @inputs;
    return _lookup_response($controller, 404, {
        error => 'That lookup is not available.', results => [],
    }) unless $input;
    return _lookup_response($controller, 200, {results => []})
        if length($query) < ($input->{minimum_query_length} // 2);

    my $lookup_request = {
        query => $query,
        limit => $input->{result_limit} // 20,
        action => $resolved->{action},
        input => $input,
        selected_ids => \@selected_ids,
    };
    my $raw;
    my $lookup_ok = eval {
        my $ref_schema = $input->{refers_to};
        my $lookup_source = $input->{lookup_source};
        die "lookup input must declare exactly one lookup source\n"
            if (defined($ref_schema) ? 1 : 0) + (defined($lookup_source) ? 1 : 0) != 1;
        if (defined $ref_schema) {
            my $for = $input->{group_input}
                ? { action => $action_id, group_input => $input_id }
                : { action => $action_id, input => $input_id };
            my $res = Selecto::Lookup->execute($engine, {
                format         => 'selecto.lookup',
                format_version => 1,
                for            => $for,
                search         => $query,
                limit          => 0 + $lookup_request->{limit},
            }, (defined($resolved->{action}{capability}) ? (capabilities => [$resolved->{action}{capability}]) : ()));
            $raw = _format_v3_lookup($res);
        } else {
            my $resolver = $config->lookup_source($lookup_source)
                or die "lookup source $lookup_source is not configured\n";
            $raw = $resolver->($controller, $lookup_request);
        }
        1;
    };
    unless ($lookup_ok) {
        my $lookup_id = $input->{refers_to} // $input->{lookup_source} // 'unknown';
        $controller->app->log->error("Selecto action lookup $lookup_id failed: $@");
        return _lookup_response($controller, 500, {
            error => 'The lookup could not be completed.', results => [],
        });
    }
    $raw = $raw->{results} if ref($raw) eq 'HASH';
    unless (ref($raw) eq 'ARRAY') {
        $controller->app->log->error(
            'Selecto action lookup returned an invalid result',
        );
        return _lookup_response($controller, 500, {
            error => 'The lookup returned an invalid result.', results => [],
        });
    }

    my (@results, %seen_value);
    for my $item (@$raw) {
        next unless ref($item) eq 'HASH';
        my $value = $item->{value} // $item->{id};
        my $label = $item->{label} // $item->{name};
        next unless defined($value) && !ref($value) && defined($label) && !ref($label);
        $value = "$value";
        $label = "$label";
        next if $value eq '' || $label eq '' || length($value) > 200
            || length($label) > 200 || $value =~ /\0/ || $label =~ /\0/
            || $seen_value{$value}++;
        my %normalized = (value => $value, label => $label);
        my $description = $item->{description};
        $normalized{description} = "$description"
            if defined($description) && !ref($description)
                && length("$description") <= 400 && "$description" !~ /\0/;
        push @results, \%normalized;
        last if @results >= ($input->{result_limit} // 20);
    }
    return _lookup_response($controller, 200, {results => \@results});
}

sub _format_v3_lookup ($res) {
    my @show_cols = map {
        my $id = $_->{id} // '';
        $id =~ /\Ashow\.(.+)\z/ ? [$1, $_->{label} // $1] : ()
    } @{$res->{columns} // []};
    my @out;
    for my $row (@{$res->{rows} // []}) {
        next unless ref($row) eq 'HASH';
        my $show = ref($row->{show}) eq 'HASH' ? $row->{show} : {};
        my @parts;
        for my $col (@show_cols) {
            my $v = $show->{$col->[0]};
            next unless defined($v) && !ref($v) && length("$v");
            push @parts, "$col->[1] $v";
        }
        push @out, {
            value => $row->{key},
            label => $row->{label},
            (@parts ? (description => join(' · ', @parts)) : ()),
        };
    }
    return \@out;
}

sub _lookup_response ($controller, $status, $payload) {
    $controller->res->headers->cache_control('no-store');
    return $controller->render(json => $payload, status => $status);
}

1;

__END__

=head1 NAME

Selecto::Components::Controller::Lookups - Request handler for action lookup inputs

=head1 DESCRIPTION

This module is an internal part of L<Selecto::Components>. Its interface may
change without notice; use the plugin and its documented host modules
instead.

=head1 SEE ALSO

L<Selecto::Components>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
