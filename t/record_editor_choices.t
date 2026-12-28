use 5.034;
use strict;
use warnings;
use DBI;
use Test::More;
use Test::Mojo;
use Mojolicious;
use Selecto;
use Selecto::Components::Config;
use Selecto::Components::RecordEditor;
use Selecto::Components::Spa;

my $db = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError => 1});
$db->do('CREATE TABLE tickets (id INTEGER PRIMARY KEY, org INTEGER, state TEXT)');
$db->do('CREATE TABLE states (id TEXT PRIMARY KEY, org INTEGER, name TEXT)');
$db->do("INSERT INTO states VALUES ('open', 7, 'Open'), ('closed', 7, 'Closed'), ('reopened', 7, 'Reopened'), ('private', 8, 'Private')");
$db->do("INSERT INTO tickets VALUES (1, 7, 'open'), (2, 8, 'private')");
my $domain = Selecto::Domain->parse({
    schema_version => 3, name => 'Tickets',
    source => {source_table => 'tickets', primary_key => 'id', rows => {tenant => 'org'},
        columns => {id => {type => 'integer'}, org => {type => 'integer'},
            state => {type => 'string', write => ['update'], refers_to => 'states'}}},
    schemas => {
        states => {
            source_table => 'states', primary_key => 'id', rows => {tenant => 'org'},
            label_field => 'name', lookup => {},
            columns => {id => {type => 'string'}, org => {type => 'integer'}, name => {type => 'string'}},
        },
    },
    writes => {update => {}},
    annotations => {explorer => {editors => {ticket => {fields => [{field => 'state'}]}}}},
});
my $engine = Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter(sqlite => dbh => $db))->with_tenant(7);
sub stored { $db->selectcol_arrayref('SELECT state FROM tickets ORDER BY id') }

eval { Selecto::Components::RecordEditor->save($engine, 1, {state => 'open'}, {state => 'private'}) };
my $error = $@;
is eval { $error->code }, 'cardinality_mismatch', 'tenant-scoped refers_to atomically refuses foreign state' or diag "$error";
is_deeply stored(), ['open', 'private'], 'refusal stores nothing';

my %config = (
    title => 'Tickets', path => '/tickets', default_fields => [qw(id state)], engine_factory => sub { $engine },
    record_editor_context => sub { {actor => 'pat', policy => 'edit', source => 'memory'} },
);
my $app = Mojolicious->new;
$app->secrets(['synthetic-choice-test-secret']);
$app->plugin('Selecto::Components' => {websocket_enabled => 0, explorers => {tickets => {%config}}});
my $t = Test::Mojo->new($app);
my $url = '/tickets/records/1/edit?editor=ticket';
$t->get_ok($url)->status_is(200);
my %hidden = map { $_->attr('name') => $_->attr('value') }
    @{$t->tx->res->dom->find('form[data-sc-record-editor-form] input[type="hidden"]')->to_array};
$t->post_ok($url => {Accept => 'application/json'} => form => {
    %hidden, editor_field_state => 'private',
})->status_is(409);
is_deeply stored(), ['open', 'private'], 'HTMX form refuses foreign-tenant state';
$t->post_ok($url => {Accept => 'application/json'} => form => {
    %hidden, editor_field_state => 'closed',
})->status_is(200)->json_is('/ok' => 1);
is_deeply stored(), ['closed', 'private'], 'form saves only the visible ticket';

my $config = Selecto::Components::Config->new(%config, id => 'tickets',
    record_editor_handler => sub { $_[1]{default_save}->() });
my $spa = Selecto::Components::Spa->new(secret => 'synthetic-test-secret-' x 3)->api(domains => [{config => $config}]);
my %request = (path => '/api/selecto/records/1/editor', context => {actor_id => 'pat', tenant_id => 7});
my $open = $spa->request({%request, method => 'GET', params => {domain => 'tickets', editor => 'ticket'}});
is $open->{status}, 200, 'SPA editor opens';
my $saved = $spa->request({%request, method => 'POST', body => {
    schema => 'selecto.spa.record-save-request/v1', domainId => 'tickets', editorId => 'ticket',
    originalToken => $open->{json}{originalToken}, values => {'source.state' => 'reopened'},
}});
is $saved->{status}, 200, 'SPA default_save enforces refers_to in the tenant' or diag explain $saved;
is_deeply stored(), ['reopened', 'private'], 'SPA saves only the visible ticket';
done_testing;
