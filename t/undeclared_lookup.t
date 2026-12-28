use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use Mojolicious;
use Storable qw(dclone);
use lib 't/lib';
use TestSelectoComponents;
use Selecto::Components::Actions;
use Selecto::Domain;
use Selecto::Engine;

# A host narrows the domain per user. Without the co-domain of a lookup, the
# action that needs it answers like one that was never declared, and the other
# actions stay.
my @log;
my $app = sub {
    my ($edit) = @_;
    my $spec = TestSelectoComponents::config();
    my $factory = $spec->{engine_factory};
    $spec->{engine_factory} = sub {
        my $engine = $factory->(@_);
        my $contract = dclone($engine->domain->as_document);
        $edit->($contract);
        return Selecto::Engine->new(domain => Selecto::Domain->parse($contract), adapter => $engine->adapter);
    };
    my $app = Mojolicious->new;
    $app->secrets(['undeclared-lookup']);
    $app->log->level('warn');
    $app->log->unsubscribe('message')->on(message => sub { my ($log, $level, @lines) = @_; push @log, "$level @lines" });
    $app->plugin('Selecto::Components' => {explorers => {products => $spec}});
    return ($app, $spec);
};
my $lookup = '/lookups/carrier_party_id?q=north&selected_id=101&selected_id=102';
my $offered = sub {
    my ($app, $spec) = @_;
    my $config = Selecto::Components::Config->new(%$spec, id => 'products');
    my $c = $app->build_controller;
    return map { $_->{id} } @{Selecto::Components::Actions->available($config, $config->engine($c)->domain, $c)};
};

my @declared = $offered->($app->(sub { }));
ok scalar(grep { $_ eq 'consolidate' } @declared), 'the action is offered where its co-domain is declared';
ok @declared > 1, 'among others';

my ($narrowed, $spec) = $app->(sub { delete $_[0]{schemas}{carriers}{lookup} });
is_deeply [$offered->($narrowed, $spec)], [grep { $_ ne 'consolidate' } @declared], 'without lookup declaration only that action is gone';
ok scalar(grep { /\Awarn .*consolidate is not available: .*unknown lookup target carriers/ } @log), 'the log says why';

my $t = Test::Mojo->new($narrowed);
my $answer = sub {
    my ($method, $path, @args) = @_;
    my $res = $t->ua->$method("/explore/products/actions/$path", {Accept => 'application/json'}, @args)->result;
    return [$res->code, $res->json];
};
my $csrf = $t->ua->get('/explore/products')->result->dom->at('input[name=csrf_token]');
my %form = (csrf_token => $csrf ? $csrf->attr('value') : '', selected_id => [101, 102]);
for my $request (['the lookup', 'get', $lookup], ['the action', 'post', '', form => \%form]) {
    my ($name, $method, $path, @args) = @$request;
    my $unknown = $answer->($method, "never_declared$path", @args);
    is $unknown->[0], 404, "$name of an unknown action is not found";
    is_deeply $answer->($method, "consolidate$path", @args), $unknown, "$name without its co-domain answers the same";
}

# Other faults of an action stay errors.
my ($broken) = $app->(sub { $_[0]{actions}{consolidate}{inputs} = {carrier_party_id => {type => 'integer', lookup_source => 'unconfigured_source'}} });
Test::Mojo->new($broken)->get_ok("/explore/products/actions/consolidate$lookup")->status_is(500);

done_testing;
