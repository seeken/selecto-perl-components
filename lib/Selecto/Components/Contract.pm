package Selecto::Components::Contract;

use 5.034;
use strict;
use warnings;
use feature 'signatures';
no warnings 'experimental::signatures';

use Scalar::Util qw(blessed);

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

# In Domain v3, a singular association whose target table declares label_field
# acts as a dimension: its owner key groups by stable ID while showing the
# target's label_field.
sub dimension_spec ($contract, $association_path, $association, $parent_rel = undef) {
    return undef unless blessed($association);
    return undef if $association->can('hidden') && $association->hidden;
    return undef unless ($association->cardinality // '') eq 'one';
    my ($owner_key, $related_key) = ($association->owner_key, $association->related_key);
    return undef if !defined($owner_key) || ref($owner_key) || !defined($related_key) || ref($related_key);
    my $schemas = ref($contract) eq 'HASH' && ref($contract->{schemas}) eq 'HASH'
        ? $contract->{schemas} : {};
    my $queryable = $association->can('queryable') ? $association->queryable : undef;
    my $schema = defined($queryable) && ref($schemas->{$queryable}) eq 'HASH'
        ? $schemas->{$queryable} : undef;
    my $label_field = ref($schema) eq 'HASH' ? $schema->{label_field} : undef;
    return undef unless defined($label_field) && !ref($label_field) && length($label_field);
    return undef unless exists(($association->fields // {})->{$label_field});
    my ($leaf) = $association_path =~ /([^.]+)\z/;
    my $assoc_spec = ref($parent_rel) eq 'HASH' && ref($parent_rel->{associations}) eq 'HASH'
        ? $parent_rel->{associations}{$leaf} : undef;
    my $display_name = ref($assoc_spec) eq 'HASH' && defined($assoc_spec->{label})
        && !ref($assoc_spec->{label}) && length($assoc_spec->{label})
        ? "$assoc_spec->{label}" : undef;
    return {
        key_column     => "$owner_key",
        display_column => "$label_field",
        display_name   => $display_name,
        schema         => $schema,
    };
}

# Every joined table whose columns people may pick, as [path, association,
# schema]: each visible association of the root, and below it each visible
# singular association. A nested dimension (target with label_field) is not
# here; the field catalog offers its display field alone.
sub joined_tables ($domain, $contract) {
    $contract = {} unless ref($contract) eq 'HASH';
    my $object = sub ($value) { ref($value) eq 'HASH' ? $value : {} };
    my ($schemas, @tables) = ($object->($contract->{schemas}));
    my $walk;
    $walk = sub ($parent, $parent_id, $prefix, $names, $seen_places) {
        my $specs = $object->($object->($parent)->{associations});
        for my $name (@$names) {
            my $place = "$parent_id/$name";
            next if $seen_places->{$place};
            my $path = length($prefix) ? "$prefix.$name" : $name;
            my $association = length($prefix)
                ? eval { $domain->resolve_association($path)->{association} }
                : $domain->associations->{$name};
            next unless blessed($association);
            next if $association->can('hidden') && $association->hidden;
            if (length $prefix) {
                next if $association->cardinality eq 'many';
                next if dimension_spec($contract, $path, $association, $parent);
            }
            my $queryable = $object->($specs->{$name})->{queryable} // $association->queryable;
            my $schema = $object->(defined($queryable) ? $schemas->{$queryable} : undef);
            push @tables, [$path, $association, $schema];
            next if $association->cardinality eq 'many';
            my $nested_specs = $object->($schema->{associations});
            my @nested = sort keys %$nested_specs;
            $walk->($schema, $queryable // $path, $path, \@nested, {%$seen_places, $place => 1})
                if @nested;
        }
    };
    $walk->($contract->{source}, 'source', '', [sort keys %{$domain->associations}], {});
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
