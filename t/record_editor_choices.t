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
use Selecto::Domain::Choices;

my $db = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError => 1});
$db->do('CREATE TABLE tickets (id INTEGER PRIMARY KEY, org INTEGER, state TEXT)');
$db->do("INSERT INTO tickets VALUES (1, 7, 'open'), (2, 8, 'private')");
my $domain = Selecto::Domain->parse({
    schema_version => 1, name => 'Tickets',
    source => {source_table => 'tickets', primary_key => 'id', tenant_field => 'org',
        fields => [qw(id org state)], associations => {},
        columns => {id => {type => 'integer'}, org => {type => 'integer'},
            state => {type => 'string', choice_source => 'states'}}},
    schemas => {}, joins => {},
    choice_sources => {states => {domain => 'states', value_field => 'id', label_field => 'name'}},
    writes => {operations => {update => {enabled => 1}}, fields => {state => {updatable => 1}},
        scope => {tenant => {field => 'org'}}},
    editors => {ticket => {fields => [{field => 'state'}]}},
});
my $engine = Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter(sqlite => dbh => $db))->with_tenant(7);
my @asked;
my $resolver = sub {
    my ($request) = @_;
    push @asked, [@$request{qw(tenant field value)}];
    return $request->{tenant} == 7 && $request->{value} ne 'private'
        ? Selecto::Domain::Choices->valid('found')
        : Selecto::Domain::Choices->invalid('not_found');
};
sub stored { $db->selectcol_arrayref('SELECT state FROM tickets ORDER BY id') }

for my $case ([[], 'choice_membership_resolver_required'],
              [[choice_membership_resolver => $resolver], 'choice_membership_invalid']) {
    my ($options, $code) = @$case;
    eval { Selecto::Components::RecordEditor->save($engine, 1, {state => 'open'}, {state => 'private'}, @$options) };
    my $error = $@;
    is eval { $error->code }, $code, 'core refusal reaches the caller' or diag "$error";
    is_deeply stored(), ['open', 'private'], 'refusal stores nothing';
}
my %config = (
    title => 'Tickets', path => '/tickets', default_fields => [qw(id state)], engine_factory => sub { $engine },
    record_editor_context => sub { {actor => 'pat', policy => 'edit', source => 'memory'} },
    choice_sources => {states => sub { [{value => 'private', label => 'Private'}] }},
    choice_membership_resolver => $resolver,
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
is $saved->{status}, 200, 'SPA default_save uses the host check' or diag explain $saved;
is_deeply stored(), ['reopened', 'private'], 'SPA saves only the visible ticket';
is_deeply \@asked, [[7, 'state', 'private'], [7, 'state', 'closed'], [7, 'state', 'reopened']],
    'the host checks each submitted choice in its tenant';
done_testing;
