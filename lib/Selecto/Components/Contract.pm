package Selecto::Components::Contract;

use 5.034;
use strict;
use warnings;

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

1;

__END__

=head1 NAME

Selecto::Components::Contract - internal read-only contract access

=head1 DESCRIPTION

Internal. Returns C<< $domain->contract_view >> (no copy) when the domain has
it, otherwise C<< $domain->contract >>. The result is read-only: do not edit
it or autovivify missing nested keys; check C<ref> before descending.

=cut
