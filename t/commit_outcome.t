use 5.034;
use strict;
use warnings;
use Test::More;
use File::Temp qw(tempdir);
use Test::Mojo;
use lib 't/lib';
use ActionTransportFixture ();
use Selecto::API::Spa::Wire ();
use Selecto::Components::Spa::ReceiptStore ();
require './examples/spa-wire.pl';

# A write whose COMMIT got no answer. Needs no server: SQLite commits, and then a
# commit callback fails as a lost connection does. Selecto closes the handle, so
# the host connects again for the next request.
my $MESSAGE = 'The connection was lost while the write was being saved. It may have been saved.';
my $UNKNOWN = {code => 'transaction_outcome_unknown', message => $MESSAGE, details => {transaction_state => 'unknown'}};

my $file = tempdir(CLEANUP => 1) . '/spa.db';
my $f = build_spa(secret => 'synthetic-commit-secret-' x 3);
$f->{dbh}->sqlite_backup_to_file($file);
my ($dbh, $commits, $lose, $refuse) = (undef, 0, 0, 0);
my $connect = sub {
    return $dbh if $dbh && $dbh->{Active};
    $dbh = DBI->connect("dbi:SQLite:dbname=$file", '', '', {RaiseError => 1, PrintError => 0});
    $dbh->{Callbacks} = {commit => sub {
        $commits++;
        die "private driver text: database is locked\n" if $refuse;
        return unless $lose;
        { local $_[0]->{Callbacks} = {}; $_[0]->commit }
        die "private driver text\n";
    }};
    return $dbh;
};
my $engine = sub { return Selecto::Engine->new(domain => $f->{domain}, adapter => Selecto->adapter(sqlite => (dbh => $connect->())), scope => {tenant => 7}) };
$f->{spa}{by_id}{products}{engine} = $engine;
my $handled = 0;
$f->{config}{engine_factory} = $engine;
$f->{config}{action_handlers}{set_status} = sub {
    my (undef, $request) = @_;
    $handled++;
    my $native = $engine->();
    my $done = $native->execute_action($native->plan_action({action => 'set_status',
        target => {ids => $request->{selected_ids}}, inputs => $request->{inputs}}));
    return {ok => 1, affected_rows => $done->{result}->affected_rows};
};
my $call = sub {
    my ($method, $path, $body, $params) = @_;
    return $f->{spa}->request({method => $method, path => "/api/selecto$path", body => $body, params => $params // {},
        context => {actor_id => 'example', tenant_id => 7}});
};
my $value = sub { return scalar $connect->()->selectrow_array("SELECT $_[0] FROM spa_products WHERE id = ?", undef, $_[1]) };
my $unknown = sub {
    my ($response, $label) = @_;
    is($response->{status}, 500, "$label: HTTP 500");
    my %error = %{$response->{json}{error}};
    delete $error{issues};
    is_deeply(\%error, $UNKNOWN, 'the answer of the write route');
};
my $apply = sub {
    my ($id, $key) = @_;
    my $request = {domainId => 'products', selectedIds => [$id], inputs => {status => 'retired'}};
    my $preview = $call->('POST', '/actions/set_status/preview', $request);
    return {%$request, previewToken => $preview->{json}{previewToken}, idempotencyKey => $key};
};

subtest 'a SPA action keeps its key' => sub {
    my $request = $apply->(1, 'lost');
    ($lose, $handled) = (1, 0);
    $unknown->($call->('POST', '/actions/set_status/apply', $request), 'the action');
    $lose = 0;
    $unknown->($call->('POST', '/actions/set_status/apply', $request), 'the same request again');
    is($handled, 1, 'and the action does not run again');
    is($value->('status', 1), 'retired', 'the database did save it');
    is($call->('POST', '/actions/set_status/apply', {%$request, %{$apply->(2, 'lost')}})->{json}{error}{code},
        'action_idempotency_conflict', 'another request cannot take the key');
};

subtest 'a refused COMMIT releases the key' => sub {
    my $request = $apply->(2, 'refused');
    ($refuse, $handled) = (1, 0);
    my $refused = $call->('POST', '/actions/set_status/apply', $request);
    isnt($refused->{json}{error}{code}, 'transaction_outcome_unknown', 'it is not unknown');
    $refuse = 0;
    is($value->('status', 2), 'active', 'nothing was saved');
    is($call->('POST', '/actions/set_status/apply', $request)->{status}, 200, 'the same key can retry');
    is($handled, 2, 'and runs the action');
};

subtest 'a store that cannot take the outcome keeps the reservation' => sub {
    my $store = $f->{service}->receipt_store;
    my $request = $apply->(4, 'store');
    no warnings 'redefine';
    local *Selecto::Components::Spa::ReceiptStore::Memory::complete = sub { die "store lost\n" };
    ($lose, $handled) = (1, 0);
    $unknown->($call->('POST', '/actions/set_status/apply', $request), 'the action');
    $lose = 0;
    is($call->('POST', '/actions/set_status/apply', $request)->{json}{error}{code}, 'action_in_progress', 'a repeat is refused');
    is($handled, 1, 'and the action does not run again');
};

subtest 'the Engine receipt store' => sub {
    my $receipts = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError => 1, PrintError => 0});
    $receipts->do('CREATE TABLE receipts (receipt_key TEXT PRIMARY KEY, digest TEXT, status TEXT, result_json TEXT, expires_at INTEGER)');
    my @fields = qw(receipt_key digest status result_json expires_at);
    my $domain = Selecto::Domain->parse({name => 'Receipts', source => {source_table => 'receipts', primary_key => 'receipt_key',
        fields => \@fields, columns => {map { $_ => {type => $_ eq 'expires_at' ? 'integer' : 'string'} } @fields}, associations => {}},
        writes => {operations => {map { $_ => {enabled => 1} } qw(insert update delete)}, fields => {map { $_ => {insertable => 1, updatable => 1} } @fields}}});
    local $f->{service}{receipt_store} = Selecto::Components::Spa::ReceiptStore::Engine->new(
        engine => Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter(sqlite => (dbh => $receipts))));
    my $request = $apply->(5, 'shared');
    ($lose, $handled) = (1, 0);
    $unknown->($call->('POST', '/actions/set_status/apply', $request), 'the action');
    $lose = 0;
    is($receipts->selectrow_array('SELECT status FROM receipts'), 'unknown', 'the row does not say applied');
    $unknown->($call->('POST', '/actions/set_status/apply', $request), 'the same request again');
    is($handled, 1, 'and the action does not run again');
};

subtest 'the SPA record editor' => sub {
    my $loaded = $call->('GET', '/records/7/editor', undef, {domain => 'products', editor => 'profile'});
    ($lose, $commits) = (1, 0);
    $unknown->($call->('POST', '/records/7/editor', {schema => 'selecto.spa.record-save-request/v1', domainId => 'products',
        editorId => 'profile', originalToken => $loaded->{json}{originalToken}, values => {'source.name' => 'Saved name'}}), 'a record');
    $lose = 0;
    is($commits, 1, 'one COMMIT');
    is($value->('name', 7), 'Saved name', 'the database did save it');
};

subtest 'the pages do not say "not saved"' => sub {
    my ($app) = ActionTransportFixture::app();
    my $config = $app->build_controller->selecto_components_explorer('items')->config;
    my $fail = sub { Selecto::Error->throw('transaction_outcome_unknown', $MESSAGE, {transaction_state => 'unknown'}) };
    $config->record_editor_handler($fail);
    $config->{action_handlers}{review} = $fail;
    my $t = Test::Mojo->new($app);
    $t->get_ok('/csrf');
    my $csrf = $t->tx->res->text;
    $t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {selected_id => [1], csrf_token => $csrf})
        ->status_is(500)->json_is('/code' => 'transaction_outcome_unknown')->json_is('/message' => $MESSAGE);
    my $form = $t->get_ok('/items/records/1/edit?editor=item')->status_is(200)->tx->res->dom->at('form[data-sc-record-editor-form]');
    my %fields = map { $_->attr('name') => $_->attr('value') // '' } $form->find('input[name]')->each;
    $t->post_ok($form->attr('action') => {Accept => 'application/json'} => form => {%fields, editor_field_label => 'New label'})
        ->status_is(500)->json_is('/code' => 'transaction_outcome_unknown')->json_is('/message' => $MESSAGE);
};

subtest 'an action that a person has to confirm' => sub {
    my %answer = (
        action_needs_confirmation => [422, 'A person has to confirm this action.'],
        action_confirmation_outdated =>
            [409, 'This action or one of its rows is not what was confirmed. Nothing was changed. Review it again.'],
    );
    for my $code (sort keys %answer) {
        my ($status, $message) = @{$answer{$code}};
        my $refuse = sub { Selecto::Error->throw($code, 'text for the host', {action => 'review'}) };
        my ($app) = ActionTransportFixture::app();
        $app->build_controller->selecto_components_explorer('items')->config->{action_handlers}{review} = $refuse;
        my $t = Test::Mojo->new($app);
        my $csrf = $t->get_ok('/csrf')->tx->res->text;
        $t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {selected_id => [1], csrf_token => $csrf})
            ->status_is($status, $code)->json_is('/code' => $code)->json_is('/message' => $message);
        my $spa = Selecto::API::Spa::Wire->failure(undef, eval { $refuse->(); 1 } ? undef : $@);
        is($spa->{status}, $status, "$code in the SPA");
        is_deeply([@{$spa->{json}{error}}{qw(code message)}], [$code, $message], 'with the same text');
    }
};

done_testing;
