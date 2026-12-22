use 5.034;
use strict;
use warnings;
use Test::More;
require './examples/spa-wire.pl';

# The host authorizer decides on the validated request, not on its rows alone,
# for a SPA preview and again for the apply.
my $f = build_spa(secret => 'synthetic-authorize-secret-' x 3);
my ($spa, $config, $dbh) = @{$f}{qw(spa config dbh)};
sub call {
    my ($path, $body) = @_;
    return $spa->request({method => 'POST', path => "/api/selecto/actions/$path", body => $body, params => {}, context => {actor_id => 'example', tenant_id => 7}});
}
sub status { return $dbh->selectrow_array('SELECT status FROM spa_products WHERE id = ?', undef, $_[0]) }
my (@asked, $rule);
$config->{action_authorizer} = sub { my ($c, $request) = @_; push @asked, $request; return $rule->($request) };
my $full = sub { return grep { exists $_->{target}{inputs} } @asked };

my $retire = {domainId => 'products', selectedIds => [1], inputs => {status => 'retired'}};
my $before = status(1);
$rule = sub { return (($_[0]{target}{inputs} // {})->{status} // '') eq 'retired' ? {status => 'disabled', reason => 'Private reason.'} : 'enabled' };
my $r = call('set_status/preview', $retire);
is $r->{status}, 403, 'a refused input stops the preview';
is $r->{json}{error}{code}, 'action_not_authorized', 'with the public code';
ok !$r->{json}{previewToken}, 'and no token';
unlike JSON::PP::encode_json($r->{json}), qr/Private reason/, 'or host reason';
my ($asked) = $full->();
is $asked->{phase}, 'preview', 'the preview phase';
is_deeply $asked->{target}, {ids => [1], inputs => {status => 'retired'}, groups => $asked->{target}{groups}}, 'with rows, inputs and groups';
is call('set_status/preview', {%$retire, inputs => {status => 'active'}})->{status}, 200, 'another input is allowed';

$rule = sub { 'enabled' };
my $apply = {%$retire, previewToken => call('set_status/preview', $retire)->{json}{previewToken}, idempotencyKey => 'authorize-1'};
$rule = sub { return $_[0]{phase} eq 'execute' && exists $_[0]{target}{inputs} ? 'hidden' : 'enabled' };
@asked = ();
is call('set_status/apply', $apply)->{status}, 403, 'a grant withdrawn after the preview stops the apply';
is_deeply [map { $_->{phase} } $full->()], ['execute'], 'in the execute phase';
is status(1), $before, 'nothing was written';
$rule = sub { 'enabled' };
is call('set_status/apply', $apply)->{status}, 200, 'the same request applies once it is allowed';
is status(1), 'retired', 'and writes';

my ($definition) = grep { $_->{id} eq 'group_status' } @{$spa->request({method => 'GET', path => '/api/selecto/domains', params => {}, context => {actor_id => 'example', tenant_id => 7}})->{json}[0]{actions}};
my $grouped = {domainId => 'products', selectedIds => [2, 3], groups => [
    {markerId => $definition->{selection}{palette}[0]{id}, selectedIds => [2], inputs => {status => 'retired'}},
    {markerId => $definition->{selection}{palette}[1]{id}, selectedIds => [3], inputs => {status => 'active'}}]};
$rule = sub { return (grep { ($_->{inputs}{status} // '') eq 'retired' } @{$_[0]{target}{groups} // []}) ? 'disabled' : 'enabled' };
is call('group_status/preview', $grouped)->{status}, 403, 'the inputs of a group are decided on too';

done_testing;
