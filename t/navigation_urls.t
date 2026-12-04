use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use lib 't/lib';
use TestSelectoComponents;
use Selecto::Components::RowActions ();
use Mojo::URL;

my $spec = TestSelectoComponents::config();
my ($destination, $ok) = ('/explore/products?q=1#row', 1);
$spec->{action_handlers}{mark_for_review} = sub {
    return {ok => $ok, return_to => $destination, records => [
        {id => 1, url => $destination, details => [{text => 'Related', url => $destination}]},
    ]};
};
my $app = Mojolicious->new;
$app->secrets(['synthetic-navigation-fixture']);
$app->plugin('Selecto::Components' => {explorers => {products => $spec}});
$app->routes->get('/csrf')->to(cb => sub { $_[0]->render(text => $_[0]->csrf_token) });
my $t = Test::Mojo->new($app);
$t->get_ok('/csrf')->status_is(200);
my $csrf = $t->tx->res->text;
my $default = '/explore/products';
my @invalid = ('javascript:window.__navigationMarker=1;void(0)', 'data:text/html,synthetic',
    'https://elsewhere.test/explore/products', '//elsewhere.test/explore/products',
    '//localhost/explore/products', '/\\elsewhere.test/explore/products', '\\elsewhere.test',
    " /explore/products", "/explore/products\n", '/different', undef, [], {});
for my $success (1, 0) {
    $ok = $success;
    for my $value (@invalid, '/explore/products?q=1#row') {
        $destination = $value;
        my $valid = defined($value) && !ref($value) && $value eq '/explore/products?q=1#row';
        my $expected = $valid ? $value : $default;
        $t->post_ok('/explore/products/actions/mark_for_review' => {Accept => 'application/json'} => form => {
            csrf_token => $csrf, selected_id => 101, action_input_reason => 'Synthetic reason',
            return_to => '/explore/products?q=submitted',
        })->status_is($ok ? 200 : 422)->json_is('/return_to' => $expected);
        # A different local path is allowed for result links, but never for return_to.
        my $link = defined($value) && !ref($value) && $value eq '/different' ? $value : $valid ? $value : undef;
        $t->json_is('/records/0/url' => $link)->json_is('/records/0/details/0/url' => $link);
    }
}
my $config = Selecto::Components::Config->new(%$spec, id => 'products');
for my $value (@invalid) {
    is Selecto::Components::_safe_return_to($config, $value), $default,
        'submitted/editor return target uses the same rule';
}
is Selecto::Components::_safe_return_to($config, '/explore/products?q=1#row'),
    '/explore/products?q=1#row', 'local query and fragment survive';
for my $value (grep { !defined($_) || ref($_) || $_ !~ m{\Ahttps?://} } @invalid) {
    next if defined($value) && !ref($value) && $value eq '/different';
    is(Selecto::Components::RowActions->safe_url($value), undef, 'unsafe row destinations are omitted');
}
is(Selecto::Components::RowActions->safe_url('/orders/42?q=1#row'), '/orders/42?q=1#row',
    'valid local row destination survives');
$ok = 1;
$destination = 'javascript:window.__navigationMarker=1';
$t->post_ok('/explore/products/actions/mark_for_review' => form => {
    csrf_token => $csrf, selected_id => 101, action_input_reason => 'Synthetic reason',
    return_to => '//elsewhere.test/explore/products',
})->status_is(302)->header_is(Location => $default);
eval { Selecto::Components::Config->new(%$spec, id => 'products', path => '//elsewhere') };
like $@, qr/explorer path/, 'configuration cannot generate protocol-relative endpoints';
for my $value (Mojo::URL->new('/orders/7'), Mojo::URL->new('javascript:alert(1)'), undef) {
    $destination = $value;
    $t->post_ok('/explore/products/actions/mark_for_review' => {Accept => 'application/json'} => form => {
        csrf_token => $csrf, selected_id => 101, action_input_reason => 'Synthetic reason',
        return_to => $default,
    })->status_is(200);
    my $record = $t->tx->res->json->{records}[0];
    if (defined($value) && "$value" eq '/orders/7') {
        is $record->{url}, '/orders/7', 'Mojo::URL record link is stringified';
        is $record->{details}[0]{url}, '/orders/7', 'Mojo::URL detail link is stringified';
    } else {
        ok !exists($record->{url}), 'invalid or undef record URL is removed';
        ok !exists($record->{details}[0]{url}), 'invalid or undef detail URL is removed';
    }
}
my $unlinked = Selecto::Components::_safe_action_record({id => 7, details => [{text => 'No link'}]});
ok !exists($unlinked->{url}), 'missing record URL remains absent';
ok !exists($unlinked->{details}[0]{url}), 'missing detail URL remains absent';
is Selecto::Components::_safe_return_to($config, Mojo::URL->new('/explore/products?q=object#row')),
    '/explore/products?q=object#row', 'Mojo::URL return target retains query and fragment';
done_testing;
