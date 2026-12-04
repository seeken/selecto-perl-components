package Selecto::Components::RowActions;

use Mojo::Base -base, -signatures;
use Mojo::Util qw(url_escape);
use Mojo::URL ();
use Socket qw(AF_INET6 inet_pton);

sub catalog ($class, $domain, $config = undef) {
    return [] unless $domain && $domain->can('detail_actions');
    my $actions = $domain->detail_actions;
    return [] unless ref($actions) eq 'HASH';
    my @catalog;
    for my $id (sort keys %$actions) {
        my $action = $actions->{$id};
        next unless ref($action) eq 'HASH'
            && ($action->{type} // '') =~ /\A(?:external_link|iframe_modal|record_editor)\z/;
        my $name = "$action->{name}";
        $name = $config->localize(
            $domain, "detail_actions.$id.name", $name,
            {kind => 'detail_action', id => $id, attribute => 'name'},
        ) if $config;
        push @catalog, {%$action, id => $id, name => $name};
    }
    @catalog = sort {
        lc($a->{name}) cmp lc($b->{name}) || $a->{id} cmp $b->{id}
    } @catalog;
    return \@catalog;
}

sub find ($class, $domain, $id, $config = undef) {
    return undef unless defined($id) && !ref($id) && length("$id");
    for my $action (@{$class->catalog($domain, $config)}) {
        return {%$action} if $action->{id} eq "$id";
    }
    return undef;
}

sub resolve ($class, $action, $record, $fields) {
    return undef unless ref($action) eq 'HASH'
        && ref($action->{payload}) eq 'HASH'
        && ref($record) eq 'HASH' && ref($fields) eq 'ARRAY';
    my $type = $action->{type} // '';
    return undef unless $type eq 'external_link' || $type eq 'iframe_modal'
        || $type eq 'record_editor';
    my %value_by_field;
    for my $field (@$fields) {
        return undef unless ref($field) eq 'HASH'
            && defined($field->{field}) && defined($field->{key});
        my $value = $record->{$field->{key}};
        return undef if !defined($value) || ref($value);
        $value_by_field{$field->{field}} = "$value";
    }
    if ($type eq 'record_editor') {
        my $editor = $action->{payload}{editor};
        my $target_field = $action->{payload}{target_field};
        return undef unless defined($editor) && !ref($editor)
            && "$editor" =~ /\A[a-zA-Z_][a-zA-Z0-9_]*\z/
            && defined($target_field) && !ref($target_field)
            && exists($value_by_field{$target_field});
        my $title = _resolve_template(
            $action->{payload}{title} // $action->{name} // 'Edit record',
            \%value_by_field, 0,
        );
        return undef unless defined $title;
        my $size = $action->{payload}{size} // 'lg';
        $size = 'lg' unless !ref($size)
            && "$size" =~ /\A(?:sm|md|lg|xl|full|third|fullscreen)\z/;
        return {
            type => $type,
            editor => "$editor",
            target_id => $value_by_field{$target_field},
            title => $title,
            size => "$size",
            navigation_enabled => exists($action->{payload}{navigation_enabled})
                ? ($action->{payload}{navigation_enabled} ? 1 : 0) : 1,
        };
    }
    my $url = _resolve_template($action->{payload}{url_template}, \%value_by_field, 1);
    return undef unless defined $url;
    $url = $class->safe_url($url);
    return undef unless defined $url;
    if ($type eq 'external_link') {
        my $target = $action->{payload}{target} // '_self';
        $target = '_self'
            unless !ref($target) && "$target" =~ /\A_(?:self|blank|parent|top)\z/;
        return {type => $type, url => $url, target => "$target"};
    }
    my $title = _resolve_template(
        $action->{payload}{title} // $action->{name} // 'Details',
        \%value_by_field, 0,
    );
    return undef unless defined $title;
    my $size = $action->{payload}{size} // 'xl';
    $size = 'xl' unless !ref($size)
        && "$size" =~ /\A(?:sm|md|lg|xl|full|third|fullscreen)\z/;
    my $referrer_policy = $action->{payload}{referrer_policy}
        // 'strict-origin-when-cross-origin';
    $referrer_policy = 'strict-origin-when-cross-origin'
        unless !ref($referrer_policy)
        && "$referrer_policy" =~ /\A(?:no-referrer|no-referrer-when-downgrade|origin|origin-when-cross-origin|same-origin|strict-origin|strict-origin-when-cross-origin|unsafe-url)\z/;
    my %resolved = (
        type => $type,
        url => $url,
        title => $title,
        size => "$size",
        referrer_policy => "$referrer_policy",
        navigation_enabled => exists($action->{payload}{navigation_enabled})
            ? ($action->{payload}{navigation_enabled} ? 1 : 0) : 1,
    );
    for my $key (qw(allow sandbox)) {
        my $setting = $action->{payload}{$key};
        next unless defined($setting) && !ref($setting)
            && length("$setting") && "$setting" !~ /[\x00-\x1f\x7f<>"'`]/;
        $resolved{$key} = "$setting";
    }
    return \%resolved;
}

sub resolve_external_link ($class, $action, $record, $fields) {
    my $resolved = $class->resolve($action, $record, $fields);
    return undef unless $resolved && $resolved->{type} eq 'external_link';
    return {url => $resolved->{url}, target => $resolved->{target}};
}

sub resolve_iframe_modal ($class, $action, $record, $fields) {
    my $resolved = $class->resolve($action, $record, $fields);
    return undef unless $resolved && $resolved->{type} eq 'iframe_modal';
    return $resolved;
}

sub resolve_record_editor ($class, $action, $record, $fields) {
    my $resolved = $class->resolve($action, $record, $fields);
    return undef unless $resolved && $resolved->{type} eq 'record_editor';
    return $resolved;
}

sub _resolve_template ($template, $values, $escape) {
    return undef unless defined($template) && !ref($template);
    my $resolved = "$template";
    my $complete = 1;
    $resolved =~ s/\{\{\s*([^}]+?)\s*\}\}/_template_value($values, $1, \$complete, $escape)/ge;
    return undef unless $complete;
    return $resolved;
}

sub _template_value ($values, $field, $complete, $escape) {
    unless (exists $values->{$field}) {
        $$complete = 0;
        return '';
    }
    return $escape ? url_escape($values->{$field}) : $values->{$field};
}

sub safe_url ($class, $value) {
    # Host-declared link/iframe templates may leave this origin. Keep this
    # policy separate from local-only callback URLs and request endpoints.
    return undef unless defined($value) && !ref($value) && length($value)
        && $value !~ /[\x00-\x20\x7f\\]/ && $value !~ m{\A//}
        && $value !~ /%(?![0-9a-f]{2})/i;
    my $url = Mojo::URL->new($value);
    if ($value =~ m{\A[^/?#]*:}) {
        return undef unless $value =~ m{\Ahttps?://[^/?#]+(?:[/?#]|\z)}i
            && ($url->scheme // '') =~ /\Ahttps?\z/i
            && defined($url->host) && length($url->host)
            && $url->host !~ /[%<>^|@]/
            && !defined($url->userinfo);
        my ($authority) = $value =~ m{\Ahttps?://([^/?#]+)}i;
        if ($url->host =~ /[\[\]]/) {
            my ($address) = $url->host =~ /\A\[([^]]+)\]\z/;
            return undef unless defined($address) && inet_pton(AF_INET6, $address);
        }
        return undef unless $authority =~ /\A(?:\[[0-9a-f:.]+\]|[^:\[\]]+)(?::[0-9]{1,5})?\z/i;
        return undef if defined($url->port) && $url->port > 65535;
    } else {
        return undef if $url->is_abs || defined($url->host) || defined($url->userinfo);
    }
    # A relative path must not become a network-path reference after dot removal.
    my $path = $url->path->to_string;
    $path =~ s{\A/(?:\.{1,2}/)+}{/};
    return undef if $path =~ m{\A//};
    return "$value";
}

1;

__END__

=head1 NAME

Selecto::Components::RowActions - Row-click actions for Detail results

=head1 SYNOPSIS

    # Domain contract:
    detail_actions => {
        open_product => {
            name => 'Product maintenance',
            type => 'iframe_modal',               # or external_link, record_editor
            required_fields => ['id', 'product_name'],
            payload => {
                url_template => '/products/maint?id={{id}}',
                title => 'Product {{product_name}}',
                size => 'xl',
            },
        },
    },

    # Explorer configuration: enable one on the initial view.
    default_row_click_action => 'open_product',

=head1 DESCRIPTION

Row-click actions make the unused surface of each Detail row open a
destination the domain governs. The user picks the active action (or
C<No row action>) in the result toolbar. The choice is part of the canonical
URL and saved-query state. C<required_fields> are fetched as hidden columns
when they are not already selected, and left out of the display and of
exports. Clicking a link, a button, a form control or selected text does not
trigger the row action.

The action types are:

=over 4

=item external_link

Navigates to C<payload.url_template>, with C<payload.target> set to
C<_self> (the default), C<_blank>, C<_parent> or C<_top>.

=item iframe_modal

Opens the URL in the shared dialog, which loads lazily and has
Previous/Next navigation through the current page and an C<Open full page>
link. The payload also accepts C<title>, C<size> (C<sm md lg xl full third
fullscreen>), C<referrer_policy>, C<navigation_enabled>, and optional C<allow>
and C<sandbox> iframe attributes.

=item record_editor

Opens a native editor. C<< payload => {editor => $editor_id, target_field => 'id'} >>
names an entry of the domain's C<editors> and the root field that
identifies the row. See L<Selecto::Components::RecordEditor>.

=back

C<{{field}}> placeholders are substituted from the row. In URLs the values are
percent-encoded. A template whose placeholder has no value resolves to
nothing. Host-declared C<external_link> and C<iframe_modal> destinations may
be absolute HTTP/HTTPS URLs or relative URLs, resolved against the document
URL (ignoring C<< <base> >>). Userinfo, protocol-relative URLs, controls,
spaces, backslashes, malformed URLs and all other schemes are refused.
Links opened in another window use C<noopener noreferrer>. Editor endpoints
and callback navigation retain their separate local-only rules.

=head1 METHODS

All methods are class methods.

=head2 catalog

    my $actions = Selecto::Components::RowActions->catalog($domain, $config);

The domain's supported C<detail_actions>, localized when C<$config> is given,
and sorted by name.

=head2 find

    my $action = Selecto::Components::RowActions->find($domain, $id, $config);

=head2 resolve

    my $target = Selecto::Components::RowActions->resolve($action, $record, $fields);

Resolves an action against one row. It returns the type-specific target, such
as C<< {type, url, target} >> for an external link, or C<undef> when a value
is missing or the URL is unsafe. C<resolve_external_link>,
C<resolve_iframe_modal> and C<resolve_record_editor> do the same for a single
type.

=head2 safe_url

    my $url = Selecto::Components::RowActions->safe_url($candidate);   # or undef

The URL check used above.

=head1 SEE ALSO

L<Selecto::Components>, L<Selecto::Components::RecordEditor>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
