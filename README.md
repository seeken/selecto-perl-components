# Selecto::Components

Selecto::Components is a [Mojolicious](https://mojolicious.org) plugin that
adds a browser UI for exploring data to your application. It is built on
[Selecto](https://github.com/seeken/selecto-perl), the Perl query library for
governed domains. You describe the tables, columns and relationships users may
reach as a `Selecto::Domain`. A domain is one window onto the database, and an
application usually has several over the same tables, so each page can have a
domain of its own. The plugin then renders pages where users build their own
queries, and every query goes through Selecto's validation and SQL
compilation. The browser never sends SQL.

What you get:

- **Explorer**: a query builder with Detail, Aggregate (including a two-axis
  grid) and Graph views. Users can choose columns, filters, groupings,
  measures, sorting and pagination, and drill down from aggregates to rows.
- **Bounded exports** as CSV, TSV, JSON or Excel, streamed where
  the database adapter supports it.
- **Canned search pages**: author-defined views with promoted facet, range and
  text controls, and no free-form builder.
- **Row actions** (open a link, an iframe dialog or a record editor) and
  **selected-row actions** (host handlers with typed input forms, lookups,
  per-row eligibility and grouped selections).
- **Record editor**: an inline edit dialog for a single row, with optimistic
  concurrency.
- **Saved queries** kept in a store you provide, **dashboard** helpers for
  showing saved views as tiles, and **localization** hooks.
- **API Console** and **Importer** pages for a canonical Selecto HTTP API.

The UI is rendered on the server. [htmx 4](https://htmx.org) WebSockets send
incremental updates, and plain GET/POST forms still work without JavaScript.

This is the 0.6.0 beta release. Expect the interface to change.

The [Perl/PostgreSQL initial stack](docs/canonical-stack.md) runs the native
HTMX explorer, canonical JSON reads and `selecto_spa_vue` on the same trusted
engine factory, with direct API and real browser checks.

## Installation

```sh
cpanm Selecto::Components
```

This installs `Selecto`, `Mojolicious` (9.49 or later) and the other Perl
dependencies. You also need the DBI driver for your database, for example
`DBD::Pg`, `DBD::SQLite` or `DBD::mysql`. See the `Selecto` documentation for
the adapters it supports. Perl 5.34 or later is required.

The browser assets (CSS, JavaScript, and vendored copies of htmx and Chart.js)
are installed into the distribution's share directory. The plugin serves them
itself. There is nothing to build, and pages load nothing from a CDN.

## Quick start

Save this as `app.pl`:

```perl
#!/usr/bin/env perl
use Mojolicious::Lite -signatures;
use DBI;
use Selecto;

# A small SQLite database. A real application would connect to its own database.
my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '',
    {RaiseError => 1, AutoCommit => 1});
$dbh->do('CREATE TABLE categories (id INTEGER PRIMARY KEY, category_name TEXT)');
$dbh->do('CREATE TABLE products (id INTEGER PRIMARY KEY, product_name TEXT,
    category_id INTEGER, unit_price NUMERIC, units_in_stock INTEGER)');
$dbh->do(q{INSERT INTO categories VALUES (1, 'Beverages'), (2, 'Condiments')});
$dbh->do(q{INSERT INTO products VALUES
    (1, 'Chai', 1, 18.00, 39), (2, 'Chang', 1, 19.00, 17),
    (3, 'Aniseed Syrup', 2, 10.00, 13), (4, 'Cajun Seasoning', 2, 22.00, 53)});

# The Selecto domain is the allowlist: only these tables, columns and joins
# can ever be queried from the browser.
my $domain = Selecto::Domain->parse({
    schema_version => 1,
    name => 'Products',
    source => {
        source_table => 'products', primary_key => 'id',
        fields => [qw(id product_name category_id unit_price units_in_stock)],
        columns => {
            id => {type => 'integer'},
            product_name => {type => 'string', label => 'Product'},
            category_id => {type => 'integer'},
            unit_price => {type => 'decimal', label => 'Unit price'},
            units_in_stock => {type => 'integer', label => 'In stock'},
        },
        associations => {
            category => {queryable => 'categories',
                owner_key => 'category_id', related_key => 'id'},
        },
    },
    schemas => {
        categories => {
            source_table => 'categories', primary_key => 'id',
            fields => [qw(id category_name)],
            columns => {id => {type => 'integer'}, category_name => {type => 'string'}},
            associations => {},
        },
    },
    joins => {category => {type => 'inner'}},
}, strict => 1);

my $adapter = Selecto->adapter(sqlite => (dbh => $dbh));

app->secrets(['replace-this-secret']);    # sessions carry the CSRF token

plugin 'Selecto::Components' => {
    explorers => {
        products => {
            title => 'Products',
            engine_factory => sub ($c, $context = {}) {
                Selecto::Engine->new(domain => $domain, adapter => $adapter);
            },
            default_fields => [qw(product_name category.category_name unit_price)],
            default_group  => ['category.category_name'],
            # This demo data is public. A real application checks its users on
            # every WebSocket frame with websocket_context instead (see
            # "Per-request engines and tenant scope").
            websocket_mode => 'public',
        },
    },
};

get '/' => sub ($c) { $c->redirect_to('/explore/products') };

app->start;
```

Run it and open <http://127.0.0.1:3000/explore/products>:

```sh
morbo app.pl                       # development server with reload
perl app.pl daemon                 # or a plain daemon
perl app.pl get /explore/products  # or render one page on the command line
```

The in-memory database and the single `$dbh` are fine for `morbo` and
`daemon`. Under `prefork` or hypnotoad, open database connections per worker,
for example inside `engine_factory`.

Each explorer registers these routes under its `path` (the default path is
`/explore/<id>`):

| Route | Purpose |
| --- | --- |
| `GET <path>` | Full page. Query state lives in the URL; add `?format=csv\|tsv\|json\|xlsx` to export |
| `POST <path>` | No-JavaScript fallback for private URL mode |
| `WS <path>/ws` | htmx 4 WebSocket for incremental updates |
| `GET <path>/count` | The total, when it is fetched later |
| `POST <path>/column-values` | Values to choose pivot columns from |
| `POST <path>/controls` | Lazily loaded view controls (`lazy_view_controls`) |
| `GET/POST <path>/actions/:id…` | Selected-row action forms, submissions and lookups |
| `GET/POST <path>/records/:id/edit` | Record editor |
| `POST <path>/saved-queries[/delete]` | Saved-query store |

## Configuration

The plugin takes `explorers` and/or `pages`, which are hashes keyed by a
lowercase ID, plus some options that apply to the whole plugin:

```perl
plugin 'Selecto::Components' => {
    explorers => \%explorers,                  # query builders, see below
    pages     => \%pages,                      # canned search pages
    websocket_enabled => 0,                    # HTTP only; otherwise set websocket_context
    route_bridge => {routes => $reports, prefix => '/reports'},
    origin_check => \&Selecto::Components::WebSocketPolicy::same_origin,  # the default
    websocket_inactivity_timeout => 3600,      # 30..86400 seconds
    websocket_heartbeat_interval => 30,        # 0 (off) or 15..300 seconds
    websocket_context => \&security_context,   # see "Per-request engines"
    websocket_session_options => {ttl => 30, max_bytes => 2_097_152, max_entries => 8},
    lazy_view_controls => 0,
};
```

Every explorer needs an `engine_factory` that returns a `Selecto::Engine`. It
is called for each request, and this is where your application decides which
domain, database handle and tenant scope apply. The most common explorer
options are:

| Option | Default | Meaning |
| --- | --- | --- |
| `path`, `title` | `/explore/<id>`, humanized ID | Public URL and page heading |
| `query_options` | none | Host-declared string choices carried with query state; see below |
| `results_note_resolver` | none | Escaped results note; JSON metadata and XLSX A1 comment |
| `label_domain` | none | Original page domain for title localization when engines change |
| `views`, `default_view` | all three, `detail` | Any of `detail`, `aggregate`, `graph` |
| `default_fields`, `default_group` | first fields | Initial Detail columns and Aggregate groups |
| `measures` | row count | Curated presets such as `{id, label, aggregate, field}` |
| `query_timeout_seconds` | 15 | Whole seconds from 1 to 600 |
| `default_limit`, `max_limit` | 25, 100 | Page size and its upper bound |
| `export_authorizer`, `max_export_rows` | allow, 10,000 | Who may export, and the finite row cap (integer or per-request callback) |
| `theme_resolver`, `page_shell_resolver` | none | Per-request colors, and host navigation markup |
| `localizer` | none | Translation callback |
| `action_handlers`, `action_authorizer`, … | none | Selected-row actions |
| `saved_query_store` | none | Enables the Saved queries tab |
| `graph_palettes` | built-in palettes | Extra named graph palettes, e.g. `{brand => ['#2563eb', '#f97316']}` |
| `show_sql` | 0 | Query Debug panel. **Never enable this in production** |

A host can offer a per-query backend choice without exposing adapter selection:

```perl
query_options => [{
    name => 'backend', label => 'Query backend',
    choices => [[postgresql => 'PostgreSQL (live)'], [duckdb => 'DuckDB snapshot']],
    default => 'postgresql', control => 'checkbox',
    checkbox_label => 'Use DuckDB snapshot',
    help_link => {href => '/snapshot-status', label => 'snapshot status'},
    offered => sub ($c, $config) { ... },
}],
engine_factory => sub ($c, $request) {
    # Only the host maps declared choices to trusted engines.
    return $request->{query_options}{backend} eq 'duckdb'
        ? snapshot_engine($c, $request->{input}) : live_engine($c);
},
max_export_rows => sub ($c, $config) {
    return $c->stash('selecto_components_query_options')->{backend} eq 'duckdb'
        ? 50_000 : 10_000;
},
results_note_resolver => sub ($c, $config, $model) { ... },
```

`control => 'select'` is the default. A checkbox uses exactly two choices,
with the first as its default. `offered` may also be a boolean; false hides
the control and refuses non-default values. Invalid choices are query errors.
Non-defaults travel through links, saved queries, exports and WebSocket
patches, and partition result caches. Defaults stay out of URLs.

The factory context includes all effective options and a deep copy of raw
request input (or the full effective WebSocket message after its patch).
Changes to the copy do not affect the request or parsed query state. A factory
for an explorer with query options must accept a second argument, e.g.
`sub ($c, $context = {})`. Declared options mean a `($controller, $context)`
call; no declared options mean a `($controller)` call, exactly as before. The
`selecto_components_query_options` stash lasts for the request or message,
including authorization, export-limit, note and cleanup callbacks. Only the
host factory chooses engines; no arbitrary adapter names are accepted.

A results note appears above every result view, in JSON's `meta.results_note`,
and as an XLSX A1 header-cell comment. CSV/TSV omit it to preserve machine
reads. The export resolver sees query metadata before streaming, so it must
not depend on result rows. Explorers with options keep their configured
`title`; set `label_domain` to the original page domain for its localized
title. API Console links carry options in URL parameters; the host Console
integration must propagate them to API requests.

Some settings belong to the domain rather than the explorer. They go under the
domain contract's `components` key: `query_params` (see *Private URL mode*
below), `filter_choices`, `filter_picker_hidden_paths` and
`picker_visible_id_paths`.

The full option reference, with callback signatures and limits, is in
`perldoc Selecto::Components`. Related modules have their own POD, for example
`Selecto::Components::CannedPage`, `Selecto::Components::Actions`,
`Selecto::Components::RecordEditor` and `Selecto::Components::Dashboard`.

## Integrating into an existing application

### Authentication with a route bridge

To mount every route beneath one of your own `under` routes, pass it as
`route_bridge`. Normal Mojolicious dispatch then runs your authentication
before any explorer, action, export or WebSocket request:

```perl
my $reports = app->routes->under('/reports')->to(cb => sub ($c) {
    return 1 if $c->session('user_id');
    $c->render(text => 'Please sign in', status => 401);
    return undef;
});

plugin 'Selecto::Components' => {
    websocket_enabled => 0,
    route_bridge => {routes => $reports, prefix => '/reports'},
    explorers => {
        orders => {
            path => '/reports/orders',
            title => 'Orders',
            engine_factory => \&orders_engine,
        },
    },
};
```

Each explorer `path` must start with the bridge `prefix`.

### Per-request engines and tenant scope

`engine_factory` receives the controller and the optional context described above.
Name the tenant column in the domain's `source.tenant_field`, and in the
`tenant_field` of every joined table that has one. Give the engine the tenant from
trusted server-side state, never from request parameters. It then limits every
data, count, export and drilldown query, and the joined tables too:

```perl
sub orders_engine ($c, $context = {}) {
    # Trusted, server-side tenant: never read it from the request.
    my $tenant_id = $c->session('tenant_id');
    die "Missing tenant\n" unless defined $tenant_id && length $tenant_id;
    return Selecto::Engine->new(domain => $orders_domain, adapter => $adapter,
        scope => {tenant => $tenant_id});
}
```

Mark the tenant column `internal => 1` in the domain, so that it is never offered
as a column or filter. For other limits on rows, build the engine over
`$orders_domain->with_required_predicate(...)`.

A WebSocket stays open far longer than one HTTP request. `websocket_context`
(set for the plugin or per explorer) runs for every message. Return `undef` to close the socket, or return a string
that identifies the security context (tenant, user and policy version). When
that string changes, the connection's cached results are discarded. See
[docs/explorer-sessions.md](docs/explorer-sessions.md).

```perl
websocket_context => sub ($c, $config) {
    # Application functions must consult current server-side identity/policy.
    my $identity = resolve_live_identity($c) // return undef;
    return undef unless may_explore_now($identity, $config->id);
    return join ':', $identity->{tenant}, $identity->{user}, $identity->{policy_revision};
},
```

If you lease database connections per request, release them in
`websocket_message_cleanup => sub ($c, $config) {...}`. It runs after every
WebSocket message.

### Themes and page shells

Explorer pages ship with their own stylesheet. You can brand them per request
and wrap them in your own navigation without loading host CSS into the
component:

```perl
theme_resolver => sub ($c, $config) {
    return {scheme => 'light', primary => '#0B5FFF',
        secondary => '#00A37A', on_primary => '#FFFFFF'};
},
page_shell_resolver => sub ($c, $config, $model) {
    return {
        head_start_html => '<link rel="stylesheet" href="/css/host-nav.css">',
        body_start_html => '<nav class="host-nav"><a href="/">Home</a></nav>',
        body_class => 'with-host-nav',
    };
},
```

Colors must be `#RRGGBB`. The shell's HTML strings are trusted markup, so never
put user input in them. If your page has a fixed toolbar, set
`--sc-sticky-top` on an ancestor of the explorer to the toolbar's height, and
result headers will stick below it.

### Localization

Give the domain a stable `extensions => {i18n => {namespace => 'myapp.orders'}}`
namespace and supply a `localizer`. It receives dictionary keys such as
`myapp.orders.fields.customer.label`, plus a fallback string:

```perl
localizer => sub ($key, $default, $context) {
    return $translations{$key} // $default;
},
```

`Selecto::Components::I18N->terms($domain)` lists every key, which you can
feed to a translation workflow.

### Canned search pages

A page presents fixed views with a few promoted controls, and users cannot edit
its query. Define it under `pages`. The keys that `Selecto::CannedPage` defines
(`domain`, `dataset`, `views`, `controls`, `initial_state`) are passed through
to it:

```perl
plugin 'Selecto::Components' => {
    websocket_enabled => 0,
    pages => {
        product_search => {
            path => '/products', title => 'Product Search',
            domain => $domain,
            engine_factory => sub ($c, $context = {}) { $engine },
            dataset => {query => Selecto::Query->new, entity_key => ['id']},
            views => [
                {id => 'list', kind => 'detail', label => 'Products',
                    query => Selecto::Query->new->select('id', 'name', 'brand', 'price')
                        ->order_by('name')},
                {id => 'by_category', kind => 'aggregate', label => 'By category',
                    query => Selecto::Query->new->select('category',
                        Selecto::Expression->count_distinct('id')->as('items'))
                        ->group_by('category')->order_by('category')},
            ],
            controls => [
                {id => 'brand', kind => 'facet', label => 'Brand', field => 'brand',
                    values => {source => 'dataset', limit => 30, searchable => 1}},
                {id => 'price', kind => 'range', label => 'Price', field => 'price'},
                {id => 'name', kind => 'text', label => 'Name', field => 'name'},
            ],
            record_link => {field => 'id', url_prefix => '/products/view?id='},
            initial_state => {view => 'list', filters => {}},
        },
    },
};
```

To keep a request-specific row scope in every result and facet query, add
`scope_factory => sub ($c, $engine) { $predicate }`. Set
`websocket_enabled => 0` for a page that only uses ordinary GET navigation.
See `Selecto::Components::CannedPage` for `column_layout`.

### Selected-row actions

Declare actions in the domain contract. Then register a handler for each one
on the explorer. An action is offered only when the domain declares it and a
handler is registered. It appears in the column picker as `Action: <label>`.

```perl
# In the domain contract:
actions => {
    mark_shipped => {
        label => 'Mark shipped',
        scope => 'bulk',
        inputs => {
            note => {label => 'Note', type => 'textarea', required => 1, max_length => 200},
        },
        execution => {kind => 'host', operation => 'mark_shipped'},
    },
},

# In the explorer configuration:
action_authorizer => sub ($c, $request) {
    return $c->session('user_id') ? 'enabled' : 'hidden';
},
action_handlers => {
    mark_shipped => sub ($c, $request) {
        # selected_ids are unique and bounded; inputs are validated.
        # Re-check every ID against the current tenant before writing.
        my $count = MyApp::Orders->mark_shipped(
            $c, $request->{selected_ids}, $request->{inputs}{note},
        );
        return {ok => 1, message => "Marked $count orders."};
    },
},
```

Submissions need the session CSRF token that the rendered form carries. The
same explorer can also define `choice_sources`, `lookup_sources`,
co-domain lookups (`co_domain_engines` and `co_domain_scopes`),
`action_eligibility_resolvers`, `action_form_resolvers` and a
`record_editor_handler`. The explorer has no dialog yet for an action whose
domain requires a person's confirmation: such a handler has to show the
engine's review itself and pass `confirmed`, or the action is refused. Row-click actions (`detail_actions`) and record
editors (`editors`) are declared in the domain. See
`Selecto::Components::Actions`, `Selecto::Components::RowActions` and
`Selecto::Components::RecordEditor`.

For fields with a `choice_source`, add
`choice_membership_resolver => \&check_choice` to the explorer settings.
Both the form and the SPA pass this callback to the default save, including
when a custom handler calls `default_save`. The callback receives the core
request. Check its `field` and `value` against the `choice_source` for its
`tenant` and return `Selecto::Domain::Choices->valid('found')` or
`Selecto::Domain::Choices->invalid('not_found')`.
Display lists in `choice_sources` cannot grant a write. The core refuses
the change with `choice_membership_resolver_required` without a callback
or `choice_membership_invalid` for a rejected choice.

### Private URL mode

By default the URL query string holds the query-builder state, so pages can be
refreshed, bookmarked and exported. If filter values are sensitive, turn this
off in the domain:

```perl
my $patients = Selecto::Domain->new(
    name => 'Patients', table => 'patients',
    fields => {id => 'integer', diagnosis => 'string'},
    components => {query_params => 0},
);
```

In private URL mode, state travels only in WebSocket and POST bodies.
Generated URLs stay path-only, and inbound query strings redirect to the bare
path. Pages are sent with `Cache-Control: private, no-store`. Permalinks, query
string exports and the Saved queries tab are unavailable.

### Saved queries, dashboards and the API Console

- `saved_query_store` takes an object with
  `list($c, $config)`, `save($c, $config, {name, url})` and
  `delete($c, $config, {name})`. Optional methods add multiple destinations
  and guarded updates. Your application owns scoping, sharing and
  persistence. See the `saved_query_store` section of
  `perldoc Selecto::Components`.
- `Selecto::Components::Dashboard` turns saved view URLs into tiles, and can
  apply shared filter values to their promoted filters. Get the explorer
  object with `$c->selecto_components_explorer($id)`.
- `Selecto::Components::APIConsole->page(...)` renders the packaged API
  Console for a canonical Selecto HTTP API, and `install_assets($app)` serves
  its files. An explorer's `api_console_resolver` adds an **API** button that
  hands the current Detail or representable Aggregate query to it.

For a complete runnable setup, use the authenticated
[Perl/PostgreSQL stack](docs/canonical-stack.md). Its Explorer **API** button
opens `/api/items/console` with the current query in a URL fragment.
The Console discovers the same session-scoped API, catalog and Explorer
metadata, and sends the page's CSRF token with its queries.

Aggregate handoffs use a `selecto.explorer-query` envelope imported into the
Console's Aggregates profile. Its fingerprint, features revision, public fields
and functions come from the same canonical Explorer host as `/explorer-features`
and `/explorer-query`. The link preserves group order, supported temporal group
formats and numeric/year buckets, measure aliases, filters, segments and
parameters, and the actual
rollup, cube or grouping sets used by the Explorer. Plain grouped queries retain
page limit/offset and measure ordering; grids hand over all their visible cells.
When advertised by the host's matching `supports.*` flag, handoffs also retain
As of (and the native query timezone), the retarget path with root-relative
output fields and root-context filters/segments, and summary pivot options:
column, typed chosen values (including NULL), top-N measure/order, Other,
totals and declared column value order. Partial subtotal pages and measure
ordering use `subtotal_position: "before"`, preserving the native limit/offset;
continued-parent display headers are not data rows. Existing complete aggregate
handoffs keep their envelope unless one of these new members applies.
Missing capabilities and pivot column, group or page-cell budgets disable the
link with a specific title. Data-dependent limits still apply when it runs.
Relative date filters without an explicit As of, unformatted group aliases,
dimension/selected-value row groups, custom row-group value orders,
unsupported group expressions and measure transforms remain disabled. Other
requires chosen values or top-N; empty top-N layouts also remain disabled.
The disabled button's title explains why. Aggregate links require enabled canonical Explorer routes and their host authorization.
Private URL mode continues to omit the API link.

The SPA's Detail handoff is built in its own sibling workspace; this package's
aggregate handoff applies to native GET and WebSocket Explorer rendering.

In your own host, put the Console page behind the same authentication as the
Explorer and set `api_console_resolver` to its absolute same-origin path:

```perl
# Explorer settings, alongside canonical_api_path and its host callbacks:
api_console_resolver => sub ($c, $config, $model) { '/api/orders/v1/console' },

# Register on the host's authenticated route bridge:
$protected->get('/api/orders/v1/console')->to(cb => sub ($c) {
    $c->res->headers->cache_control('no-store, private');
    $c->render(data => Selecto::Components::APIConsole->page(
        base_path => '/api/orders/v1',
        title => 'Orders API Console',
        csrf_token => $c->csrf_token,
    ), format => 'html');
});
```

Load `Selecto::Components::APIConsole` in the host. The Components plugin
already installs its static assets; a standalone host calls `install_assets`.
The Console needs complete authenticated domain publication, so enable
`canonical_publish_domain => 1` only for an audience allowed to see that
contract. The canonical authorizer still checks every API request. Static
`index.html?api=...` cannot supply a cookie host's session CSRF token; use
`page` for this setup. Asset URLs include a generated manifest digest, so
`mise run assets` updates their cache revision with the packaged Console.

Host stylesheets may set the Console's `--sac-accent` (primary colour),
`--sac-teal` (secondary colour), and `--sac-on-accent` (text on the primary
colour). The `theme` option emits these same properties through the
same-origin theme stylesheet. Explorer-owned query history traversal reloads
through the server; host router and hash navigation retain their page state.

## Optional add-ons

Native-template pages (`Selecto::Components::Templates`, the `/templates/:id`
routes, instance stores and the Studio preview host) are provided by the
separate
[Selecto-Components-Templates](https://github.com/seeken/selecto-perl-components-templates)
distribution. It is not yet on CPAN, because it depends on the unpublished
`Selecto::Templates`. The browser code for those pages still ships in this
distribution's bundle, so the add-on needs no assets of its own.

## Security model

- **No SQL from the browser.** Field paths, operators, aggregate functions,
  sort directions, formats and limits come from the domain and closed
  allowlists. Values are bound as parameters. Browser input can never pick
  the adapter or the database.
- **The domain is the boundary.** Identifiers outside the configured
  `Selecto::Domain`, and internal fields, are rejected on every request,
  including forged URLs and WebSocket frames.
- **Scope comes from the host.** Tenant and row scope come from
  `engine_factory` (`Selecto::Engine` scope, or a required predicate) and from
  `scope_factory` on canned pages. Authorization comes from your route
  bridge, `action_authorizer`, `export_authorizer` and `websocket_context`.
- **Actions** must be declared by the domain *and* registered by the host.
  Targets are deduplicated and bounded. Inputs and choices are revalidated
  on the server. Execution is authorized again. POSTs need the session CSRF
  token.
- **WebSockets**: when a handshake carries an `Origin` header, its scheme,
  host and port must match the request. Supply `origin_check` if you run
  behind unusual proxies or serve several origins. Frames are capped at
  128 KiB.
- **Errors**: raw database errors are logged, never rendered. `show_sql`
  renders SQL *with bound parameters*, including tenant IDs. The plugin warns
  at startup if `show_sql` is enabled in `production` mode.

The pages work under a self-contained Content Security Policy:

```text
default-src 'self'; script-src 'self'; style-src 'self';
connect-src 'self' ws: wss:; img-src 'self'; base-uri 'none'; frame-ancestors 'none'
```

## Browser and transport notes

The vendored htmx runtime is exactly `htmx.org@4.0.0`:

| Asset | SHA-256 |
| --- | --- |
| `htmx.min.js` | `e484d9171a9db30a39c8f16e3d709d4137f3211c659f8e6125816635033d593f` |
| `hx-ws.min.js` | `a7c11e4eca05417d6299bb40aaacca01572e44605389fc4d5ef12be408a4d03b` |

The UI uses htmx 4's `hx-ws:connect`/`hx-ws:send` and the `htmx:ws:*` events.
Server messages carry `content`, `target` and `swap`, and application metadata
travels under `selecto`. This is not the htmx 2 `ws-connect` protocol. Edits
are staged locally until the user presses **Run query**. The same form works as
an ordinary GET (or a POST, in private URL mode) without JavaScript. The
WebSocket is only a faster transport for the same state, and the server keeps
no query-builder state that the URL (or the POST body) does not also carry.
Charts use a vendored Chart.js 4.5.1.

## Example application

[`examples/northwind.pl`](examples/northwind.pl) runs two explorers and a
canned page over a real PostgreSQL Northwind database. It needs the separate
`selecto-perl-northwind` fixture checked out next to this repository:

```sh
cd ../selecto-perl-northwind
export DATABASE_URL='postgres://localhost/selecto_perl_northwind'
mise run setup
cd ../selecto-perl-components
mise run server        # http://127.0.0.1:4128/explore/products and /pages/products
```

## Development

```sh
cpanm --installdeps .
script/with-local-sibling prove -lr t
mise run verify        # asset checks, Playwright browser tests, prove and make test
```

`script/with-local-sibling` uses the checkout of `selecto-perl` in
`../selecto-perl`. Set `SELECTO_LIVE_SELECTO_PERL=/path/to/selecto-perl` to use
another checkout, or `SELECTO_ECOSYSTEM_USE_LOCAL=0` to use the installed
`Selecto`. The browser sources live in `src/browser/`. `npm run build`
produces `public/selecto-components/selecto-components.js`, and
`mise run assets` resyncs the shared CSS, htmx and API Console assets from the
sibling `selecto-api-console` workspace.

## License

Copyright (c) 2026 Chris Rohlfs. This is free software, licensed under the
Artistic License 2.0 (GPL Compatible). See [LICENSE](LICENSE).

The vendored browser assets have their own licenses (htmx: 0BSD, Chart.js:
MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

### Security boundary configuration

WebSockets default to `websocket_mode => 'protected'`. Registration requires a
`websocket_context` callback which checks **live** authentication and permission
on every frame, returning an opaque principal/tenant/policy namespace or `undef`
to deny access. Both Explorer and canned pages close denied frames with 1008
before resolving their engine. Existing applications must add this callback,
explicitly opt genuinely public datasets into `websocket_mode => 'public'`, or
set `websocket_enabled => 0` for HTTP only. A route bridge authenticates the
upgrade but does not replace the live callback. See [Explorer sessions](docs/explorer-sessions.md).

Both draft stores default to 10 drafts / 655,360 payload bytes per owner, 1,000
drafts / 16 MiB total, 65,536 bytes per serialized draft including metadata, and
100 successful creations per minute across the store. Idle expiry is 30 minutes
and maximum lifetime is two hours. Constructor options are positive finite
integers. The memory store is per process. SQLite shares atomic quota accounting
across workers, preserves borrowed transactions, and migrates legacy rows once
at store initialization to indexed owner/expiry metadata and byte counters.
Back up the database before upgrading; initialize the migration before serving
traffic. Normal operations do not decode unrelated payloads. All workers sharing
a database must use the same quota settings.

Exports default to 10,000 rows, 16 MiB output, 30 seconds, 32 MiB temporary disk,
four concurrent exports, and two per actor. Configure `max_export_rows`,
`max_export_bytes`, `max_export_seconds`, `max_export_temp_bytes`,
`max_concurrent_exports`, `max_actor_exports`, and a stable `export_actor` callback
on trusted Config objects. Missing actors share one conservative bucket. Leases
use a private `export_lock_dir` shared by workers on one host; multiple hosts
need separate finite deployment quotas. Use consistent settings for a shared
lease directory. XLSX reserves XML and ZIP space conservatively before writing,
so its temporary limit can be reached before its row/output limits.

Exports require an adapter advertising both bounded result streaming and a
real database query deadline. Initially PostgreSQL server cursors and SQLite
are supported. Other adapters and aggregate-grid exports return a controlled
422; run those through a separately bounded host job. `model(..., {all_rows=>1})`
is refused; use `stream_export` or `xlsx_file_export`. There is no unbounded
fallback. A budget failure before transmission returns 422; a failure after
transmission interrupts the download, which clients must treat as incomplete.
Timeouts, errors and disconnects close streams and release leases and temp files.
The SQL row cap may produce a subset of matching rows, as the export UI states.
JSON exports retain `scope: "all"` for compatibility and expose `row_limit`;
`row_count` and `total_count` both count exported rows, not all database matches.

`limits => Selecto::Limits->new(...)` sets trusted query-state budgets: 128 KiB
state, 100 detail columns, 100 membership values of at most 4 KiB each, 64 KiB
combined parameter bytes, 100 bucket ranges / 16 KiB bucket input, 15 numeric
digits, 256 generated selections, 1,000 generated parameters, and 10,000
expression nodes. Expansion is checked again before execution. Request fields
cannot increase these ceilings. Duplicate action IDs are normalized before
host authorization and row-specific form resolution. Choice-only membership
filters require every value, including an empty string, to be explicitly listed.

Explorer history stores query URLs only. Results and form HTML are never
stored in sessionStorage or restored from historical snapshots. Shareable
Explorer-owned query transitions and persisted bfcache restoration requery
under current authorization. All Explorer/canned result documents use
`Cache-Control: private, no-store` and `Vary: Cookie, Authorization`.
Ordinary Back navigation keeps checked rows and unsubmitted edits wherever the
browser restores them; non-persisted pagehide preserves the DOM. Persisted
pagehide clears retained surfaces and canned dialogs before bfcache freezing;
persisted pageshow reloads because authorization may have changed.
Hosts changing login, tenant or permissions without full navigation must dispatch
`selecto:context-changed` on `window`; this clears and reloads the surface.
Private saved-query store/delete are unavailable, and retained saved-query links
redirect to the bare route without consulting storage.

Record-editor hosts must configure `record_editor_context => sub ($c, $engine) {
return {actor => $trusted_actor, policy => $policy_epoch, source => $source_id};
}` using trusted request identities. Missing context returns a clear 500
and logs an error naming `record_editor_context`; invalid context refuses forms. Signatures bind all three identities and the explorer ID/path; saves
recheck current scoped visibility before the optional callback. Host mutation
callbacks still enforce atomic business rules and concurrency in their transaction.

Action form, choice and lookup data are resolved only after the submitted IDs
pass current governed visibility, SQL `eligibility_field` and any host eligibility
resolver. Missing, forged and ineligible targets are refused; lookup requests must
carry selected IDs (`Actions->find` requires `{ids => [...]}`; lookups without
`selected_id` return 404). Eligibility resolvers receive `display`, `preview`,
`lookup` and `execute` phases and may run repeatedly per request. They must be
read-only and safe to repeat. The same checks run again before execution.
Admission queries are chunked to the core membership limit; database/admission
exceptions return 500 and log at error, while absent/ineligible rows are refused.

Component POST receive admission runs before form parsing, including chunked
bodies. `limits.max_state_bytes` (at most the default 128 KiB receive ceiling)
and `limits.max_generated_parameters` (at most 1,000 raw form occurrences or
multipart parts) may be tightened per Explorer/canned page. Action POSTs add
`max_action_rows` (default 1,000) to the occurrence cap so the full selection plus
CSRF, return path and input fields fit. Query bytes/occurrences count toward the
same request budget. Accepted content types are `application/x-www-form-urlencoded`,
`multipart/form-data` and `application/json`; file parts, nested multipart,
compressed bodies, missing and other content types return 415. Excess bytes or
occurrences return 413 before parsing the excess chunk. Component routes alone
receive this policy; host routes below the same path are unaffected. Ordinary
form bodies and JSON retain later semantic admission as well.

Exports require adapter transfer guards: SQL suppresses over-wide cells and
returns a refusal sentinel before driver buffering. Batch size is calculated
from admitted column count, cell width and transfer budget (at most 100 rows).
CSV/TSV/JSON and XLSX use the same guarded stream; existing row/output/deadline,
lease and temporary-file limits remain active. This bounds application transfer,
not arbitrary database execution-plan memory.

### Bounded responses and cache migration

The guarded ordinary-result profile requires PostgreSQL 12+ or SQLite 3.35+
for materialized query projections. Older servers fail closed.

Ordinary Explorer and canned-page queries require an adapter with bounded
streaming, database deadlines, and a server-side result transfer guard. Native
PostgreSQL (12+) and SQLite (3.35+) implement scalar result transfer guards. Nested UI
collections currently require PostgreSQL with a declared child primary key:
queries fetch at most the configured child limit plus one, and refuse an
oversized collection instead of presenting an incomplete collection as complete.
SQLite nested UI requests and other unproven adapter capabilities fail before
execution. Trusted core callers can continue to select their own execution
policy; the Components HTTP/WebSocket paths always request the bounded profile.

`Selecto::Limits` controls raw cell bytes (`max_result_cell_bytes`, default
65,536), cumulative response bytes, response nodes/depth, cells, and child counts.
The engine's tighter limits win. Rendering and cache admission check structure
before decoding/encoding and reserve escaping overhead before concatenation;
final HTTP/WebSocket representations must fit the response ceiling. Query
execution has a database deadline as well. These controls bound transfer and
application materialization; they do not assert a universal database query-plan
memory limit.

Cross-request result caches need a trusted namespace. Configure a callback:

```perl
result_cache_namespace => sub ($c, $config) {
    # Values come from authenticated host state, never query parameters.
    return join ':', $source_id, $tenant_id, $principal_policy_id, $policy_epoch;
},
```

Include the physical data source and every authority dimension absent from
SQL parameters (for example database RLS/session state). The key also includes
the current domain fingerprint. Hosts calling `Explorer->model` with a cache
may instead pass a trusted `cache_namespace` option. Missing namespaces are
refused for explicitly supplied caches; WebSocket result reuse is disabled
unless the host configures the callback, and the current live socket scope is
included in that cache key. A fixed public namespace is appropriate only for
one deliberately public source and policy. Namespace changes isolate concurrent
requests without changing a shared cache object's mutable scope.

`max_export_seconds` covers preparation and asynchronous delivery. A monotonic
deadline timer releases leases and files even when a client stops reading;
driver-side deadlines remain responsible for synchronous database work.

`show_sql` remains off by default and is a trusted host debug choice. Normal UI
responses do not include generated SQL. Debug copy emits JSON
with parameterized `sql` and a separate `parameters` array; it never synthesizes
an executable statement from user values. Treat the debug panel and its copied
diagnostics as sensitive because bound values may contain tenant or filter data.

### Measure number display

Explorer tables use en-US separators. Counts and integer sums/min/max use
whole numbers, currency uses two decimals, percentages use one decimal and
`%`, and other numeric measures use up to two decimals. Optional decimals
are padded consistently across a displayed measure, including its totals.
A source column can override precision with `display => {decimals => 0}`
(0 through 15). Groups and Detail cells retain their existing display.
Hover a formatted measure for the exact value. CSV retains raw values;
XLSX retains numeric values with display formats. Whole-scale percentages
use a literal percent sign in XLSX so their numeric value stays unchanged;
fraction-scale percentages use Excel's percentage format.

Bucket rows in summaries, pivots and graphs follow their declared ranges;
stepped buckets follow their numeric lower bounds. Ordering is done before
paging. An explicit measure sort (`order=measure:total_price&direction=desc`)
takes precedence; a curated measure ID that does not name a source field
also works without the `measure:` prefix.

### Graph categories and horizontal bars

In Graph, `limit` (the Points menu) caps the number of axis categories after
query ordering, rather than the number of breakout cells. For example,
`view=graph&chart_type=horizontal_bar&limit=15&order=measure:revenue&direction=desc`
shows the first 15 categories by descending revenue. Without a measure order,
the existing group order applies. The chart reports “Top 15 of 146 categories”
(or “Showing 15 of 15 categories”); no remainder/Other category is added by this
limit. Each selected category keeps all its breakout series and original
key-based drilldowns. Permalinks and saved state retain `limit`.

Explicit positive graph limits can be as small as 1. The existing default is
`min(500, max_limit)`, and `max_limit` still bounds the requested limit.
Category counting reads the ordered aggregate result through the existing
bounded executor (`max_grid_result_cells` and engine response budgets); a
result exceeding that bound is rejected instead of showing a partial total.

Horizontal bars put measure axes below/above the chart, retaining unit
formatting and compatible stack groups. They allow 22px per category plus
100px for chart furniture, with the existing chart height as the minimum.
The viewport grows to 900px, then scrolls while every category keeps its tick.
Axis names longer than 36 characters use an ellipsis; tooltip titles retain
the full name. Vertical bars and lines rotate category labels before skipping.

### Host-declared ratio measures

Declare `ratio_measures` in the strict domain document:

```perl
ratio_measures => {
    billed_per_piece => {
        label => 'Billed per piece',
        numerator => {field => 'total_billed', function => 'sum'},
        denominator => {field => 'piece_count', function => 'sum'},
        unit => {kind => 'currency', code => 'USD'},
    },
},
```

These appear beside field measures with no function selector. Every cell,
subtotal and total evaluates `sum(n) / nullif(sum(d), 0)` with decimal
division; zero denominators return NULL. The same expression drives graphs,
sorting, Top N columns and exports. Currency displays two decimal places;
CSV and XLSX preserve raw ratios and XLSX carries the number format. Without
`unit`, metadata derives a ratio of the numerator's unit per denominator's
unit. Only host-declared ratios of sums over public numeric fields at the
owner grain (including to-one paths) are accepted. Select a ratio by its ID,
for example `measure=revenue_per_unit`; its canonical function state is
`measure_function=ratio_of_sums`. Ratios cannot be authored by the browser.

Governed saved-view stores and the public check/explain API are documented in
[docs/saved-views.md](docs/saved-views.md). Existing host stores remain supported.

## Read-only domain catalog

`Selecto::Components::DomainCatalog` mounts a catalog behind the host's own
access control. It registers GET only, uses the packaged Explorer theme and
browser bundle, and runs no database queries. Core reports perform static
admission; they do not establish database permissions or runtime success.
Catalog documents can include private declarations, so authenticate and
authorize viewers before resolving their scope-specific catalog.

```perl
use Selecto::Domain;
use Selecto::DomainCatalog;
use Selecto::DomainCatalog::Source::Code;
use Selecto::Components::DomainCatalog;

# $app is the host application. This example assumes its session was already
# authenticated and its catalog_viewer flag was set by trusted host code.
my $private = $app->routes->under('/admin')->to(cb => sub {
    my ($c) = @_;
    return 1 if $c->session('catalog_viewer');
    $c->render(text => 'Forbidden', status => 403);
    return undef;
});
my $catalog = Selecto::DomainCatalog->new(
    adapter => 'sqlite',
    sources => [Selecto::DomainCatalog::Source::Code->new(
        label => 'Orders registry',
        domains => {orders => sub {
            Selecto::Domain->new(name => 'Orders', table => 'orders',
                fields => {id => 'integer', state => 'string'});
        }},
    )],
);
Selecto::Components::DomainCatalog->mount($app,
    routes => $private,
    path => '/domains',                 # public URL: /admin/domains
    title => 'Domain catalog',
    catalog => $catalog,                # already scoped to this audience
    theme_resolver => sub {
        my ($c, $component) = @_;
        return {scheme => 'light', primary => '#2563EB'};
    },
    domain_links_resolver => sub {
        my ($c, $entry) = @_;
        # Host paths are examples, supplied entirely by this callback.
        return [{label => 'Explorer', kind => 'explorer', href => '/orders'},
            {label => 'Privileges', kind => 'privileges', href => '/access'}];
    },
    domain_columns_resolver => sub {
        my ($c) = @_;
        return [{id => 'mcp', label => 'MCP', value => sub {
            my ($c, $entry) = @_;
            return 'Published / 3 fields left out';
        }}];
    },
    baselines_resolver => sub {
        my ($c, $entry) = @_;
        # Supply retained fingerprints or earlier contract hashes here:
        # [{id => 'previous', label => 'Previous', against => $earlier}]
        return [];
    },
);
```

For request-specific scope, replace `catalog` with
`catalog_resolver => sub { my ($c) = @_; return $scoped_catalog }`. It runs
after the authentication bridge. A shared catalog must already have the
correct scope for every viewer using it.

The mount provides `/admin/domains` and `/admin/domains?domain=orders` in the
example above. List parameters are `q`, `source` (`code`, `file`, `store`) and
`status` (`ok`, `warning`, `refused`, `changed`). Status also matches a changed
entry's underlying validation status. The list uses full reports, so host
warnings and refusals appear, rather than only parse status. There are no
write routes, query execution controls, or client-selected adapters.

The detail page displays current identity/source and check paths, then the
served contract's fields (including hidden/internal/redacted markings and
association paths), associations, joins, actions, write declarations, segments
and authorization surface. A changed pin keeps its canonical served document
separate from the current report and structural diff. Refused or unavailable
contracts retain their report without a JSON panel. The core catalog does not
enumerate history: `baselines_resolver` supplies named choices and viewers can
enter an already retained fingerprint in `against`. Unknown comparisons return
400; unknown domain IDs return 404. An omitted comparison uses the pin's diff.

All link labels, column labels/values and baseline labels are untrusted text.
Links follow `Config::header_link_list`: absolute same-origin paths only;
`javascript:`, external schemes, backslashes and protocol-relative URLs refuse
rendering. Link kinds can include `explorer`, `api`, `console`, `openapi` and
`privileges`. Column definitions use unique lowercase `id`, text `label`, and
`value($c, $entry)` returning text or undef; HTML values are never accepted.
Baseline definitions use unique lowercase `id`, text `label`, and `against`
(an earlier contract hash or a fingerprint accepted by the core catalog).

`localizer` uses the Explorer dictionary callback signature
`($key, $default, $context)`. Terms use `catalog.*` semantics in the domain's
`extensions.i18n.namespace`; provide `label_domain` for list-page terms. Field
labels and descriptions reuse `fields.<path>.label` and
`fields.<path>.description` semantics. The
JSON panel preserves canonical contract bytes as text and its copy button
uses the clipboard API, with a selectable JSON fallback. GET navigation and
filters work without JavaScript. Tables scroll inside focusable regions at
phone width; the page itself does not scroll horizontally. Host theme colours
use the existing same-origin stylesheet and all assets are packaged locally.

## SPA wire

See [SPA wire host](docs/spa-wire.md) for the complete JSON wire, runnable in-memory example, CORS settings and verification commands.

An Explorer can set trusted `clock` (ISO instant or controller callback) and
`default_timezone` options. The default zone otherwise comes from the read
connection; SQLite uses UTC. `canonical_explorer` can override these same
options for the API Console publication. Read tokens such as `yesterday`
remain symbolic in saved URLs and API handoffs. Native bucket labels and
queries use the same effective date. API results echo `meta.timezone`.
