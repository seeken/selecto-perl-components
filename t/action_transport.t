use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use lib 't/lib';
use ActionTransportFixture;

my ($app, $dbh, $calls) = ActionTransportFixture::app();
my @logs;
$app->log->on(message => sub { push @logs, [@_[1..$#_]] });
my $t = Test::Mojo->new($app);
$t->get_ok('/csrf');
my $csrf = $t->tx->res->text;
for my $size (100, 101, 400, 600, 998, 1000) {
    $t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {
        selected_id => [1..$size], csrf_token => $csrf, return_to => '/items',
    })->status_is(200)->json_is('/ok' => 1);
    is $calls->{selected}, $size, "all $size admitted IDs reach the handler";
}
$t->post_ok('/items/actions/review' => {Accept => 'application/json', 'Content-Type' => 'multipart/form-data'} => form => {
    selected_id => [1..1000], csrf_token => $csrf, return_to => '/items',
})->status_is(200)->json_is('/ok' => 1);
is $calls->{selected}, 1000, 'multipart default maximum also reaches the handler';
my $executed = $calls->{actions};
for my $ids ([1..1001], [1,1001]) {
    $t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {
        selected_id => $ids, csrf_token => $csrf,
    })->status_is(@$ids > 1000 ? 422 : 403);
}
$dbh->do('UPDATE items SET ready=0 WHERE id=101');
$t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {
    selected_id => [1..101], csrf_token => $csrf,
})->status_is(403);
is $calls->{actions}, $executed, 'oversized, missing and second-chunk ineligible targets cannot execute';
$t->get_ok('/items')->status_is(200)->header_like('Cache-Control' => qr/no-store/)
    ->header_like(Vary => qr/Cookie/);
$t->post_ok('/items/host/upload' => {'Content-Type' => 'text/plain'} => 'host payload')->status_is(200)->content_is('host handler');

# Discovery admission failures must be operational errors rather than refusals.
$dbh->do('DROP TABLE items');
$t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {
    selected_id => [1], csrf_token => $csrf,
})->status_is(500)->json_is('/ok' => 0);
ok scalar(grep { $_->[0] =~ /^(?:warn|error)$/ && join(' ', @$_) =~ /admission failed/ } @logs), 'database admission failure is logged at error';
is $calls->{actions}, $executed, 'database failure never runs the handler';

# Repeat on execution admission, after preview and input validation succeeded.
($app, $dbh, $calls) = ActionTransportFixture::app();
$app->log->on(message => sub { push @logs, [@_[1..$#_]] });
my $config = $app->build_controller->selecto_components_explorer('items')->config;
$config->action_authorizer(sub { $dbh->do('DROP TABLE items') if $_[1]{phase} eq 'execute'; return 'enabled' });
$t = Test::Mojo->new($app);
$t->get_ok('/csrf'); $csrf = $t->tx->res->text;
@logs = ();
$t->post_ok('/items/actions/review' => {Accept => 'application/json'} => form => {
    selected_id => [1], csrf_token => $csrf,
})->status_is(500);
ok scalar(grep { $_->[0] eq 'error' && join(' ', @$_) =~ /admission failed/ } @logs), 'execution admission error is logged';
is $calls->{actions}, 0, 'execution admission DB error never runs the handler';
done_testing;
