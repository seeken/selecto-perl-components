use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use DBI ();
use JSON::PP ();
use Mojolicious;
use Selecto;
use Selecto::Components;
use Selecto::Components::I18N;
use Selecto::Components::Spa::Descriptor;

# Invoice lines of two tenants, whose subscriptions and plans have equal names.
# Line 4 of tenant a has a subscription that points at a plan of tenant b.
sub table {
    my ($name, $columns, $associations) = @_;
    return {source_table => $name, primary_key => 'id', tenant_field => 'org',
        columns => {id => {type => 'integer'}, org => {type => 'string'}, %$columns}, associations => $associations // {}};
}
sub one { return {queryable => $_[0], owner_key => $_[1], related_key => 'id', cardinality => 'one'} }
my $source = table('lines', {amount => {type => 'integer'}, subscription_id => {type => 'integer'}}, {subscription => one('subscriptions', 'subscription_id')});
delete $source->{tenant_field};
my $domain = Selecto::Domain->parse({
    schema_version => 2, name => 'Lines', extensions => {i18n => {namespace => 'test.lines', terms => {}}}, tenant => {field => 'org'}, tenant_required => JSON::PP::true, source => $source,
    schemas => {
        subscriptions => table('subscriptions', {code => {type => 'string'}, plan_id => {type => 'integer'}, old_plan_id => {type => 'integer'}}, {
            plan => one('plans', 'plan_id'), old_plan => one('plans', 'old_plan_id'),
            notes => {queryable => 'notes', owner_key => 'id', related_key => 'subscription_id', cardinality => 'many'},
        }),
        plans => table('plans', {name => {type => 'string', label => 'Plan name', link => {url_template => '/plans/{{id}}'}}, cost => {type => 'integer', hidden => JSON::PP::true}, owner_id => {type => 'integer'}},
            {owner => one('owners', 'owner_id')}),
        owners => table('owners', {name => {type => 'string'}}),
        notes  => table('notes', {subscription_id => {type => 'integer'}, body => {type => 'string'}}),
    },
    joins => {subscription => {type => 'left', joins => {plan => {type => 'left', joins => {owner => {type => 'left'}}}, notes => {type => 'left'}}}},
}, strict => 1);

my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError => 1, PrintError => 0});
$dbh->do($_) for
    'CREATE TABLE owners (id integer primary key, org text, name text)',
    'CREATE TABLE plans (id integer primary key, org text, name text, cost integer, owner_id integer)',
    'CREATE TABLE subscriptions (id integer primary key, org text, code text, plan_id integer, old_plan_id integer)',
    'CREATE TABLE notes (id integer primary key, org text, subscription_id integer, body text)',
    'CREATE TABLE lines (id integer primary key, org text, amount integer, subscription_id integer)',
    q{INSERT INTO owners VALUES (1,'a','Ann'), (2,'b','Bea')},
    q{INSERT INTO plans VALUES (1,'a','Basic',1,1), (2,'a','Large',2,1), (3,'b','SecretB',3,2)},
    q{INSERT INTO subscriptions VALUES (1,'a','s1',1,2), (2,'a','s2',2,1), (3,'b','s3',3,3), (4,'a','s4',3,1)},
    q{INSERT INTO lines VALUES (1,'a',10,1), (2,'a',20,2), (3,'b',400,3), (4,'a',1000,4), (5,'a',5,1)};
my $adapter = Selecto->adapter(sqlite => (dbh => $dbh));

sub app {
    my ($engine) = @_;
    my $app = Mojolicious->new;
    $app->secrets(['nested-joins-fixture']);
    $app->log->level('fatal');
    $app->plugin('Selecto::Components' => {websocket_mode => 'public', explorers => {lines => {
        path => '/lines', title => 'Lines', default_fields => [qw(id subscription.plan.name)], engine_factory => sub { $engine },
        measures => [{id => 'total', label => 'Total', aggregate => 'sum', field => 'amount'}],
    }}});
    return Test::Mojo->new($app);
}
sub rows {
    my ($t, %input) = @_;
    $t->get_ok('/lines' => form => \%input)->status_is(200) or diag substr($t->tx->res->body, 0, 600);
    return [map { join '|', map { $_->all_text =~ s/\A\s+|\s+\z//gr } @{$_->find('td')} } @{$t->tx->res->dom->find('.sc-results tbody tr')}];
}
my %test   = map { $_ => app(Selecto::Engine->new(domain => $domain, adapter => $adapter)->with_tenant($_)) } qw(a b);
my $config = $test{a}->app->build_controller->selecto_components_explorer('lines')->config;

subtest 'what is offered' => sub {
    my %field = map { $_->{path} => $_ } @{$config->field_catalog($domain)};
    is($field{'subscription.plan.name'}{label}, 'Subscription - Plan - Plan name', 'a column two joins away');
    is($field{'subscription.plan.name'}{picker_group_label}, 'Subscription', '  in the group of the first join');
    is($field{'subscription.plan.name'}{link}{id_field}, 'subscription.plan.id', '  with the link of its own row');
    ok($field{'subscription.plan.owner.name'}, 'and three');
    ok(!$field{'subscription.plan.cost'}, 'a hidden column is not');
    is_deeply([grep { /old_plan\.|notes/ } keys %field], [], 'nor an undeclared join, nor one to many rows');
    my ($wire) = grep { $_->{id} eq 'subscription.plan.name' } @{Selecto::Components::Spa::Descriptor->build($config, $domain)->{fields}};
    ok($wire->{groupable} && $wire->{sortable} && !$wire->{relationship}, 'the SPA has it as an ordinary column');
};

subtest 'lists' => sub {
    my $rows = rows($test{a});
    is(scalar(@$rows), 4, 'the default fields: every line of the tenant');
    like("@$rows", qr/Basic.*Large/, '  with its plan');
    is_deeply(rows($test{a}, view => 'detail', field => [qw(id subscription.plan.owner.name)], filter_field => 'subscription.plan.name', filter_op => 'eq', filter_value => 'Large'), ['2|Ann'], 'a filter');
    is_deeply([map { (split /\|/)[0] } @{rows($test{a}, view => 'detail', field => [qw(id subscription.plan.name)], filter_field => 'subscription.plan.name', filter_op => 'not_null', order => 'subscription.plan.name', direction => 'desc')}]->[0], 2, 'an order');
};

subtest 'groups' => sub {
    my $rows = rows($test{a}, view => 'aggregate', group => 'subscription.plan.name', measure => 'total');
    ok((grep { /Basic.*\b15\b/ } @$rows), 'Basic has both of its lines') or diag explain $rows;
    ok((grep { /Large.*\b20\b/ } @$rows), 'Large has one');
};

subtest 'a plan of the other tenant shows nothing' => sub {
    for my $input ({}, {view => 'aggregate', group => 'subscription.plan.name', measure => 'total'}, {view => 'detail', field => [qw(id subscription.plan.name subscription.plan.owner.name)]}) {
        rows($test{a}, %$input);
        $test{a}->content_unlike(qr/SecretB|Bea/);
    }
    is_deeply(rows($test{b}, view => 'detail', field => [qw(id subscription.plan.name)]), ['3|SecretB'], 'its own tenant has it');
    is_deeply([grep { /\A\d/ } @{rows($test{a}, view => 'detail', field => ['id'], filter_field => 'subscription.plan.name', filter_op => 'eq', filter_value => 'SecretB')}], [], 'and it cannot be found by name');
    app(Selecto::Engine->new(domain => $domain, adapter => $adapter))->get_ok('/lines')->content_unlike(qr/Basic|SecretB/, 'without a tenant there are no rows');
};

subtest 'labels for translators' => sub {
    my ($term) = grep { $_->{semantic} eq 'fields.subscription.plan.name.label' } @{Selecto::Components::I18N->terms($domain)};
    is($term && $term->{default}, 'Subscription - Plan - Plan name', 'the column has one');
};

done_testing;
