use 5.034;
use Mojo::Base -strict, -signatures;

use DBI;
use JSON::PP ();
use Mojolicious;
use Test::Mojo;
use Test::More;

use Selecto;
use Selecto::Components;
use Selecto::Components::Config;
use Selecto::Components::Spa;
use Selecto::Domain;
use Selecto::Engine;

my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {
    RaiseError => 1,
    AutoCommit => 1,
});

$dbh->do('CREATE TABLE sites (id INTEGER PRIMARY KEY, name TEXT NOT NULL, code TEXT NOT NULL, city TEXT NOT NULL, active INTEGER NOT NULL)');
$dbh->do('CREATE TABLE site_group (id INTEGER PRIMARY KEY, name TEXT NOT NULL)');
$dbh->do('CREATE TABLE site_group_member (site_id INTEGER NOT NULL, group_id INTEGER NOT NULL)');
$dbh->do('CREATE TABLE orders (id INTEGER PRIMARY KEY, order_number TEXT NOT NULL, ship_from_id INTEGER, ship_to_id INTEGER, hidden_site_id INTEGER)');

$dbh->do("INSERT INTO site_group (id, name) VALUES (1, 'West'), (2, 'Central'), (3, 'Restricted')");
$dbh->do("INSERT INTO sites (id, name, code, city, active) VALUES
    (1, 'North Hub', 'NH', 'Denver', 1),
    (2, 'South Hub', 'SH', 'Austin', 1),
    (3, 'East Hub',  'EH', 'Boston', 0)");
$dbh->do("INSERT INTO site_group_member (site_id, group_id) VALUES (1, 1), (2, 2), (3, 3)");
$dbh->do("INSERT INTO orders (id, order_number, ship_from_id, ship_to_id, hidden_site_id) VALUES
    (10, 'ORD-10', 1, 2, 1),
    (11, 'ORD-11', 2, 1, 2)");

my $site_choices = Selecto::Domain->parse({
    schema_version => 3,
    name           => 'site_choices',
    source         => {
        source_table => 'sites',
        rows         => 'shared',
        primary_key  => 'id',
        label_field  => 'name',
        lookup       => {
            search => ['name', 'code'],
            show   => ['code', 'city'],
        },
        columns => {
            id     => { type => 'integer' },
            name   => { type => 'string' },
            code   => { type => 'string' },
            city   => { type => 'string' },
            active => { type => 'boolean' },
        },
        associations => {
            memberships => {
                to          => 'site_group_member',
                cardinality => 'many',
                join        => 'left',
                on          => { id => 'site_id' },
            },
        },
    },
    schemas => {
        site_group_member => {
            source_table => 'site_group_member',
            rows         => 'shared',
            primary_key  => ['site_id', 'group_id'],
            columns      => {
                site_id  => { type => 'integer' },
                group_id => { type => 'integer' },
            },
            associations => {
                site_group => {
                    to          => 'site_group',
                    cardinality => 'one',
                    join        => 'left',
                    on          => { group_id => 'id' },
                },
            },
        },
        site_group => {
            source_table => 'site_group',
            rows         => 'shared',
            primary_key  => 'id',
            label_field  => 'name',
            columns      => {
                id   => { type => 'integer' },
                name => { type => 'string' },
            },
        },
    },
});

my $orders_domain = Selecto::Domain->parse({
    schema_version => 3,
    name           => 'orders',
    writes         => { update => {} },
    source         => {
        source_table => 'orders',
        rows         => 'shared',
        primary_key  => 'id',
        label_field  => 'order_number',
        columns      => {
            id           => { type => 'integer' },
            order_number => { type => 'string' },
            ship_from_id => {
                type      => 'integer',
                label     => 'Ship From Site',
                write     => ['update'],
                refers_to => { schema => 'sites', where => [['eq', 'active', JSON::PP::true]] },
            },
            ship_to_id => {
                type      => 'integer',
                label     => 'Ship To Site',
                refers_to => 'sites',
            },
            hidden_site_id => {
                type      => 'integer',
                hidden    => JSON::PP::true,
                refers_to => 'sites',
            },
        },
    },
    schemas => {
        sites => {
            source_table => 'sites',
            rows         => 'shared',
            primary_key  => 'id',
            label_field  => 'name',
            lookup       => { domain => 'site_choices' },
            columns      => {
                id     => { type => 'integer' },
                name   => { type => 'string' },
                code   => { type => 'string' },
                city   => { type => 'string' },
                active => { type => 'boolean' },
            },
        },
    },
    annotations => {
        explorer => {
            editors => {
                order_edit => {
                    label  => 'Edit order',
                    fields => [
                        { field => 'id', readonly => JSON::PP::true },
                        { field => 'ship_from_id', required => JSON::PP::true },
                    ],
                },
            },
        },
    },
});

sub build_app ($with_callers) {
    my $app = Mojolicious->new;
    $app->secrets(['0123456789abcdef0123456789abcdef']);
    my %opts = (
        title          => 'Orders',
        path           => '/orders',
        default_fields => [qw(id order_number ship_from_id ship_to_id)],
        record_editor_context => sub ($c, $cfg) {
            return { actor => 'u1', policy => 'p1', source => 'test' };
        },
        engine_factory => sub ($c) {
            return Selecto::Engine->new(domain => $orders_domain, adapter => Selecto->adapter(sqlite => dbh => $dbh));
        },
        ($with_callers ? (
            lookup_callers => sub ($c, $domain) {
                return {
                    domains => [$site_choices],
                    others  => {
                        site_choices => {
                            filters => [['exists', 'memberships', ['in', 'group_id', [1, 2]]]],
                        },
                    },
                };
            },
        ) : ()),
    );
    $app->plugin('Selecto::Components' => {
        websocket_mode => 'public',
        explorers      => { orders => \%opts },
    });
    my $config = Selecto::Components::Config->new(id => 'orders', %opts);

    my $spa_services = Selecto::Components::Spa->new(
        secret => '0123456789abcdef0123456789abcdef',
    );
    my $spa = $spa_services->api(
        base_path => '/api/spa',
        domains   => [{ id => 'orders', config => $config }],
    );
    $spa_services->mount($app, $spa, context => sub ($c) {
        return { actor_id => 'u1', tenant_id => 't1' };
    });
    return $app;
}

subtest 'with host lookup_callers: classic UI + SPA' => sub {
    my $t = Test::Mojo->new(build_app(1));

    # Classic UI filter picker exposes lookup metadata on ship_from_id and ship_to_id
    $t->get_ok('/orders')
      ->status_is(200)
      ->element_exists('button[data-field="ship_from_id"][data-sc-filter-lookup]')
      ->element_exists('button[data-field="ship_to_id"][data-sc-filter-lookup]')
      ->element_exists_not('button[data-field="hidden_site_id"]');

    # Classic UI active filter on ship_from_id renders lookup search picker
    $t->get_ok('/orders?q=1&view=detail&field=id&field=order_number&filter_field=ship_from_id&filter_op=eq&filter_value=1')
      ->status_is(200)
      ->element_exists('[data-sc-filter-lookup-control] input[data-sc-lookup-url="/orders/lookups/filter/ship_from_id"]');

    # Classic UI column filter lookup returns only sites in groups 1 and 2 with show columns
    $t->get_ok('/orders/lookups/filter/ship_from_id?q=Hub')
      ->status_is(200);
    my $body = $t->tx->res->json;
    is_deeply([map { $_->{value} } @{$body->{results}}], ['1', '2'],
        'classic filter lookup finds sites in groups 1 and 2 only (group 3 excluded)');
    is($body->{results}[0]{label}, 'North Hub', 'classic lookup result label');
    like($body->{results}[0]{description}, qr/NH.*Denver/, 'classic lookup description includes show columns');
    is_deeply($body->{results}[0]{show}, { code => 'NH', city => 'Denver' }, 'classic lookup includes structured show');

    # Non-writable ship_to_id works for filter lookup, refused for editor lookup
    $t->get_ok('/orders/lookups/filter/ship_to_id?q=Hub')
      ->status_is(200)
      ->json_is('/results/0/value', '1')
      ->json_is('/results/1/value', '2');
    $t->get_ok('/orders/lookups/editor/ship_to_id?q=Hub')
      ->status_is(403)
      ->json_is('/code', 'operation_forbidden');

    # Hidden column lookup is refused
    $t->get_ok('/orders/lookups/filter/hidden_site_id?q=Hub')
      ->status_is(403)
      ->json_is('/code', 'operation_forbidden');

    # Classic Record Editor renders lookup picker for ship_from_id
    $t->get_ok('/orders/records/10/edit?editor=order_edit')
      ->status_is(200)
      ->element_exists('.sc-editor-lookup input[data-sc-lookup-url="/orders/lookups/editor/ship_from_id"]');

    # Classic Record Editor save refuses group 3 / inactive site (via refers_to.where)
    my $dom = $t->tx->res->dom;
    my $csrf     = $dom->at('input[name="csrf_token"]')->attr('value');
    my $snapshot = $dom->at('input[name="record_snapshot"]')->attr('value');
    my $sig      = $dom->at('input[name="record_signature"]')->attr('value');
    my $signed   = $dom->at('input[name="record_signed_at"]')->attr('value');

    $t->post_ok('/orders/records/10/edit?editor=order_edit' => { 'X-Requested-With' => 'XMLHttpRequest' } => form => {
        csrf_token                => $csrf,
        return_to                 => '/orders',
        record_snapshot           => $snapshot,
        record_signature          => $sig,
        record_signed_at          => $signed,
        editor_field_ship_from_id => '3',
    })->status_is(409);
    my ($unchanged) = $dbh->selectrow_array('SELECT ship_from_id FROM orders WHERE id = 10');
    is($unchanged, 1, 'disallowed site write refused and DB row unchanged');

    # Saving an allowed active site in group 2 succeeds
    $t->post_ok('/orders/records/10/edit?editor=order_edit' => { 'X-Requested-With' => 'XMLHttpRequest' } => form => {
        csrf_token                => $csrf,
        return_to                 => '/orders',
        record_snapshot           => $snapshot,
        record_signature          => $sig,
        record_signed_at          => $signed,
        editor_field_ship_from_id => '2',
    })->status_is(200)
      ->json_is('/ok', 1);
    my ($updated) = $dbh->selectrow_array('SELECT ship_from_id FROM orders WHERE id = 10');
    is($updated, 2, 'allowed site write succeeded');
    $dbh->do('UPDATE orders SET ship_from_id = 1 WHERE id = 10');

    # SPA descriptor exposes filter lookup + editor lookup
    $t->get_ok('/api/spa/domains/orders')
      ->status_is(200);
    my $ord = $t->tx->res->json->{domain} // $t->tx->res->json;
    my %fields = map { $_->{id} => $_ } @{$ord->{fields}};
    is($fields{'source.ship_from_id'}{lookup}{url}, '/api/spa/lookups/columns/ship_from_id?mode=filter',
        'SPA descriptor exposes filter lookup URL on ship_from_id');
    is($fields{'source.ship_from_id'}{lookup}{domain}, 'site_choices',
        'SPA descriptor exposes lookup.domain');
    is($fields{'source.ship_to_id'}{lookup}{url}, '/api/spa/lookups/columns/ship_to_id?mode=filter',
        'SPA descriptor exposes filter lookup URL on non-writable ship_to_id');
    ok(!exists $fields{'source.hidden_site_id'}, 'hidden column absent from SPA descriptor');

    my ($ed) = grep { $_->{id} eq 'order_edit' } @{$ord->{recordEditors}};
    my ($ed_from) = grep { $_->{field} eq 'source.ship_from_id' } @{$ed->{fields}};
    is($ed_from->{control}, 'lookup', 'SPA editor field uses lookup control');
    is($ed_from->{lookup}{url}, '/api/spa/lookups/columns/ship_from_id?mode=editor',
        'SPA editor field exposes editor lookup URL');

    # SPA column lookup endpoint filters to groups 1 & 2 and includes show columns
    $t->get_ok('/api/spa/lookups/columns/ship_from_id?domain=orders&mode=filter&q=Hub')
      ->status_is(200)
      ->json_is('/schema', 'selecto.spa.lookup-results/v1')
      ->json_is('/column', 'ship_from_id');
    my $spa_res = $t->tx->res->json;
    is_deeply([map { $_->{value} } @{$spa_res->{results}}], ['1', '2'],
        'SPA column lookup finds sites in groups 1 and 2 only');
    is_deeply($spa_res->{results}[0]{show}, { code => 'NH', city => 'Denver' },
        'SPA column lookup returns show columns');

    # SPA hidden column & non-writable editor lookup refused
    $t->get_ok('/api/spa/lookups/columns/hidden_site_id?domain=orders&mode=filter&q=Hub')
      ->status_is(403)
      ->json_is('/error/code', 'operation_forbidden');
    $t->get_ok('/api/spa/lookups/columns/ship_to_id?domain=orders&mode=editor&q=Hub')
      ->status_is(403)
      ->json_is('/error/code', 'operation_forbidden');

    # SPA record save refuses disallowed site 3
    $t->get_ok('/api/spa/records/10/editor?domain=orders&editor=order_edit')
      ->status_is(200);
    my $token = $t->tx->res->json->{originalToken};
    $t->post_ok('/api/spa/records/10/editor' => json => {
        schema        => 'selecto.spa.record-save-request/v1',
        domainId      => 'orders',
        editorId      => 'order_edit',
        originalToken => $token,
        values        => { 'source.ship_from_id' => 3 },
    })->status_is(409);
};

subtest 'without host lookup_callers: picker omitted cleanly, no error page' => sub {
    my $t = Test::Mojo->new(build_app(0));

    # Classic UI renders 200 OK without lookup pickers
    $t->get_ok('/orders')
      ->status_is(200)
      ->element_exists('button[data-field="ship_from_id"]')
      ->element_exists_not('button[data-field="ship_from_id"][data-sc-filter-lookup]');

    $t->get_ok('/orders?q=1&view=detail&field=id&field=order_number&filter_field=ship_from_id&filter_op=eq&filter_value=1')
      ->status_is(200)
      ->element_exists_not('[data-sc-filter-lookup-control]');

    $t->get_ok('/orders/records/10/edit?editor=order_edit')
      ->status_is(200)
      ->element_exists_not('.sc-editor-lookup');

    # Direct lookup request refused with 403
    $t->get_ok('/orders/lookups/filter/ship_from_id?q=Hub')
      ->status_is(403)
      ->json_is('/code', 'operation_forbidden');

    # SPA descriptor returns 200 OK without lookup on ship_from_id
    $t->get_ok('/api/spa/domains/orders')
      ->status_is(200);
    my $ord = $t->tx->res->json->{domain} // $t->tx->res->json;
    my %fields = map { $_->{id} => $_ } @{$ord->{fields}};
    ok(!exists $fields{'source.ship_from_id'}{lookup},
        'SPA descriptor omits lookup without host caller context');
    my ($ed) = grep { $_->{id} eq 'order_edit' } @{$ord->{recordEditors}};
    my ($ed_from) = grep { $_->{field} eq 'source.ship_from_id' } @{$ed->{fields}};
    is($ed_from->{control}, 'number', 'SPA editor falls back to number control without lookup context');

    $t->get_ok('/api/spa/lookups/columns/ship_from_id?domain=orders&mode=filter&q=Hub')
      ->status_is(403)
      ->json_is('/error/code', 'operation_forbidden');
};

done_testing;
