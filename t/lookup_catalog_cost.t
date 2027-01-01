use 5.034;
use Mojo::Base -strict, -signatures;

use JSON::PP ();
use Test::More;

use Selecto;
use Selecto::Components::Config;
use Selecto::Domain;
use Selecto::Domain::V3::Check;
use Selecto::Lookup;

# A filter catalog asks for the lookup of every field. That may cost one copy
# of the domain document and one checker state, however many fields there are.

sub site_table (%more) {
    return {
        source_table => 'sites',
        rows         => 'shared',
        primary_key  => 'id',
        label_field  => 'name',
        lookup       => { search => ['name'] },
        columns      => { id => { type => 'integer' }, name => { type => 'string' } },
        %more,
    };
}

# 300 columns of orders. ship_from_id says what it refers to; carrier_id is
# only the key of an association; quiet_id refers to a table without a lookup.
sub document (%more) {
    return {
        schema_version => 3,
        name           => 'orders',
        source         => {
            source_table => 'orders',
            rows         => 'shared',
            primary_key  => 'id',
            columns      => {
                id           => { type => 'integer' },
                ship_from_id => { type => 'integer', refers_to => 'sites' },
                carrier_id   => { type => 'integer' },
                quiet_id     => { type => 'integer', refers_to => 'quiet' },
                map { sprintf('extra_%03d', $_) => { type => 'string' } } 1 .. 296,
            },
            associations => {
                carrier => {
                    to => 'carriers', cardinality => 'one', join => 'left', on => { carrier_id => 'id' },
                },
            },
        },
        schemas => {
            sites    => site_table(),
            carriers => site_table(source_table => 'carriers'),
            quiet    => do {
                my $quiet = site_table(source_table => 'quiet');
                delete $quiet->{lookup};
                $quiet;
            },
        },
        %more,
    };
}

my (%calls, @described);
{
    no strict 'refs';
    no warnings 'redefine';
    for my $watch (
        [ as_document => 'Selecto::Domain::as_document' ],
        [ checker     => 'Selecto::Domain::V3::Check::_new_state' ],
    ) {
        my ($name, $sub) = @$watch;
        my $original = \&{$sub};
        *{$sub} = sub { $calls{$name}++; goto &$original };
    }
    my $place = \&Selecto::Lookup::_describe_place_and_targets;
    *{'Selecto::Lookup::_describe_place_and_targets'} = sub {
        push @described, $_[2]{column};
        goto &$place;
    };
}

sub catalog ($domain, %opts) {
    my $config = Selecto::Components::Config->new(
        id => 'orders', title => 'Orders', path => '/orders',
        engine_factory => sub { die "a catalog needs no engine\n" },
        %opts,
    );
    %calls = ();
    @described = ();
    return $config->filter_catalog($domain);
}

sub pickers ($catalog) {
    return { map { $_->{path} => $_->{lookup} } grep { $_->{lookup} } @$catalog };
}

sub picker ($path) {
    return {
        lookup_url           => "/orders/lookups/filter/$path",
        minimum_query_length => 1,
        result_limit         => 20,
        direct_entry         => 1,
        value_type           => 'integer',
        search               => 1,
    };
}

subtest 'one catalog of 300 fields' => sub {
    my $catalog = catalog(Selecto::Domain->parse(document(), strict => 1));
    cmp_ok scalar(@$catalog), '>=', 300, 'the catalog has every field';
    is_deeply pickers($catalog),
        { map { $_ => picker($_) } qw(ship_from_id carrier_id) },
        'a reference and the key of an association have a picker, the others none';
    cmp_ok $calls{as_document} // 0, '<=', 1, 'the document is copied once at most';
    is $calls{checker} // 0, 1, 'one checker state serves all fields';
    is_deeply [sort @described], [qw(carrier_id quiet_id ship_from_id)],
        'only fields that can have a lookup are described';
};

subtest 'a domain without lookups' => sub {
    my $document = document();
    delete $_->{lookup} for values %{$document->{schemas}};
    my $catalog = catalog(Selecto::Domain->parse($document, strict => 1));
    is_deeply pickers($catalog), {}, 'there are no pickers';
    cmp_ok $calls{as_document} // 0, '<=', 1, 'the document is copied once at most';
    is $calls{checker} // 0, 0, 'and nothing is checked';
};

subtest 'derived domains keep their own answers' => sub {
    my $domain = Selecto::Domain->parse(document(), strict => 1);
    my $config = Selecto::Components::Config->new(
        id => 'orders', title => 'Orders', path => '/orders',
        engine_factory => sub { die "a catalog needs no engine\n" },
    );
    my $pruned_document = document();
    $pruned_document->{source}{columns}{ship_from_id}{hidden} = JSON::PP::true;
    delete $pruned_document->{schemas}{carriers}{lookup};
    my $pruned = Selecto::Domain->parse($pruned_document, strict => 1);
    is_deeply [sort keys %{pickers($config->filter_catalog($domain))}], [qw(carrier_id ship_from_id)], 'the domain';
    is_deeply [sort keys %{pickers($config->filter_catalog($pruned))}], [], 'a pruned one after it';
    is_deeply [sort keys %{pickers($config->filter_catalog($domain))}], [qw(carrier_id ship_from_id)], 'the domain again';
};

subtest 'lookups through another domain' => sub {
    my $document = document();
    $document->{schemas}{$_}{lookup} = { domain => 'site_choices' } for qw(sites carriers);
    my $domain = Selecto::Domain->parse($document, strict => 1);
    my $other = sub ($table) {
        return Selecto::Domain->parse({
            schema_version => 3, name => 'site_choices', source => site_table(source_table => $table),
        }, strict => 1);
    };
    my $asked = 0;
    my $callers = sub ($choices) {
        return sub ($c, $of) {
            $asked++;
            return { domains => [$choices], others => { site_choices => {} } };
        };
    };
    my $specs = sub ($choices, @columns) {
        my $config = Selecto::Components::Config->new(
            id => 'orders', title => 'Orders', path => '/orders',
            engine_factory => sub { die "a catalog needs no engine\n" },
            lookup_callers => $callers->($choices),
        );
        %calls = ();
        $asked = 0;
        return $config->column_lookup_specs(undef, $domain, \@columns);
    };

    my $found = $specs->($other->('sites'), qw(ship_from_id carrier_id));
    is_deeply $found->{ship_from_id}, { %{picker('ship_from_id')}, domain => 'site_choices' },
        'the domain that fits gives a picker';
    ok !exists $found->{carrier_id}, 'the table that it does not describe has none';
    is $asked, 1, 'the host is asked once';
    is $calls{as_document}, 2, 'each document is copied once';
    is $calls{checker}, 2, 'and checked once';

    # Both columns lead to the same table, which the other domain contradicts.
    # The second must be refused like the first, though the finding is known.
    $document->{source}{columns}{return_id} = { type => 'integer', refers_to => 'sites' };
    $domain = Selecto::Domain->parse($document, strict => 1);
    is_deeply $specs->($other->('elsewhere'), qw(return_id ship_from_id)), {},
        'every column of a contradicted table is refused';
};

subtest 'one column at a time' => sub {
    my $domain = Selecto::Domain->parse(document(), strict => 1);
    my $config = Selecto::Components::Config->new(
        id => 'orders', title => 'Orders', path => '/orders',
        engine_factory => sub { die "a catalog needs no engine\n" },
    );
    is_deeply $config->column_lookup_spec(undef, $domain, 'ship_from_id'), picker('ship_from_id'), 'a picker';
    is $config->column_lookup_spec(undef, $domain, $_), undef, "none for $_"
        for qw(extra_001 quiet_id missing carrier.missing missing.id);
    is $config->column_lookup_spec(undef, $domain, undef), undef, 'none without a column';
};

done_testing;
