# SPA wire host

`Selecto::Components::Spa` mounts the `selecto.spa.*/v1` JSON boundary over
`Selecto::API::Spa`. It reuses native Components actions, governed saved-query
stores, record editors and native `Selecto::CannedPage` plans. The distribution
also ships the self-contained Selecto Web Components bundle at
`public/selecto-elements/selecto-elements.js` (`<selecto-explorer>`,
`<selecto-dashboard>`, `<selecto-canned-page>`), served via
`Selecto::Components::Spa->install_assets($app)` with no Node.js runtime or
build step required in host apps.

## Synthetic loopback example

From this repository:

```sh
export SDKROOT=/Library/Developer/CommandLineTools/SDKs/MacOSX26.5.sdk
export MISE_ACTIVATE_AGGRESSIVE=1
SELECTO_SPA_CORS_ORIGINS=http://127.0.0.1:4272 \
  script/with-local-sibling mise exec -- perl examples/spa-wire.pl \
  daemon -l http://127.0.0.1:4273
```

The default backend is SQLite `:memory:`. Every restart creates fresh synthetic
products and saved views. The example has a fixed synthetic actor and trusted
numeric tenant; it is a local test host. The core remains HTTP-neutral.

For RAM PostgreSQL, start the explicitly owned disposable instance:

```sh
PERF_RAMDB_VOLUME=SelectoSpaPerlRAM \
  "$SELECTO_RAMDB_BIN" \
  start --size 1g --port 55512
SELECTO_SPA_BACKEND=postgresql \
SELECTO_SPA_CORS_ORIGINS=http://127.0.0.1:4272 \
  script/with-local-sibling mise exec -- perl examples/spa-wire.pl \
  daemon -l http://127.0.0.1:4273
```

The example accepts only the explicit disposable PostgreSQL ports 55512 and
55515 (`SELECTO_SPA_PG_PORT`) and requires the server's
RAM marker. It uses only connection-local temporary PostgreSQL tables. SQLite
uses ordinary tables inside its in-memory database so native mutation-effect
proof can inspect them. Stop the host and then `perf-ramdb stop` with the same
`PERF_RAMDB_VOLUME` at completion.

`SELECTO_SPA_BASE_PATH` defaults to `/api/selecto`. Set
`SELECTO_SPA_CORS_ORIGINS` to a comma-separated exact-origin allowlist;
`SELECTO_SPA_CREDENTIALS=1` adds credential support. Unknown origins are refused,
including through a development proxy. Origins must be explicit HTTP(S) origins
without a path, wildcard, `null`, or userinfo. POST bodies require
`Content-Type: application/json`; malformed JSON returns 400. Configure the Vue clone with:

```sh
VITE_SELECTO_API_MODE=spa VITE_SELECTO_API_BASE_URL=/api/selecto \
VITE_SELECTO_API_PROXY_TARGET=http://127.0.0.1:4273 \
  npm run dev -- --host 127.0.0.1 --port 4272
```

## Host integration

Create a service with `secret => $random_secret` (at least 32 bytes), then call
`$service->api(domains => [...])`. Each domain entry can supply a static
`{descriptor, domain, engine, config}`, a per-request governed resolver
`{id, resolve => sub ($ctx, $spa) { ... }, config => $config}`, an engine
factory whose returned engine's domain is taken per request, or simply
`{config => $config}` (which resolves the governed engine per request, derives
the descriptor via `Selecto::Components::Spa->descriptor($config, $domain, $c)`,
and derives request limits from `Config`).

`$service->mount($app, $api, csrf => 'mojolicious', authorize => sub ($c, $domain_id, $op) { ... }, context => sub ($c) { ... }, cors_origins => [...])`
installs thin Mojolicious routes:

- **`csrf => 'mojolicious'`** checks the `X-CSRF-Token` request header via
  Mojolicious's `$c->validation->input({csrf_token => $token})->csrf_protect`
  on every non-GET/HEAD/OPTIONS request before `context` runs. On Mojolicious
  9.49+, `$c->csrf_token` returns a freshly masked token on every call, so
  never compare `$c->req->headers->header('X-CSRF-Token')` directly against
  `$c->csrf_token` with `secure_compare`.
- **`authorize => sub ($c, $domain_id, $operation)`** runs after the domain is
  known and before any engine is built. `$operation` is one of `read`, `export`,
  `saved_view_write`, `action`, `record_edit`, or `page`. `GET /domains` lists
  only domains allowed for `read`; refusals return `403 forbidden` with no
  domain details. Native `Config` hooks (`export_authorizer`,
  `action_authorizer`, saved-query store rules) still apply on top.
- **Trusted `context`** must include `actor_id`, `tenant_id`, and any host
  engine-factory context. Never derive trusted actor or tenant from a JSON
  request body.
- **`show_sql => sub ($c, $domain_id, $config)`** authorizes returning compiled
  SQL, bound params, row counts, and timings in `response.debug` and advertising
  the `debug_sql` capability on the descriptor. When omitted, `Config->show_sql`
  or per-domain `show_sql_authorizer` applies.
- **`websocket => 1`** registers a same-origin authenticated WebSocket endpoint
  at `GET <base>/ws` (override origin policy with `origin_check => sub ($c)`),
  advertises `live_updates` and `artifacts.websocket` on descriptors, and lets
  the host broadcast invalidations via `$service->notify_invalidation($domain_id, %meta)`.
  `<selecto-explorer>` auto-connects and refreshes active results when a
  matching domain invalidation arrives.
- **Native `Config` parity settings** automatically derived into the descriptor
  and enforced by the wire host include `as_of_control` / `default_as_of` /
  `default_timezone` (`asOf`), `timezone_locked` (`asOf.timezoneLocked`,
  refusing another `presentation.timezone` with `422 timezone_locked` in a
  query, count, export and row refresh), `graph_palettes` (`graphPalettes` +
  `state.graph.palette`), `defer_count` (`defer_count` feature +
  `POST <base>/query/count`), and `max_grid_cells` / `max_grid_columns` /
  `max_grid_result_cells` (`gridLimits`, refusing overflows with `422 grid_limit_exceeded`).
- **Identifier display formatting (`format: "plain"`):**
  `Selecto::Components::Spa::Descriptor` automatically publishes `format: "plain"`
  on numeric (`integer`, `decimal`, `float`) fields that the domain marks as
  identifiers so ids, foreign keys, and reference numbers render without digit
  grouping (matching the native Explorer, e.g. `9040` instead of `9,040`) across
  detail cells, linked cells, aggregate group labels, and record modals:
  - primary keys (root `primary_key` and joined schema `primary_key` / `target_primary_key`),
  - association/join keys (`owner_key`, `related_key`, `dimension_key`, and scope keys),
  - columns with explicit column metadata `format => 'plain'` (the recommended
    canonical form for non-key reference numbers) or `identifier => 1` (also
    supported as a semantic alias).
  To opt a key column back into localized digit grouping, set `format => 'number'`
  or `identifier => 0` in column metadata. Aggregate measures (`count`, `sum`,
  etc.) never inherit `format: "plain"`, including a count of ids, and a user's
  own column format (`state.fieldConfigs[field].format`) always takes precedence
  over the field default.

### Native URLs, saved views, and link builders (including `selecto-perl-mcp`)

`Selecto::Components::Spa::UrlState` translates strictly in both directions
between native Explorer query-string URLs and SPA query state (`native_to_spa`
and `spa_to_native`), refusing any unsupported field or parameter rather than
dropping it silently:

- Native URL-format saved-view sources in `SavedQueryStore::Domains` are
  automatically presented read-only to `<selecto-explorer>` through
  `native_to_spa`; writes remain in each source's own format.
- `Selecto::Components::Spa->elements_page(config => $config, controller => $c, ...)`
  automatically detects native Explorer query parameters on `$c` (or an explicit
  `native_url => $url`), translates them to `initial-state`, and applies
  `theme_resolver`, `page_shell_resolver`, `header_links_resolver`, and
  `api_console_resolver`.
- `Selecto::Components::Spa->native_url($config, $domain, $spa_state)` returns
  the matching native Explorer URL for a component state.
- Link builders that emit native Explorer URLs (such as `selecto-perl-mcp`'s
  `build_explorer_url`) can point directly at a route rendered with
  `elements_page(config => $config, controller => $c, ...)` without changing
  their URL generator: the page helper translates incoming native parameters
  into `<selecto-explorer initial-state="...">` on the server before rendering.

### Prefixed asset serving

When a reverse proxy forwards only specific path prefixes to your app, call
`Selecto::Components::Spa->install_assets($app, prefix => '/my-app')` and pass
the same `prefix => '/my-app'` to `elements_script_tag` / `elements_page`. This
registers scoped routes for `/my-app/selecto-elements/selecto-elements.js` and
`manifest.json` without exposing the rest of `public/` at the root. Both the
root and prefixed asset handlers serve the pre-compressed
`selecto-elements.js.gz` sidecar with `Content-Encoding: gzip` and
`Vary: Accept-Encoding` whenever the client accepts `gzip` (and fall back to
uncompressed `selecto-elements.js` otherwise).

### Multi-worker deployment, receipt stores, and signing secrets

Action preview tokens and record-editor original-snapshot tokens are HMAC-signed
with `secret`. In multi-worker or multi-process deployments:

1. **Shared persistent secret:** Load `secret` (at least 32 random bytes) from
   your host's secret manager or environment variable so every worker verifies
   tokens issued by any other worker and across restarts. Pass
   `require_persistent_secret => 1` (with `secret_source => 'random'` when a
   fallback dev secret is generated) to refuse startup if an ephemeral random
   secret would be used.
2. **Secret rotation:** Rotate during a maintenance window or accept that
   in-flight preview/editor tokens (which expire after `token_max_age`, default
   1 hour) must be re-previewed after workers switch to the new key.
3. **Shared receipt store:** Pass `receipt_store => Selecto::Components::Spa::ReceiptStore::Engine->new(engine => sub { $receipts_engine }, fields => { ... })`
   backed by a host-supplied table and `Selecto::Domain` (the store never runs
   DDL) so action idempotency receipts are coordinated across all workers.

Core descriptors advertise thirteen implemented increments; the bridge adds
localization, pages and, when configured, saved-view v2, action presentation,
lookups, editors, query options, deferred counts and live updates. The complete
example advertises twenty in reference order. Workflow routes without configured
providers fail closed.

Routes: `GET /domains`, `GET /domains/:id`, `POST /query`,
`POST /exports/:format`, `GET /saved-views/targets`, `GET /saved-views`,
`POST /saved-views`, `DELETE /saved-views/:id`,
`POST /actions/:id/preview`, `POST /actions/:id/apply`,
`GET /actions/:id/lookups/:input`, `GET /pages`, `GET /pages/:id`,
`POST /pages/:id/query`, `GET /records/:id/editor`,
`POST /records/:id/editor`, and `POST /rows/refresh`.

Saved-view sources use `SavedQueryStore::Domains` with `format => 'spa'`, a
`state` field mapping, an `explorer_filter`, and a `state_validator` that invokes
the core SPA validation/query path. Native URL sources retain their existing
format. Keep these source configurations separate. Update and delete verify the
stored state domain. A v1 save without `operation` upserts a writable same-name
view at its target; a v1 delete may omit `revision`. The bridge converts native
revision envelopes and row identities into opaque SHA-256 wire revisions; writes still submit the
exact native revision to the governed store. Sources own actor/tenant scope,
destinations, grants and conflict handling. State is revalidated before storage.

Actions reuse native input, target, group and phase authorization. The bridge
rechecks selected-row visibility and eligibility on every phase. Apply requires
a signed, expiring preview bound to domain fingerprint, action, selection,
inputs, groups, actor and tenant. Existing native handlers must retain their
governed engine write path. Handlers execute inside an engine transaction;
invalid results roll back. Idempotency receipts are process-local, bounded to
1,000 entries and retained for token lifetime. Failed transactions release their
reservation so the same key can retry; successful results replay their receipt.
An action whose `COMMIT` got no answer may have been saved: it keeps its key, and
the same request answers 500 `transaction_outcome_unknown` again without running
the action. Use one service instance per single-process host;
a multi-worker host needs shared durable idempotency coordination before exposing
these action routes across workers. Tokens default to one hour (60–86,400 seconds).

Editors load through the request's scoped engine before action callbacks and saving, verify the
signed original snapshot and bind it to the current domain fingerprint, editor,
record, actor, tenant and token age. Partial saves merge unchanged editable
values from the signed snapshot. Native optimistic predicates and write policy
remain authoritative. The native `record_editor_handler` receives the same save
context and `default_save` callback as the ordinary Components editor; its
`close_dialog` result is retained. A failed reload after a committed save returns
the save result without an authorized snapshot. Collections use the native loader; editor actions are
available through the separate action routes.

Canned pages translate controls into the native page planner, preserving its
exclude-self facet counts, dataset predicate, entity grain and drilldown checks.
The optional wire `record_link` and `column_layout` presentation is authored by
the host; layout links require relative paths. Direct to-many Detail selections
use bounded native collections. Unsupported indirect to-many paths are refused.

Exports materialize at most 10,000 rows and 16 MiB, refuse overflow and support
CSV, TSV, JSON and optional `Excel::Writer::XLSX`. Page selection is ignored for
full-result export. Numeric strings remain exact; hidden columns are omitted;
text spreadsheet cells cannot execute formulas. This is bounded materialization,
not a streaming or large-export certificate. Grid output pivots governed axes.
Rows refresh is bounded to 100 ids; unreadable or absent rows both return
`unavailable`, while readable rows outside the query return `filtered_out`.

## Verification

```sh
SELECTO_SPA_TEST_PG=1 script/with-local-sibling mise exec -- prove -lv t/spa_wire.t
mise run verify
```

`integration/spa/capture.pl` captures eight native query probes for SQLite or
PostgreSQL. `reference.exs` loads the read-only `selecto_spa_api` source into a VM
with a compiled native Elixir runtime on its code path. `compare.py` compares
public responses, normalizing optional diagnostics, exact numeric representations,
opaque graph series ids and unspecified rollup order (paired row/metadata stays
aligned). Run the documented synthetic fixture checks to verify your selected host.
`perl-workflows.spec.ts` is copied into a private Vue clone's `e2e/` directory
for the browser lane. Use Playwright's bundled Chromium.

The reference corpus's fake moving average fills missing points, while both
current native analytical pipelines preserve nulls. The native test documents
that discrepancy and compares every other graph member, excluding opaque ids.
The older Vue saved-view test also assumes view ids equal names; native saved
stores use stable opaque ids, which the current client accepts.

Exports use native bounded query consumption, dialect transfer guards and a
100,000 materialized scalar-cell budget (including nested cells), in addition to
the configurable positive row and byte limits. Pages have at most 100 root rows;
byte overflow stops further paging. The materialized JSON representation and
encoded output are each bounded; this can conservatively reject a delimited or
compressed export whose encoded size alone would fit. CSV/TSV/JSON encode bounded
chunks; XLSX spools in the configured temporary directory and copies through a
bounded output handle. These are bounded materialized exports, not HTTP streams.
CSV/TSV use canonical quoting and formula protection, and all formats use the
same deduplicated headers and `domain-export` filename. Nested JSON cells are
converted to character strings before document encoding.
