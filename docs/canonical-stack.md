# Perl / PostgreSQL / HTMX / Vue initial stack

This disposable example serves native HTMX and `selecto_spa_vue` from one
Mojolicious application. Both interfaces obtain a fresh, session-scoped engine
from the same explorer configuration and execute through the core bounded
reader. Vue uses the public shared canonical adapter and real JSON endpoints.

## Run it

Check out sibling `selecto-perl`, `selecto-perl-components`, `selecto_spa_vue`,
`selecto-api-console` and the shared specification. Install their declared Perl and
npm dependencies with their normal package workflows. Perl needs `DBD::Pg`.
Build the Vue example from `selecto_spa_vue`:

```sh
npm ci
npm run build:perl-postgres
```

Create a fresh database on a PostgreSQL service you own. Its name must start
with `selecto_perl_stack_`; the example rejects other names. From
`selecto-perl-components`, set its URL in your local environment, then run:

```sh
export SELECTO_PERL_STACK_POSTGRES_URL=postgres://localhost/selecto_perl_stack_demo
mise run stack:setup
mise run stack:server
```

The URL above assumes your PostgreSQL role, port and authentication are already
configured. Keep credentials in local environment settings. Setup creates the
synthetic table once in a transaction. It refuses an existing table and never
drops, truncates or silently reseeds it. Do not point it at an application DB.

Open `http://127.0.0.1:4187/session`, choose Alpha or Beta, then visit
`/explore/items` for HTMX or `/vue` for Vue. This session picker is test/demo
authentication; the example refuses production mode. Override the listener
with `SELECTO_PERL_STACK_HTTP_PORT`. Vue assets are served from its sibling
`dist/perl-postgres` directory; rebuild after changing the Vue source.

The same session also serves the React, Angular, Svelte and Solid explorers at
`/react`, `/angular`, `/svelte` and `/solid`, each from its sibling
`selecto_spa_<name>/dist/perl-postgres` (`npm run build:canonical` in that
repository). All of them use the shared canonical adapter against `/api/items`
and receive the CSRF meta tag. `selecto_web_ui_conformance`'s `test:canonical`
drives each of them against this stack.

The Explorer's **API** button opens `/api/items/console` in a new tab and
hands over its current Detail query or a representable Aggregate query.
Aggregate links import a `selecto.explorer-query` envelope into the Console's
Aggregates profile, including rollup, cube or grouping sets from the native
Explorer. When the host advertises the corresponding `supports.*` flags,
links also retain As of/timezone, retarget paths (root-context filters and
segments), summary pivot values/top-N/Other/totals/value order, and exact partial
subtotal pages with measure ordering and `subtotal_position: "before"`.
Continued-parent headers are display only. Missing capabilities, exceeded pivot
budgets and other unsupported states have a disabled API button with a specific title;
see the [handoff limits in the README](../README.md). You can also open that path directly
after signing in. It serves the shared packaged API Console with the current
session CSRF token and navigation back to HTMX or Vue. Anonymous visits
redirect to `/session`; every API discovery and query request is authorized
again. Signing out also prevents an already open Console from running queries.

## Host configuration

An existing explorer opts into the JSON routes with these trusted settings:

```perl
items => {
    path => '/explore/items',
    engine_factory => sub ($c) { authenticated_scoped_engine($c) },
    default_fields => [qw(id name amount)],
    default_limit => 25, max_limit => 100,
    canonical_api_path => '/api/items',
    api_console_resolver => sub ($c, $config, $model) { '/api/items/console' },
    canonical_authorizer => sub ($c) { authorized_reader($c) ? 1 : 0 },
    canonical_publication => sub ($c, $engine) { principal_publication($c, $engine) },
    canonical_field_encodings => {large_integer => 'decimal-string'},
}
```

The callbacks above belong to your host. The factory must derive tenant scope
from trusted authentication. Publication identifies the principal's public
metadata cache; it does not grant row access. Hidden fields remain unavailable
to public selections, filters and orderings. The host's route bridge must
protect the native explorer as well as the canonical authorizer protecting
every JSON request. JSON POSTs require the current session's `X-CSRF-Token`
and the existing Components same-origin policy. This integration currently
uses cookie sessions; a Bearer-only transport needs its own reviewed host
authentication/CSRF policy.

The canonical base serves its manifest, `/catalog`, `/explorer`, `/openapi.json`
and `POST /query`; its manifest advertises the catalog and Explorer metadata
for Console discovery. Complete `/domain` publication defaults to forbidden; set
`canonical_publish_domain => 1` only when your authenticated audience may read
the complete authored contract, including internal policy metadata. The example
explicitly opts in for its synthetic contract.

The Console page is a host route, separate from the JSON bridge. Use
`Selecto::Components::APIConsole->page(base_path => '/api/items',
csrf_token => $c->csrf_token)` behind the same authentication. The
`api_console_resolver` setting only provides its Explorer link; it does not
create a page or grant access.

## Verify the stack

After setup and the Vue build, from `selecto-perl-components` run
`mise run test:canonical-stack`. From `selecto-perl`, set
`SELECTO_PERL_TEST_POSTGRES_URL` to an owned test database and run
`mise run test:remote-query`. Both tasks require real PostgreSQL and fail when
its URL is missing. The core test creates connection-local temporary tables.

Run `mise run test:api-console` from `selecto-perl-components` for the actual
packaged Console in Chromium. It starts its own temporary HTTP server and
checks anonymous refusal, the Explorer popup and query handoff, exact large
integer output, metadata discovery, two principals' scoped results, CSRF and
revocation after logout. It uses the initialized owned database above and
refuses to reuse an existing HTTP server. Choose another
`SELECTO_PERL_STACK_HTTP_PORT` if necessary.

This sibling workspace also provides `mise run perl-stack:verify` from its
root. With the initialized stack URL exported, it runs the focused core
checks, builds Vue, runs native HTTP checks and runs the five browser journeys.
It also runs the three packaged API Console browser journeys.
It does not create or stop PostgreSQL; its operator owns the database lifecycle.

From `selecto_spa_vue`, with the same `SELECTO_PERL_STACK_POSTGRES_URL`, run:

```sh
npm run test:perl-postgres
```

Playwright owns the temporary HTTP server and refuses to reuse an existing
one. Stop a manually started stack server first, or choose a different port.
The five journeys cover independent direct API calls, real HTMX WebSocket
paging, Vue run/page/reload/filter controls, two-session isolation, and native
HTTP paging with JavaScript disabled. Reports, traces and screenshots are in
`test-results`. These integration checks complement each repository's full
verification task and distribution checks.

## Current boundary and remaining work

The first JSON reader supports explicit root scalar selections, aliases,
array/object rows, integer/decimal/string/boolean/date codecs, eight flat
comparison/null operators, ordering and positive bounded offset pages.
Nonunique caller sorts retain their order and append the public primary key
as a tie breaker. One lookahead row establishes `has_more`; JSON paging does
not run a total count. Native HTMX keeps its existing richer native views.

The JSON reader returns an explicit unsupported response for richer intent:
aggregates/graphs, nested relations, recursive filters, named query-library
intent, temporal formats and mandatory extra output/grouping/order policies.
It also requires a public root primary key. Export, editor, saved-query and
action services are not advertised by this example. Extending these needs
matching protocol semantics, metadata and executable UI/API coverage.

This is executable development evidence, not formal profile admission. The
central runner now includes its real specification-2.33 observers. From the
sibling workspace root, `mise run perl-stack:certify` runs unchanged native
query/collection cases with Go/PostgreSQL and canonical/tenant cases with
Elixir/PostgreSQL as independent peers. Configure three separately owned,
disposable databases through `SELECTO_CERT_PERL_POSTGRESQL_URL`,
`SELECTO_CERT_GO_POSTGRESQL_URL` and `SELECTO_CERT_POSTGRESQL_URL`. Reports go to
a fresh directory, or a nonexisting `SELECTO_PERL_STACK_CERT_OUTPUT` directory.
Use a coherent compiler/SDK pair for Go's native dependencies; these remain
operator tool settings.

Those four native API profiles are separate from certifying the actual
authenticated HTTP reader, HTMX or Vue. This session-based host still needs
matching formal transport/browser enrollment and evidence; the existing
central HTTP observer currently handles Bearer or anonymous authentication.
The wider workspace's formal missing obligations and runtime evidence gates
remain open. No release or publication is implied by the initial journeys.

## Elixir/PostgreSQL Vue peer

The workspace `postgres-stack:differential` task now uses the same built Vue
files against this Perl host and the standalone native Elixir/PostgreSQL fixture
in `selecto_backend_certification/examples/elixir_postgresql_vue`. Initialize
separate disposable databases, set both `SELECTO_PERL_STACK_POSTGRES_URL` and
`SELECTO_ELIXIR_STACK_POSTGRES_URL`, and reserve separate HTTP ports. Eight
HTTP/browser checks pass for the controlled flat detail subset.

The current `perl-stack:certify` task uses **Elixir/PostgreSQL for all four
selected native API profiles**. After reconciliation with the current core and
adapters, the controlled pair passes all 52 target checks and 26 differential
comparisons. The task still exits nonzero if any required case fails. Earlier
Go certificates and failed collection attempts remain historical evidence.
The current peer is Elixir. These native certificates and eight HTTP/Vue checks
remain separate from formal transport/SPA qualification. See workspace
`STATUS.md` for the current gaps and exact reports.

## Explorer queries

The canonical base also serves `remote_query.explorer.v1`, advertised in the
manifest: `GET .../explorer-features` and `POST .../explorer-query`
(`Selecto::API::Explorer`). The API Console uses it for grouped aggregate
queries. It is on by default; pass options with
`canonical_explorer => {clock => ..., count_exact => 1, limits => {...}}`, or
turn it off with `canonical_explorer => 0`. The POST needs the session's `X-CSRF-Token` and a same-origin request,
like `POST .../query`. `clock` is the trusted instant "today" is taken from (an
RFC 3339 string or a callback receiving the controller; the server clock by
default); `limits` are the profile's host limits, `max_limit` defaulting to the
explorer's own.

The example stack serves it with `count_exact`, the API Console link, and
`SELECTO_PERL_STACK_CLOCK` as the trusted clock when set;
`SELECTO_PERL_STACK_EXPLORER=0` turns it off. `SELECTO_PERL_STACK_SPA_ROUTES=1`
also mounts the
`selecto.spa/v1` routes (`Selecto::API::Spa`) at `/api/spa` over the same
session-scoped engine, with SPA descriptor field ids (`source.<path>`), so
one SPA request can be compared on both transports
(`selecto_web_ui_conformance` `test:canonical`).
