use 5.034;
use Mojo::Base -strict, -signatures;
use utf8;

use Test::More;
use DBI ();
use File::Temp qw(tempdir);
use JSON::PP ();
use Mojo::DOM ();
use Mojo::JSON qw(from_json);
use Mojolicious;
use Test::Mojo;
use Selecto ();
use Selecto::Domain ();
use Selecto::Engine ();
use Selecto::Expression ();
use Selecto::CannedPage ();
use Selecto::Components::Config ();
use Selecto::Components::SavedQueryStore::Domains ();
use Selecto::Components::Spa ();
use Selecto::Components::Spa::Descriptor ();
use Selecto::Components::Spa::ReceiptStore ();
use Selecto::Components::Spa::UrlState ();

my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', { RaiseError => 1, PrintError => 0, sqlite_unicode => 1 });
$dbh->do('CREATE TABLE order_statuses (code TEXT PRIMARY KEY, label TEXT)');
$dbh->do("INSERT INTO order_statuses (code, label) VALUES ('O', 'Open'), ('S', 'Shipped'), ('C', 'Cancelled')");

$dbh->do('CREATE TABLE customers (id INTEGER PRIMARY KEY, tenant_id INTEGER, name TEXT, tier TEXT)');
$dbh->do("INSERT INTO customers (id, tenant_id, name, tier) VALUES (1, 7, 'Acme Corp', 'enterprise'), (2, 7, 'Beta LLC', 'standard'), (3, 8, 'Other Tenant', 'standard')");

$dbh->do('CREATE TABLE orders (id INTEGER PRIMARY KEY, tenant_id INTEGER, customer_id INTEGER, status_code TEXT, total_cents INTEGER, cost_cents INTEGER, created_at TEXT, epoch_ts INTEGER, urgent INTEGER)');
$dbh->do("INSERT INTO orders (id, tenant_id, customer_id, status_code, total_cents, cost_cents, created_at, epoch_ts, urgent) VALUES
    (101, 7, 1, 'O', 5000, 3000, '2026-03-01T10:00:00Z', 1772359200, 1),
    (102, 7, 2, 'S', 2500, 1200, '2026-03-05T12:00:00Z', 1772712000, 0),
    (103, 7, 1, 'O', 9000, 5000, '2026-03-10T14:00:00Z', 1773151200, 1),
    (104, 7, 2, 'C', 1500,  800, '2026-03-12T16:00:00Z', 1773331200, 0),
    (201, 8, 3, 'O', 9999, 1000, '2026-03-01T10:00:00Z', 1772359200, 0)");

$dbh->do('CREATE TABLE order_lines (id INTEGER PRIMARY KEY, order_id INTEGER, sku TEXT, qty INTEGER, line_cents INTEGER)');
$dbh->do("INSERT INTO order_lines (id, order_id, sku, qty, line_cents) VALUES
    (1, 101, 'WIDGET-A', 2, 2000),
    (2, 101, 'WIDGET-B', 1, 3000),
    (3, 102, 'GADGET-X', 5, 2500),
    (4, 103, 'WIDGET-A', 3, 9000)");

# Snapshot table for backend switch test (Item 6)
$dbh->do('CREATE TABLE orders_snapshot AS SELECT * FROM orders WHERE id IN (101, 102)');

# Saved views table (native URL format + SPA format, Item 5)
$dbh->do('CREATE TABLE saved_views_native (id INTEGER PRIMARY KEY, tenant_id INTEGER, actor_id TEXT, name TEXT, url TEXT)');
$dbh->do("INSERT INTO saved_views_native (id, tenant_id, actor_id, name, url) VALUES
    (1, 7, 'alice', 'Open High Orders', '/explore/orders?q=1&view=detail&field=id&field=customer.name&field=total_cents&filter_field=status_code&filter_op=eq&filter_value=O&order=total_cents&direction=desc&limit=20')");

# Shared receipts table (Item 8, host-supplied, zero DDL in ReceiptStore)
$dbh->do('CREATE TABLE spa_receipts (receipt_key TEXT PRIMARY KEY, digest TEXT, status TEXT, result_json TEXT, expires_at INTEGER)');

my $adapter = Selecto->adapter(sqlite => (dbh => $dbh));

sub build_orders_domain {
    my (%opts) = @_;
    my $hide_cost = $opts{hide_cost} ? 1 : 0;
    my $table     = $opts{table} // 'orders';
    my $spec = {
        name       => 'Orders',
        extensions => { i18n => { namespace => 'orders' } },
        source     => {
            source_table => $table,
            primary_key  => 'id',
            tenant_field => 'tenant_id',
            fields       => [qw(id tenant_id customer_id status_code total_cents cost_cents created_at epoch_ts urgent)],
            columns      => {
                id          => { type => 'integer', label => 'Order ID', description => 'Primary order number', link => { url_template => '/orders/{{id}}', id_field => 'id' } },
                tenant_id   => { type => 'integer', internal => 1 },
                customer_id => { type => 'integer' },
                status_code => { type => 'string', label => 'Status Code' },
                total_cents => { type => 'integer', label => 'Total', unit => { kind => 'currency', code => 'USD' }, aggregate_functions => [qw(sum avg max)] },
                cost_cents  => { type => 'integer', label => 'Cost', ($hide_cost ? (internal => 1) : ()) },
                created_at  => { type => 'utc_datetime', label => 'Created At' },
                epoch_ts    => { type => 'epoch_datetime', label => 'Epoch Time' },
                urgent      => { type => 'boolean', label => 'Urgent', sortable => JSON::PP::false },
            },
            associations => {
                customer     => { queryable => 'customers', owner_key => 'customer_id', related_key => 'id', cardinality => 'one', source_scope_key => 'tenant_id', target_scope_key => 'tenant_id' },
                lines        => { queryable => 'order_lines', owner_key => 'id', related_key => 'order_id', cardinality => 'many' },
                order_status => { queryable => 'order_statuses', owner_key => 'status_code', related_key => 'code', cardinality => 'one' },
            },
        },
        schemas => {
            customers => {
                source_table => 'customers',
                primary_key  => 'id',
                tenant_field => 'tenant_id',
                fields       => [qw(id tenant_id name tier)],
                columns      => {
                    id        => { type => 'integer', ($opts{public_customer_id} ? () : (internal => 1)), ($opts{redact_customer_id} ? (redacted => 1) : ()) },
                    tenant_id => { type => 'integer', internal => 1 },
                    name      => { type => 'string', label => 'Name', comparators => [qw(eq text_contains_ci)], link => { url_template => '/customers/{{id}}', id_field => 'id' } },
                    tier      => { type => 'string', label => 'Tier' },
                },
                associations => {},
            },
            order_lines => {
                source_table => 'order_lines',
                primary_key  => 'id',
                fields       => [qw(id order_id sku qty line_cents)],
                columns      => {
                    id         => { type => 'integer' },
                    order_id   => { type => 'integer' },
                    sku        => { type => 'string', label => 'SKU', sortable => JSON::PP::true },
                    qty        => { type => 'integer', label => 'Qty' },
                    line_cents => { type => 'integer', label => 'Line Total' },
                },
                associations => {},
            },
            order_statuses => {
                source_table => 'order_statuses',
                primary_key  => 'code',
                fields       => [qw(code label)],
                columns      => {
                    code  => { type => 'string' },
                    label => { type => 'string' },
                },
                associations => {},
            },
        },
        joins => {
            customer     => { type => 'left', name => 'Customer' },
            lines        => { type => 'left', name => 'Order Lines' },
            order_status => { type => 'star_dimension', name => 'Order Status', dimension_key => 'status_code', display_field => 'label' },
        },
        query_library => {
            segments => {
                open_only  => { label => 'Open orders', filters => [['eq', 'status_code', 'O']] },
                high_value => { label => 'High value',  filters => [['gte', 'total_cents', 5000]] },
            },
            segment_picker_groups => {
                status_preset => {
                    label     => 'Status preset',
                    off_label => 'All statuses',
                    choices   => [
                        { segment => 'open_only',  label => 'Open only' },
                        { segment => 'high_value', label => 'High value' },
                    ],
                },
            },
            projections => {
                summary_cols => { fields => [qw(id total_cents)], associations => [{ name => 'customer', fields => ['name'] }] },
            },
            orderings => {
                biggest_first => { order_by => [['total_cents', 'desc']] },
            },
            views => {
                open_summary => { label => 'Open Summary', segments => ['open_only'], projection => 'summary_cols', ordering => 'biggest_first' },
            },
        },
        detail_actions => {
            open_order => {
                name            => 'Open order page',
                type            => 'external_link',
                required_fields => ['id'],
                payload         => { url_template => '/orders/{{id}}', target => '_self' },
            },
            unsafe_ext => {
                name            => 'External evil',
                type            => 'external_link',
                required_fields => ['id'],
                payload         => { url_template => 'https://outside.example/orders/{{id}}', target => '_blank' },
            },
            edit_order => {
                name            => 'Edit order',
                type            => 'record_editor',
                required_fields => ['id'],
                payload         => { editor => 'order_edit', target_field => 'id', title => 'Edit Order {{id}}' },
            },
        },
        writes => {
            operations => { update => { enabled => 1, bulk => 1 } },
            fields     => { status_code => { updatable => 1 }, total_cents => { updatable => 1 }, urgent => { updatable => 1 } },
            scope      => { tenant => { field => 'tenant_id' } },
        },
        editors => {
            order_edit => {
                label  => 'Edit Order',
                fields => [
                    { field => 'id', readonly => 1 },
                    { field => 'status_code', required => 1 },
                ],
            },
        },
        actions => {
            mark_shipped => {
                label     => 'Mark shipped',
                scope     => 'bulk',
                type      => 'update',
                selection => { mode => 'rows', min_rows => 1, max_rows => 100 },
                inputs    => {},
                execution => { kind => 'updato', operation => 'update', set => { urgent => 0 } },
            },
        },
    };
    return Selecto::Domain->parse($spec);
}

my $admin_domain    = build_orders_domain(hide_cost => 0);
my $viewer_domain   = build_orders_domain(hide_cost => 1);
my $snapshot_domain = build_orders_domain(hide_cost => 0, table => 'orders_snapshot');

my $native_saved_domain = Selecto::Domain->parse({
    name => 'SavedViewsNative',
    source => {
        source_table => 'saved_views_native',
        primary_key  => 'id',
        tenant_field => 'tenant_id',
        fields       => [qw(id tenant_id actor_id name url)],
        columns      => { id => { type => 'integer' }, tenant_id => { type => 'integer' }, actor_id => { type => 'string' }, name => { type => 'string' }, url => { type => 'string' } },
        associations => {},
    },
    writes => {
        operations   => { insert => { enabled => 1 }, update => { enabled => 1 }, delete => { enabled => 1 } },
        fields       => { name => { insertable => 1, updatable => 1 }, url => { insertable => 1, updatable => 1 } },
        scope        => { tenant => { field => 'tenant_id' } },
        row_revision => { columns => [qw(id tenant_id actor_id name url)], required => JSON::PP::true },
    },
});

my $receipts_domain = Selecto::Domain->parse({
    name => 'SpaReceipts',
    source => {
        source_table => 'spa_receipts',
        primary_key  => 'receipt_key',
        fields       => [qw(receipt_key digest status result_json expires_at)],
        columns      => {
            receipt_key => { type => 'string' },
            digest      => { type => 'string' },
            status      => { type => 'string' },
            result_json => { type => 'string' },
            expires_at  => { type => 'integer' },
        },
        associations => {},
    },
    writes => {
        operations => {
            insert => { enabled => 1 },
            update => { enabled => 1 },
            delete => { enabled => 1 },
        },
        fields => {
            receipt_key => { insertable => 1 },
            digest      => { insertable => 1, updatable => 1 },
            status      => { insertable => 1, updatable => 1 },
            result_json => { insertable => 1, updatable => 1 },
            expires_at  => { insertable => 1, updatable => 1 },
        },
    },
});

my $native_saved_store = Selecto::Components::SavedQueryStore::Domains->new(
    sources => [{
        name           => 'legacy_native',
        scope          => 'user',
        target_label   => 'Legacy Personal',
        fields         => { key => 'id', name => 'name', url => 'url' },
        engine_factory => sub ($ctx, $cfg, $src) {
            Selecto::Engine->new(
                domain  => $native_saved_domain->with_required_predicate(Selecto::Expression->eq('actor_id', $ctx->{actor_id})),
                adapter => $adapter,
                scope   => { tenant => $ctx->{tenant_id} },
            );
        },
    }],
);

my $export_lock_dir = tempdir(CLEANUP => 1);
chmod 0700, $export_lock_dir;

my $action_calls = 0;
my $orders_config = Selecto::Components::Config->new(
    id                       => 'orders',
    title                    => 'Orders Explorer',
    path                     => '/explore/orders',
    default_fields           => [qw(id customer.name status_code total_cents created_at epoch_ts urgent)],
    default_group            => [qw(order_status.label)],
    default_limit            => 20,
    max_limit                => 150,
    aggregate_default_limit  => 200,
    aggregate_max_limit      => 800,
    max_filters              => 15,
    max_orders               => 8,
    max_measures             => 12,
    max_export_rows          => 2,
    export_lock_dir          => $export_lock_dir,
    max_concurrent_exports   => 1,
    max_actor_exports        => 1,
    default_row_click_action => 'open_order',
    dimension_filter_choices => ['order_status'],
    measures                 => [
        { id => 'total_revenue', label => 'Total Revenue', aggregate => 'sum', field => 'total_cents' },
        { id => 'order_count',   label => 'Order Count',   aggregate => 'count' },
    ],
    query_options => [{
        name           => 'backend',
        label          => 'Query backend',
        choices        => [[live => 'Live DB'], [snapshot => 'Snapshot']],
        default        => 'live',
        control        => 'checkbox',
        checkbox_label => 'Use snapshot',
        help_link      => { href => '/snapshot-status', label => 'Snapshot status' },
        offered        => sub ($c, $cfg) { return ($c && $c->req->headers->header('X-Allow-Snapshot')) ? 1 : 0 },
    }],
    results_note_resolver => sub ($c, $cfg, $model) {
        return ($model->{query_options}{backend} // 'live') eq 'snapshot'
            ? 'Showing snapshot data (2 rows)'
            : 'Showing live orders';
    },
    localizer => sub ($key, $default, $ctx) {
        return 'Order Total (USD)' if ($ctx->{semantic} // '') eq 'fields.total_cents.label';
        return undef;
    },
    export_authorizer => sub ($c, $cfg) {
        return ($c && ($c->req->headers->header('X-Role') // '') eq 'no_export') ? 0 : 1;
    },
    action_authorizer => sub ($c, $request) {
        my $opts = ($c && $c->can('stash')) ? ($c->stash('selecto_components_query_options') // {}) : {};
        return 'hidden' if ($opts->{backend} // 'live') eq 'snapshot';
        return 'enabled';
    },
    action_handlers => {
        mark_shipped => sub ($c, $req) {
            ++$action_calls;
            my $eng = Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 });
            my $plan = $eng->plan_action({ action => 'mark_shipped', target => { ids => $req->{selected_ids} }, inputs => {} });
            my $res = $eng->execute_action($plan);
            return { ok => 1, affected_rows => $res->{result}->affected_rows, message => 'Marked shipped.' };
        },
    },
    saved_query_store => $native_saved_store,
    theme_resolver => sub ($c, $cfg) {
        return { scheme => 'dark', primary => '#0b5fff', on_primary => '#ffffff' };
    },
    page_shell_resolver => sub ($c, $cfg, $model) {
        return {
            head_start_html => '<meta name="host-shell" content="orders">',
            body_start_html => '<nav class="host-nav">Orders Nav</nav>',
            body_class      => 'orders-body',
            content_class   => 'orders-main',
        };
    },
    header_links_resolver => sub ($c, $cfg, $model) {
        return [{ label => 'Customer Directory', href => '/customers' }];
    },
    api_console_resolver => sub ($c, $cfg, $model) {
        return '/api/orders/v1/console';
    },
    engine_factory => sub ($c, $ctx = {}) {
        my $role    = ($c && $c->can('req')) ? ($c->req->headers->header('X-Role') // 'admin') : 'admin';
        my $backend = ($ctx->{query_options} // {})->{backend} // 'live';
        my $dom     = $backend eq 'snapshot' ? $snapshot_domain
            : $role eq 'viewer' ? $viewer_domain : $admin_domain;
        return Selecto::Engine->new(domain => $dom, adapter => $adapter, scope => { tenant => 7 });
    },
);

# Second domain with default export cap (10,000 rows) to verify per-domain export cap isolation (Item 7)
my $customers_domain = Selecto::Domain->parse({
    name => 'Customers',
    source => {
        source_table => 'customers',
        primary_key  => 'id',
        tenant_field => 'tenant_id',
        fields       => [qw(id tenant_id name tier)],
        columns      => { id => { type => 'integer' }, tenant_id => { type => 'integer', internal => 1 }, name => { type => 'string' }, tier => { type => 'string' } },
        associations => {},
    },
});
my $customers_config = Selecto::Components::Config->new(
    id             => 'customers',
    title          => 'Customers',
    path           => '/explore/customers',
    default_fields => [qw(id name tier)],
    engine_factory => sub ($c) { Selecto::Engine->new(domain => $customers_domain, adapter => $adapter, scope => { tenant => 7 }) },
);

my $secret = 's' x 48;

# ---------------------------------------------------------------------------
# Subtest 1 & 2: Generated descriptor, limits, and per-request governed domain
# ---------------------------------------------------------------------------
subtest '1 & 2: per-request governed domains and generated descriptors from Config' => sub {
    my $desc = Selecto::Components::Spa->descriptor($orders_config, $admin_domain);
    is $desc->{schema}, 'selecto.spa.domain-descriptor/v1', 'valid descriptor schema';
    is $desc->{id}, 'orders', 'id derived from config';

    my %fields = map { $_->{id} => $_ } @{$desc->{fields}};
    ok $fields{'source.id'}, 'root field uses source.<path>';
    ok !$fields{'source.tenant_id'}, 'internal field excluded from descriptor';
    ok $fields{'source.cost_cents'}, 'admin domain includes cost_cents';
    is $fields{'source.total_cents'}{label}, 'Order Total (USD)', 'localizer applied to field label';
    is $fields{'source.id'}{description}, 'Primary order number', 'description carried from catalog';
    is_deeply $fields{'source.total_cents'}{unit}, { kind => 'currency', code => 'USD' }, 'unit carried from catalog';
    is_deeply $fields{'source.id'}{link}, { urlTemplate => '/orders/{{id}}', targetField => 'source.id' }, 'field link translated';
    ok $fields{'source.customer_id'}{pickerHidden}, 'reference key marked pickerHidden';
    is $fields{'source.created_at'}{type}, 'datetime', 'utc_datetime maps to datetime';
    is $fields{'source.epoch_ts'}{type}, 'datetime', 'epoch_datetime maps to datetime';
    ok !$fields{'source.urgent'}{sortable}, 'sortable: false respected from domain metadata';
    is_deeply $fields{'source.total_cents'}{aggregateFunctions}, [qw(sum avg max)], 'aggregate_functions narrowed by domain metadata';

    ok $fields{'customer.name'}, 'joined field keeps path';
    is $fields{'customer.name'}{metadata}{selectoSelector}, 'customer.name', 'joined field includes metadata.selectoSelector';
    is_deeply $fields{'customer.name'}{filterOperators}, [qw(equals contains_ci)], 'comparators narrowed by domain metadata';
    ok $fields{'lines.sku'}, 'to-many field keeps path';
    is $fields{'lines.sku'}{metadata}{selectoSelector}, 'lines.sku', 'to-many field includes metadata.selectoSelector';
    is $fields{'lines.sku'}{relationship}{cardinality}, 'many', 'to-many relationship metadata included';

    ok $fields{'order_status.label'}{dimension}, 'star dimension metadata included';
    is $desc->{defaults}{pageSize}, 20, 'default_limit reflected in defaults';
    is $desc->{defaults}{maxPageSize}, 150, 'max_limit reflected in defaults';
    is $desc->{defaults}{aggregatePageSize}, 200, 'aggregate_default_limit reflected';
    is $desc->{defaults}{rowClickAction}, 'open_order', 'default_row_click_action carried';
    ok scalar(@{$desc->{aggregatePresets}}) >= 2, 'curated measures published as aggregatePresets';
    ok $desc->{queryLibrary} && @{$desc->{queryLibrary}{segments}} == 2 && @{$desc->{queryLibrary}{views}} == 1
        && @{$desc->{queryLibrary}{segmentPickerGroups}} == 1,
        'queryLibrary segments, views, and segmentPickerGroups derived';
    my @row_action_ids = map { $_->{id} } @{$desc->{rowActions}};
    ok +(grep { $_ eq 'open_order' } @row_action_ids), 'relative external_link row action included';
    ok +(grep { $_ eq 'edit_order' } @row_action_ids), 'record_editor row action included';
    ok !(grep { $_ eq 'unsafe_ext' } @row_action_ids), 'non-relative external URL row action excluded';

    # Build SPA API directly from Config entries — limits auto-derived (> 5 selected fields)
    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [
        { config => $orders_config },
        { config => $customers_config },
    ]);
    ok $spa->limits->{selected} >= 20, 'Config-derived selected limit exceeds the 5-field bare default';

    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub ($c) { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t = Test::Mojo->new($app);

    # Admin user sees cost_cents and can select 7 fields (>5 default) + dimension choices
    $t->get_ok('/api/selecto/domains/orders' => { 'X-Role' => 'admin' })
        ->status_is(200);
    my $admin_desc = $t->tx->res->json;
    my %admin_fields = map { $_->{id} => $_ } @{$admin_desc->{fields}};
    ok $admin_fields{'source.cost_cents'}, 'admin user sees cost_cents via mount';
    ok ref($admin_fields{'source.status_code'}{choices}) eq 'ARRAY' && @{$admin_fields{'source.status_code'}{choices}} == 3,
        'dimension_filter_choices populated on status_code';

    # Viewer user gets a different domain fingerprint where cost_cents is hidden
    $t->get_ok('/api/selecto/domains/orders' => { 'X-Role' => 'viewer' })
        ->status_is(200);
    my $viewer_desc = $t->tx->res->json;
    my %viewer_fields = map { $_->{id} => $_ } @{$viewer_desc->{fields}};
    ok !$viewer_fields{'source.cost_cents'}, 'viewer user does NOT see cost_cents';

    # Bounded fingerprint cache holds both governed domains
    is scalar(keys %{$spa->{_fp_cache}}), 2, 'per-fingerprint cache stores both governed domains';

    # Admin can select 7 columns including cost_cents and joined customer.name
    $t->post_ok('/api/selecto/query' => { 'X-Role' => 'admin' } => json => {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'orders',
        view     => 'detail',
        state    => { selected => [qw(source.id customer.name source.status_code source.total_cents source.cost_cents source.created_at source.urgent)] },
        page     => { number => 1, size => 10 },
    })->status_is(200);
    is scalar(@{$t->tx->res->json->{rows}}), 4, 'admin query returns all 4 tenant-7 orders';

    # Viewer trying to query cost_cents is refused with 403 hidden_field
    $t->post_ok('/api/selecto/query' => { 'X-Role' => 'viewer' } => json => {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'orders',
        view     => 'detail',
        state    => { selected => [qw(source.id source.cost_cents)] },
        page     => { number => 1, size => 10 },
    })->status_is(403)->json_is('/error/code' => 'hidden_field');

    # Explicit resolve callback returning mismatched domain vs engine is refused
    my $bad_spa = $service->api(domains => [{
        id      => 'mismatch',
        resolve => sub { return { domain => $admin_domain, engine => Selecto::Engine->new(domain => $viewer_domain, adapter => $adapter, scope => { tenant => 7 }) } },
    }]);
    my $bad_res = $bad_spa->request({ method => 'GET', path => '/api/selecto/domains/mismatch', context => { actor_id => 'alice', tenant_id => 7 } });
    is $bad_res->{status}, 500, 'mismatched resolve domain vs engine fingerprint is refused';
};

# ---------------------------------------------------------------------------
# Subtest 3 & 4: Per-domain/operation authorization and Mojolicious CSRF
# ---------------------------------------------------------------------------
subtest '3 & 4: per-operation authorization and Mojolicious CSRF' => sub {
    my $customers_built = 0;
    my $tracked_customers = Selecto::Components::Config->new(
        id             => 'customers',
        title          => 'Customers',
        path           => '/explore/customers',
        default_fields => [qw(id name tier)],
        engine_factory => sub ($c) { ++$customers_built; Selecto::Engine->new(domain => $customers_domain, adapter => $adapter, scope => { tenant => 7 }) },
    );
    my $page = Selecto::CannedPage->new(
        id      => 'orders_page',
        domain  => $admin_domain,
        dataset => { query => Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 })->query, entity_key => 'id' },
        views   => [{ id => 'list', label => 'Orders', kind => 'detail', query => Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 })->query->select(qw(id total_cents))->order_by('id') }],
        controls => [],
    );
    my $service = Selecto::Components::Spa->new(
        secret => $secret,
        pages  => [{ id => 'orders-page', page => $page, domain_id => 'orders', title => 'Orders Page' }],
    );
    my $spa = $service->api(domains => [
        { config => $orders_config },
        { config => $tracked_customers },
    ]);

    my $app = Mojolicious->new;
    $app->secrets(['test-session-secret-0123456789abcdef']);
    $app->routes->get('/orders-ui' => sub ($c) {
        $c->render(data => Selecto::Components::Spa->elements_page(
            config     => $orders_config,
            controller => $c,
            base_url   => '/api/selecto',
        ), format => 'html');
    });
    $service->mount($app, $spa,
        csrf      => 'mojolicious',
        authorize => sub ($c, $domain_id, $op) {
            my $deny = $c->req->headers->header('X-Deny') // '';
            return 0 if $deny eq "$domain_id:$op" || $deny eq "*:$op" || $deny eq "$domain_id:*";
            return 1;
        },
        context => sub ($c) { +{ actor_id => 'alice', tenant_id => 7 } },
    );
    my $t = Test::Mojo->new($app);

    # GET /domains filters denied domains without building their engine
    $t->get_ok('/api/selecto/domains' => { 'X-Deny' => 'customers:read' })->status_is(200);
    my @ids = map { $_->{id} } @{$t->tx->res->json};
    is_deeply \@ids, ['orders'], 'GET /domains lists only read-authorized domains';
    is $customers_built, 0, 'denied domain engine was never built';

    # GET /domains/customers refused with 403 forbidden without leaking domain details
    $t->get_ok('/api/selecto/domains/customers' => { 'X-Deny' => 'customers:read' })
        ->status_is(403)->json_is('/error/code' => 'forbidden');
    is $customers_built, 0, 'denied GET /domains/:id never built engine';

    # GET /pages respects 'page' operation
    $t->get_ok('/api/selecto/pages' => { 'X-Deny' => 'orders:page' })
        ->status_is(200)->json_is('/pages' => []);
    $t->get_ok('/api/selecto/pages/orders-page' => { 'X-Deny' => 'orders:page' })
        ->status_is(403)->json_is('/error/code' => 'forbidden');

    # Item 4: Two requests in one session with Mojolicious 9.49 CSRF protection
    $t->get_ok('/orders-ui')->status_is(200);
    my $csrf = Mojo::DOM->new($t->tx->res->body)->at('meta[name="csrf-token"]')->attr('content');
    ok length($csrf), 'page rendered <meta name="csrf-token">';

    # POST without CSRF header fails with 403 csrf_invalid
    $t->post_ok('/api/selecto/query' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'] }, page => { number => 1, size => 5 },
    })->status_is(403)->json_is('/error/code' => 'csrf_invalid');

    # POST with the token from the first page succeeds in the same session!
    $t->post_ok('/api/selecto/query' => { 'X-CSRF-Token' => $csrf } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'] }, page => { number => 1, size => 5 },
    })->status_is(200);

    # Per-operation refusals with valid CSRF token
    $t->post_ok('/api/selecto/exports/csv' => { 'X-CSRF-Token' => $csrf, 'X-Deny' => 'orders:export' } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'] },
    })->status_is(403)->json_is('/error/code' => 'forbidden');

    $t->post_ok('/api/selecto/actions/mark_shipped/preview' => { 'X-CSRF-Token' => $csrf, 'X-Deny' => 'orders:action' } => json => {
        domainId => 'orders', selectedIds => [101], inputs => {},
    })->status_is(403)->json_is('/error/code' => 'forbidden');

    $t->get_ok('/api/selecto/records/101/editor?domain=orders&editor=order_edit' => { 'X-Deny' => 'orders:record_edit' })
        ->status_is(403)->json_is('/error/code' => 'forbidden');

    $t->post_ok('/api/selecto/saved-views' => { 'X-CSRF-Token' => $csrf, 'X-Deny' => 'orders:saved_view_write' } => json => {
        domainId => 'orders', name => 'Test', view => 'detail', state => { selected => ['source.id'] },
    })->status_is(403)->json_is('/error/code' => 'forbidden');
};

# ---------------------------------------------------------------------------
# Subtest 5: Bidirectional URL-state translation and native saved-view adapter
# ---------------------------------------------------------------------------
subtest '5: native URL <-> SPA translation and native saved-view read adapter' => sub {
    my $native = '/explore/orders?q=1&view=aggregate'
        . '&field=id&field_alias=OrderNo&field_format=plain'
        . '&field=customer.name&field_alias=&field_format='
        . '&group=order_status.label&group_alias=Status&group_format='
        . '&measure=total_revenue&measure_alias=Rev&measure_function=sum&measure_ignore_nulls=auto'
        . '&order=measure:total_revenue&direction=desc'
        . '&filter_field=status_code&filter_op=in&filter_value=&filter_values_json=%5B%22O%22%2C%22S%22%5D&filter_value_end=&filter_clause='
        . '&filter_field=total_cents&filter_op=between&filter_value=1000&filter_values_json=&filter_value_end=9000&filter_clause=or:g1'
        . '&filter_field=created_at&filter_op=date_shortcut&filter_value=this_month&filter_values_json=&filter_value_end=&filter_clause=or:g1'
        . '&query_library_view=open_summary&query_library_segment=high_value'
        . '&as_of=2026-03-15&timezone=America/Denver&limit=50&page=2';

    my $spa_state = Selecto::Components::Spa::UrlState->native_to_spa($orders_config, $admin_domain, $native);
    is $spa_state->{domainId}, 'orders', 'domainId translated';
    is $spa_state->{view}, 'aggregate', 'view translated';
    is_deeply $spa_state->{state}{selected}, ['source.id', 'customer.name'], 'selected fields translated';
    is $spa_state->{state}{columns}[0]{alias}, 'OrderNo', 'column alias preserved';
    is_deeply $spa_state->{state}{groupBy}, ['order_status.label'], 'group translated';
    is $spa_state->{state}{aggregates}[0]{field}, 'source.total_cents', 'curated measure field resolved';
    is $spa_state->{state}{aggregates}[0]{ignoreNulls}, 'auto', 'ignore_nulls=auto preserved';
    is $spa_state->{state}{orderBy}[0]{field}, 'Rev', 'measure sort resolved to alias';
    is $spa_state->{state}{queryLibrary}{view}, 'open_summary', 'query library view translated';
    is_deeply $spa_state->{state}{queryLibrary}{segments}, ['high_value'], 'query library segment translated';
    is $spa_state->{presentation}{asOf}, '2026-03-15', 'as_of translated';
    is $spa_state->{presentation}{timezone}, 'America/Denver', 'timezone translated';
    is scalar(@{$spa_state->{filters}{items}}), 2, 'root rule + OR filter group preserved';
    is $spa_state->{filters}{items}[0]{operator}, 'in', 'in operator translated';
    is_deeply $spa_state->{filters}{items}[0]{value}, ['O', 'S'], 'in values translated';
    is $spa_state->{filters}{items}[1]{conjunction}, 'or', 'OR group translated';
    is $spa_state->{filters}{items}[1]{items}[0]{operator}, 'between', 'between operator translated';
    is $spa_state->{filters}{items}[1]{items}[1]{operator}, 'date_shortcut', 'date_shortcut operator translated';

    # Round-trip SPA -> native -> SPA
    my $roundtrip_url = Selecto::Components::Spa->native_url($orders_config, $admin_domain, $spa_state);
    isa_ok $roundtrip_url, 'Mojo::URL', 'native_url returns Mojo::URL';
    my $back = Selecto::Components::Spa::UrlState->native_to_spa($orders_config, $admin_domain, $roundtrip_url);
    is_deeply $back->{state}{selected}, $spa_state->{state}{selected}, 'round-trip preserves selected fields';
    is_deeply $back->{presentation}, $spa_state->{presentation}, 'round-trip preserves asOf and timezone';
    is_deeply $back->{state}{queryLibrary}, $spa_state->{state}{queryLibrary}, 'round-trip preserves queryLibrary';

    # Strict refusal of untranslatable filter / parameter (never silently dropped)
    eval {
        Selecto::Components::Spa::UrlState->native_to_spa($orders_config, $admin_domain,
            '/explore/orders?q=1&pivot_column=status_code');
    };
    my $err = $@;
    ok $err && "$err" =~ /pivot_column/, 'unsupported native parameter is refused naming parameter';

    eval {
        Selecto::Components::Spa::UrlState->native_to_spa($orders_config, $admin_domain,
            '/explore/orders?q=1&filter_field=cost_cents&filter_op=eq&filter_value=100');
    };
    # Now test with viewer domain where cost_cents is hidden
    eval {
        Selecto::Components::Spa::UrlState->native_to_spa($orders_config, $viewer_domain,
            '/explore/orders?q=1&filter_field=cost_cents&filter_op=eq&filter_value=100');
    };
    $err = $@;
    ok $err && "$err" =~ /cost_cents/, 'private filter field is refused naming the field';

    eval {
        Selecto::Components::Spa::UrlState->native_to_spa($orders_config, $admin_domain,
            '/explore/orders?q=1&filter_field=status_code&filter_op=regex_match&filter_value=^O');
    };
    $err = $@;
    ok $err && "$err" =~ /regex_match/ && "$err" =~ /status_code/, 'unsupported filter operator refused naming operator and field';

    # Native URL saved-view source read adapter
    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [{ config => $orders_config }]);
    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t = Test::Mojo->new($app);
    $t->get_ok('/api/selecto/saved-views?domain=orders')->status_is(200);
    my $views = $t->tx->res->json;
    is scalar(@$views), 1, 'native URL saved view appears in SPA saved-views list';
    is $views->[0]{name}, 'Open High Orders', 'saved view name preserved';
    ok $views->[0]{readonly}, 'native URL saved view is presented read-only';
    is_deeply $views->[0]{state}{selected}, ['source.id', 'customer.name', 'source.total_cents'], 'native URL columns translated';
    $t->get_ok('/api/selecto/saved-views/targets?domain=orders')->status_is(200)
        ->json_is('/targets' => []);
};

# ---------------------------------------------------------------------------
# Subtest 6: Native query_options (backend switch), resultsNote & action gating
# ---------------------------------------------------------------------------
subtest '6: query_options with backend switch, resultsNote, and action hiding' => sub {
    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [{ config => $orders_config }]);
    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t = Test::Mojo->new($app);

    # Without X-Allow-Snapshot, option is NOT offered and selecting snapshot is refused
    $t->get_ok('/api/selecto/domains/orders')->status_is(200);
    ok !$t->tx->res->json->{queryOptions}, 'unoffered query option omitted from descriptor';
    $t->post_ok('/api/selecto/query' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'], queryOptions => { backend => 'snapshot' } },
    })->status_is(422)->json_is('/error/code' => 'invalid_query');

    # With X-Allow-Snapshot, option IS offered
    $t->get_ok('/api/selecto/domains/orders' => { 'X-Allow-Snapshot' => 1 })->status_is(200);
    my $d = $t->tx->res->json;
    is $d->{queryOptions}[0]{name}, 'backend', 'offered queryOption published';
    is $d->{queryOptions}[0]{control}, 'checkbox', 'checkbox control published';
    is $d->{queryOptions}[0]{checkboxLabel}, 'Use snapshot', 'checkboxLabel published';
    is scalar(@{$d->{actions}}), 1, 'action available on live backend';

    # Switching to snapshot hides actions on descriptor AND returns 2 snapshot rows + resultsNote
    $t->get_ok('/api/selecto/domains/orders?backend=snapshot' => { 'X-Allow-Snapshot' => 1 })->status_is(200);
    is scalar(@{$t->tx->res->json->{actions}}), 0, 'action hidden on snapshot backend';

    $t->post_ok('/api/selecto/query' => { 'X-Allow-Snapshot' => 1 } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'], queryOptions => { backend => 'snapshot' } },
        page   => { number => 1, size => 10 },
    })->status_is(200);
    is scalar(@{$t->tx->res->json->{rows}}), 2, 'snapshot backend returns 2 snapshot rows';
    is $t->tx->res->json->{resultsNote}, 'Showing snapshot data (2 rows)', 'resultsNote returned from results_note_resolver';

    # Invalid choice is refused
    $t->post_ok('/api/selecto/query' => { 'X-Allow-Snapshot' => 1 } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'], queryOptions => { backend => 'bogus' } },
    })->status_is(422)->json_is('/error/code' => 'invalid_query');

    # Action preview on snapshot backend is refused (403)
    $t->post_ok('/api/selecto/actions/mark_shipped/preview' => { 'X-Allow-Snapshot' => 1 } => json => {
        domainId => 'orders', selectedIds => [101], inputs => {}, queryOptions => { backend => 'snapshot' },
    })->status_is(403)->json_is('/error/code' => 'action_not_authorized');
};

# ---------------------------------------------------------------------------
# Subtest 7: Per-domain export caps, export_authorizer, and concurrency lease
# ---------------------------------------------------------------------------
subtest '7: per-domain export caps, authorizer, and concurrency limit' => sub {
    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [
        { config => $orders_config },    # max_export_rows => 2
        { config => $customers_config }, # default max_export_rows => 10_000
    ]);
    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t = Test::Mojo->new($app);

    # Orders (4 rows > cap 2) refused with export_limit_exceeded
    $t->post_ok('/api/selecto/exports/csv' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'] },
    })->status_is(422)->json_is('/error/code' => 'export_limit_exceeded');

    # Customers (2 rows <= default cap) still exports cleanly on same Spa instance
    $t->post_ok('/api/selecto/exports/csv' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'customers', view => 'detail',
        state  => { selected => ['source.id', 'source.name'] },
    })->status_is(200);
    like $t->tx->res->body, qr/Acme Corp/, 'second domain exports under default cap';

    # When export_authorizer refuses, descriptor omits 'export' and POST returns 403
    $t->get_ok('/api/selecto/domains/orders' => { 'X-Role' => 'no_export' })->status_is(200);
    ok !(grep { $_ eq 'export' } @{$t->tx->res->json->{capabilities}}),
        'export capability omitted when export_authorizer refuses';
    $t->post_ok('/api/selecto/exports/csv' => { 'X-Role' => 'no_export' } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => ['source.id'] },
        filters => { conjunction => 'and', items => [{ field => 'source.id', operator => 'equals', value => 101 }] },
    })->status_is(403)->json_is('/error/code' => 'export_not_allowed');

    # Concurrency limit (max_concurrent_exports => 1) blocks second overlapping export
    my $held_lease = $service->acquire_export_lease($spa, $spa->resolve_entry('orders', { actor_id => 'alice', tenant_id => 7 }), { actor_id => 'alice', tenant_id => 7 });
    $t->post_ok('/api/selecto/exports/csv' => json => {
        schema  => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state   => { selected => ['source.id'] },
        filters => { conjunction => 'and', items => [{ field => 'source.id', operator => 'equals', value => 101 }] },
    })->status_is(429)->json_is('/error/code' => 'export_concurrency_exceeded');
    $held_lease->release;

    # After release, filtered export of 1 row succeeds
    $t->post_ok('/api/selecto/exports/csv' => json => {
        schema  => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state   => { selected => ['source.id'] },
        filters => { conjunction => 'and', items => [{ field => 'source.id', operator => 'equals', value => 101 }] },
    })->status_is(200);
};

# ---------------------------------------------------------------------------
# Subtest 8: Shared receipt store across two service instances + secret guard
# ---------------------------------------------------------------------------
subtest '8: shared Selecto::Engine receipt store across two workers and secret guard' => sub {
    eval {
        Selecto::Components::Spa->new(
            secret                    => $secret,
            secret_source             => 'random',
            require_persistent_secret => 1,
        );
    };
    like "$@", qr/require_persistent_secret/, 'random secret refused when require_persistent_secret is set';

    my $store = Selecto::Components::Spa::ReceiptStore::Engine->new(
        engine => sub { Selecto::Engine->new(domain => $receipts_domain, adapter => $adapter) },
    );

    my $worker1 = Selecto::Components::Spa->new(secret => $secret, receipt_store => $store);
    my $worker2 = Selecto::Components::Spa->new(secret => $secret, receipt_store => $store);
    my $spa1    = $worker1->api(domains => [{ config => $orders_config }]);
    my $spa2    = $worker2->api(domains => [{ config => $orders_config }]);

    my $app1 = Mojolicious->new;
    my $app2 = Mojolicious->new;
    $worker1->mount($app1, $spa1, context => sub { +{ actor_id => 'alice', tenant_id => 7 } });
    $worker2->mount($app2, $spa2, context => sub { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t1 = Test::Mojo->new($app1);
    my $t2 = Test::Mojo->new($app2);

    $action_calls = 0;
    # Preview on worker 1, apply on worker 1
    $t1->post_ok('/api/selecto/actions/mark_shipped/preview' => json => {
        domainId => 'orders', selectedIds => [101], inputs => {},
    })->status_is(200);
    my $preview_token = $t1->tx->res->json->{previewToken};

    $t1->post_ok('/api/selecto/actions/mark_shipped/apply' => json => {
        domainId => 'orders', selectedIds => [101], inputs => {},
        previewToken => $preview_token, idempotencyKey => 'idem-shared-1',
    })->status_is(200)->json_is('/status' => 'applied');
    is $action_calls, 1, 'worker 1 executed the action once';

    # Replay same idempotencyKey on worker 2 (sharing secret + Engine receipt store): replayed without re-running handler!
    $t2->post_ok('/api/selecto/actions/mark_shipped/apply' => json => {
        domainId => 'orders', selectedIds => [101], inputs => {},
        previewToken => $preview_token, idempotencyKey => 'idem-shared-1',
    })->status_is(200)->json_is('/status' => 'applied');
    is $action_calls, 1, 'worker 2 replayed receipt from shared Engine store without re-running handler';

    # Same idempotencyKey with different selection on worker 2 returns 409 conflict
    $t2->post_ok('/api/selecto/actions/mark_shipped/preview' => json => {
        domainId => 'orders', selectedIds => [103], inputs => {},
    })->status_is(200);
    my $token2 = $t2->tx->res->json->{previewToken};
    $t2->post_ok('/api/selecto/actions/mark_shipped/apply' => json => {
        domainId => 'orders', selectedIds => [103], inputs => {},
        previewToken => $token2, idempotencyKey => 'idem-shared-1',
    })->status_is(409)->json_is('/error/code' => 'action_idempotency_conflict');
};

# ---------------------------------------------------------------------------
# Subtest 9: elements_page with Config resolvers and prefixed asset serving
# ---------------------------------------------------------------------------
subtest '9: Config-driven elements_page (theme, shell, links, native URL) and prefixed assets' => sub {
    my $app = Mojolicious->new;
    my $prefix_route = Selecto::Components::Spa->install_assets($app, prefix => '/orders-app');
    is $prefix_route, '/orders-app/selecto-elements', 'install_assets with prefix returns scoped path';

    $app->routes->get('/orders-app/explorer' => sub ($c) {
        $c->render(
            data => Selecto::Components::Spa->elements_page(
                config     => $orders_config,
                controller => $c,
                prefix     => '/orders-app',
                base_url   => '/orders-app/api/selecto',
            ),
            format => 'html',
        );
    });

    my $t = Test::Mojo->new($app);
    # Prefixed assets served at /orders-app/selecto-elements/...
    $t->get_ok('/orders-app/selecto-elements/selecto-elements.js')
        ->status_is(200)->content_type_like(qr{javascript});
    $t->get_ok('/orders-app/selecto-elements/manifest.json')
        ->status_is(200)->json_is('/format' => 'selecto.elements.assets.v1');
    # Unprefixed root static directory was NOT exposed
    $t->get_ok('/selecto-elements/selecto-elements.js')->status_is(404);
    $t->get_ok('/selecto-api-console/manifest.json')->status_is(404);

    # Page renders theme, shell, header links, API console link, and translates incoming native URL params!
    $t->get_ok('/orders-app/explorer?q=1&view=detail&field=id&field=customer.name&filter_field=status_code&filter_op=eq&filter_value=O')
        ->status_is(200);
    my $html = $t->tx->res->body;
    like $html, qr{<meta name="host-shell" content="orders">}, 'page_shell_resolver head_start_html applied';
    like $html, qr{<body class="orders-body"><nav class="host-nav">Orders Nav</nav><main class="orders-main">},
        'page_shell_resolver body/content classes and nav applied';
    like $html, qr{src="/orders-app/selecto-elements/selecto-elements\.js\?v=}, 'prefixed script tag emitted';

    my $el = Mojo::DOM->new($html)->at('selecto-explorer');
    ok $el, 'selecto-explorer rendered';
    is_deeply from_json($el->attr('theme')), { scheme => 'dark', primary => '#0B5FFF', onPrimary => '#FFFFFF' },
        'theme_resolver applied';
    is_deeply from_json($el->attr('header-links')), [{ label => 'Customer Directory', href => '/customers' }],
        'header_links_resolver applied';
    is $el->attr('api-console-url'), '/api/orders/v1/console', 'api_console_resolver applied';
    my $init = from_json($el->attr('initial-state'));
    is_deeply $init->{state}{selected}, ['source.id', 'customer.name'], 'native URL params translated into initial-state';
    is $init->{filters}{items}[0]{field}, 'source.status_code', 'native URL filter translated into initial-state';
};

# ---------------------------------------------------------------------------
# Subtest 10: show_sql, as_of controls, graph_palettes, defer_count,
#             aggregate grid limits, and WebSocket live invalidations
# ---------------------------------------------------------------------------
subtest '10: show_sql, as_of, graph_palettes, defer_count, grid limits, and websocket' => sub {
    my $rich_config = Selecto::Components::Config->new(
        id                     => 'orders',
        title                  => 'Orders',
        path                   => '/explore/orders',
        default_fields         => [qw(id status_code total_cents)],
        defer_count            => 1,
        as_of_control          => 1,
        default_as_of          => '2026-06-15',
        default_timezone       => 'America/Denver',
        graph_palettes         => {
            brand    => ['#112233', '#445566'],
            contrast => ['#FF0000', '#0000FF'],
        },
        max_grid_columns       => 2,
        max_grid_result_cells  => 100,
        max_grid_cells         => 25,
        engine_factory         => sub ($c) {
            Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 });
        },
    );

    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [
        { config => $rich_config },
        { config => $customers_config },
    ]);

    my $app = Mojolicious->new;
    $service->mount($app, $spa,
        websocket => 1,
        show_sql  => sub ($c, $domain_id, $cfg) {
            return ($c->req->headers->header('X-Debug-Sql') // '') eq '1';
        },
        authorize => sub ($c, $domain_id, $op) {
            return ($c->req->headers->header('X-Deny') // '') ne "$domain_id:$op";
        },
        context => sub ($c) { +{ actor_id => 'alice', tenant_id => 7 } },
    );
    my $t = Test::Mojo->new($app);

    # 10a. Descriptor advertises asOf, graphPalettes, gridLimits, defer_count, live_updates, websocket, and gated debug_sql
    $t->get_ok('/api/selecto/domains/orders')->status_is(200);
    my $unauth_desc = $t->tx->res->json;
    ok !(grep { $_ eq 'debug_sql' } @{$unauth_desc->{capabilities}}), 'unauthorized user does not get debug_sql capability';
    ok +(grep { $_ eq 'defer_count' } @{$unauth_desc->{protocolFeatures}}), 'defer_count feature advertised';
    ok +(grep { $_ eq 'live_updates' } @{$unauth_desc->{protocolFeatures}}), 'live_updates feature advertised';
    is $unauth_desc->{artifacts}{websocket}, '/api/selecto/ws', 'websocket artifact path published';
    is_deeply $unauth_desc->{asOf}, {
        enabled         => JSON::PP::true,
        defaultAsOf     => '2026-06-15',
        defaultTimezone => 'America/Denver',
    }, 'asOf descriptor section published';
    is_deeply $unauth_desc->{graphPalettes}{brand}, ['#112233', '#445566'], 'graphPalettes published';
    is_deeply $unauth_desc->{gridLimits}, {
        maxCells       => 25,
        maxColumns     => 2,
        maxResultCells => 100,
    }, 'gridLimits published';

    $t->get_ok('/api/selecto/domains/orders' => { 'X-Debug-Sql' => '1' })->status_is(200);
    my $auth_desc = $t->tx->res->json;
    ok +(grep { $_ eq 'debug_sql' } @{$auth_desc->{capabilities}}), 'authorized user gets debug_sql capability';

    # 10b. show_sql debug payload gated by authorization
    $t->post_ok('/api/selecto/query' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => [qw(source.id source.status_code)] },
        page   => { number => 1, size => 10 },
    })->status_is(200);
    ok !exists($t->tx->res->json->{debug}), 'unauthorized query omits debug SQL';

    $t->post_ok('/api/selecto/query' => { 'X-Debug-Sql' => '1' } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => [qw(source.id source.status_code)] },
        page   => { number => 1, size => 10 },
    })->status_is(200);
    my $dbg = $t->tx->res->json->{debug};
    like $dbg->{sql} // '', qr/SELECT/i, 'authorized query includes compiled SQL';
    like $dbg->{countSql} // '', qr/COUNT/i, 'authorized non-deferred query includes countSql';
    is ref($dbg->{params}), 'ARRAY', 'authorized query includes params array';
    is $dbg->{rowCount}, 4, 'authorized query includes rowCount';
    ok defined($dbg->{timings}{totalMs}), 'authorized query includes totalMs timing';

    # 10c. defer_count + POST /api/selecto/query/count
    # Multi-page Detail query (4 orders, page size 2) defers COUNT(*) when deferCount => true
    $t->post_ok('/api/selecto/query' => { 'X-Debug-Sql' => '1' } => json => {
        schema     => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        deferCount => JSON::PP::true,
        state      => { selected => [qw(source.id source.total_cents)], orderBy => [{ field => 'source.id', direction => 'asc' }] },
        page       => { number => 1, size => 2 },
    })->status_is(200);
    my $deferred = $t->tx->res->json;
    is scalar(@{$deferred->{rows}}), 2, 'deferred page 1 returns 2 rows';
    ok $deferred->{page}{hasMore}, 'deferred page 1 reports hasMore=true';
    ok $deferred->{page}{countDeferred}, 'deferred page 1 reports countDeferred=true';
    ok !exists($deferred->{page}{totalRows}), 'deferred page 1 omits totalRows';
    ok !exists($deferred->{debug}{countSql}), 'deferred page 1 skipped COUNT(*) SQL';

    # Short page (page size 10 > 4 rows) computes exact totalRows in 1 query without COUNT(*)
    $t->post_ok('/api/selecto/query' => { 'X-Debug-Sql' => '1' } => json => {
        schema     => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        deferCount => JSON::PP::true,
        state      => { selected => [qw(source.id)], orderBy => [{ field => 'source.id', direction => 'asc' }] },
        page       => { number => 1, size => 10 },
    })->status_is(200);
    my $short = $t->tx->res->json;
    is $short->{page}{totalRows}, 4, 'short deferred page computes exact totalRows';
    ok !$short->{page}{hasMore}, 'short deferred page reports hasMore=false';
    ok !$short->{page}{countDeferred}, 'short deferred page reports countDeferred=false';
    ok !exists($short->{debug}{countSql}), 'short deferred page needed no COUNT(*) SQL';

    # Separate /query/count endpoint resolves totalRows + countSql when authorized
    $t->post_ok('/api/selecto/query/count' => { 'X-Debug-Sql' => '1' } => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state  => { selected => [qw(source.id)] },
        page   => { number => 1, size => 2 },
    })->status_is(200)
      ->json_is('/schema' => 'selecto.spa.query-count/v1')
      ->json_is('/totalRows' => 4);
    like $t->tx->res->json->{debug}{countSql} // '', qr/COUNT/i, '/query/count returns countSql when authorized';

    # 10d. graph_palettes applied, validated, and translated in UrlState
    $t->post_ok('/api/selecto/query' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'graph',
        state  => {
            groupBy    => ['source.status_code'],
            aggregates => [
                { field => 'source.total_cents', function => 'sum', alias => 'Revenue' },
                { field => 'source.id', function => 'count', alias => 'Orders' },
            ],
            graph => { chartType => 'bar', palette => 'contrast' },
        },
        page => { number => 1, size => 10 },
    })->status_is(200);
    my $g = $t->tx->res->json->{graph};
    is $g->{palette}, 'contrast', 'graph response echoes selected palette';
    is lc($g->{series}[0]{color}), '#ff0000', 'first series receives first palette color';
    is lc($g->{series}[1]{color}), '#0000ff', 'second series receives second palette color';

    $t->post_ok('/api/selecto/query' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'graph',
        state  => {
            groupBy    => ['source.status_code'],
            aggregates => [{ field => 'source.total_cents', function => 'sum' }],
            graph      => { chartType => 'bar', palette => 'nonexistent' },
        },
        page => { number => 1, size => 10 },
    })->status_is(422)->json_is('/error/code' => 'invalid_query');

    my $pal_spa = Selecto::Components::Spa::UrlState->native_to_spa(
        $rich_config, $admin_domain,
        '/explore/orders?q=1&view=graph&group=status_code&measure=total_cents&measure_function=sum&graph_palette=brand'
    );
    is $pal_spa->{state}{graph}{palette}, 'brand', 'UrlState translates graph_palette -> state.graph.palette';
    my $pal_url = Selecto::Components::Spa->native_url($rich_config, $admin_domain, $pal_spa);
    is $pal_url->query->param('graph_palette'), 'brand', 'UrlState round-trips state.graph.palette -> graph_palette';

    # 10e. Aggregate grid limits enforced (max_grid_columns => 2, max_grid_result_cells => 3)
    # 3 distinct status_codes (O, S, C) as column axis exceeds max_grid_columns=2
    $t->post_ok('/api/selecto/query' => json => {
        schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'aggregate',
        state  => {
            groupBy       => ['customer.tier', 'source.status_code'],
            aggregates    => [{ field => 'source.total_cents', function => 'sum' }],
            rollup        => JSON::PP::false,
            aggregateGrid => JSON::PP::true,
        },
        page => { number => 1, size => 20 },
    })->status_is(422)->json_is('/error/code' => 'grid_limit_exceeded');

    # 10f. Live updates over WebSocket with same-origin check, auth, and domain filtering
    # Cross-origin upgrade refused with 403
    my $bad_origin_tx = $t->ua->start($t->ua->build_websocket_tx('/api/selecto/ws?domain=orders' => {
        Origin => 'https://evil.example',
    }));
    is $bad_origin_tx->res->code, 403, 'cross-origin WebSocket upgrade refused with 403';

    # Unauthorized domain refused with 403
    my $denied_tx = $t->ua->start($t->ua->build_websocket_tx('/api/selecto/ws?domain=orders' => {
        'X-Deny' => 'orders:read',
    }));
    is $denied_tx->res->code, 403, 'unauthorized domain WebSocket upgrade refused with 403';

    # Same-origin authorized WebSocket receives matching domain invalidations only
    $t->websocket_ok('/api/selecto/ws?domain=orders');
    is $service->notify_invalidation('customers', reason => 'other'), 0, 'unrelated domain invalidation not delivered to orders subscriber';
    is $service->notify_invalidation('orders', reason => 'order_updated'), 1, 'orders invalidation delivered to subscriber';
    $t->message_ok->json_message_is('/type' => 'invalidate')
      ->json_message_is('/domainId' => 'orders')
      ->json_message_is('/reason' => 'order_updated')
      ->finish_ok;
};

# ---------------------------------------------------------------------------
# Subtest 11: Joined field links to internal ids, to-many unsortable, and
#             component bundle descriptor/response validation
# ---------------------------------------------------------------------------
subtest '11: joined links to internal ids, to-many unsortable, and bundle validator' => sub {
    my $redacted_cust_domain = build_orders_domain(hide_cost => 0, redact_customer_id => 1);
    my $rich_config = Selecto::Components::Config->new(
        id               => 'orders_rich',
        title            => 'Orders Rich',
        path             => '/explore/orders-rich',
        default_fields   => [qw(id customer.name status_code total_cents lines.sku)],
        defer_count      => 1,
        as_of_control    => 1,
        default_as_of    => '2026-06-15',
        default_timezone => 'America/Denver',
        graph_palettes   => { brand => ['#112233', '#445566'] },
        engine_factory   => sub ($c) {
            Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 });
        },
    );

    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [
        { config => $orders_config },
        { config => $customers_config },
        { config => $rich_config },
    ]);
    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub ($c) { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t = Test::Mojo->new($app);

    # 11a. Joined customer.name links through internal customer.id (not public in descriptor)
    $t->get_ok('/api/selecto/domains/orders' => { 'X-Role' => 'admin' })->status_is(200);
    my $orders_desc = $t->tx->res->json;
    my %by_id = map { $_->{id} => $_ } @{$orders_desc->{fields}};
    ok !$by_id{'customer.id'}, 'internal customer.id is not exposed as a public descriptor field';
    is_deeply $by_id{'customer.name'}{link}, {
        urlTemplate => '/customers/{{id}}',
        targetField => 'customer.id',
    }, 'customer.name publishes link targeting internal customer.id';

    # Direct user selection of internal customer.id is still refused with 403 hidden_field
    $t->post_ok('/api/selecto/query' => { 'X-Role' => 'admin' } => json => {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'orders',
        view     => 'detail',
        state    => { selected => ['customer.id'] },
        page     => { number => 1, size => 10 },
    })->status_is(403)->json_is('/error/code' => 'hidden_field');

    # Selecting customer.name succeeds and returns hidden customer.id values to build /customers/{{id}}
    $t->post_ok('/api/selecto/query' => { 'X-Role' => 'admin' } => json => {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'orders',
        view     => 'detail',
        state    => {
            selected => ['customer.name'],
            orderBy  => [{ field => 'source.id', direction => 'asc' }],
        },
        page => { number => 1, size => 10 },
    })->status_is(200);
    my $link_res = $t->tx->res->json;
    is scalar(@{$link_res->{rows}}), 4, 'detail query selecting customer.name returns all 4 tenant rows';
    my %col_by_id = map { $_->{id} => $_ } @{$link_res->{columns}};
    is_deeply $col_by_id{'customer.name'}{link}, {
        urlTemplate => '/customers/{{id}}',
        targetField => 'customer.id',
    }, 'result column carries link metadata';
    ok $col_by_id{'customer.id'}{hidden}, 'internal link target column is returned as hidden';
    is $link_res->{rows}[0]{'customer.name'}, 'Acme Corp', 'first row has customer name';
    is $link_res->{rows}[0]{'customer.id'}, 1, 'first row carries customer.id for /customers/{{id}}';
    is $link_res->{rows}[1]{'customer.name'}, 'Beta LLC', 'second row has customer name';
    is $link_res->{rows}[1]{'customer.id'}, 2, 'second row carries customer.id for /customers/{{id}}';

    # Nested detail selecting BOTH customer.name (linked) and lines.sku (to-many) also succeeds!
    $t->post_ok('/api/selecto/query' => { 'X-Role' => 'admin' } => json => {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'orders',
        view     => 'detail',
        state    => {
            selected => ['customer.name', 'lines.sku'],
            orderBy  => [{ field => 'source.id', direction => 'asc' }],
        },
        page => { number => 1, size => 10 },
    })->status_is(200);
    my $nested_res = $t->tx->res->json;
    is scalar(@{$nested_res->{rows}}), 4, 'nested detail selecting customer.name + lines.sku returns rows';
    my %nested_cols = map { $_->{id} => $_ } @{$nested_res->{columns}};
    is_deeply $nested_cols{'customer.name'}{link}, {
        urlTemplate => '/customers/{{id}}',
        targetField => 'customer.id',
    }, 'nested detail preserves customer.name link metadata';
    ok $nested_cols{'customer.id'}{hidden}, 'nested detail returns hidden customer.id';
    is $nested_res->{rows}[0]{'customer.id'}, 1, 'nested detail row carries customer.id';

    # 11b. Query using each fixture Config's default_fields returns rows
    for my $domain_id (qw(orders customers orders_rich)) {
        $t->get_ok("/api/selecto/domains/$domain_id" => { 'X-Role' => 'admin' })->status_is(200);
        my $d = $t->tx->res->json;
        $t->post_ok('/api/selecto/query' => { 'X-Role' => 'admin' } => json => {
            schema   => 'selecto.spa.query-request/v1',
            domainId => $domain_id,
            view     => 'detail',
            state    => {
                selected => $d->{defaults}{selected},
                orderBy  => $d->{defaults}{orderBy},
            },
            page => { number => 1, size => 10 },
        })->status_is(200);
        ok scalar(@{$t->tx->res->json->{rows}}) > 0, "default_fields detail query returns rows for $domain_id";
    }

    # 11c. Native Explorer and SPA descriptor expose the exact same links (including when target is redacted!)
    for my $case (
        ['normal (internal customer.id)', $admin_domain, 1],
        ['redacted customer.id',          $redacted_cust_domain, 0],
    ) {
        my ($label, $dom, $expect_customer_link) = @$case;
        my $native_cat = $orders_config->field_catalog($dom);
        my %native_links = map {
            $_->{link} ? (Selecto::Components::Spa::Descriptor->wire_field_id($_->{path}) => $_->{link}{url_template}) : ()
        } @$native_cat;
        my $spa_desc = Selecto::Components::Spa->descriptor($orders_config, $dom);
        my %spa_links = map {
            $_->{link} ? ($_->{id} => $_->{link}{urlTemplate}) : ()
        } @{$spa_desc->{fields}};
        is_deeply \%spa_links, \%native_links, "native Explorer and SPA show the same links ($label)";
        if ($expect_customer_link) {
            is $spa_links{'customer.name'}, '/customers/{{id}}', "customer.name link present ($label)";
        } else {
            ok !exists($spa_links{'customer.name'}), "customer.name link omitted when target is redacted ($label)";
        }
    }

    # 11d. Error messages name the field and distinguish link vs row action requirement
    my $bad_link_desc = Selecto::Components::Spa->descriptor($orders_config, $redacted_cust_domain);
    for my $f (@{$bad_link_desc->{fields}}) {
        if ($f->{id} eq 'customer.name') {
            $f->{link} = { urlTemplate => '/customers/{{id}}', targetField => 'customer.id' };
        }
    }
    my $bad_link_spa = Selecto::API::Spa->new(domains => [{
        descriptor => $bad_link_desc,
        engine     => Selecto::Engine->new(domain => $redacted_cust_domain, adapter => $adapter, scope => { tenant => 7 }),
    }]);
    my $bad_link_resp = $bad_link_spa->request({
        method => 'POST', path => '/api/selecto/query',
        body   => {
            schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
            state  => { selected => ['customer.name'] }, page => { number => 1, size => 5 },
        },
    });
    is $bad_link_resp->{status}, 422, 'redacted link target refused with 422';
    like $bad_link_resp->{json}{error}{message}, qr/Link on 'customer\.name' requires unavailable field 'customer\.id'/,
        'link error names owning field and unavailable target field';

    my $bad_action_desc = Selecto::Components::Spa->descriptor($orders_config, $admin_domain);
    push @{$bad_action_desc->{rowActions}}, {
        id             => 'broken_action',
        name           => 'Broken',
        type           => 'external_link',
        requiredFields => ['source.nonexistent'],
        payload        => { urlTemplate => '/orders/{{id}}' },
    };
    my $bad_action_spa = Selecto::API::Spa->new(domains => [{
        descriptor => $bad_action_desc,
        engine     => Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 }),
    }]);
    my $bad_action_resp = $bad_action_spa->request({
        method => 'POST', path => '/api/selecto/query',
        body   => {
            schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
            state  => { selected => ['source.id'], rowClickAction => 'broken_action' },
            page   => { number => 1, size => 5 },
        },
    });
    is $bad_action_resp->{status}, 422, 'unavailable row-action required field refused with 422';
    like $bad_action_resp->{json}{error}{message}, qr/Row action 'broken_action' requires unavailable field 'source\.nonexistent'/,
        'row action error names action and unavailable field';

    # 11e. To-many fields are marked sortable => false regardless of metadata, never chosen for default orderBy,
    #      and refused in orderBy naming the field
    ok $by_id{'lines.sku'}{relationship} && $by_id{'lines.sku'}{relationship}{cardinality} eq 'many',
        'lines.sku has to-many relationship metadata';
    is $by_id{'lines.sku'}{sortable}, JSON::PP::false,
        'to-many lines.sku is marked sortable: false even when metadata sets sortable: true';
    for my $ord (@{$orders_desc->{defaults}{orderBy} // []}) {
        my $f = $by_id{$ord->{field}};
        ok $f && $f->{sortable} && !(ref($f->{relationship}) eq 'HASH' && ($f->{relationship}{cardinality} // '') eq 'many'),
            "default orderBy field $ord->{field} is sortable and not to-many";
    }

    # Refused by API naming the field
    $t->post_ok('/api/selecto/query' => { 'X-Role' => 'admin' } => json => {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'orders',
        view     => 'detail',
        state    => {
            selected => ['source.id', 'lines.sku'],
            orderBy  => [{ field => 'lines.sku', direction => 'asc' }],
        },
        page => { number => 1, size => 10 },
    })->status_is(422)->json_is('/error/code' => 'invalid_query');
    like $t->tx->res->json->{error}{message}, qr/lines\.sku/, 'to-many orderBy refusal names lines.sku';

    # Even a hand-written descriptor marking lines.sku sortable => true is still refused naming lines.sku
    my $hand_desc = Selecto::Components::Spa->descriptor($orders_config, $admin_domain);
    for my $f (@{$hand_desc->{fields}}) {
        $f->{sortable} = JSON::PP::true if $f->{id} eq 'lines.sku';
    }
    my $hand_spa = Selecto::API::Spa->new(domains => [{
        descriptor => $hand_desc,
        engine     => Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 }),
    }]);
    my $hand_ord = $hand_spa->request({
        method => 'POST', path => '/api/selecto/query',
        body   => {
            schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
            state  => { selected => ['source.id'], orderBy => [{ field => 'lines.sku', direction => 'asc' }] },
            page   => { number => 1, size => 5 },
        },
    });
    is $hand_ord->{status}, 422, 'hand-written sortable:true on to-many field still refused in orderBy';
    like $hand_ord->{json}{error}{message}, qr/lines\.sku/, 'hand-written to-many orderBy refusal names lines.sku';

    # 11f. Every generated descriptor passes BOTH fetchability checks AND the packaged selecto-elements.js validator!
    my @all_descriptors = (
        ['orders (admin)',               $orders_desc,                                                    $admin_domain],
        ['orders (viewer)',              Selecto::Components::Spa->descriptor($orders_config, $viewer_domain), $viewer_domain],
        ['orders (redacted customer.id)', Selecto::Components::Spa->descriptor($orders_config, $redacted_cust_domain), $redacted_cust_domain],
        ['customers',                    Selecto::Components::Spa->descriptor($customers_config, $customers_domain), $customers_domain],
        ['orders_rich',                  Selecto::Components::Spa->descriptor($rich_config, $admin_domain), $admin_domain],
    );

    for my $pair (@all_descriptors) {
        my ($label, $desc, $dom) = @$pair;
        my %pub = map { $_->{id} => $_ } @{$desc->{fields}};
        for my $f (@{$desc->{fields}}) {
            if (ref($f->{link}) eq 'HASH' && defined($f->{link}{targetField})) {
                my $target = $f->{link}{targetField};
                my $sel = Selecto::Components::Spa::Descriptor->domain_selector($target);
                my $resolved = eval { $dom->resolve($sel) };
                my $meta = $resolved ? $dom->field_metadata($sel) : undef;
                ok $resolved && !(ref($meta) eq 'HASH' && ($meta->{hidden} || $meta->{redacted})),
                    "$label: link target $target on $f->{id} is fetchable";
            }
            if (ref($f->{relationship}) eq 'HASH' && ($f->{relationship}{cardinality} // '') eq 'many') {
                is $f->{sortable}, JSON::PP::false, "$label: to-many $f->{id} is marked sortable: false";
            }
        }
        for my $ra (@{$desc->{rowActions} // []}, @{$desc->{detailActions} // []}) {
            for my $req_field (@{$ra->{requiredFields} // []}) {
                ok exists($pub{$req_field}), "$label: row action $ra->{id} requiredField $req_field is fetchable";
            }
        }
    }

    # Validate every generated descriptor + live responses + broken negative case via public/selecto-elements/selecto-elements.js
    my $payload_dir = tempdir(CLEANUP => 1);
    my $payload_file = "$payload_dir/bundle_check.json";
    my $broken_desc = Selecto::Components::Spa->descriptor($orders_config, $admin_domain);
    for my $f (@{$broken_desc->{fields}}) {
        $f->{sortable} = JSON::PP::true if $f->{id} eq 'lines.sku';
    }
    open my $pfh, '>:raw', $payload_file or die "write $payload_file: $!";
    print {$pfh} JSON::PP->new->utf8->encode({
        descriptors => [map { +{ label => $_->[0], descriptor => $_->[1] } } @all_descriptors],
        responses   => [
            { label => 'detail link response',   response => $link_res },
            { label => 'nested detail response', response => $nested_res },
        ],
        broken_to_many => $broken_desc,
    });
    close $pfh;

    my $check_js = <<'END_JS';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [bundlePath, payloadPath] = process.argv.slice(2);
const mod = await import(pathToFileURL(bundlePath).href);
const data = JSON.parse(fs.readFileSync(payloadPath, 'utf8'));
for (const item of data.descriptors) {
  try {
    mod.assertSelectoDomainDescriptor(item.descriptor);
  } catch (err) {
    console.error(`Descriptor failed [${item.label}]: ${err.message}`);
    process.exit(1);
  }
}
for (const item of data.responses) {
  try {
    mod.assertSelectoQueryResponse(item.response);
  } catch (err) {
    console.error(`Response failed [${item.label}]: ${err.message}`);
    process.exit(1);
  }
}
let rejected = false;
try {
  mod.assertSelectoDomainDescriptor(data.broken_to_many);
} catch (err) {
  rejected = /expected false for a to-many field/.test(String(err.message));
}
if (!rejected) {
  console.error('Validator failed to reject broken to-many sortable:true descriptor');
  process.exit(1);
}
console.log(`OK validated ${data.descriptors.length} descriptors and ${data.responses.length} responses`);
END_JS
    my $script_file = "$payload_dir/check.mjs";
    open my $sfh, '>:raw', $script_file or die "write $script_file: $!";
    print {$sfh} $check_js;
    close $sfh;

    my $bundle_path = 'public/selecto-elements/selecto-elements.js';
    my $node_out = `node "$script_file" "$bundle_path" "$payload_file" 2>&1`;
    is $? >> 8, 0, 'all generated descriptors and responses pass selecto-elements.js validator'
        or diag $node_out;
    like $node_out, qr/OK validated 5 descriptors and 2 responses/, 'bundle validator checked every descriptor and response';
};

subtest 'Identifier plain display format on orders fixture and native Explorer parity' => sub {
    require Selecto::Components::Explorer;
    require Selecto::Components::NumberFormat;
    require Selecto::Components::Renderer;

    # Insert an order and customer with id 9040 (>999) so digit grouping would visibly show as 9,040.
    $dbh->do("INSERT INTO customers (id, tenant_id, name, tier) VALUES (9040, 7, 'Nine Thousand Co', 'enterprise')");
    $dbh->do("INSERT INTO orders (id, tenant_id, customer_id, status_code, total_cents, cost_cents, created_at, epoch_ts, urgent)
              VALUES (9040, 7, 9040, 'O', 9040, 4000, '2026-03-15T10:00:00Z', 1773568800, 0)");
    $dbh->do("INSERT INTO order_lines (id, order_id, sku, qty, line_cents) VALUES (9040, 9040, 'SKU-9040', 1234, 9040)");

    my $pub_domain = build_orders_domain(hide_cost => 0, public_customer_id => 1);
    my $pub_desc   = Selecto::Components::Spa->descriptor($orders_config, $pub_domain);
    my %by_id      = map { ($_->{id} => $_) } @{$pub_desc->{fields}};

    is $by_id{'source.id'}{format},          'plain', 'primary key source.id publishes format: plain';
    is $by_id{'source.customer_id'}{format}, 'plain', 'join owner_key source.customer_id publishes format: plain';
    is $by_id{'customer.id'}{format},        'plain', 'public joined customer.id publishes format: plain';
    is $by_id{'lines.id'}{format},           'plain', 'joined schema primary key lines.id publishes format: plain';
    is $by_id{'lines.order_id'}{format},     'plain', 'join related_key lines.order_id publishes format: plain';
    ok !exists($by_id{'source.total_cents'}{format}), 'quantity total_cents keeps default number grouping';
    ok !exists($by_id{'lines.qty'}{format}),          'quantity lines.qty keeps default number grouping';
    ok !exists($by_id{'source.status_code'}{format}), 'string join key status_code does not get plain number format';

    # Metadata opt-in (format => 'plain' and identifier => 1) and opt-out (format => 'number' and identifier => 0)
    my $meta_domain = Selecto::Domain->parse({
        name   => 'RefNumbers',
        source => {
            source_table => 'orders',
            primary_key  => 'id',
            fields       => [qw(id customer_id total_cents cost_cents epoch_ts)],
            columns      => {
                id          => { type => 'integer', format => 'number' },
                customer_id => { type => 'integer', identifier => 0 },
                total_cents => { type => 'integer', format => 'plain' },
                cost_cents  => { type => 'integer', identifier => 1 },
                epoch_ts    => { type => 'integer' },
            },
            associations => {},
        },
    });
    my $meta_cfg = Selecto::Components::Config->new(
        id             => 'ref_numbers',
        title          => 'Ref Numbers',
        path           => '/refs',
        engine_factory => sub { Selecto::Engine->new(domain => $meta_domain, adapter => $adapter) },
    );
    my $meta_desc = Selecto::Components::Spa->descriptor($meta_cfg, $meta_domain);
    my %meta_by_id = map { ($_->{id} => $_) } @{$meta_desc->{fields}};
    is $meta_by_id{'source.total_cents'}{format}, 'plain',  'column metadata format => plain publishes format: plain';
    is $meta_by_id{'source.cost_cents'}{format},  'plain',  'column metadata identifier => 1 publishes format: plain';
    is $meta_by_id{'source.id'}{format},          'number', 'explicit column metadata format => number overrides default PK rule';
    ok !exists($meta_by_id{'source.customer_id'}{format}),  'explicit identifier => 0 opts out of plain format';
    ok !exists($meta_by_id{'source.epoch_ts'}{format}),     'plain integer without metadata keeps default grouping';

    # Run live SPA queries against the public-customer-id orders domain
    my $pub_service = Selecto::Components::Spa->new(secret => 's' x 32);
    my $pub_api = $pub_service->api(
        domains => [{
            id      => 'orders',
            config  => $orders_config,
            resolve => sub ($ctx, $spa) {
                return Selecto::Engine->new(
                    domain  => $pub_domain,
                    adapter => $adapter,
                    scope   => { tenant => 7 },
                );
            },
        }],
    );

    # Detail query with unselected fieldConfigs entry
    my $detail_res = $pub_api->request({
        method => 'POST',
        path   => '/api/selecto/query',
        body   => {
            schema   => 'selecto.spa.query-request/v1',
            domainId => 'orders',
            view     => 'detail',
            state    => {
                selected     => ['source.id', 'source.customer_id', 'customer.id', 'source.total_cents'],
                fieldConfigs => { 'source.cost_cents' => { format => 'plain', alias => 'Unused' } },
                orderBy      => [{ field => 'source.id', direction => 'asc' }],
                groupBy      => [],
                aggregates   => [],
            },
            filters => {
                conjunction => 'and',
                items       => [{ id => 'f9040', field => 'source.id', operator => 'equals', value => 9040 }],
            },
            page => { number => 1, size => 10 },
        },
        context => { tenant_id => 7, actor_id => 'alice' },
    });
    is $detail_res->{status}, 200, 'detail query with unselected fieldConfigs succeeds';
    my %detail_col = map { ($_->{id} => $_) } @{$detail_res->{json}{columns}};
    is $detail_col{'source.id'}{format},          'plain', 'linked source.id column carries format: plain';
    ok ref($detail_col{'source.id'}{link}) eq 'HASH',      'source.id column keeps its object link';
    is $detail_col{'source.customer_id'}{format}, 'plain', 'source.customer_id column carries format: plain';
    is $detail_col{'customer.id'}{format},        'plain', 'joined customer.id column carries format: plain';
    ok !exists($detail_col{'source.total_cents'}{format}), 'total_cents column keeps default grouping';
    is $detail_res->{json}{rows}[0]{'source.id'}, 9040,    'detail row returns id 9040';

    # User column format override wins over field default
    my $override_res = $pub_api->request({
        method => 'POST',
        path   => '/api/selecto/query',
        body   => {
            schema   => 'selecto.spa.query-request/v1',
            domainId => 'orders',
            view     => 'detail',
            state    => {
                selected     => ['source.id'],
                fieldConfigs => { 'source.id' => { format => 'number' } },
                orderBy      => [{ field => 'source.id', direction => 'asc' }],
                groupBy      => [],
                aggregates   => [],
            },
            filters => {
                conjunction => 'and',
                items       => [{ id => 'f9040', field => 'source.id', operator => 'equals', value => 9040 }],
            },
            page => { number => 1, size => 10 },
        },
        context => { tenant_id => 7, actor_id => 'alice' },
    });
    is $override_res->{status}, 200, 'user format override detail query succeeds';
    is $override_res->{json}{columns}[0]{format}, 'number', 'user fieldConfigs format overrides field default plain';

    # Aggregate grouped by customer_id with count(id)
    my $agg_res = $pub_api->request({
        method => 'POST',
        path   => '/api/selecto/query',
        body   => {
            schema   => 'selecto.spa.query-request/v1',
            domainId => 'orders',
            view     => 'aggregate',
            state    => {
                selected   => ['source.id'],
                orderBy    => [],
                groupBy    => ['source.customer_id'],
                rollup     => JSON::PP::true,
                aggregates => [{ field => 'source.id', function => 'count', alias => 'order_count' }],
            },
            filters => {
                conjunction => 'and',
                items       => [{ id => 'f9040', field => 'source.customer_id', operator => 'equals', value => 9040 }],
            },
            page => { number => 1, size => 10 },
        },
        context => { tenant_id => 7, actor_id => 'alice' },
    });
    is $agg_res->{status}, 200, 'aggregate grouped by customer_id succeeds';
    is $agg_res->{json}{columns}[0]{id},     'source.customer_id', 'first aggregate column is customer_id group';
    is $agg_res->{json}{columns}[0]{format}, 'plain',              'customer_id group column carries format: plain';
    is $agg_res->{json}{columns}[1]{id},     'order_count',        'second aggregate column is count measure';
    ok !exists($agg_res->{json}{columns}[1]{format}),              'count of id measure does NOT inherit plain format';

    # Native Explorer rendering on the exact same 9040 order matches SPA plain text
    my $native_engine = Selecto::Engine->new(
        domain  => $pub_domain,
        adapter => $adapter,
        scope   => { tenant => 7 },
    );
    my $native_cfg = Selecto::Components::Config->new(
        id             => 'orders_native',
        title          => 'Orders',
        path           => '/orders',
        default_fields => [qw(id customer_id customer.id)],
        engine_factory => sub { $native_engine },
        measures       => [{ id => 'order_count', label => 'Order Count', field => 'id', aggregate => 'count' }],
    );
    my $native_explorer = Selecto::Components::Explorer->new(config => $native_cfg);
    my $native_detail_model = $native_explorer->model(
        undef,
        {
            q            => 1,
            view         => 'detail',
            field        => ['id', 'customer_id', 'customer.id'],
            filter_field => ['id'],
            filter_op    => ['eq'],
            filter_value => ['9040'],
        },
    );
    my $native_detail_html = Selecto::Components::Renderer->results_fragment($native_detail_model);
    my $native_detail_dom  = Mojo::DOM->new($native_detail_html);
    my @native_detail_cells = map { $_->all_text } $native_detail_dom->find('tbody tr td')->each;
    is_deeply \@native_detail_cells, ['9040', '9040', '9040'],
        'native Explorer shows 9040 (not 9,040) for linked id, customer_id, and customer.id';
    is $native_detail_dom->at('tbody tr td a[href="/orders/9040"]')->all_text, '9040',
        'native Explorer linked order id shows exact text 9040';

    my $native_agg_model = $native_explorer->model(
        undef,
        {
            q            => 1,
            view         => 'aggregate',
            field        => ['id'],
            group        => ['customer_id'],
            measure      => ['order_count'],
            filter_field => ['customer_id'],
            filter_op    => ['eq'],
            filter_value => ['9040'],
        },
    );
    my $native_agg_html = Selecto::Components::Renderer->results_fragment($native_agg_model);
    my $native_agg_dom  = Mojo::DOM->new($native_agg_html);
    my $native_group_node = $native_agg_dom->at('tbody tr.sc-rollup-detail td, tbody tr:not(.sc-rollup-total) td');
    ok $native_group_node, 'native Explorer aggregate rendered a group row'
        or diag "errors: " . JSON::PP::encode_json($native_agg_model->{state}->errors)
            . " runtime: " . ($native_agg_model->{runtime_error} // '')
            . " html: $native_agg_html";
    is(($native_group_node ? $native_group_node->all_text : ''), '9040',
        'native Explorer aggregate group label for customer_id shows 9040');
    is(Selecto::Components::NumberFormat->format({ measure => 1, function => 'count', type => 'integer' }, 1234),
        '1,234', 'native Explorer still groups count measures as 1,234');

    # Validate the new descriptor + responses + unselected fieldConfigs via the synced selecto-elements.js bundle
    my $id_dir  = tempdir(CLEANUP => 1);
    my $id_json = "$id_dir/id_check.json";
    open my $ifh, '>:raw', $id_json or die "write $id_json: $!";
    print {$ifh} JSON::PP->new->utf8->encode({
        descriptor => $pub_desc,
        responses  => [$detail_res->{json}, $override_res->{json}, $agg_res->{json}],
        unselected_request => {
            schema   => 'selecto.spa.query-request/v1',
            domainId => 'orders',
            view     => 'detail',
            state    => {
                selected     => ['source.id'],
                fieldConfigs => { 'source.customer_id' => { format => 'plain' } },
                orderBy      => [],
                groupBy      => [],
                aggregates   => [],
            },
            filters => { conjunction => 'and', items => [] },
            page    => { number => 1, size => 10 },
        },
    });
    close $ifh;

    my $id_mjs = "$id_dir/id_check.mjs";
    open my $mfh, '>:raw', $id_mjs or die "write $id_mjs: $!";
    print {$mfh} <<'END_ID_JS';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const [bundlePath, payloadPath] = process.argv.slice(2);
const mod = await import(pathToFileURL(bundlePath).href);
const data = JSON.parse(fs.readFileSync(payloadPath, 'utf8'));
mod.assertSelectoDomainDescriptor(data.descriptor);
for (const r of data.responses) mod.assertSelectoQueryResponse(r);
console.log('OK id-format bundle check');
END_ID_JS
    close $mfh;

    my $id_out = `node "$id_mjs" "public/selecto-elements/selecto-elements.js" "$id_json" 2>&1`;
    is $? >> 8, 0, 'synced selecto-elements.js accepts descriptor format:plain and unselected fieldConfigs'
        or diag $id_out;
    like $id_out, qr/OK id-format bundle check/, 'bundle id-format validation succeeded';
};

subtest '16: timezone_locked config publishes asOf.timezoneLocked and enforces 422 timezone_locked' => sub {
    my $locked_config = Selecto::Components::Config->new(
        id               => 'orders',
        title            => 'Orders',
        path             => '/explore/orders',
        default_fields   => [qw(id status_code total_cents)],
        as_of_control    => 1,
        default_timezone => 'America/Denver',
        timezone_locked  => 1,
        engine_factory   => sub ($c) {
            Selecto::Engine->new(domain => $admin_domain, adapter => $adapter, scope => { tenant => 7 });
        },
    );

    my $service = Selecto::Components::Spa->new(secret => $secret);
    my $spa = $service->api(domains => [{ config => $locked_config }]);
    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub ($c) { +{ actor_id => 'alice', tenant_id => 7 } });
    my $t = Test::Mojo->new($app);

    $t->get_ok('/api/selecto/domains/orders')->status_is(200);
    is_deeply $t->tx->res->json->{asOf}, {
        enabled         => JSON::PP::true,
        defaultTimezone => 'America/Denver',
        timezoneLocked  => JSON::PP::true,
    }, 'descriptor publishes asOf.timezoneLocked when config timezone_locked is true';

    $t->post_ok('/api/selecto/query' => json => {
        schema       => 'selecto.spa.query-request/v1',
        domainId     => 'orders',
        view         => 'detail',
        state        => { selected => [qw(source.id source.status_code)] },
        page         => { number => 1, size => 10 },
    })->status_is(200);

    $t->post_ok('/api/selecto/query' => json => {
        schema       => 'selecto.spa.query-request/v1',
        domainId     => 'orders',
        view         => 'detail',
        state        => { selected => [qw(source.id source.status_code)] },
        presentation => { timezone => 'America/Denver' },
        page         => { number => 1, size => 10 },
    })->status_is(200);

    $t->post_ok('/api/selecto/query' => json => {
        schema       => 'selecto.spa.query-request/v1',
        domainId     => 'orders',
        view         => 'detail',
        state        => { selected => [qw(source.id source.status_code)] },
        presentation => { timezone => 'UTC' },
        page         => { number => 1, size => 10 },
    })->status_is(422)
      ->json_is('/error/code' => 'timezone_locked')
      ->json_is('/error/details/timezone' => 'America/Denver');

    # Every read of the host holds the zone, not only the first page.
    my %query = (schema => 'selecto.spa.query-request/v1', domainId => 'orders', view => 'detail',
        state => { selected => [qw(source.id source.status_code)] }, page => { number => 1, size => 10 });
    my $in = sub ($zone) { +{ %query, (defined $zone ? (presentation => { timezone => $zone }) : ()) } };
    my %read = (
        'query/count'  => sub ($zone) { $in->($zone) },
        'exports/csv'  => sub ($zone) { $in->($zone) },
        'rows/refresh' => sub ($zone) { +{ schema => 'selecto.spa.row-refresh-request/v1', query => $in->($zone), rowIds => [101] } },
    );
    for my $path (sort keys %read) {
        $t->post_ok("/api/selecto/$path" => json => $read{$path}->('UTC'))->status_is(422)
          ->json_is('/error/code' => 'timezone_locked');
        $t->post_ok("/api/selecto/$path" => json => $read{$path}->($_))->status_is(200) for undef, 'America/Denver';
    }

    # Without a default_timezone the zone is that of the host.
    my $status = sub ($zone, $config, %host) {
        my $api = $service->api(domains => [{ config => Selecto::Components::Config->new(%$locked_config, default_timezone => undef, %$config) }], %host);
        my $r = $api->request({ method => 'POST', path => '/api/selecto/query', body => $in->($zone), context => { actor_id => 'alice', tenant_id => 7 } });
        return $r->{status} == 200 ? 200 : [$r->{status}, @{$r->{json}{error}}{qw(code details)}];
    };
    is $status->(undef, {}), 200, 'no default: a query without a zone';
    is_deeply $status->('UTC', {}), [422, 'timezone_locked', undef], 'no default: a query cannot name one';
    is $status->('America/Denver', {}, default_timezone => 'America/Denver'), 200, 'the default of the host is the locked zone';
    is_deeply $status->('UTC', {}, default_timezone => 'America/Denver'), [422, 'timezone_locked', { timezone => 'America/Denver' }], 'and no other';
    is $status->('UTC', { timezone_locked => 0, default_timezone => 'America/Denver' }), 200, 'an open zone is taken as before';
};

done_testing;
