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

# Products are shared by all tenants; the orders that they join are not. An
# engine without a tenant shows products, and refuses what reaches an order.
my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', undef, undef, {RaiseError => 1, PrintError => 0});
$dbh->do('CREATE TABLE srt_products (id integer primary key, name text)');
$dbh->do('CREATE TABLE srt_orders (id integer primary key, tenant_id integer, product_id integer, total integer)');
$dbh->do(q{INSERT INTO srt_products VALUES (1, 'Lamp')});
$dbh->do('INSERT INTO srt_orders VALUES (1, 7, 1, 10), (2, 8, 1, 9999)');
my $domain = Selecto::Domain->parse({
    schema_version => 1, name => 'Catalog',
    source => {source_table => 'srt_products', primary_key => 'id', fields => [qw(id name)],
        columns => {id => {type => 'integer'}, name => {type => 'string'}},
        associations => {best => {queryable => 'orders', owner_key => 'id', related_key => 'product_id', cardinality => 'one'}}},
    schemas => {orders => {source_table => 'srt_orders', primary_key => 'id', tenant_field => 'tenant_id',
        fields => [qw(id tenant_id product_id total)], associations => {},
        columns => {map { ($_ => {type => 'integer'}) } qw(id tenant_id product_id total)}}},
    joins => {best => {type => 'left'}},
});
my $tenant;
my $app = Mojolicious->new;
$app->secrets(['shared-root-tenant']);
$app->log->level('fatal');
my %config = (title => 'Catalog', path => '/explore/goods', websocket_enabled => 0, engine_factory => sub {
    Selecto::Engine->new(domain => $domain, adapter => Selecto->adapter('sqlite', dbh => $dbh),
        (defined($tenant) ? (scope => {tenant => $tenant}) : ()));
});
$app->plugin('Selecto::Components' => {explorers => {goods => {%config}}});
my $config = Selecto::Components::Config->new(id => 'goods', %config);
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
my $check = sub { Selecto::Components::SavedView->check($config, TestSelectoComponents::Controller->new, $_[0])->{ok} ? 1 : 0 };
$tenant = undef;
$t->get_ok($url)->status_is(200)->content_like(qr/Lamp/, 'products alone need no tenant');
is $check->($url), 1, 'nor does a saved view of them';
is $check->($reaching{'a field'}), 0, 'a saved view that reaches an order is refused';
$tenant = 7;
is $check->($reaching{'a field'}), 1, 'and a tenant may save it';

done_testing;
