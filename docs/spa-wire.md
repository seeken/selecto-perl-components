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
`$service->api(domains => [...])`. Each domain entry takes the core's descriptor,
domain and request engine factory, plus its native Components `config`.
`$service->mount($app, $api, context => sub {...}, cors_origins => [...])` installs
thin Mojolicious routes. Trusted context must include `actor_id`, `tenant_id` and
any host engine-factory context. The mount adds `controller` for existing native
callbacks. Supply authentication and CSRF protection in the context callback;
never derive trusted actor or tenant from a JSON request.

Core descriptors advertise thirteen implemented increments; the bridge adds
localization, pages and, when configured, saved-view v2, action presentation,
lookups and editors. The complete example advertises all nineteen in reference
order. Workflow routes without configured providers fail closed.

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
reservation so the same key can retry; successful results replay their receipt. Use one service instance per single-process host;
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
