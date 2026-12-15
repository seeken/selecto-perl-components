use 5.034;
use strict;
use warnings;
use utf8;
use Test::More;
use Test::Mojo;
use JSON::PP ();
use Storable qw(dclone);
require './examples/spa-wire.pl';

my $f = build_spa(backend => 'sqlite', secret => 'synthetic-graph-ext-secret-' x 2);
my ($spa, $service) = @{$f}{qw(spa service)};
my $ctx = {actor_id => 'example', tenant_id => 7};
my ($true, $false) = (JSON::PP::true, JSON::PP::false);

my $app = Mojolicious->new;
$service->mount($app, $spa, context => sub { $ctx });
my $t = Test::Mojo->new($app);

subtest 'HTTP mount passes through v1.x graph extensions and measure-field orderBy' => sub {
    my $graph_query = {
        schema   => 'selecto.spa.query-request/v1',
        domainId => 'products',
        view     => 'graph',
        state    => {
            selected   => [qw(source.id source.name source.status)],
            groupBy    => [qw(source.name source.status)],
            aggregates => [
                {field => 'source.stock', function => 'min', alias => 'min_stock'},
                {field => 'source.stock', function => 'max', alias => 'max_stock'},
            ],
            orderBy => [{field => 'source.stock', direction => 'asc'}],
            graph   => {
                chartType          => 'horizontal_bar',
                valueScale         => 'log',
                xScale             => 'linear',
                showValues         => $true,
                relativeMultiplier => 'min',
                colorBy            => 'source.status',
                colorPalette       => {active => '#22c55e', retired => '#f97316'},
                referenceLines     => [{value => 10, label => 'Reorder', color => '#f59e0b', axis => 'left'}],
                measures           => [{chartType => 'bar'}, {chartType => 'tail'}],
            },
        },
        filters => {conjunction => 'and', items => []},
        page    => {number => 1, size => 5},
    };

    $t->post_ok('/api/selecto/query' => json => $graph_query)->status_is(200);
    my $json = $t->tx->res->json;
    my $g = $json->{graph};
    is $g->{chartType}, 'horizontal_bar', 'chartType passed through HTTP mount';
    is $g->{valueScale}, 'log', 'valueScale passed through';
    is $g->{xScale}, 'linear', 'xScale passed through';
    ok $g->{showValues}, 'showValues passed through';
    is $g->{relativeMultiplier}, 'min', 'relativeMultiplier passed through';
    is $g->{colorBy}, 'source.status', 'colorBy passed through';
    is_deeply $g->{labelFields}, ['source.name'], 'colorBy group excluded from labelFields';
    is scalar(@{$g->{pointColors}}), scalar(@{$g->{labels}}), 'pointColors aligned with labels';
    is $g->{series}[0]{chartType}, 'bar', 'primary series bar';
    is $g->{series}[1]{chartType}, 'tail', 'tail whisker series preserved';
    is_deeply $g->{referenceLines}, [{value => 10, label => 'Reorder', color => '#f59e0b', axis => 'left'}], 'referenceLines preserved';

    my @vals = @{$g->{series}[0]{values}};
    is_deeply \@vals, [sort { $a <=> $b } @vals], 'measure-field orderBy sorted ascending';

    # Invalid additive option rejected over HTTP mount.
    my $bad = dclone($graph_query);
    $bad->{state}{graph}{valueScale} = 'sqrt';
    $t->post_ok('/api/selecto/query' => json => $bad)->status_is(422)
        ->json_is('/error/code', 'invalid_query');
};

subtest 'saved views validate and round-trip v1.x dumbbell/log/referenceLines graph state' => sub {
    my $saved_body = {
        domainId  => 'products',
        view      => 'graph',
        name      => 'Dumbbell stock view',
        operation => 'new',
        state     => {
            selected   => [qw(source.id source.name)],
            groupBy    => [qw(source.name source.status)],
            aggregates => [
                {field => 'source.stock', function => 'min', alias => 'low'},
                {field => 'source.stock', function => 'max', alias => 'high'},
            ],
            orderBy => [{field => 'source.stock', direction => 'desc'}],
            graph   => {
                chartType          => 'dumbbell',
                valueScale         => 'log',
                showValues         => $true,
                relativeMultiplier => 'max',
                colorBy            => 'source.status',
                colorPalette       => {active => '#3b82f6', retired => '#ef4444'},
                referenceLines     => [{value => 25, label => 'SLA', color => '#f59e0b'}],
            },
        },
        filters => {conjunction => 'and', items => []},
    };

    $t->post_ok('/api/selecto/saved-views' => json => $saved_body)->status_is(200);
    my $saved = $t->tx->res->json;
    is $saved->{state}{graph}{chartType}, 'dumbbell', 'saved view preserves dumbbell chartType';
    is $saved->{state}{graph}{valueScale}, 'log', 'saved view preserves valueScale';
    is $saved->{state}{graph}{relativeMultiplier}, 'max', 'saved view preserves relativeMultiplier';
    is_deeply $saved->{state}{graph}{referenceLines}, [{value => 25, label => 'SLA', color => '#f59e0b'}],
        'saved view preserves referenceLines';

    $t->get_ok('/api/selecto/saved-views?domain=products')->status_is(200);
    my ($listed) = grep { $_->{name} eq 'Dumbbell stock view' } @{$t->tx->res->json};
    ok $listed, 'saved view listed';
    is $listed->{state}{graph}{colorBy}, 'source.status', 'listed saved view preserves colorBy';

    # Invalid graph state refused when saving a view.
    my $bad_save = dclone($saved_body);
    $bad_save->{name} = 'Broken graph';
    $bad_save->{state}{graph}{colorPalette} = {active => 'not-hex'};
    $t->post_ok('/api/selecto/saved-views' => json => $bad_save)->status_is(422);
};

subtest 'Selecto::Components::Spa->api forwards max_graph_series limit' => sub {
    my $entry = $spa->{by_id}{products};
    my $custom = $service->api(
        domains => [{
            descriptor => $spa->descriptor('products'),
            domain     => $entry->{domain},
            engine     => $entry->{engine},
            config     => $entry->{spec}{config},
        }],
        limits => {max_graph_series => 24},
    );
    is $custom->limits->{max_graph_series}, 24, 'max_graph_series passed through service->api';
};

done_testing;
