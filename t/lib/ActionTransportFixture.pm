package ActionTransportFixture;
use strict;
use warnings;
use Mojolicious;
use DBI;
use Selecto;
use Selecto::Domain;
use Selecto::Engine;

sub app {
    my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError => 1, PrintError => 0});
    $dbh->do('CREATE TABLE items (id integer primary key, label text, ready integer)');
    $dbh->do("INSERT INTO items VALUES (?, 'Synthetic item', 1)", undef, $_) for 1..1000;
    my $domain = Selecto::Domain->parse({
        schema_version => 3, name => 'synthetic_items', label => 'Synthetic items',
        source => {
            source_table => 'items', primary_key => 'id', rows => 'shared',
            columns => {
                id => {type => 'integer'},
                label => {type => 'string', write => ['update']},
                ready => {type => 'boolean'},
            },
        },
        writes => {update => {}},
        actions => {
            review => {
                label => 'Review',
                targets => {min => 1, max => 1000},
                form => {offer_if => 'ready'},
                inputs => {note => {type => 'string', label => 'Note'}},
                host => {command => 'review'},
            },
        },
        annotations => {
            explorer => {
                editors => {
                    item => {
                        label => 'Edit item',
                        fields => [{field => 'label', required => JSON::PP::true}],
                        actions => ['review'],
                    },
                },
                detail_actions => {
                    edit_item => {
                        name => 'Edit item', type => 'record_editor',
                        required_fields => ['id'],
                        payload => {editor => 'item', target_field => 'id', title => 'Edit item'},
                    },
                },
            },
        },
    }, strict => 1);
    my $app = Mojolicious->new;
    $app->secrets(['synthetic-action-transport-only']);
    $app->log->level('error');
    my %calls = (actions => 0, saves => 0, gets => 0);
    $app->hook(before_routes => sub { $calls{gets}++ if $_[0]->req->method eq 'GET' && $_[0]->req->url->path eq '/items' });
    $app->routes->get('/calls')->to(cb => sub { $_[0]->render(json => \%calls) });
    $app->routes->get('/csrf')->to(cb => sub { $_[0]->render(text => $_[0]->csrf_token) });
    $app->routes->get('/other')->to(cb => sub { $_[0]->render(text => 'Other host page') });
    $app->routes->post('/items/host/upload')->to(cb => sub { $_[0]->render(text => 'host handler') });
    $app->plugin('Selecto::Components' => {websocket_enabled => 0, explorers => {items => {
        path => '/items', default_fields => [qw(id label)], default_row_click_action => 'edit_item',
        engine_factory => sub { Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter(sqlite => dbh => $dbh)) },
        record_editor_context => sub { {actor => 'synthetic-actor', policy => 'synthetic-policy', source => 'memory'} },
        record_editor_handler => sub {
            my ($c, $request) = @_; $calls{saves}++;
            $dbh->do('UPDATE items SET label=? WHERE id=?', undef, $request->{assignments}{label}, $request->{target_id});
            return {ok => 1, message => 'Synthetic save ran'};
        },
        action_handlers => {review => sub { $calls{actions}++; $calls{selected} = scalar @{$_[1]{selected_ids}};
            return {ok => 1, message => 'Synthetic action ran'} }},
    }}});
    return ($app, $dbh, \%calls) if wantarray;
    return $app;
}
1;
