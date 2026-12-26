package Selecto::Components::Contract;

use 5.034;
use strict;
use warnings;
use feature 'signatures';
no warnings 'experimental::signatures';

# The domain's read-only contract, without copying it. Selecto::Domain's
# contract_view shares the sealed loaded contract; any edit through it throws.
# Domains without that reader (older cores, test doubles) fall back to one
# detached copy, so call this once per operation and keep the result.
sub view {
    my ($domain) = @_;
    return undef unless ref($domain);
    return $domain->contract_view if $domain->can('contract_view');
    return $domain->contract if $domain->can('contract');
    return undef;
}

# Every joined table whose columns people may pick, as [path, association,
# schema]: each association of the root, and below it each join to one row that
# the domain declares in nested joins. A nested star dimension is not here; the
# field catalog offers its display field alone.
sub joined_tables ($domain, $contract) {
    $contract = {} unless ref($contract) eq 'HASH';
    my $object = sub ($value) { ref($value) eq 'HASH' ? $value : {} };
    my ($schemas, @tables) = ($object->($contract->{schemas}));
    my $walk;
    $walk = sub ($parent, $joins, $prefix, $names) {
        my $specs = $object->($object->($parent)->{associations});
        for my $name (@$names) {
            my $path = length($prefix) ? "$prefix.$name" : $name;
            my $join = $object->($joins->{$name});
            my $association;
            if (length $prefix) {
                next if ($join->{type} // '') eq 'star_dimension';
                $association = $domain->resolve_association($path)->{association};
                next if $association->cardinality eq 'many';
            } else {
                $association = $domain->associations->{$name};
            }
            my $queryable = $object->($specs->{$name})->{queryable};
            my $schema = $object->(defined($queryable) ? $schemas->{$queryable} : undef);
            push @tables, [$path, $association, $schema];
            next if $association->cardinality eq 'many';
            my $nested = $object->($join->{joins});
            $walk->($schema, $nested, $path, [sort keys %$nested]);
        }
    };
    $walk->($contract->{source}, $object->($contract->{joins}), '', [sort keys %{$domain->associations}]);
    undef $walk;
    return \@tables;
}

1;

__END__

=head1 NAME

Selecto::Components::Contract - internal read-only contract access

=head1 DESCRIPTION

Internal. Returns C<< $domain->contract_view >> (no copy) when the domain has
it, otherwise C<< $domain->contract >>. The result is read-only: do not edit
it or autovivify missing nested keys; check C<ref> before descending.

=cut
