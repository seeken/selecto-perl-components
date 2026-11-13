use 5.034;
use strict;
use warnings;

use Test::More;
use Digest::SHA qw(sha256_hex);
use Mojo::File qw(path);
use Mojo::DOM ();
use Mojo::JSON qw(decode_json from_json);
use Selecto::Components::AssetManifest qw(api_console_revision);
use Mojolicious;
use Test::Mojo;
use Selecto::Components::ThemeStylesheet ();
use Selecto::Components::APIConsole ();
use Selecto::Components::Importer ();

my $revision = api_console_revision();
my $page = Selecto::Components::APIConsole->page(
    base_path => '/api2/load/v1/',
    title => 'Load API Console',
    csrf_token => 'test-csrf-token',
);
like $page, qr{data-selecto-api-console}, 'page exposes the framework-neutral mount point';
like $page, qr{data-api-base="/api2/load/v1"}, 'page normalizes the API base path';
like $page, qr{data-curl-auth="cookie"}, 'page defaults generated cURL to cookie auth';
like $page, qr{data-csrf-token="test-csrf-token"}, 'page supplies the host CSRF token';
like $page, qr{<html lang="en" data-sac-color-scheme="light">},
    'console pages use the shared light operational palette by default';
like $page, qr{/selecto-api-console/selecto-api-console\.css\?v=\Q$revision\E},
    'page loads the versioned shared stylesheet';
like $page, qr{/selecto-api-console/selecto-api-console\.js\?v=\Q$revision\E},
    'page loads the versioned shared JavaScript';

$page = Selecto::Components::APIConsole->page(
    base_path => '/api2/load/v1',
    title => 'Load API Console',
    csrf_token => 'test-csrf-token',
    curl_auth => 'basic',
    theme => {
        scheme => 'light', primary => '#cc5500', secondary => '#dc8b52',
        on_primary => '#000000',
    },
    page_shell => {
        head_start_html => '<meta name="host-start" content="1">',
        head_html => '<meta name="host-end" content="1">',
        body_start_html => '<nav data-host-menu>Menu</nav>',
        body_class => 'example-host-menu-toolbar',
        content_class => 'example-framework_reference-page',
    },
);
like $page, qr{<html lang="en" data-sac-color-scheme="light"><head>},
    'the console document carries its scheme without an inline style';
like $page,
    qr{<link rel="stylesheet" href="/selecto-api-console/selecto-api-console\.css\?v=\Q$revision\E"><link rel="stylesheet" href="/selecto-api-console/theme\.css\?primary=CC5500&amp;secondary=DC8B52&amp;on_primary=000000&amp;v=[^"]+">},
    'semantic host colors are linked as a same-origin console theme stylesheet';
unlike $page, qr{\sstyle=|<style}, 'a themed console page has no inline style';
is(Selecto::Components::ThemeStylesheet->css('console', {primary => '#cc5500', secondary => '#DC8B52', on_primary => '#000000'}),
    ':root{--sac-accent:#CC5500 !important;--example-brand:#CC5500 !important;--sac-teal:#DC8B52 !important;' .
        "--example-accent:#DC8B52 !important;--sac-on-accent:#000000 !important;--example-on-brand:#000000 !important}\n",
    'semantic host colors become console and common menu variables');
like $page,
    qr{<meta name="host-start" content="1"><link rel="stylesheet" href="/selecto-api-console/},
    'host dependencies can load before the shared console assets';
like $page, qr{<meta name="host-end" content="1"></head>},
    'host compatibility markup follows the console assets';
like $page,
    qr{<body class="sac-body example-host-menu-toolbar"><nav data-host-menu>Menu</nav><main class="sac-app example-framework_reference-page"},
    'host navigation and the standard Mojo content class wrap the console';
like $page, qr{data-curl-auth="basic"},
    'host applications can select Basic auth for generated cURL';

my $importer_page = Selecto::Components::Importer->page(
    base_path => '/api2/load/v1',
    csrf_token => 'test-csrf-token',
    page_shell => {
        head_start_html => '<meta name="import-start" content="1">',
        head_html => '<meta name="import-end" content="1">',
        body_start_html => '<nav data-host-menu>Menu</nav>',
        body_class => 'example-host-menu-toolbar',
        content_class => 'example-framework_reference-page',
    },
);
like $importer_page,
    qr{<meta name="import-start" content="1"><link rel="stylesheet" href="/selecto-api-console/},
    'host dependencies can load before importer assets';
like $importer_page, qr{<meta name="import-end" content="1"></head>},
    'host compatibility markup follows importer assets';
like $importer_page,
    qr{<body class="sai-body example-host-menu-toolbar"><nav data-host-menu>Menu</nav><main class="sai-app example-framework_reference-page"},
    'host navigation and standard content class wrap the importer';

$page = Selecto::Components::APIConsole->page(
    base_path => '/api2/load/v1', csrf_token => 'test-csrf-token',
    links => [{label => 'Privileges & tags', href => '/explorer/privileges?page=load'}],
);
is_deeply from_json(Mojo::DOM->new($page)->at('main')->attr('data-links')),
    [{label => 'Privileges & tags', href => '/explorer/privileges?page=load'}],
    'header links reach the console as JSON';
unlike(Selecto::Components::APIConsole->page(base_path => '/api2/load/v1', csrf_token => 'test-csrf-token'),
    qr{data-links}, 'and are left out without any');
ok !eval { Selecto::Components::APIConsole->page(base_path => '/api2/load/v1', csrf_token => 'test-csrf-token',
    links => [{label => 'Away', href => '//outside.example/'}]); 1 }, 'a cross-origin header link is refused';

$page = Selecto::Components::APIConsole->page(
    base_path => '/api2/client/v1',
    title => '<Client & API>',
    csrf_token => 'test-csrf-token',
);
unlike $page, qr{<Client & API>}, 'console title is not emitted as executable markup';
like $page, qr{&lt;Client &amp; API&gt;}, 'console title is HTML escaped';

for my $invalid ('api2/load/v1', '/api2//load/v1', '/api2/load/v1?x=1', '/api2/../admin') {
    eval { Selecto::Components::APIConsole->page(base_path => $invalid, csrf_token => 'test-csrf-token') };
    like "$@", qr/base_path/, "invalid base path $invalid is rejected";
}

eval {
    Selecto::Components::APIConsole->page(
        base_path => '/api2/load/v1', csrf_token => 'test-csrf-token', theme => {primary => 'red;display:none'},
    );
};
like "$@", qr/theme primary must be a hexadecimal color/,
    'unsafe tenant colors cannot enter the console theme stylesheet';
eval {
    Selecto::Components::APIConsole->page(
        base_path => '/api2/load/v1',
        csrf_token => 'test-csrf-token',
        page_shell => {content_class => 'ok" onclick="bad'},
    );
};
like "$@", qr/page_shell content_class must contain CSS class names/,
    'unsafe host content classes cannot inject HTML attributes';
eval {
    Selecto::Components::APIConsole->page(
        base_path => '/api2/load/v1', csrf_token => 'test-csrf-token', curl_auth => 'oauth<script>',
    );
};
like "$@", qr/curl_auth must be basic, cookie, or none/,
    'unknown cURL authentication modes are rejected';
eval { Selecto::Components::APIConsole->page(base_path => '/api2/load/v1') };
like "$@", qr/csrf_token/, 'API console requires a host CSRF token';

my $app = Mojolicious->new;
my $asset_path = Selecto::Components::APIConsole->install_assets($app);
ok -d $asset_path, 'API console installs its packaged static asset path';
is(
    Selecto::Components::APIConsole->install_assets($app),
    $asset_path,
    'installing API console assets is idempotent',
);
is(
    scalar(grep { $_ eq $asset_path } @{$app->static->paths}),
    1,
    'the shared static path is installed only once',
);

my $t = Test::Mojo->new($app);
$t->get_ok('/selecto-api-console/theme.css?primary=cc5500&on_primary=000000&v=1')
    ->status_is(200)
    ->content_type_like(qr{\Atext/css})
    ->header_like('Cache-Control' => qr/immutable/)
    ->content_is(':root{--sac-accent:#CC5500 !important;--example-brand:#CC5500 !important;' .
        '--sac-teal:#CC5500 !important;--example-accent:#CC5500 !important;' .
        "--sac-on-accent:#000000 !important;--example-on-brand:#000000 !important}\n");
$t->get_ok('/selecto-api-console/theme.css?primary=red;x')->status_is(400);
$t->get_ok('/selecto-api-console/theme.css')->status_is(200)->content_is('');

# Verify the page URLs against the installed package, including blib installs.
$t->get_ok('/selecto-api-console/manifest.json')->status_is(200);
my $manifest = $t->tx->res->json;
my $manifest_bytes = path($asset_path, 'selecto-api-console/manifest.json')->slurp;
is $revision, $manifest->{version} . '-' . substr(sha256_hex($manifest_bytes), 0, 12),
    'cache revision is bound to this packaged Console manifest';
for my $file (sort keys %{$manifest->{assets}}) {
    $t->get_ok('/selecto-api-console/' . $file)->status_is(200);
    is sha256_hex($t->tx->res->body), $manifest->{assets}{$file}{sha256},
        "$file is served with the exact packaged bytes";
}
like $importer_page, qr{/selecto-api-console/selecto-importer\.js\?v=\Q$revision\E},
    'the companion importer uses the same packaged release revision';

done_testing;
