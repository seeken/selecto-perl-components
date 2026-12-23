use Mojo::Base -strict, -signatures;
use Test::More;
use Selecto::Domain;
use Selecto::Components::Spa::Descriptor;

# The columns of a related table's compound key are identifiers, shown without
# digit grouping, as a key of one column is.
my $domain = Selecto::Domain->parse({ schema_version => 1, name => 'Orders', joins => {},
    source => { source_table => 'orders', primary_key => 'id', fields => ['id'], columns => { id => { type => 'integer' } },
        associations => { lines => { queryable => 'lines', owner_key => 'id', related_key => 'order_number' } } },
    schemas => { lines => { source_table => 'lines', primary_key => [qw(order_number line_number)],
        fields => [qw(order_number line_number quantity)], associations => {},
        columns => { map { ($_ => { type => 'integer' }) } qw(order_number line_number quantity) } } } });
is_deeply [sort keys %{ Selecto::Components::Spa::Descriptor::_identifier_paths($domain) }],
    [qw(id lines.line_number lines.order_number)], 'every column of the key';
done_testing;
