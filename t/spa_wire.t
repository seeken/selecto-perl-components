use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use JSON::PP ();
use Storable qw(dclone);
require './examples/spa-wire.pl';

my @captures;
for my $backend ('sqlite', $ENV{SELECTO_SPA_TEST_PG} ? 'postgresql' : ()) {
    subtest $backend => sub {
        my $f = build_spa(backend => $backend, editor_submit_label => 'Save product', secret => 'synthetic-test-secret-' x 3);
        my $spa = $f->{spa};
        my $ctx = {actor_id => 'example', tenant_id => 7};
        my $call = sub {
            my ($method, $path, $body, $params, $context) = @_;
            my $response = $spa->request({method => $method, path => "/api/selecto$path", body => $body, params => $params // {}, context => $context // $ctx});
            push @captures, {method => $method, path => $path, %$response};
            return $response;
        };
        my $q = {schema => 'selecto.spa.query-request/v1', domainId => 'products', view => 'detail',
            state => {selected => [qw(source.id source.name source.status)]}, page => {number => 1, size => 2}};
        my $r = $call->('GET', '/domains');
        is $r->{status}, 200, 'descriptor';
        is $r->{json}[0]{recordEditors}[0]{submitLabel}, 'Save product', 'native editor submit label survives SPA publication';
        is scalar(@{$r->{json}[0]{protocolFeatures}}), 19, 'all additive features configured';
        ok !grep({ $_->{id} =~ /secret|tenant/ } @{$r->{json}[0]{fields}}), 'private fields absent';
        $r = $call->('POST', '/query', $q);
        is $r->{status}, 200, 'query';
        is $r->{json}{page}{totalRows}, 36, 'tenant count';
        is scalar(@{$r->{json}{rows}}), 2, 'pagination';
        is $call->('POST', '/query', {%$q, state => {selected => ['source.secret']}})->{status}, 403, 'secret refused';
        is $call->('POST', '/query', {%$q, state => {selected => ['source.absent']}})->{status}, 422, 'unknown field refused';
        for my $format (qw(csv tsv json xlsx)) {
            $r = $call->('POST', "/exports/$format", $q);
            is $r->{status}, 200, "$format export";
            ok length($r->{body} // '') > 50, "$format bytes";
            is scalar(@{JSON::PP::decode_json($r->{body})->{rows}}), 36, 'export ignores pagination' if $format eq 'json';
        }
        $spa->max_export_rows(2);
        is $call->('POST', '/exports/json', $q)->{status}, 422, 'oversized export refuses';
        $spa->max_export_rows(10000);
        $r = $call->('POST', '/rows/refresh', {schema => 'selecto.spa.row-refresh-request/v1', query => $q, rowIds => [1, 999, 1000]});
        is $r->{status}, 200, 'row refresh';
        is_deeply $r->{json}{tombstones}, [{rowId => 999, reason => 'unavailable'}, {rowId => 1000, reason => 'unavailable'}], 'foreign and absent identities indistinguishable';
        my $filtered = dclone($q);
        $filtered->{filters} = {conjunction => 'and', items => [{field => 'source.status', operator => 'equals', value => 'retired'}]};
        $r = $call->('POST', '/rows/refresh', {schema => 'selecto.spa.row-refresh-request/v1', query => $filtered, rowIds => [1]});
        is_deeply $r->{json}{tombstones}, [{rowId => 1, reason => 'filtered_out'}], 'readable but filtered tombstone';
        my $saved = {%$q, name => 'My products', operation => 'new'};
        delete $saved->{schema};
        $r = $call->('POST', '/saved-views', $saved);
        is $r->{status}, 200, 'create saved view' or diag explain $r;
        my $view = $r->{json};
        like $view->{revision} // '', qr/\A[a-f0-9]{64}\z/, 'revision';
        $r = $call->('GET', '/saved-views', undef, {domain => 'products'});
        is scalar(@{$r->{json}}), 1, 'list view';
        $r = $call->('GET', '/saved-views', undef, {domain => 'products'}, {actor_id => 'another', tenant_id => 7});
        is_deeply $r->{json}, [], 'saved view actor isolation';
        my $update = {%$saved, id => $view->{id}, revision => $view->{revision}, operation => 'update', name => 'Updated'};
        $r = $call->('POST', '/saved-views', $update);
        is $r->{status}, 200, 'update saved view';
        is $call->('POST', '/saved-views', $update)->{status}, 409, 'stale update refused';
        my $new = $r->{json};
        is $call->('DELETE', "/saved-views/$view->{id}", undef, {domain => 'products', revision => $view->{revision}})->{status}, 409, 'stale delete refused';
        is $call->('DELETE', "/saved-views/$view->{id}", undef, {domain => 'products', revision => $new->{revision}})->{status}, 200, 'delete view';
        my ($group_definition) = grep { $_->{id} eq 'group_status' } @{$call->('GET', '/domains')->{json}[0]{actions}};
        my $grouped = {domainId => 'products', selectedIds => [2, 3], groups => [
            {markerId => $group_definition->{selection}{palette}[0]{id}, selectedIds => [2], inputs => {status => 'retired'}},
            {markerId => $group_definition->{selection}{palette}[1]{id}, selectedIds => [3], inputs => {status => 'active'}}]};
        $r = $call->('POST', '/actions/group_status/preview', $grouped);
        is $r->{status}, 200, 'wire marker ids resolve to native groups' or diag explain $r;
        is $call->('POST', '/actions/group_status/apply', {%$grouped, previewToken => $r->{json}{previewToken}, idempotencyKey => 'grouped-test'})->{status}, 200, 'grouped native writes';
        is $f->{dbh}->selectrow_array('SELECT status FROM spa_products WHERE id = 2'), 'retired', 'first group readback';
        is $f->{dbh}->selectrow_array('SELECT status FROM spa_products WHERE id = 3'), 'active', 'second group readback';
        my $forged_group = dclone($grouped);
        $forged_group->{groups}[0]{markerId} = 'forged-marker';
        is $call->('POST', '/actions/group_status/preview', $forged_group)->{status}, 422, 'forged marker refused';
        my $action = {domainId => 'products', selectedIds => [1], inputs => {status => 'retired'}};
        $r = $call->('POST', '/actions/set_status/preview', $action);
        is $r->{status}, 200, 'action preview' or diag explain $r;
        my $apply = {%$action, previewToken => $r->{json}{previewToken}, idempotencyKey => 'test-action'};
        is $call->('POST', '/actions/set_status/apply', {%$apply, inputs => {status => 'active'}})->{status}, 409, 'changed inputs refuse';
        is $call->('POST', '/actions/set_status/apply', $apply, undef, {actor_id => 'another', tenant_id => 7})->{status}, 409, 'preview subject binding';
        $r = $call->('POST', '/actions/set_status/apply', $apply);
        is $r->{status}, 200, 'action applies through native planner' or diag explain $r;
        is_deeply $call->('POST', '/actions/set_status/apply', $apply), $r, 'idempotency replay';
        is $f->{dbh}->selectrow_array('SELECT status FROM spa_products WHERE id = 1'), 'retired', 'write readback';
        is $call->('POST', '/actions/set_status/preview', {%$action, selectedIds => [999]})->{status}, 403, 'foreign action target refused';
        $r = $call->('GET', '/actions/assign_stock/lookups/stock', undef, {domain => 'products', q => 'te', 'selectedIds[]' => [1]});
        is $r->{status}, 200, 'lookup';
        is scalar(@{$r->{json}{results}}), 2, 'lookup results';
        $r = $call->('GET', '/records/1/editor', undef, {domain => 'products', editor => 'profile'});
        is $r->{status}, 200, 'load record' or diag explain $r;
        my $save = {schema => 'selecto.spa.record-save-request/v1', domainId => 'products', editorId => 'profile', originalToken => $r->{json}{originalToken}, values => {'source.name' => 'Revised product'}};
        is $call->('POST', '/records/1/editor', $save, undef, {actor_id => 'another', tenant_id => 7})->{status}, 403, 'editor actor binding';
        $r = $call->('POST', '/records/1/editor', $save);
        is $r->{status}, 200, 'partial save' or diag explain $r;
        is $f->{dbh}->selectrow_array('SELECT name FROM spa_products WHERE id = 1'), 'Revised product', 'save readback';
        is $call->('POST', '/records/1/editor', $save)->{status}, 409, 'stale editor refused';
        is $call->('GET', '/records/999/editor', undef, {domain => 'products', editor => 'profile'})->{status}, 404, 'foreign editor refused';
        $r = $call->('GET', '/pages/product-search');
        is $r->{status}, 200, 'page descriptor';
        $r = $call->('POST', '/pages/product-search/query', {schema => 'selecto.spa.page-query-request/v1', pageId => 'product-search', view => 'list',
            controls => {status => {values => ['active']}}, page => {number => 1, size => 10}});
        is $r->{status}, 200, 'page query and facets' or diag explain $r;
        ok scalar(@{$r->{json}{facets}{status}{options} // []}), 'facets returned';
        is $f->{dbh}->selectrow_array('SELECT name FROM spa_products WHERE id = 999'), 'Private row', 'foreign row unchanged';
        my $app = Mojolicious->new;
        $f->{service}->mount($app, $spa, context => sub { $ctx }, cors_origins => ['http://127.0.0.1:4272'], credentials => 1);
        my $t = Test::Mojo->new($app);
        $t->get_ok('/api/selecto/domains')->status_is(200);
        my $same_origin = $t->ua->server->url->to_string;
        $same_origin =~ s{/\z}{};
        $t->post_ok('/api/selecto/query' => {Origin => $same_origin} => json => $q)->status_is(200);
        $t->options_ok('/api/selecto/query' => {Origin => 'http://127.0.0.1:4272'})->status_is(204)->header_is('Access-Control-Allow-Credentials' => 'true');
        $t->post_ok('/api/selecto/query' => {Origin => 'https://invalid.example'} => json => $q)->status_is(403);
    };
}
if ($ENV{SELECTO_SPA_WIRE_CAPTURE}) {
    open my $out, '>:raw', $ENV{SELECTO_SPA_WIRE_CAPTURE} or die 'Cannot write wire capture';
    print {$out} JSON::PP->new->canonical->utf8->encode(\@captures);
    close $out;
}
done_testing;
