use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use Mojolicious;
use DBI;
use Selecto;
use Selecto::Domain;
use Selecto::Engine;

my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError => 1, PrintError => 0});
$dbh->do('CREATE TABLE items (id integer primary key, label text)');
$dbh->do("INSERT INTO items VALUES (1, 'Synthetic item')");
my $domain = Selecto::Domain->parse({schema_version => 1, name => 'Editor action errors',
    source => {source_table => 'items', primary_key => 'id', fields => [qw(id label)],
        columns => {id => {type => 'integer'}, label => {type => 'string'}}, associations => {}},
    schemas => {}, joins => {},
    writes => {operations => {update => {enabled => 1}}, fields => {label => {updatable => 1}}},
    editors => {item => {fields => [{field => 'label'}], actions => [qw(failing healthy)]}},
    actions => {map { $_ => {label => $_, type => 'bulk_action', scope => 'bulk',
        execution => {kind => 'host', operation => $_}} } qw(failing healthy)},
}, strict => 1);
my $app = Mojolicious->new;
$app->secrets(['synthetic-editor-action-errors']);
$app->mode('development'); # An uncaught exception here would expose the SQL error page.
my $fail_phase;
my @logs;
$app->log->level('error')->on(message => sub { push @logs, [@_[1..$#_]] });
$app->plugin('Selecto::Components' => {websocket_enabled => 0, explorers => {items => {
    path => '/items', default_fields => [qw(id label)],
    engine_factory => sub { Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter(sqlite => dbh => $dbh)) },
    record_editor_context => sub { {actor => 'synthetic', policy => 'synthetic', source => 'memory'} },
    action_handlers => {map { $_ => sub { die 'display must not execute an action' } } qw(failing healthy)},
    action_eligibility_resolvers => {failing => sub {
        my ($c, $request) = @_;
        if (defined($fail_phase) && $request->{phase} eq $fail_phase) {
            $fail_phase = undef; # One transient failure; a later open can recover.
            $dbh->selectrow_array('SELECT private_sql_marker FROM missing_action_table');
        }
        return {1 => 1};
    }},
}}});
my $t = Test::Mojo->new($app);
my $url = '/items/records/1/edit?editor=item';
for my $phase (qw(preview display)) {
    subtest "one $phase database error leaves the editor and other actions usable" => sub {
        @logs = (); $fail_phase = $phase;
        $t->get_ok($url)->status_is(200)
            ->element_exists('form[data-sc-record-editor-form] input[name="record_signature"]')
            ->element_exists('input[name="editor_field_label"][value="Synthetic item"]')
            ->element_exists_not('#sc-record-editor-action-failing')
            ->element_exists('#sc-record-editor-action-healthy')
            ->content_unlike(qr/private_sql_marker|missing_action_table|DBD::SQLite|Stack trace/i);
        ok scalar(grep { $_->[0] eq 'error' && join(' ', @$_) =~ /record editor action failing.*failed:.*missing_action_table/s } @logs),
            'action-specific error is logged at error level';
        $t->get_ok($url)->status_is(200)
            ->element_exists('#sc-record-editor-action-failing')
            ->element_exists('#sc-record-editor-action-healthy');
    };
}
done_testing;
