use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use Mojolicious;
use DBI ();
use lib 't/lib';
use Selecto ();
use Selecto::Components::Config ();
use Selecto::Components::SavedView ();
use TestSelectoComponents;

# Domain v3 statically forbids a shared root from associating to a tenant table,
# and refuses any read, export, or saved view of a tenant domain without a tenant.
my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', undef, undef, {RaiseError => 1, PrintError => 0});
$dbh->do('CREATE TABLE srt_products (id integer primary key, tenant_id integer, name text)');
$dbh->do('CREATE TABLE srt_orders (id integer primary key, tenant_id integer, product_id integer, total integer)');
$dbh->do(q{INSERT INTO srt_products VALUES (1, 7, 'Lamp'), (2, 8, 'Secret Lamp')});
$dbh->do('INSERT INTO srt_orders VALUES (1, 7, 1, 10), (2, 8, 2, 9999)');

eval {
    Selecto::Domain->parse({
        schema_version => 3, name => 'SharedToTenant',
        source => {source_table => 'srt_products', primary_key => 'id', rows => 'shared',
            columns => {id => {type => 'integer'}, name => {type => 'string'}},
            associations => {best => {to => 'orders', on => {id => 'product_id'}, join => 'left', cardinality => 'one'}}},
        schemas => {orders => {source_table => 'srt_orders', primary_key => 'id', rows => {tenant => 'tenant_id'},
            columns => {map { ($_ => {type => 'integer'}) } qw(id tenant_id product_id total)}}},
    });
};
like $@, qr/shared_to_tenant/, 'Domain v3 statically forbids a shared root associating to a tenant table';

my $domain = Selecto::Domain->parse({
    schema_version => 3, name => 'Catalog',
    source => {source_table => 'srt_products', primary_key => 'id', rows => {tenant => 'tenant_id'},
        columns => {id => {type => 'integer'}, tenant_id => {type => 'integer'}, name => {type => 'string'}},
        associations => {best => {to => 'orders', on => {id => 'product_id'}, join => 'left', cardinality => 'one'}}},
    schemas => {orders => {source_table => 'srt_orders', primary_key => 'id', rows => {tenant => 'tenant_id'},
        columns => {map { ($_ => {type => 'integer'}) } qw(id tenant_id product_id total)}}},
});
my $shared_domain = Selecto::Domain->parse({
    schema_version => 3, name => 'SharedCatalog',
    source => {source_table => 'srt_products', primary_key => 'id', rows => 'shared',
        columns => {id => {type => 'integer'}, name => {type => 'string'}}},
});
my $tenant;
my $app = Mojolicious->new;
$app->secrets(['shared-root-tenant']);
$app->log->level('fatal');
my %config = (title => 'Catalog', path => '/explore/goods', websocket_enabled => 0, engine_factory => sub {
    Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter('sqlite', dbh => $dbh),
        (defined($tenant) ? (scope => {tenant => $tenant}) : ()));
});
my %shared_config = (title => 'Shared Catalog', path => '/explore/shared', websocket_enabled => 0, engine_factory => sub {
    Selecto::Engine->new(domain => $shared_domain, adapter => Selecto->adapter('sqlite', dbh => $dbh));
});
$app->plugin('Selecto::Components' => {explorers => {goods => {%config}, shared => {%shared_config}}});
my $config = Selecto::Components::Config->new(id => 'goods', %config);
my $shared_cfg = Selecto::Components::Config->new(id => 'shared', %shared_config);
my $t = Test::Mojo->new($app);
my @sent;
$dbh->sqlite_trace(sub { push @sent, $_[0] if $_[0] =~ /srt_orders/ });

my $url = '/explore/goods?q=1&field=name';
my %reaching = (
    'a field'     => "$url&field=best.total",
    'a filter'    => "$url&filter_field=best.total&filter_op=gt&filter_value=100",
    'an order'    => "$url&order=best.total&direction=asc",
    'an aggregate' => '/explore/goods?q=1&view=aggregate&field=id&group=name&measure=best.total',
    map { ("a $_ export" => "$url&field=best.total&format=$_") } qw(csv tsv json xlsx),
);
for my $label (sort keys %reaching) {
    ($tenant, @sent) = ();
    my $body = $t->get_ok($reaching{$label})->tx->res;
    isnt $body->code, 200, "$label: refused without a tenant" if $label =~ /export/;
    unlike $body->body, qr/9,?999/, "$label: no order of a tenant is shown";
    is_deeply \@sent, [], "$label: and no statement reads the orders";
    $tenant = 7;
    $t->get_ok($reaching{$label})->status_is(200);
    ok scalar(@sent), "$label: a tenant reads its own";
    unlike $t->tx->res->body, qr/9,?999/, "$label: and no other";
}
my $check = sub { Selecto::Components::SavedView->check($_[0], TestSelectoComponents::Controller->new, $_[1])->{ok} ? 1 : 0 };
$tenant = undef;
$t->get_ok('/explore/shared?q=1&field=name')->status_is(200)->content_like(qr/Lamp/, 'shared products alone need no tenant');
is $check->($shared_cfg, '/explore/shared?q=1&field=name'), 1, 'nor does a saved view of them';
is $check->($config, $reaching{'a field'}), 0, 'a saved view that reaches a tenant order is refused without tenant';
$tenant = 7;
is $check->($config, $reaching{'a field'}), 1, 'and a tenant may save it';

done_testing;
