use Mojo::Base -strict, -signatures;
use Test::More;
use Selecto::Domain;
use Selecto::Components::Spa::Descriptor;

# The columns of a related table's compound key are identifiers, shown without
# digit grouping, as a key of one column is.
my $domain = Selecto::Domain->parse({ schema_version => 3, name => 'Orders',
    source => { source_table => 'orders', primary_key => 'id', rows => 'shared', columns => { id => { type => 'integer' } },
        associations => { lines => { to => 'lines', on => { id => 'order_number' }, join => 'left', cardinality => 'many' } } },
    schemas => { lines => { source_table => 'lines', primary_key => [qw(order_number line_number)], rows => 'shared',
        columns => { map { ($_ => { type => 'integer' }) } qw(order_number line_number quantity) } } } });
is_deeply [sort keys %{ Selecto::Components::Spa::Descriptor::_identifier_paths($domain) }],
    [qw(id lines.line_number lines.order_number)], 'every column of the key';
done_testing;
