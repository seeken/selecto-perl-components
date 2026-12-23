use 5.034;
use strict;
use warnings;
use utf8;
use Test::More;
use Test::Mojo;
use JSON::PP ();
use Storable qw(dclone);
use Encode qw(decode_utf8);
require './examples/spa-wire.pl';
my $f = build_spa(secret => 'synthetic-review-secret-' x 3);
my ($spa, $service, $config) = @{$f}{qw(spa service config)};
my $ctx = {actor_id => 'example', tenant_id => 7};
my $q = {schema => 'selecto.spa.query-request/v1', domainId => 'products', view => 'detail',
    state => {selected => ['source.name']}, page => {number => 1, size => 2}};
sub call {
    my ($method, $path, $body, $params) = @_;
    return $spa->request({method => $method, path => "/api/selecto$path", body => $body, params => $params // {}, context => $ctx});
}
subtest '1 record save invokes configured handler' => sub {
    my $loaded = call('GET', '/records/1/editor', undef, {domain => 'products', editor => 'profile'});
    my $seen;
    $config->record_editor_handler(sub {
        my ($controller, $args) = @_;
        $seen = $args;
        return {%{$args->{default_save}->()}, close_dialog => 1};
    });
    my $r = call('POST', '/records/1/editor', {schema => 'selecto.spa.record-save-request/v1', domainId => 'products', editorId => 'profile',
        originalToken => $loaded->{json}{originalToken}, values => {'source.name' => 'Reviewed'}});
    is $r->{status}, 200, 'save succeeds';
    ok $seen && $seen->{engine} && $seen->{domain} && $seen->{editor} && $seen->{target_id} == 1, 'host receives native save context';
    ok $r->{json}{closeDialog}, 'host close-dialog result retained';
    is $f->{dbh}->selectrow_array('SELECT name FROM spa_products WHERE id=1'), 'Reviewed', 'native default_save executes';
    my $denied = call('GET', '/records/2/editor', undef, {domain => 'products', editor => 'profile'});
    $config->record_editor_handler(sub { Selecto::Error->throw('action_forbidden', 'Synthetic policy refusal') });
    my $save = {schema => 'selecto.spa.record-save-request/v1', domainId => 'products', editorId => 'profile',
        originalToken => $denied->{json}{originalToken}, values => {'source.name' => 'Denied'}};
    is call('POST', '/records/2/editor', $save)->{status}, 403, 'host policy can veto the save';
    is $f->{dbh}->selectrow_array('SELECT name FROM spa_products WHERE id=2'), 'Aurora Floor Lamp', 'veto leaves native row unchanged';
    for my $case (
        ['query_rule_violation', 422, 'query_rule_violation'], ['database_unique_violation', 422, 'database_unique_violation'],
        ['missing_tenant_scope', 403, 'missing_tenant_scope'], ['cardinality_mismatch', 409, 'record_changed'],
        ['adapter_failure', 500, 'execution_error'],
      )
    {
        my ($code, $status, $public) = @$case;
        $config->record_editor_handler(sub { Selecto::Error->throw($code, 'private words') });
        my $refused = call('POST', '/records/2/editor', $save);
        is_deeply [$refused->{status}, $refused->{json}{error}{code}], [$status, $public], "$code: $status $public";
        unlike $refused->{json}{error}{message}, qr/private words/, "$code: the message is the public one";
    }
    $config->record_editor_handler(sub { [] });
    is call('POST', '/records/2/editor', $save)->{status}, 500, 'invalid host handler result refused';
    $config->record_editor_handler(undef);
};
subtest '2 shared store enforces state domain on update and delete' => sub {
    my $store = $config->saved_query_store;
    my $source = $store->sources->[0];
    local $source->{explorer_filter} = sub { 1 };
    my $created = call('POST', '/saved-views', {%$q, name => 'Foreign saved state', operation => 'new'});
    my $id = $created->{json}{id};
    my $state = JSON::PP::encode_json({%$q, domainId => 'other'});
    $f->{dbh}->do('UPDATE spa_views SET state=?', undef, $state);
    my $revision_for = sub {
        my ($row) = @{$store->list($ctx, $config)};
        return Selecto::Components::Spa::_saved_wire({%$row, state => {%{$row->{state}}, domainId => 'products'}}, 'products')->{revision};
    };
    my $revision = $revision_for->();
    is call('POST', '/saved-views', {%$q, name => 'Hijacked', operation => 'update', id => $id, revision => $revision})->{status}, 404, 'cannot re-home foreign state';
    $f->{dbh}->do('UPDATE spa_views SET state=?', undef, $state);
    is call('DELETE', "/saved-views/$id", undef, {domain => 'products', revision => $revision_for->()})->{status}, 404, 'cannot delete foreign state';
    is $f->{dbh}->selectrow_array('SELECT count(*) FROM spa_views'), 1, 'foreign state retained';
    $f->{dbh}->do('DELETE FROM spa_views');
};
subtest '3 lookup always checks read boundary and request shape' => sub {
    my $entry = $spa->{by_id}{products};
    local $entry->{engine} = sub { Selecto::Engine->new(domain => $f->{domain}, adapter => Selecto->adapter(sqlite => (dbh => $f->{dbh}))) };
    my $called = 0;
    local $config->{lookup_sources}{amounts} = sub { ++$called; [] };
    is call('GET', '/actions/assign_stock/lookups/stock', undef, {domain => 'products', q => 'te'})->{status}, 403, 'missing read scope refuses even without selection';
    is $called, 0, 'lookup callback never sees unscoped request';
    is call('GET', '/actions/assign_stock/lookups/stock', undef, {domain => 'products', q => 'te', 'selectedIds[]' => {bad => 1}})->{status}, 422, 'malformed selected ids refused';
};
subtest '4 CORS and 12 malformed JSON at HTTP boundary' => sub {
    for my $origin ('*', 'null', 'https://example.test/', 'nonsense', 'https://example.test/path', 'https://user:pass@example.test') {
        my $ok = eval { $service->mount(Mojolicious->new, $spa, context => sub { $ctx }, cors_origins => [$origin], credentials => 1); 1 };
        ok !$ok, "invalid origin configuration rejected: $origin";
    }
    my $app = Mojolicious->new;
    $service->mount($app, $spa, context => sub { $ctx }, cors_origins => ['https://example.test'], credentials => 1);
    my $t = Test::Mojo->new($app);
    $t->post_ok('/api/selecto/query' => {'Content-Type' => 'text/plain'} => '{}')->status_is(415);
    $t->post_ok('/api/selecto/query' => {'Content-Type' => 'application/json'} => '{broken')->status_is(400)->json_is('/error/code', 'invalid_json');
    $t->post_ok('/api/selecto/query' => {Origin => 'null'} => json => $q)->status_is(403)
        ->header_is('Cache-Control', 'private, no-store')->json_is('/error/issues', []);
    $t->options_ok('/api/selecto/query' => {Origin => 'https://example.test'})->status_is(204)->header_is('Access-Control-Allow-Credentials', 'true');
    $t->post_ok('/api/selecto/query' => {'Content-Type' => 'application/json; charset=utf-8'} => JSON::PP::encode_json($q))->status_is(200);
};
subtest '7 action rollback releases idempotency reservation and 12 timestamps' => sub {
    my $body = {domainId => 'products', selectedIds => [1], inputs => {status => 'retired'}};
    my $preview = call('POST', '/actions/set_status/preview', $body);
    like $preview->{json}{expiresAt} // '', qr/^\d{4}-\d\d-\d\dT/, 'preview publishes expiry';
    my $apply = {%$body, previewToken => $preview->{json}{previewToken}, idempotencyKey => 'retry-failed'};
    my $original = $config->{action_handlers}{set_status};
    for my $failure ('return', 'throw') {
        local $config->{action_handlers}{set_status} = sub {
            $f->{dbh}->do("UPDATE spa_products SET status='failed' WHERE id=1");
            die "synthetic transient failure\n" if $failure eq 'throw';
            return {ok => 0};
        };
        $apply->{idempotencyKey} = "retry-$failure";
        my $r = call('POST', '/actions/set_status/apply', $apply);
        is $r->{status}, $failure eq 'throw' ? 500 : 422, 'handler failure reported';
        is $f->{dbh}->selectrow_array('SELECT status FROM spa_products WHERE id=1'), 'active', 'handler transaction rolled back';
        $config->{action_handlers}{set_status} = $original;
        $r = call('POST', '/actions/set_status/apply', $apply);
        is $r->{status}, 200, 'same key succeeds after rollback';
        is $r->{json}{receipt}{idempotencyKey}, $apply->{idempotencyKey}, 'receipt carries key';
        like $r->{json}{receipt}{appliedAt} // '', qr/^\d{4}-\d\d-\d\dT/, 'receipt carries timestamp';
        is_deeply call('POST', '/actions/set_status/apply', $apply), $r, 'successful result replayed';
        $f->{dbh}->do("UPDATE spa_products SET status='active' WHERE id=1");
    }
};
subtest '8 invisible record never reaches action callbacks' => sub {
    my $called = 0;
    local $config->{action_authorizer} = sub { ++$called; 'enabled' };
    is call('GET', '/records/999/editor', undef, {domain => 'products', editor => 'profile'})->{status}, 404, 'invisible record';
    is $called, 0, 'no callback with invisible identity';
};
subtest '10 canned aggregate types and malformed controls' => sub {
    for my $function (qw(avg sum min)) {
        my $ok = eval { Selecto::CannedPage->new(id => 'types', domain => $f->{domain},
            dataset => {query => $spa->{by_id}{products}{engine}->($ctx)->query, entity_key => 'id'},
            views => [{id => 'totals', kind => 'aggregate', query => $spa->{by_id}{products}{engine}->($ctx)->query->select(
                'status', Selecto::Expression->aggregate($function, $function eq 'min' ? 'name' : 'unit_price')->as('measure'))->group_by('status')}]); 1 };
        ok !$ok, "$function page refused by native CannedPage contract before wire execution";
    }
    my $r = call('POST', '/pages/product-search/query', {schema => 'selecto.spa.page-query-request/v1', pageId => 'product-search', view => 'by_status'});
    is $r->{status}, 200, 'supported aggregate page executes';
    is_deeply [map { $_->{type} } @{$r->{json}{result}{columns} // []}], [qw(text integer)], 'supported group and count types';
    for my $controls ({status => {values => 'active'}}, {status => {values => [{}]}}, {status => {search => []}}, {stock => {min => {}}}, {stock => {max => []}}, {q => {value => {}}}) {
        is call('POST', '/pages/product-search/query', {schema => 'selecto.spa.page-query-request/v1', pageId => 'product-search', controls => $controls})->{status}, 422, 'invalid control shape refused';
    }
};
subtest '11 protocol increments describe implementation support like references' => sub {
    my $minimal = Selecto::API::Spa->new(domains => [{engine => $spa->{by_id}{products}{engine}, domain => $f->{domain}, descriptor => {
        schema => 'selecto.spa.domain-descriptor/v1', id => 'minimal', fields => [{id => 'source.name', type => 'text', label => 'Name'}], capabilities => ['detail']}}]);
    my %features = map { $_ => 1 } @{$minimal->descriptor('minimal')->{protocolFeatures}};
    ok $features{api_console} && $features{grid_export} && $features{row_refresh}, 'implementation increments independent of domain capability metadata';
    is $minimal->request({method => 'POST', path => '/api/selecto/exports/csv', body => {%$q, domainId => 'minimal'}, context => $ctx})->{status}, 501, 'capability still controls availability';
};
subtest '12 saved view compatibility, opaque revisions and safe post-save reload' => sub {
    my $first = call('POST', '/saved-views', {%$q, name => 'Legacy'});
    my $second = call('POST', '/saved-views', {%$q, name => 'Legacy', state => {selected => ['source.status']}});
    is $second->{status}, 200, 'v1 upserts by name';
    is $second->{json}{id}, $first->{json}{id}, 'v1 keeps stable identity';
    my $base = {state => {domainId => 'products'}, name => 'same', revision => 'same'};
    isnt Selecto::Components::Spa::_saved_wire({%$base, id => 'a'}, 'products')->{revision}, Selecto::Components::Spa::_saved_wire({%$base, id => 'b'}, 'products')->{revision}, 'revision binds row identity';
    is call('DELETE', '/saved-views/' . $first->{json}{id}, undef, {domain => 'products'})->{status}, 200, 'v1 delete permits omitted revision';
    my $row = {id => 'metadata', name => 'Metadata', state => {domainId => 'products'}, updated_at => '2026-12-01T00:00:00Z'};
    my @warnings;
    { local $SIG{__WARN__} = sub { push @warnings, @_ };
      is Selecto::Components::Spa::_saved_wire($row, 'products')->{updatedAt}, $row->{updated_at}, 'preserves native optional timestamp'; }
    is scalar(@warnings), 0, 'absent native revision never warns';
    my $actions = Selecto::Components::Actions->available($config, $f->{domain}, undef);
    $actions->[0]{selection}{row_details} = [{id => 'private', label => 'Private', field => 'secret'}, {id => 'name', label => 'Name', field => 'name'}];
    {
        no warnings qw(redefine once);
        local *Selecto::Components::Actions::available = sub { $actions };
        my $d = call('GET', '/domains/products');
        is_deeply $d->{json}{actions}[0]{selection}{rowDetails}, [{id => 'name', label => 'Name', field => 'source.name'}], 'unexposed row detail metadata omitted';
    }
    my $loaded = call('GET', '/records/1/editor', undef, {domain => 'products', editor => 'profile'});
    my $native_load = \&Selecto::Components::RecordEditor::load;
    my $loads = 0;
    no warnings 'redefine';
    local *Selecto::Components::RecordEditor::load = sub { die "reload failed\n" if ++$loads > 1; $native_load->(@_) };
    my $r = call('POST', '/records/1/editor', {schema => 'selecto.spa.record-save-request/v1', domainId => 'products', editorId => 'profile',
        originalToken => $loaded->{json}{originalToken}, values => {'source.name' => 'Committed before reload'}});
    is $r->{status}, 200, 'committed save survives failed reload';
    ok !$r->{json}{authorized}, 'failed reload does not publish a snapshot';
};
subtest '13 byte secret and validated mutable settings' => sub {
    my $s = eval { Selecto::Components::Spa->new(secret => '界' x 32) };
    ok !$s, 'decoded wide secret refused at construction';
    for my $change ([secret => 'short'], [token_max_age => -1], [max_receipts => 0]) {
        my ($method, $value) = @$change;
        ok !eval { $service->$method($value); 1 }, "invalid $method setter refused";
    }
    for my $method (qw(token_max_age max_receipts)) {
        ok !eval { Selecto::Components::Spa->new(secret => 's' x 32, $method => undef); 1 }, "explicit null $method refused at construction";
    }

};
done_testing;
