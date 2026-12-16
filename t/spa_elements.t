use 5.034;
use strict;
use warnings;

use Test::More;
use Digest::SHA qw(sha256_hex);
use Mojo::File qw(path);
use Mojo::DOM ();
use Mojo::JSON qw(from_json);
use Mojolicious;
use Test::Mojo;
use Selecto::Components::AssetManifest qw(elements_revision);
use Selecto::Components::Spa ();

my $revision = elements_revision();
like $revision, qr/\A[0-9]+\.[0-9]+\.[0-9]+-[0-9a-f]{12}\z/,
    'elements_revision has semver-hash cache-busting format';

is(
    Selecto::Components::Spa->elements_script_url,
    "/selecto-elements/selecto-elements.js?v=$revision",
    'elements_script_url returns cache-busted bundle path',
);
is(
    Selecto::Components::Spa->elements_script_url(prefix => '/app/'),
    "/app/selecto-elements/selecto-elements.js?v=$revision",
    'elements_script_url normalizes optional mount prefix',
);
is(
    Selecto::Components::Spa->elements_script_tag(nonce => 'csp-abc123'),
    qq{<script type="module" src="/selecto-elements/selecto-elements.js?v=$revision" nonce="csp-abc123"></script>},
    'elements_script_tag emits ES module script tag with optional CSP nonce',
);

my $explorer = Selecto::Components::Spa->explorer_tag(
    base_url  => '/api/selecto/',
    domain    => 'orders',
    heading   => 'Orders & Invoices',
    theme     => 'dark',
    primary   => '#0b5fff',
    page_size => 50,
    url_state => 'shareable',
    id        => 'orders-explorer',
    class     => 'host-panel selecto-host',
);
my $dom = Mojo::DOM->new($explorer)->at('selecto-explorer');
ok $dom, 'explorer_tag emits a <selecto-explorer> custom element';
is $dom->attr('base-url'), '/api/selecto', 'base_url trailing slash is normalized';
is $dom->attr('domain'), 'orders', 'domain attribute is forwarded';
is $dom->attr('heading'), 'Orders & Invoices', 'heading is safely escaped and decoded';
is $dom->attr('theme'), 'dark', 'string theme is forwarded';
is $dom->attr('primary'), '#0B5FFF', 'hex color is normalized';
is $dom->attr('page-size'), '50', 'page_size is forwarded';
is $dom->attr('url-state'), 'shareable', 'url_state is forwarded';
is $dom->attr('id'), 'orders-explorer', 'id attribute is forwarded';
is $dom->attr('class'), 'host-panel selecto-host', 'class attribute is forwarded';

my $dashboard = Selecto::Components::Spa->dashboard_tag(
    base_url       => '/api/selecto',
    domain         => 'orders',
    saved_view_ids => ['v1', 'v2'],
    row_limit      => 25,
    graph_limit    => 500,
    theme          => { scheme => 'dark', primary => '#0b5fff', on_primary => '#ffffff' },
);
my $dash_dom = Mojo::DOM->new($dashboard)->at('selecto-dashboard');
ok $dash_dom, 'dashboard_tag emits a <selecto-dashboard> custom element';
is $dash_dom->attr('domain'), 'orders', 'dashboard domain is forwarded';
is $dash_dom->attr('saved-view-ids'), 'v1,v2', 'arrayref saved_view_ids joins with commas';
is $dash_dom->attr('row-limit'), '25', 'row_limit is forwarded';
is $dash_dom->attr('graph-limit'), '500', 'graph_limit is forwarded';
is_deeply from_json($dash_dom->attr('theme')),
    { scheme => 'dark', primary => '#0B5FFF', onPrimary => '#FFFFFF' },
    'hashref theme serializes cleanly to JSON';

my $canned = Selecto::Components::Spa->canned_page_tag(
    base_url => '/api/selecto',
    page_id  => 'product-search',
    heading  => 'Product Search',
);
my $canned_dom = Mojo::DOM->new($canned)->at('selecto-canned-page');
ok $canned_dom, 'canned_page_tag emits a <selecto-canned-page> custom element';
is $canned_dom->attr('page-id'), 'product-search', 'page_id is forwarded';

my $page = Selecto::Components::Spa->elements_page(
    element    => 'explorer',
    base_url   => '/api/selecto',
    domain     => 'orders',
    heading    => '<Orders & Co>',
    csrf_token => 'tok-12345',
    nonce      => 'n-99',
    page_shell => {
        head_start_html => '<meta name="host-start" content="1">',
        head_html       => '<meta name="host-end" content="1">',
        body_start_html => '<header>App</header>',
        body_class      => 'app-body',
        content_class   => 'app-main',
    },
);
like $page, qr{<meta name="csrf-token" content="tok-12345">},
    'elements_page emits csrf-token meta tag consumed automatically by selecto-elements.js';
like $page, qr{<title>&lt;Orders &amp; Co&gt;</title>},
    'elements_page HTML-escapes the document title';
like $page, qr{<script type="module" src="/selecto-elements/selecto-elements\.js\?v=\Q$revision\E" nonce="n-99"></script>},
    'elements_page loads the cache-busted elements bundle with CSP nonce';
like $page, qr{<body class="app-body"><header>App</header><main class="app-main"><selecto-explorer },
    'elements_page wraps custom element in host page_shell markup';

for my $bad_url ('javascript:alert(1)', '/api//selecto', '/api/../admin', 'relative/path') {
    eval { Selecto::Components::Spa->explorer_tag(base_url => $bad_url) };
    like "$@", qr/base_url/, "unsafe base_url $bad_url is rejected";
}
eval { Selecto::Components::Spa->explorer_tag(primary => 'red;display:none') };
like "$@", qr/hexadecimal color/, 'unsafe primary color is rejected';
eval { Selecto::Components::Spa->dashboard_tag(base_url => '/api/selecto') };
like "$@", qr/domain/, 'dashboard_tag requires domain';
eval { Selecto::Components::Spa->canned_page_tag(base_url => '/api/selecto') };
like "$@", qr/page_id/, 'canned_page_tag requires page_id';
eval { Selecto::Components::Spa->explorer_tag(url_state => 'invalid') };
like "$@", qr/url_state/, 'unknown url_state is rejected';
eval { Selecto::Components::Spa->explorer_tag(mode => 'other') };
like "$@", qr/mode/, 'unknown mode is rejected';

my $app = Mojolicious->new;
my $asset_path = Selecto::Components::Spa->install_assets($app);
ok -d $asset_path, 'Spa->install_assets registers the packaged static directory';
is(Selecto::Components::Spa->install_assets($app), $asset_path, 'install_assets is idempotent');
is(scalar(grep { $_ eq $asset_path } @{$app->static->paths}), 1, 'static path is added only once');

my $t = Test::Mojo->new($app);
$t->get_ok('/selecto-elements/manifest.json')->status_is(200);
my $manifest = $t->tx->res->json;
is $manifest->{format}, 'selecto.elements.assets.v1', 'elements manifest format matches contract';
my $manifest_bytes = path($asset_path, 'selecto-elements', 'manifest.json')->slurp;
is $revision, $manifest->{version} . '-' . substr(sha256_hex($manifest_bytes), 0, 12),
    'elements_revision matches the packaged manifest digest';

$t->get_ok('/selecto-elements/selecto-elements.js')
    ->status_is(200)
    ->content_type_like(qr{javascript});
my $body = $t->tx->res->body;
is length($body), $manifest->{assets}{'selecto-elements.js'}{bytes},
    'served bundle byte length matches manifest';
is sha256_hex($body), $manifest->{assets}{'selecto-elements.js'}{sha256},
    'served bundle SHA-256 matches manifest';
like $body, qr{selecto-explorer}, 'bundle registers selecto-explorer custom element';
like $body, qr{SelectoElements}, 'bundle exposes window.SelectoElements customization API';

done_testing;
