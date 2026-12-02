use 5.034;
use strict;
use warnings;
use JSON::PP ();
require './examples/spa-wire.pl';
my $backend = shift // 'sqlite';
my $prefix = shift // die 'Pass an output prefix';
my $f = build_spa(backend => $backend);
my @requests;
my $base = {schema => 'selecto.spa.query-request/v1', domainId => 'products', view => 'detail',
    state => {selected => [qw(source.id source.name source.status)], orderBy => [{field => 'source.id', direction => 'asc'}]},
    filters => {conjunction => 'and', items => []}, page => {number => 1, size => 30}};
push @requests, $base, {%$base, page => {number => 2, size => 10}},
    {%$base, filters => {conjunction => 'and', items => [{field => 'source.name', operator => 'contains', value => 'Aurora'}]}},
    {%$base, state => {selected => ['source.name'], columns => [{field => 'source.name'}, {field => 'source.name', alias => 'Again'}]}},
    {%$base, view => 'aggregate', state => {groupBy => ['source.status'], rollup => JSON::PP::false,
        aggregates => [{field => 'source.id', function => 'count', alias => 'products_count'}]}},
    {%$base, view => 'aggregate', state => {groupBy => ['source.status'], rollup => JSON::PP::true,
        aggregates => [{field => 'source.stock', function => 'sum', alias => 'stock_sum'}]}},
    {%$base, view => 'graph', state => {groupBy => ['source.status'], aggregates => [{field => 'source.id', function => 'count', alias => 'products_count'}], graph => {chartType => 'bar'}}},
    {%$base, view => 'aggregate', state => {groupBy => [qw(source.status source.stock)], aggregateGrid => JSON::PP::true, rollup => JSON::PP::false,
        aggregateGridColorize => JSON::PP::true, aggregateGridColorScale => 'linear', aggregates => [{field => 'source.id', function => 'count', alias => 'products_count'}]}};
for my $q (@requests) { $q->{state}{$_} //= [] for qw(selected groupBy aggregates orderBy) }
my @responses = map { $f->{spa}->request({method => 'POST', path => '/api/selecto/query', body => $_, context => {actor_id => 'example', tenant_id => 7}}) } @requests;
for my $pair (["$prefix-input.json", {backend => $backend, descriptor => $f->{service}->descriptor($f->{spa}, $f->{spa}{by_id}{products}, {actor_id => 'example', tenant_id => 7}), requests => \@requests}], ["$prefix-perl.json", \@responses]) {
    open my $out, '>:raw', $pair->[0] or die 'Cannot write capture';
    print {$out} JSON::PP->new->canonical->utf8->encode($pair->[1]); close $out;
}
print scalar(@requests), " $backend probes captured\n";
