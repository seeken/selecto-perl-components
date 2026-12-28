use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use Mojolicious;
use Selecto;
use Selecto::Components;
use Selecto::Components::PivotValues;

plan skip_all => 'DBD::SQLite is required' unless eval { require DBI; require DBD::SQLite; 1 };

# The pivot column chooser reads a star dimension. It must never show a row of
# the lookup table that the engine's own read cannot reach.
my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', undef, undef, {RaiseError => 1, PrintError => 0});
$dbh->do('CREATE TABLE orders (id INTEGER PRIMARY KEY, tenant INTEGER, site INTEGER, owner INTEGER, party_id INTEGER)');
$dbh->do('CREATE TABLE parties (id INTEGER PRIMARY KEY, tenant INTEGER, site INTEGER, name TEXT)');
$dbh->do('INSERT INTO parties VALUES (?,?,?,?)', undef, @$_)
    for [1, 1, 1, 'Used'], [2, 1, 1, 'Unused'], [3, 2, 1, 'Foreign'], [4, 1, 2, 'Other site'], [5, 1, 1, 'Other owner'];
$dbh->do('INSERT INTO orders VALUES (?,?,?,?,?)', undef, @$_)
    for [1, 1, 1, 7, 1], [2, 2, 1, 7, 3], [3, 1, 2, 7, 4], [4, 1, 1, 8, 5];
my $adapter = Selecto->adapter(sqlite => (dbh => $dbh));

sub domain {
    my (%options) = @_;
    my %integer = map { $_ => {type => 'integer'} } qw(id tenant site);
    my $src_rows = ($options{tenant} || $options{site})
        ? {($options{tenant} ? (tenant => 'tenant') : ()), ($options{site} ? (site => 'site') : ())}
        : 'shared';
    my $tgt_rows = ($options{target_tenant} || $options{site})
        ? {($options{target_tenant} ? (tenant => 'tenant') : ()), ($options{site} ? (site => 'site') : ())}
        : 'shared';
    return Selecto::Domain->parse({schema_version => 3, name => 'Orders',
        source => {source_table => 'orders', primary_key => 'id', rows => $src_rows,
            columns => {%integer, owner => {type => 'integer'}, party_id => {type => 'integer'}},
            associations => {party => {to => 'parties', on => {party_id => 'id'}, join => 'left', cardinality => 'one', label => 'Party'}}},
        schemas => {parties => {source_table => 'parties', primary_key => 'id', rows => $tgt_rows, label_field => 'name',
            columns => {%integer, name => {type => 'string'}}}}}, strict => 1);
}
my $x = 'Selecto::Expression';
my $dimension = {association => 'party', key_field => 'party_id', display_field => 'party.name'};
sub names {
    my ($engine, @options) = @_;
    return join ',', map { $_->[1] } @{Selecto::Components::PivotValues->dimension_rows($engine, $dimension, @options)};
}
sub engine { my ($domain, %options) = @_; return Selecto::Engine->new(domain => $domain, adapter => $adapter, %options) }

my %tenants = (tenant => 1, target_tenant => 1);
my %site = (site => 1);
subtest 'the chooser reads the rows the engine reaches' => sub {
    my $undeclared = domain(tenant => 1);
    for my $case (
        ['a tenant the association does not carry', engine($undeclared, scope => {tenant => 1}), 'Other owner,Other site,Used'],
        ['a tenant in the required predicate', engine(domain()->with_required_predicate($x->eq('tenant', 1))), 'Other owner,Other site,Used'],
        ['a declared tenant pair', engine(domain(%tenants), scope => {tenant => 1}), 'Other owner,Other site,Used'],
        ['a tenant and an owner', engine(domain(%tenants)->with_required_predicate($x->eq('owner', 7)), scope => {tenant => 1}), 'Other site,Used'],
        ['no scope at all', engine(domain()), 'Foreign,Other owner,Other site,Used'],
    ) {
        my ($name, $engine, $expected) = @$case;
        is names($engine), $expected, $name;
        is names($engine, values => [1 .. 5], limit => 5), $expected, "$name, for the labels of chosen keys";
        is names($engine, term => 'Foreign'), ($expected =~ /Foreign/ ? 'Foreign' : ''), "$name, searching for a foreign name";
    }
};

subtest 'whole listing needs the opt-in and the whole read scope' => sub {
    my @whole = (whole_table => 1);
    is names(engine(domain()), @whole), 'Foreign,Other owner,Other site,Unused,Used', 'an engine without a scope lists the table';
    is names(engine(domain(%tenants), scope => {tenant => 1}), @whole), 'Other owner,Other site,Unused,Used', 'a declared tenant pair carries the tenant';
    is names(engine(domain(%tenants, %site), scope => {tenant => 1, site => 1}), @whole),
        'Other owner,Unused,Used', 'and a declared scope pair the site';
    for my $case (
        ['no pair for the tenant', engine(domain(tenant => 1), scope => {tenant => 1}), 'Other owner,Other site,Used'],
        ['a tenant required on an undeclared column', engine(domain()->with_required_predicate($x->eq('tenant', 1))), 'Other owner,Other site,Used'],
        ['an owner beside the declared tenant', engine(domain(%tenants)->with_required_predicate($x->eq('owner', 7)), scope => {tenant => 1}), 'Other site,Used'],
        ['a site beside the declared tenant', engine(domain(%tenants)->with_required_predicate($x->eq('site', 1)), scope => {tenant => 1}), 'Other owner,Used'],
        ['a condition that is no equality', engine(domain(%tenants)->with_required_predicate($x->lt('owner', 8)), scope => {tenant => 1}), 'Other site,Used'],
        ['alternatives', engine(domain(%tenants)->with_required_predicate($x->any($x->eq('owner', 7), $x->eq('owner', 9))), scope => {tenant => 1}), 'Other site,Used'],
        ['a tenant filter added to the engine', engine(domain())->require_tenant_filter('tenant', 1), 'Other owner,Other site,Used'],
    ) {
        is names($case->[1], @whole), $case->[2], "$case->[0]: only reachable rows";
    }
    ok !eval { names(engine(domain(%tenants, %site), scope => {tenant => 1}), @whole); 1 },
        'a declared site scope without a pinned site is refused by core';
    like $@, qr/required scope site is missing/, 'naming the missing site scope';
};

subtest 'over HTTP' => sub {
    my ($domain, %explorer) = (domain(tenant => 1));
    my $tenant = 1;
    my $app = Mojolicious->new;
    $app->secrets(['pivot-scope']);
    $app->log->level('fatal');
    my $factory = sub { engine($domain, scope => {tenant => $tenant}) };
    $app->plugin('Selecto::Components' => {websocket_mode => 'public', explorers => {
        plain => {path => '/plain', default_fields => ['id'], engine_factory => $factory},
        listed => {path => '/listed', default_fields => ['id'], engine_factory => sub { engine(domain(%tenants), scope => {tenant => $tenant}) },
            dimension_filter_choices => ['party']},
        sited => {path => '/sited', default_fields => ['id'], dimension_filter_choices => ['party'],
            engine_factory => sub { engine(domain(%tenants, %site), scope => {tenant => $tenant, site => 1}) }}}});
    my $t = Test::Mojo->new($app);
    my $choices = sub {
        my ($path, $term) = @_;
        my $csrf = $t->get_ok($path)->status_is(200)->tx->res->dom->at('[data-sc-column-values-csrf]')->attr('data-sc-column-values-csrf');
        $t->post_ok("$path/column-values" => form => {csrf_token => $csrf, field => 'party.name', term => $term})->status_is(200);
        return join ',', sort map { $_->{label} } @{$t->tx->res->json->{choices}};
    };
    is $choices->('/plain', 'e'), 'Other owner,Other site,Used', 'one tenant sees its own names in use';
    is $choices->('/plain', 'Foreign'), '', 'and not a name of another tenant';
    is $choices->('/listed', 'Unused'), 'Unused', 'dimension_filter_choices also offers unused keys';
    is $choices->('/listed', 'Foreign'), '', 'of the same tenant';
    is $choices->('/sited', 'Other site'), '', 'a site-scoped dimension is never listed across sites';
    $tenant = 2;
    is $choices->('/plain', 'e'), 'Foreign', 'the other tenant sees its own';
};

done_testing;
