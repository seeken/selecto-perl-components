package Selecto::Components::PivotValues;

use Mojo::Base -base, -signatures;
use Selecto::BoundedQuery ();
use Selecto::Domain ();
use Selecto::Engine ();
use Selecto::Expression ();
use Selecto::Query ();

# The same stable identities and order serve pivot columns and graph series.
sub layout ($class, $axis) {
    return ((map { {value => $axis->{pivot_labels}{$_} // $_, selection_value => $_} } @{$axis->{pivot_values}}),
        ($axis->{pivot_other} ? ({value => 'Other', selection_value => $axis->{pivot_other_value}}) : ()));
}

# A rank belongs to a selected key, including the missing-value sentinel.
# Other has no rank. Labels and identities themselves remain unchanged.
sub rank_prefix ($class, $axis, $entry) {
    return '' unless $axis->{pivot_ranked};
    my $key = $entry->{selection_value};
    return '' unless defined $key;
    my $rank = 0;
    for my $value (@{$axis->{pivot_values} // []}) {
        $rank++;
        return "$rank \x{b7} " if "$value" eq "$key";
    }
    return '';
}

sub entry_order ($class, $column) {
    if ($column->{pivot_values}) {
        my $i = 0;
        my %rank = map { ("$_" => $i++) } @{$column->{pivot_values}};
        return sub ($left, $right) {
            ($rank{$left->{selection_value} // ''} // 100000) <=> ($rank{$right->{selection_value} // ''} // 100000)
        };
    }
    if ($column->{value_order}) {
        my $i = 0;
        my %rank = map { ("$_" => $i++) } @{$column->{value_order}};
        return sub ($left, $right) {
            my $lv = exists($left->{selection_value}) ? $left->{selection_value} : $left->{value};
            my $rv = exists($right->{selection_value}) ? $right->{selection_value} : $right->{value};
            !defined($lv) <=> !defined($rv)
                || (defined($lv) && defined($rv) ? ($rank{$lv} // $i) <=> ($rank{$rv} // $i)
                    || _text_order($left->{value}, $right->{value}) : 0)
        };
    }
    die "entry_order requires chosen values or value_order metadata\n";
}

sub _text_order ($left, $right) {
    return 0 unless defined($left) && defined($right);
    return !length("$left") <=> !length("$right")
        || fc("$left") cmp fc("$right") || "$left" cmp "$right";
}

# A dimension chooser and the headings of chosen values read the rows the
# engine's own read reaches: keys in use inside its tenant and required
# predicate. A host may list a dimension whole instead, unused keys included
# (whole_table, from dimension_filter_choices). That reads the lookup relation
# on its own, so it is done only where the authored target predicates and the
# declared tenant/scope pairs carry the engine's entire read scope there. Core
# owns SQL compilation, typed binding, execution budgets and inline-value
# relations.
sub dimension_rows ($class, $engine, $dimension, %options) {
    my $lookup = delete($options{whole_table}) ? $class->_lookup_engine($engine, $dimension) : undef;
    return $class->_reachable_rows($engine, $dimension, %options) unless $lookup;
    my $association = $engine->domain->resolve_association($dimension->{association})->{association};
    return _rows($lookup, $association->related_key, $association->display_field, %options);
}

# An engine over the lookup relation under the caller's whole read scope, or
# undef when that scope cannot be stated there.
sub _lookup_engine ($class, $engine, $dimension) {
    my $association = $engine->domain->resolve_association($dimension->{association})->{association};
    # Source-dependent joins have no scope of their own.
    return undef if $association->through || @{$association->conditions // []} || $association->values;
    my @pairs;
    push @pairs, [$association->source_tenant_field, $association->target_tenant_field]
        if defined($association->target_tenant_field);
    push @pairs, [$association->source_scope_key, $association->target_scope_key]
        if defined($association->target_scope_key);
    my $pins = _scope_pins($engine) // return undef;

    my @conditions;
    my $where = $association->where;
    for my $field (sort keys %$where) {
        my $value = $where->{$field};
        push @conditions, !defined($value) ? Selecto::Expression->is_null($field)
            : ref($value) eq 'ARRAY'
                ? Selecto::Expression->can($value->[0])->('Selecto::Expression', $field, Selecto::Expression->field($value->[1][1]))
                : Selecto::Expression->eq($field, $value);
    }
    my $parent = $dimension->{association} =~ s/\.?[^.]+\z//r;
    my %carried;
    for my $pair (@pairs) {
        my ($source, $target) = @$pair;
        return undef unless defined($source);
        my $path = length($parent) ? "$parent.$source" : $source;
        return undef unless defined($pins->{$path});
        $carried{$path} = 1;
        push @conditions, Selecto::Expression->eq($target, $pins->{$path});
    }
    # A condition no pair carries, such as an owner or a site, would be lost.
    return undef if grep { !$carried{$_} } keys %$pins;

    my $contract = $engine->domain->contract;
    my $source = defined($association->queryable)
        ? $contract->{schemas}{$association->queryable} : undef;
    my $lookup_domain;
    if ($source) {
        # A tenant relation whose tenant the association does not name.
        my $tenant = $source->{tenant_field};
        return undef if defined($tenant) && !grep { $_->[1] eq $tenant } @pairs;
        $lookup_domain = Selecto::Domain->parse({schema_version => 1, name => 'Column values',
            source => $source, schemas => $contract->{schemas} // {}, joins => {}}, strict => 1);
    } else {
        $lookup_domain = Selecto::Domain->new(name => 'Column values', table => $association->table,
            fields => $association->fields, primary_key => $association->related_key);
    }
    $lookup_domain = $lookup_domain->with_required_predicate(Selecto::Expression->all(\@conditions)) if @conditions;
    my $lookup = Selecto::Engine->new(domain => $lookup_domain, adapter => $engine->adapter, limits => $engine->limits);
    my $context = $engine->tenant_context;
    return defined($context->{prefix}) ? $lookup->with_read_context({prefix => $context->{prefix}}) : $lookup;
}

# {field => value} when the engine's read scope is nothing but fields equal to
# values; undef for any other condition, or for two values of one field.
sub _scope_pins ($engine) {
    my %pins;
    my $pin = sub ($field, $value) {
        return 0 if ref($field) || !defined($value) || ref($value);
        return 0 if defined($pins{$field}) && "$pins{$field}" ne "$value";
        $pins{$field} = $value;
        return 1;
    };
    my $read = $engine->read_domain;
    my @open = grep { defined } $read->required_predicate;
    while (my $predicate = shift @open) {
        if ($predicate->kind eq 'and') { push @open, @{$predicate->arguments->[0]}; next }
        return undef unless $predicate->kind eq 'eq';
        my ($field, $value) = @{$predicate->arguments};
        $value = $value->arguments->[0] if ref($value) && $value->kind eq 'literal';
        return undef unless ref($field) && $field->kind eq 'field' && $pin->($field->arguments->[0], $value);
    }
    # A tenant the engine holds without having made it a condition.
    my $context = $engine->tenant_context;
    my $tenant = $engine->scope->{tenant};
    return undef if defined($tenant)
        && !(defined($read->tenant_field) && $pin->($read->tenant_field, $tenant));
    return undef if defined($context->{tenant_id}) && !$pin->($context->{tenant_field}, $context->{tenant_id});
    for my $filter (@{$context->{required_filters} // []}) {
        return undef unless $pin->(@$filter);
    }
    return \%pins;
}

sub _reachable_rows ($class, $engine, $dimension, %options) {
    return _rows($engine, $dimension->{key_field}, $dimension->{display_field}, %options, grouped => 1);
}

sub _rows ($engine, $key, $display, %options) {
    my $query = Selecto::Query->new->select(Selecto::Expression->field($key)->as('value'),
        ($options{grouped} ? Selecto::Expression->min($display) : Selecto::Expression->field($display))->as('label'));
    $query = $query->as_of($options{as_of}) if defined $options{as_of};
    $query = $query->group_by([$key]) if $options{grouped};
    $query = $query->where(Selecto::Expression->in($key, $options{values})) if $options{values};
    $query = $query->where(Selecto::Expression->text_contains_ci($display, $options{term})) if defined($options{term});
    my $label_order = $options{grouped} ? Selecto::Expression->min($display) : Selecto::Expression->field($display);
    $query = $query->order_by($label_order, 'asc')->order_by($key, 'asc')->limit($options{limit} // 30);
    my $raw = Selecto::BoundedQuery->all($engine, $query, limits => $engine->limits);
    return [map { [@$_[0,1]] } @{$raw->{rows}}];
}

1;
