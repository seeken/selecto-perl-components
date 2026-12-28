package Selecto::Components::Actions;

use 5.034;
use strict;
use warnings;
use Mojo::Base -base, -signatures;
use Mojo::JSON qw(from_json);
use JSON::PP ();
use Selecto::Action ();
use Selecto::BoundedQuery ();
use Selecto::Query ();
use Selecto::Expression ();
use Selecto::Components::Contract ();
use Selecto::Components::Util qw(humanize);
use Selecto::DateShortcut ();
use Storable qw(dclone);
use Scalar::Util qw(blessed);
use Selecto::Error ();

my @LUCKY_CHARMS_MARKERS = (
    {
        id => 'pink_heart', label => 'Pink heart', shape => 'heart', color => '#ec4899',
    },
    {
        id => 'orange_star', label => 'Orange star', shape => 'star', color => '#f97316',
    },
    {
        id => 'yellow_moon', label => 'Yellow moon', shape => 'moon', color => '#eab308',
    },
    {
        id => 'green_clover', label => 'Green clover', shape => 'clover', color => '#22c55e',
    },
    {
        id => 'blue_diamond', label => 'Blue diamond', shape => 'diamond', color => '#2563eb',
    },
    {
        id => 'purple_horseshoe', label => 'Purple horseshoe', shape => 'horseshoe', color => '#9333ea',
    },
);

sub _domain_actions ($domain) {
    my $doc = $domain->can('as_document') ? $domain->as_document : undef;
    return $doc->{actions} if ref($doc) eq 'HASH' && ref($doc->{actions}) eq 'HASH';
    return $domain->actions;
}

sub available ($class, $config, $domain, $controller, $phase = 'preview', $target = undef, %options) {
    my $actions = _domain_actions($domain);
    return [] unless ref($actions) eq 'HASH';

    my @available;
    for my $id (sort keys %$actions) {
        if (ref($target) eq 'HASH' && exists $target->{ids}) {
            my $resolved = $class->find($config, $domain, $controller, $id, $phase, $target);
            next unless $resolved && $resolved->{decision}{status} ne 'hidden';
            my $action = $resolved->{action};
            $action->{status} = $resolved->{decision}{status};
            $action->{status_reason} = $resolved->{decision}{reason};
            push @available, $action;
            next;
        }
        next unless $config->action_handler($id);
        my $action = $class->_normalize_action(
            $id, $actions->{$id}, $config, $controller, $domain, $options{defer_choices},
        );
        next unless $action && $class->_bulk_enabled($action);
        my $decision = $class->_authorize($config, $controller, $action, $phase, $target);
        next if $decision->{status} eq 'hidden';
        $class->_target_form($config, $controller, $action, $target)
            if $decision->{status} eq 'enabled';
        $action->{status} = $decision->{status};
        $action->{status_reason} = $decision->{reason} if defined $decision->{reason};
        push @available, $action;
    }
    return \@available;
}

# Whether action $id takes any input's choices from a choice_source, so its
# dialog may load its form when it opens (available defer_choices).
sub defers_choices ($class, $domain, $id) {
    my $contract = Selecto::Components::Contract::view($domain);
    my $acs = ref($contract) eq 'HASH' && ref($contract->{annotations}) eq 'HASH'
        && ref($contract->{annotations}{action_choice_sources}) eq 'HASH'
        ? $contract->{annotations}{action_choice_sources}{$id} : undef;
    return ref($acs) eq 'HASH' && keys(%$acs) ? 1 : 0;
}

sub find ($class, $config, $domain, $controller, $id, $phase = 'preview', $target = undef, $engine = undef) {
    return undef unless defined($id) && !ref($id) && "$id" =~ /\A[a-z][a-z0-9_-]*\z/;
    my $actions = _domain_actions($domain);
    return undef unless ref($actions) eq 'HASH' && ref($actions->{$id}) eq 'HASH';
    return undef unless $config->action_handler($id);
    # Discover metadata without resolving any host choices or row form data.
    my $action = $class->_normalize_action($id, $actions->{$id}, $config, $controller, $domain, 2);
    return undef unless $action && $class->_bulk_enabled($action);
    my $canonical = $class->canonical_target($config, ref($target) eq 'HASH' ? $target->{ids} : []);
    $target = {%{ref($target) eq 'HASH' ? $target : {}}, ids => $canonical->{ids}};
    my $count = @{$target->{ids}};
    my $minimum = $action->{selection}{min_rows} // 1;
    my $maximum = $action->{selection}{max_rows} // $config->max_action_rows;
    my $reason = @{$canonical->{errors}} ? join(' ', @{$canonical->{errors}})
        : $count < $minimum ? ($minimum == 1 ? 'Select at least one row.' : "Select at least $minimum rows.")
        : $count > $maximum ? ($maximum == 1 ? 'Select exactly one row.' : "Select no more than $maximum rows.") : undef;
    return {action => $action, decision => {status => 'disabled', reason => $reason}, invalid_target => 1}
        if defined $reason;
    my $decision = $class->_authorize($config, $controller, $action, $phase, $target);
    if ($decision->{status} eq 'enabled') {
        my $admitted = eval { $engine //= $config->engine($controller);
            die "Action domain changed\n" unless $engine->domain->fingerprint eq $domain->fingerprint;
            $class->admit_target($config, $controller, $action, $target->{ids}, $phase, $engine); 1 };
        unless ($admitted) {
            my $error = $@;
            unless ($class->target_refused($error)) {
                $controller->app->log->error("Selecto action target admission failed: $error")
                    if $controller && $controller->can('app');
                die $error;
            }
            return {action => $action, decision => {status => 'disabled', reason => 'That action is not available for the selected rows.'}};
        }
        $action = $class->_normalize_action($id, $actions->{$id}, $config, $controller, $domain);
        $class->_target_form($config, $controller, $action, $target);
    }
    return {action => $action, decision => $decision};
}

# Resolve target visibility and SQL eligibility under the current governed
# engine before any row-dependent form/choice/lookup callback can run.
sub admit_target ($class, $config, $controller, $action, $ids, $phase, $engine = undef) {
    return unless @$ids;
    $engine //= $config->engine($controller);
    my $pk = $engine->domain->primary_key;
    die "Action target identity is unavailable\n" unless defined $pk;
    my $field = $action->{selection}{eligibility_field};
    my $sql_field = defined($field) && $field !~ /\A__/;
    die "Host eligibility requires a resolver\n"
        if defined($field) && !$sql_field && !$config->action_eligibility_resolver($action->{id});
    my $limits = $config->limits->intersect($engine->limits);
    my $chunk_size = $limits->get('max_filter_values');
    $chunk_size = $limits->get('max_generated_parameters')
        if $limits->get('max_generated_parameters') < $chunk_size;
    Selecto::Error->throw('invalid_limits', 'Action admission requires a positive membership limit')
        unless $chunk_size;
    my %eligible;
    for (my $offset = 0; $offset < @$ids; $offset += $chunk_size) {
        my $end = $offset + $chunk_size - 1;
        $end = $#$ids if $end > $#$ids;
        my @chunk = @$ids[$offset .. $end];
        my $query = Selecto::Query->new->select($pk, ($sql_field ? ($field) : ()))
            ->where(Selecto::Expression->in($pk, @chunk))->limit(scalar(@chunk) + 1);
        my $result = Selecto::BoundedQuery->all($engine, $query, limits => $limits,
            max_rows => scalar(@chunk), canonical_values => 1,
            timeout_ms => $config->query_timeout_seconds * 1000);
        for my $row (@{$result->{rows}}) {
            Selecto::Error->throw('action_target_unavailable', 'Ambiguous action target') if $eligible{$row->[0]}++;
            Selecto::Error->throw('action_target_unavailable', 'Ineligible action target') if $sql_field && !$row->[1];
        }
    }
    Selecto::Error->throw('action_target_unavailable', 'Action target is unavailable')
        if grep { !$eligible{"$_"} } @$ids;
    my $host = $class->row_eligibility($config, $controller, $action, $ids, $phase);
    Selecto::Error->throw('action_target_unavailable', 'Ineligible action target') if defined($host) && grep { !$host->{"$_"} } @$ids;
}

sub target_refused ($class, $error) {
    return blessed($error) && $error->isa('Selecto::Error') && $error->code eq 'action_target_unavailable';
}

# Host-owned row state may narrow an existing select input to one choice.
# Resolve only after target authorization, never from submitted form inputs.
# Normalizing anew for every request prevents one row's form leaking to another.
sub _target_form ($class, $config, $controller, $action, $target) {
    my $resolver = $config->action_form_resolvers->{$action->{id}} or return;
    return unless ref($target) eq 'HASH' && ref($target->{ids}) eq 'ARRAY'
        && @{$target->{ids}} == 1;
    my $form = $resolver->($controller, {action => dclone($action), ids => [@{$target->{ids}}]});
    die "Action form resolver must return fixed_inputs\n"
        unless ref($form) eq 'HASH' && ref($form->{fixed_inputs}) eq 'HASH';
    for my $id (keys %{$form->{fixed_inputs}}) {
        my $value = $form->{fixed_inputs}{$id};
        my ($input) = grep { $_->{id} eq $id } @{$action->{inputs}};
        die "Action form resolver can only fix declared select inputs\n"
            unless $input && $input->{type} eq 'select' && defined($value) && !ref($value);
        my @options = grep { "$_->{value}" eq "$value" } @{$input->{options} // []};
        die "Action form resolver selected an unavailable value\n" unless @options == 1;
        $input->{options} = \@options;
        $input->{default} = "$value";
        $input->{fixed} = 1;
    }
}

# Resolve the public form contract without making a target authorization
# decision. API/OpenAPI discovery uses this after its host has already applied
# principal-level domain governance; find()/authorize() remain mandatory before
# execution.
sub definition ($class, $config, $domain, $controller, $id) {
    return undef unless defined($id) && !ref($id)
        && "$id" =~ /\A[a-z][a-z0-9_-]*\z/;
    my $actions = $domain->actions;
    return undef unless ref($actions) eq 'HASH' && ref($actions->{$id}) eq 'HASH';
    return undef unless $config->action_handler($id);
    my $action = $class->_normalize_action(
        $id, $actions->{$id}, $config, $controller, $domain,
    );
    return $action && $class->_bulk_enabled($action) ? $action : undef;
}

sub authorize ($class, $config, $controller, $action, $phase, $target = undef) {
    return $class->_authorize($config, $controller, $action, $phase, $target);
}

# Resolve optional, host-owned row eligibility separately from principal and
# target authorization. A configured resolver applies even when the action
# does not need an eligibility projection in the result set (for example, an
# action offered from a record editor).
sub row_eligibility ($class, $config, $controller, $action, $row_ids, $phase = 'display') {
    $row_ids = [] unless ref($row_ids) eq 'ARRAY';
    my $resolver = $config->action_eligibility_resolver($action->{id});
    return undef unless $resolver;
    my $eligible = $resolver->($controller, {
        phase => $phase,
        action => $action,
        row_ids => [@$row_ids],
    });
    die "action $action->{id} eligibility resolver returned an invalid result\n"
        unless ref($eligible) eq 'HASH';
    return {%$eligible};
}

# Bound raw occurrences before normalizing, so duplicates cannot amplify work or
# alter row-specific form resolution. Callbacks receive copies of this target.
sub canonical_target ($class, $config, $values) {
    my (@ids, @errors, %seen);
    return {ids => [], errors => ['Too many or invalid selected row identifiers.']}
        unless ref($values) eq 'ARRAY' && @$values <= $config->max_action_rows;
    for my $value (@$values) {
        if (!defined($value) || ref($value) || length($value) > 200 || $value =~ /\0/) {
            push @errors, 'A selected row identifier is invalid.'; last;
        }
        my $id = "$value";
        $id =~ s/\A\s+|\s+\z//g;
        if ($id eq '') { push @errors, 'A selected row identifier is invalid.'; last }
        push @ids, $id unless $seen{$id}++;
    }
    return {ids => \@ids, errors => \@errors};
}

sub request ($class, $config, $action, $selected_ids, $raw_inputs, $options = undef) {
    $options = {} unless ref($options) eq 'HASH';
    my $target = $class->canonical_target($config, $selected_ids);
    my @errors = @{$target->{errors}};
    my @ids = @{$target->{ids}};
    my $minimum = $action->{selection}{min_rows} // 1;
    my $maximum = $action->{selection}{max_rows} // $config->max_action_rows;
    if (@ids < $minimum) {
        push @errors, $minimum == 1
            ? 'Select at least one row.'
            : "Select at least $minimum rows.";
    }
    if (@ids > $maximum) {
        push @errors, $maximum == 1
            ? 'Select exactly one row.'
            : "Select no more than $maximum rows.";
    }
    my $form = $class->input_form($action, $raw_inputs);
    push @errors, @{$form->{errors}};
    my ($inputs, $input_errors) = _request_inputs($form->{inputs}, $raw_inputs, $options);
    push @errors, @$input_errors;
    unless (@{$form->{errors}}) {
        my %allowed = map { $_->{id} => 1 } @{$form->{inputs}};
        push @errors, map { "Action input $_ is not available for this form." }
            sort grep { !$allowed{$_} } keys %{$raw_inputs // {}};
    }

    my $groups = [];
    if (($action->{selection}{mode} // 'rows') eq 'groups') {
        my ($normalized_groups, $group_errors) = _request_groups(
            $action, \@ids, $options->{group_payload},
        );
        $groups = $normalized_groups;
        push @errors, @$group_errors;
    }

    return {
        valid => @errors ? 0 : 1,
        errors => \@errors,
        action => $action,
        selected_ids => \@ids,
        inputs => $inputs,
        groups => $groups,
        (defined($form->{variant}) ? (variant => $form->{variant}) : ()),
    };
}

# Select the effective form using the same conditions as the core planner.
# No submitted variant id is accepted; the base input values decide it.
sub input_form ($class, $action, $raw) {
    return {inputs => $action->{inputs}, errors => []} unless exists $action->{variants};
    my %selectors;
    $selectors{$_} = 1 for map { keys %{$_->{when}} } @{$action->{variants}};
    my @selector_specs = grep { $selectors{$_->{id}} } @{$action->{inputs}};
    my ($values, $errors) = _request_inputs(\@selector_specs, $raw);
    return {inputs => [], errors => $errors} if @$errors;
    my $form = eval { Selecto::Action->input_form($action, $values) };
    unless ($form) {
        my $error = $@;
        my $code = ref($error) && eval { $error->can('code') } ? $error->code : '';
        return {inputs => [], errors => [$code eq 'ambiguous_action_variant'
            ? 'These choices match more than one action form. Contact the administrator.'
            : 'Choose values that select an available action form.']};
    }
    my ($variant) = grep { $_->{id} eq $form->{variant} } @{$action->{variants}};
    my %override = map { $_->{id} => $_ } @{$variant->{inputs}};
    my %base = map { $_->{id} => 1 } @{$action->{inputs}};
    return {variant => $form->{variant}, errors => [], inputs => [
        (map { $override{$_->{id}} // $_ } @{$action->{inputs}}),
        (grep { !$base{$_->{id}} } @{$variant->{inputs}}),
    ]};
}

sub submitted_inputs ($class, $controller) {
    my %inputs;
    for my $name (@{$controller->req->params->names}) {
        next unless $name =~ /\Aaction_input_(.+)\z/;
        my $id = $1;
        my $values = $controller->every_param($name);
        $inputs{$id} = @$values == 1 ? $values->[0] : {invalid => 'duplicate input'};
    }
    return \%inputs;
}

# An action with a lookup on a schema that this domain does not expose for
# lookup is not available (undef). A host narrows the domain per user, and an
# action the user cannot fill in must answer like one that was never declared.
sub _normalize_action ($class, $id, $spec, $config, $controller, $domain, $defer_choices = 0) {
    my $action = eval { $class->_action_form($id, $spec, $config, $controller, $domain, $defer_choices) };
    if (my $error = $@) {
        die $error unless blessed($error) && $error->isa('Selecto::Error')
            && $error->code eq 'unknown_lookup_target';
        $controller->app->log->warn("Selecto action $id is not available: $error")
            if $controller && $controller->can('app');
    }
    return $action;
}

# $defer_choices: leave the choices a choice_source resolves for when the
# action's dialog opens (form_on_open, its form route); an action whose inputs
# show without a dialog resolves them anyway.
sub _action_form ($class, $id, $spec, $config, $controller, $domain, $defer_choices = 0) {
    return undef unless ref($spec) eq 'HASH';
    my $action = dclone($spec);
    $action->{id} = "$id";
    $action->{label} = $config->localize(
        $domain, "actions.$id.label",
        _text($action->{label}) || _humanize($id),
        {kind => 'action', id => $id, attribute => 'label'},
    );
    $action->{description} = $config->localize(
        $domain, "actions.$id.description", _text($action->{description}),
        {kind => 'action', id => $id, attribute => 'description'},
    );
    my $input_specs = $action->{inputs};
    my $case_specs = ref($action->{cases}) eq 'ARRAY' ? $action->{cases} : undef;
    my %discriminators;
    if (defined $case_specs) {
        for my $case (@$case_specs) {
            next unless ref($case) eq 'HASH' && ref($case->{when}) eq 'HASH';
            $discriminators{$_} = 1 for keys %{$case->{when}};
        }
    }
    my $normalize_inputs = sub ($defer) {
        $action->{inputs} = $class->_normalize_inputs(
            $input_specs, $config, $controller, $action, $domain,
            "actions.$id.inputs", $defer, 0, \%discriminators,
        );
        return unless defined $case_specs;
        die "action $id cases must be a non-empty list\n"
            unless ref($case_specs) eq 'ARRAY' && @$case_specs;
        my %seen;
        my $idx = 0;
        $action->{variants} = [map {
            my $case = ref($_) eq 'HASH' ? dclone($_) : $_;
            my $cid = _text($case->{id}) || 'case_' . $idx;
            $idx++;
            die "action $id has an invalid case\n"
                unless ref($case) eq 'HASH' && $cid =~ /\A[a-z][a-z0-9_-]*\z/
                    && !$seen{$cid}++ && ref($case->{when}) eq 'HASH';
            $case->{id} = $cid;
            my $prefix = "actions.$id.variants.$cid";
            $case->{label} = $config->localize($domain, "$prefix.label",
                _text($case->{label}) || _humanize($cid), {kind => 'action_variant'});
            $case->{description} = $config->localize($domain, "$prefix.description",
                _text($case->{description}), {kind => 'action_variant'});
            $case->{inputs} = $class->_normalize_inputs(
                $case->{inputs}, $config, $controller, $action, $domain, "$prefix.inputs", $defer, 0, {},
            );
            $case;
        } @$case_specs];
    };
    $normalize_inputs->($defer_choices ? 1 : 0);
    $action->{selection} = $class->_normalize_selection(
        $spec, $config, $controller, $action, $domain, $defer_choices,
    );
    # Only a dialog's form can load when it opens (toolbar and row dialogs).
    if ($action->{form_on_open} && ($action->{selection}{mode} eq 'groups'
            || ($action->{selection}{presentation} // '') !~ /\A(?:toolbar|row_dialog)\z/) && $defer_choices != 2) {
        delete $action->{form_on_open};
        $normalize_inputs->(0);
    }
    my $form_spec = ref($spec->{form}) eq 'HASH' ? $spec->{form} : {};
    my $submit_default = _text($form_spec->{submit_label})
        || ($action->{selection}{mode} eq 'groups'
            || $action->{selection}{presentation} ne 'toolbar'
                ? $action->{label} : 'Apply to selected rows');
    $action->{submit_label} = $config->localize(
        $domain, "actions.$id.submit_label", $submit_default,
        {kind => 'action', id => $id, attribute => 'submit_label'},
    );
    return $action;
}

sub _normalize_selection ($class, $spec, $config, $controller, $action, $domain, $defer_choices = 0) {
    $spec = {} unless ref($spec) eq 'HASH';
    my $targets = ref($spec->{targets}) eq 'HASH' ? $spec->{targets} : {};
    my $groups = ref($spec->{groups}) eq 'HASH' ? $spec->{groups} : undef;
    my $form = ref($spec->{form}) eq 'HASH' ? $spec->{form} : {};

    my $mode = $groups ? 'groups' : 'rows';
    my $presentation = lc(_text($form->{place}) || 'toolbar');
    $presentation = 'toolbar'
        unless $presentation =~ /\A(?:toolbar|row_dialog|row_inline)\z/;
    my $minimum = _text($targets->{min});
    $minimum = 1 unless $minimum =~ /\A\d+\z/ && $minimum >= 1;
    my $maximum = _text($targets->{max});
    if ($maximum !~ /\A\d+\z/ || $maximum < $minimum) {
        $maximum = $presentation =~ /\A(?:row_dialog|row_inline)\z/ ? 1 : $config->max_action_rows;
    }
    $maximum = $config->max_action_rows if $maximum > $config->max_action_rows;
    my $selection = {
        mode => $mode,
        min_rows => 0 + $minimum,
        max_rows => 0 + $maximum,
        presentation => $presentation,
    };
    my $eligibility_field = _text($form->{offer_if});
    if (length($eligibility_field)
        && $eligibility_field !~ /\A__[a-z][a-z0-9_]*\z/) {
        die "action $action->{id} eligibility_field must be a governed field name\n"
            unless $eligibility_field
                =~ /\A[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*\z/;
        my $resolved = eval { $domain->resolve($eligibility_field) };
        die "action $action->{id} eligibility_field is not available in the domain\n"
            unless $resolved;
        die "action $action->{id} eligibility_field must be boolean\n"
            unless ($resolved->{type} // '') eq 'boolean';
    }
    $selection->{eligibility_field} = $eligibility_field if length $eligibility_field;
    return $selection unless $mode eq 'groups';
    my $palette = lc(_text($form->{palette}) || 'lucky_charms');
    return $selection unless $palette eq 'lucky_charms';
    my $maximum_groups = _text($groups->{max});
    $maximum_groups = scalar(@LUCKY_CHARMS_MARKERS)
        unless $maximum_groups =~ /\A\d+\z/ && $maximum_groups >= 1
            && $maximum_groups <= @LUCKY_CHARMS_MARKERS;
    my @markers = map { dclone($_) } @LUCKY_CHARMS_MARKERS[0 .. $maximum_groups - 1];
    return {
        %$selection,
        palette => $palette,
        max_groups => 0 + $maximum_groups,
        markers => \@markers,
        group_inputs => $class->_normalize_inputs(
            $groups->{inputs}, $config, $controller, $action, $domain,
            "actions.$action->{id}.selection.group_inputs", $defer_choices, 1, {},
        ),
        row_details => $class->_normalize_row_details(
            $form->{row_details}, $config, $domain, $action,
        ),
        (length($eligibility_field) ? (eligibility_field => $eligibility_field) : ()),
    };
}

sub _normalize_row_details ($class, $specs, $config, $domain, $action) {
    return [] unless ref($specs) eq 'ARRAY';
    my (@details, %seen);
    for my $spec (@$specs) {
        next unless ref($spec) eq 'HASH';
        my $id = _text($spec->{id});
        my $field = _text($spec->{field});
        next unless $id =~ /\A[a-z][a-z0-9_]*\z/ && !$seen{$id}++;
        next unless $field =~ /\A[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*\z/;
        push @details, {
            id => $id,
            field => $field,
            label => $config->localize(
                $domain, "actions.$action->{id}.selection.row_details.$id.label",
                _text($spec->{label}) || _humanize($id),
                {
                    kind => 'action_row_detail', action_id => $action->{id},
                    id => $id, attribute => 'label',
                },
            ),
        };
    }
    return \@details;
}

sub _normalize_inputs ($class, $specs, $config, $controller, $action, $domain, $prefix, $defer_choices = 0, $is_group_input = 0, $discriminators = undef) {
    $discriminators //= {};
    my @specs;
    if (ref($specs) eq 'ARRAY') {
        @specs = @$specs;
    } elsif (ref($specs) eq 'HASH') {
        @specs = map { +{id => $_, %{$specs->{$_}}} } sort keys %$specs;
    }

    my $contract = Selecto::Components::Contract::view($domain);
    my $annotations = ref($contract) eq 'HASH' && ref($contract->{annotations}) eq 'HASH'
        ? $contract->{annotations} : {};
    my $choice_source_map = ref($annotations->{action_choice_sources}) eq 'HASH'
        && ref($annotations->{action_choice_sources}{$action->{id}}) eq 'HASH'
        ? $annotations->{action_choice_sources}{$action->{id}} : {};
    my $schemas = ref($contract) eq 'HASH' && ref($contract->{schemas}) eq 'HASH'
        ? $contract->{schemas} : {};

    my @inputs;
    my %seen;
    for my $spec (@specs) {
        next unless ref($spec) eq 'HASH';
        my $id = _text($spec->{id});
        next unless $id =~ /\A[a-z][a-z0-9_]*\z/ && !$seen{$id}++;
        my $raw_type = lc(_text($spec->{type}) || 'string');
        my $control = lc(_text($spec->{control}));
        my $choice_source = _text($choice_source_map->{$id});
        my $has_lookup = exists($spec->{lookup_source}) || exists($spec->{refers_to});
        my $type = $has_lookup ? 'lookup'
            : $control eq 'textarea' ? 'textarea'
            : ($control eq 'select' || ref($spec->{choices}) eq 'ARRAY' || $choice_source ne '') ? 'select'
            : $raw_type eq 'decimal' || $raw_type eq 'float' ? 'number'
            : $raw_type;
        $type = 'string' unless $type =~ /\A(?:string|textarea|select|lookup|number|integer|boolean|collection|date|utc_datetime|datetime-local)\z/;

        my ($min_length, $max_length, $minimum, $maximum);
        for my $rule (@{ref($spec->{rules}) eq 'ARRAY' ? $spec->{rules} : []}) {
            next unless ref($rule) eq 'HASH';
            if (ref($rule->{length}) eq 'HASH') {
                $min_length = 0 + $rule->{length}{min} if defined $rule->{length}{min};
                $max_length = 0 + $rule->{length}{max} if defined $rule->{length}{max};
            }
            $minimum = 0 + $rule->{gte} if defined $rule->{gte};
            $maximum = 0 + $rule->{lte} if defined $rule->{lte};
            if (ref($rule->{between}) eq 'HASH') {
                $minimum = 0 + $rule->{between}{min} if defined $rule->{between}{min};
                $maximum = 0 + $rule->{between}{max} if defined $rule->{between}{max};
            }
        }

        my $input = {
            id => $id,
            label => $config->localize(
                $domain, "$prefix.$id.label",
                _text($spec->{label}) || _humanize($id),
                {
                    kind => 'action_input', action_id => $action->{id},
                    id => $id, attribute => 'label',
                },
            ),
            type => $type,
            required => $spec->{required} ? 1 : 0,
            trim => 1,
            (exists($spec->{default}) ? (default => ref($spec->{default}) ? dclone($spec->{default}) : $spec->{default}) : ()),
            ($discriminators->{$id} ? (discriminator => 1) : ()),
            (defined($spec->{min_items}) ? (min_items => 0 + $spec->{min_items}) : ()),
            (defined($spec->{max_items}) ? (max_items => 0 + $spec->{max_items}) : ()),
            (defined($min_length) ? (min_length => $min_length) : ()),
            (defined($max_length) ? (max_length => $max_length) : ()),
            (defined($minimum) ? (minimum => $minimum) : ()),
            (defined($maximum) ? (maximum => $maximum) : ()),
        };
        my $default = $spec->{default};
        $input->{server_default} = 1 if $type ne 'collection'
            && ref($default) eq 'ARRAY' && @$default == 2
            && !ref($default->[0]) && !ref($default->[1])
            && ($default->[0] // '') eq 'system' && ($default->[1] // '') eq 'now';
        if ($type eq 'lookup') {
            my $source = _text($spec->{lookup_source});
            my $ref = $spec->{refers_to};
            my $ref_schema = ref($ref) eq 'HASH' ? _text($ref->{schema}) : _text($ref);
            die "lookup input $id must declare exactly one lookup source\n"
                unless ($source ne '' ? 1 : 0) + ($ref_schema ne '' ? 1 : 0) == 1;
            if ($ref_schema ne '') {
                my $target = ref($schemas->{$ref_schema}) eq 'HASH' ? $schemas->{$ref_schema} : undef;
                Selecto::Error->throw(
                    'unknown_lookup_target',
                    "unknown lookup target $ref_schema",
                    { schema => $ref_schema },
                ) unless $target && ref($target->{lookup}) eq 'HASH' && defined($target->{label_field});
                $input->{refers_to} = $ref_schema;
                $input->{group_input} = 1 if $is_group_input;
            } else {
                die "lookup input $id requires a configured lookup_source\n"
                    unless $source =~ /\A[a-z][a-z0-9_-]*\z/
                        && $config->lookup_source($source);
                $input->{lookup_source} = $source;
            }
            my $minimum_query_length = _text($spec->{minimum_query_length});
            $minimum_query_length = 2
                unless $minimum_query_length =~ /\A\d+\z/
                    && $minimum_query_length >= 1
                    && $minimum_query_length <= 20;
            my $result_limit = _text($spec->{result_limit});
            $result_limit = 20
                unless $result_limit =~ /\A\d+\z/
                    && $result_limit >= 1
                    && $result_limit <= 50;
            my $value_type = $raw_type =~ /\A(?:integer|bigint)\z/ ? 'integer' : 'string';
            $input->{lookup_url} = $config->path . '/actions/' . $action->{id}
                . '/lookups/' . $id;
            $input->{minimum_query_length} = 0 + $minimum_query_length;
            $input->{result_limit} = 0 + $result_limit;
            $input->{value_type} = $value_type;
            $input->{direct_entry} = $spec->{direct_entry} ? 1 : 0;
            my $placeholder = _text($spec->{placeholder});
            $input->{placeholder} = $placeholder if length $placeholder;
        }
        my $options = $spec->{choices};
        if ($choice_source ne '' && $defer_choices) {
            $options = [];
            $action->{form_on_open} = 1;
        } elsif ($choice_source ne '') {
            my $resolver = $config->choice_source($choice_source);
            $options = $resolver ? $resolver->($controller, $action, $spec) : [];
        }
        $input->{options} = _normalize_options(
            $options, $choice_source eq '' ? $config : undef, $domain,
            "$prefix.$id.options", $action->{id}, $id,
        ) if $type eq 'select';
        push @inputs, $input;
    }
    return \@inputs;
}

sub _request_inputs {
    my ($specs, $raw, $options) = @_;
    $specs = [] unless ref($specs) eq 'ARRAY';
    $raw = {} unless ref($raw) eq 'HASH';
    my (%inputs, @errors);
    for my $input (@$specs) {
        my $id = $input->{id};
        # System expressions are resolved by the governed executor, never by
        # the browser clock or by stringifying an expression into a form value.
        next if $input->{server_default} && (!exists($raw->{$id})
            || !defined($raw->{$id}) || (!ref($raw->{$id}) && $raw->{$id} =~ /\A\s*\z/));
        my $value = exists($raw->{$id}) ? $raw->{$id} : $input->{default};
        if ($input->{type} eq 'collection') {
            if ($options && $options->{form_encoded} && defined($value) && !ref($value) && length($value) <= 131_072) {
                if (length($value)) {
                    my $parsed = eval { from_json($value) };
                    if ($@ || ref($parsed) ne 'ARRAY') {
                        push @errors, "$input->{label} must be a JSON array.";
                        next;
                    }
                    $value = $parsed;
                }
            }
            next if !$input->{required} && (!defined($value) || (!ref($value) && $value eq ''));
            if (ref($value) ne 'ARRAY') {
                push @errors, "$input->{label} must be a JSON array.";
            } elsif (@$value < ($input->{min_items} // 0) || (defined($input->{max_items}) && @$value > $input->{max_items})) {
                push @errors, "$input->{label} has an invalid number of items.";
            } else {
                $inputs{$id} = dclone($value);
            }
            next;
        }
        if ($input->{type} eq 'boolean' && JSON::PP::is_bool($value)) {
            $value = $value ? 'true' : 'false';
        }
        if (ref($value)) {
            push @errors, "$input->{label} must be a scalar value.";
            next;
        }
        $value = defined($value) ? "$value" : '';
        $value =~ s/\r\n?/\n/g;
        $value =~ s/\A\s+|\s+\z//g if $input->{trim};
        if ($input->{required} && $value eq '') {
            push @errors, "$input->{label} is required.";
            next;
        }
        next if $value eq '' && !$input->{required};
        if ($input->{type} eq 'boolean') {
            if ($value =~ /\A(?:true|1|false|0)\z/i) {
                $inputs{$id} = $value =~ /\A(?:true|1)\z/i ? JSON::PP::true : JSON::PP::false;
            } else {
                push @errors, "$input->{label} must be Yes or No.";
            }
            next;
        }
        if ($input->{type} eq 'select') {
            my %allowed = map { ($_->{value} . '') => 1 } @{$input->{options}};
            push @errors, "$input->{label} is not an available choice." unless $allowed{$value};
        }
        if ($input->{type} =~ /\A(?:number|integer)\z/ && $value !~ /\A-?(?:\d+(?:\.\d*)?|\.\d+)\z/) {
            push @errors, "$input->{label} must be a number.";
        } elsif ($input->{type} =~ /\A(?:number|integer)\z/) {
            push @errors, "$input->{label} must be an integer."
                if $input->{type} eq 'integer' && $value !~ /\A-?\d+\z/;
            push @errors, "$input->{label} is below its minimum."
                if defined($input->{minimum}) && $value < $input->{minimum};
            push @errors, "$input->{label} is above its maximum."
                if defined($input->{maximum}) && $value > $input->{maximum};
        }
        if ($input->{type} eq 'date' && !Selecto::DateShortcut->valid_date($value)) {
            push @errors, "$input->{label} must be an ISO date (YYYY-MM-DD).";
        }
        if ($input->{type} eq 'utc_datetime') {
            my ($day) = $value =~ /\A(\d{4}-\d\d-\d\d)T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)\z/;
            push @errors, "$input->{label} must include an ISO date, time, and timezone."
                unless defined($day) && Selecto::DateShortcut->valid_date($day);
        }
        if ($input->{type} eq 'lookup' && ($input->{value_type} // '') eq 'integer') {
            push @errors, "$input->{label} must be a valid selection."
                unless $value =~ /\A\d+\z/;
            push @errors, "$input->{label} is below its minimum."
                if $value =~ /\A\d+\z/ && defined($input->{minimum})
                    && $value < $input->{minimum};
            push @errors, "$input->{label} is above its maximum."
                if $value =~ /\A\d+\z/ && defined($input->{maximum})
                    && $value > $input->{maximum};
        }
        if (defined($input->{min_length}) && length($value) < $input->{min_length}) {
            push @errors, "$input->{label} is too short.";
        }
        if (defined($input->{max_length}) && length($value) > $input->{max_length}) {
            push @errors, "$input->{label} is too long.";
        }
        $inputs{$id} = $input->{type} =~ /\A(?:number|integer)\z/ && !@errors ? 0 + $value : $value;
    }
    return (\%inputs, \@errors);
}

sub _request_groups {
    my ($action, $selected_ids, $payload) = @_;
    my @errors;
    my $raw_groups;
    if (!defined($payload) || ref($payload) || length($payload) > 131_072
        || !eval { $raw_groups = from_json($payload); 1 }
        || ref($raw_groups) ne 'ARRAY') {
        return ([], ['The action groups are invalid.']);
    }
    my $selection = $action->{selection};
    push @errors, 'Create at least one group.' unless @$raw_groups;
    push @errors, 'Too many groups were created.'
        if @$raw_groups > $selection->{max_groups};

    my %selected = map { $_ => 1 } @$selected_ids;
    my (%used_row, %used_index);
    my @groups;
    for my $raw (@$raw_groups) {
        unless (ref($raw) eq 'HASH') {
            push @errors, 'A group is invalid.';
            next;
        }
        my $index = $raw->{index};
        unless (defined($index) && !ref($index) && "$index" =~ /\A\d+\z/
            && $index < $selection->{max_groups} && !$used_index{$index}++) {
            push @errors, 'A group marker is invalid.';
            next;
        }
        my @group_ids;
        my $raw_ids = $raw->{selected_ids};
        if (ref($raw_ids) eq 'ARRAY') {
            for my $value (@$raw_ids) {
                next unless defined($value) && !ref($value);
                my $id = "$value";
                $id =~ s/\A\s+|\s+\z//g;
                if (!$selected{$id} || $used_row{$id}++) {
                    push @errors, 'A selected row appears in an invalid group.';
                    next;
                }
                push @group_ids, $id;
            }
        }
        push @errors, 'Every group must contain at least one row.' unless @group_ids;
        my ($inputs, $input_errors) = _request_inputs(
            $selection->{group_inputs}, $raw->{inputs},
        );
        push @errors, map { $selection->{markers}[$index]{label} . ': ' . $_ } @$input_errors;
        push @groups, {
            index => 0 + $index,
            marker => dclone($selection->{markers}[$index]),
            selected_ids => \@group_ids,
            inputs => $inputs,
        };
    }
    push @errors, 'Every selected row must belong to exactly one group.'
        if grep { !$used_row{$_} } @$selected_ids;
    @groups = sort { $a->{index} <=> $b->{index} } @groups;
    return (\@groups, \@errors);
}

sub _authorize ($class, $config, $controller, $action, $phase, $target) {
    my $resolver = $config->action_authorizer;
    return {status => 'enabled'} unless $resolver || _text($action->{capability}) ne '';
    return {
        status => 'hidden',
        reason => 'The host did not provide an action capability resolver.',
    } unless $resolver;
    my $raw = $resolver->($controller, {
        phase => $phase,
        action => $action,
        capability => $action->{capability},
        target => defined($target) ? dclone($target) : undef,
    });
    return {status => $raw} if defined($raw) && !ref($raw)
        && $raw =~ /\A(?:enabled|disabled|hidden)\z/;
    if (ref($raw) eq 'HASH') {
        my $status = _text($raw->{status});
        return {
            status => $status =~ /\A(?:enabled|disabled|hidden)\z/ ? $status : 'hidden',
            (defined($raw->{reason}) ? (reason => _text($raw->{reason})) : ()),
        };
    }
    return {status => 'hidden', reason => 'Action authorization is unavailable.'};
}

sub _bulk_enabled ($class, $action) {
    require Selecto::Components::Config;
    return Selecto::Components::Config::_bulk_action_spec($action);
}

sub _normalize_options {
    my ($options, $config, $domain, $prefix, $action_id, $input_id) = @_;
    my @options;
    if (ref($options) eq 'HASH') {
        @options = map { +{value => "$_", label => _text($options->{$_})} }
            sort { lc(_text($options->{$a})) cmp lc(_text($options->{$b})) } keys %$options;
    } elsif (ref($options) eq 'ARRAY') {
        for my $option (@$options) {
            if (ref($option) eq 'HASH') {
                my $value = _text($option->{value} // $option->{id});
                next if $value eq '';
                push @options, {value => $value, label => _text($option->{label} // $option->{name}) || $value};
            } elsif (defined($option) && !ref($option)) {
                push @options, {value => "$option", label => "$option"};
            }
        }
    }
    if ($config) {
        for my $option (@options) {
            my $semantic_value = lc($option->{value});
            $semantic_value =~ s/[^a-z0-9_]+/_/g;
            $semantic_value =~ s/\A_+|_+\z//g;
            next unless length($semantic_value);
            $option->{label} = $config->localize(
                $domain, "$prefix.$semantic_value.label", $option->{label},
                {
                    kind => 'action_option', action_id => $action_id,
                    input_id => $input_id, value => $option->{value}, attribute => 'label',
                },
            );
        }
    }
    return \@options;
}

sub _humanize {
    my ($value) = @_;
    return humanize($value);
}

sub _text {
    my ($value) = @_;
    return '' unless defined($value) && !ref($value);
    return "$value";
}

1;

__END__

=encoding utf8

=head1 NAME

Selecto::Components::Actions - Selected-row actions: discovery, forms, authorization and requests

=head1 SYNOPSIS

    # Domain contract: declare the action.
    actions => {
        add_note => {
            label => 'Add Note',
            scope => 'bulk',
            inputs => {
                note_type => {label => 'Note type', type => 'select',
                    choice_source => 'note_types', required => 1},
                comment => {label => 'Comment', type => 'textarea',
                    required => 1, max_length => 255},
            },
            execution => {kind => 'host', operation => 'add_note'},
        },
    },

    # Explorer configuration: register the host-owned pieces.
    choice_sources => {
        note_types => sub ($c, $action, $input) {
            return [{value => 'internal', label => 'Internal'}];
        },
    },
    action_authorizer => sub ($c, $request) {
        return {status => 'enabled'};    # or 'disabled' / 'hidden', with a reason
    },
    action_handlers => {
        add_note => sub ($c, $request) {
            # $request->{selected_ids} is unique and bounded;
            # $request->{inputs} holds normalized, validated values.
            return {ok => 1, applied_count => scalar @{$request->{selected_ids}}};
        },
    },

=head1 DESCRIPTION

Selected-row actions come from the canonical domain contract's C<actions>. An
explorer offers an action only when the domain declares it as bulk-scoped
(C<< scope => 'bulk' >>, or C<< bulk => {enabled => 1} >>) B<and> the explorer
registers an C<action_handlers> entry for it. Authorized actions appear in the
Detail column picker as C<Action: E<lt>labelE<gt>>. Adding one and running the
query places its selection column, button and typed dialog in the result.
Several action columns can be active at once, and each keeps its own
selection.

The action route is C<POST E<lt>explorer-pathE<gt>/actions/:action_id>.
Submissions must carry the session-bound CSRF token that the rendered form
includes. On every POST, the server resolves the action again, re-runs
C<choice_sources>, validates the inputs (rejecting undeclared or inactive
ones), deduplicates and bounds the targets, and calls C<action_authorizer>
with the C<execute> phase. Only then does it call the handler. The handler
is still responsible for checking each target against the current tenant and
user, and for transactions, auditing and business rules.

The class methods below implement that pipeline. Hosts that expose the same
actions through another surface, such as an HTTP API, should call them rather
than reimplementing the checks.

=head1 DOMAIN FEATURES

=head2 Input types

C<string>, C<textarea>, C<select> (C<options>, or a C<choice_source>),
C<lookup>, C<number>, C<integer>, C<boolean>, C<date>, C<utc_datetime> (an
explicit ISO date and time with a timezone), C<datetime-local> and
C<collection>. A collection is a JSON array edited as text, with
C<min_items> and C<max_items>. API callers send native JSON arrays. Literal
defaults are supported. A C<['system', 'now']> default is left to the
governed executor.

=head2 Presentations and cardinality

    selection => {mode => 'rows', min_rows => 1, max_rows => 1,
                  presentation => 'row_dialog'}    # toolbar | row_dialog | row_inline

C<toolbar> (the default) collects checkbox selections and opens a dialog.
C<row_dialog> puts a button in every row, and C<row_inline> puts the inputs
and submit button in every row. Both row presentations require
C<< mode => 'rows' >> and C<< max_rows => 1 >>. The server enforces
C<min_rows> and C<max_rows> whatever the presentation.

=head2 Grouped selections

    selection => {
        mode => 'groups', palette => 'lucky_charms', max_groups => 6,
        eligibility_field => 'consolidate_ready',
        row_details => [{id => 'origin', label => 'Origin', field => 'origin.city'}],
        group_inputs => [{id => 'carrier_party_id', label => 'Carrier', type => 'lookup',
            lookup_source => 'carriers', value_type => 'integer', required => 1}],
    },

The user assigns rows to trusted markers (the C<lucky_charms> palette has
pink hearts, orange stars, yellow moons, green clovers, blue diamonds and
purple horseshoes). They then fill in C<group_inputs> for each group. The
handler receives C<groups>, ordered by marker index, each with its
server-resolved C<marker>, its own C<selected_ids> and its C<inputs>. The
browser cannot submit marker colours, shapes or labels. C<row_details> are
hidden governed fields that are shown only in the confirmation card.

A successful handler may return C<records> for result cards. Each record has
C<id>, an optional C<label>, C<url>, C<summary>, C<marker>, and C<details>
(C<< [{text => '...', url => '/...'}] >>). Record and detail URLs must be
root-relative local paths; missing, undef or invalid URLs leave plain text.
C<Mojo::URL> objects are stringified before validating local links and
return targets. A callback C<return_to> must match the current
Explorer path (with optional query and fragment); invalid targets fall back
to the bare Explorer path before JSON serialization.

Labels, summaries and detail text
are rendered as text; links must stay on the same origin. A marker matches a
result to its existing group card; other results appear below the message.
Business-specific metadata is prepared by the host, for example:

    return {ok => 1, message => 'Orders consolidated.', records => [{
        id => 42, label => 'Order 42', url => '/orders/42',
        details => [{text => '3 orders'},
                    {text => 'North Yard Carrier', url => '/parties/501'}],
    }]};

=head2 Row eligibility

C<eligibility_field> names a boolean domain field, normally C<internal>. It
is selected as a hidden column, so each row's selection control is governed
by the same query. For rules that SQL cannot express, configure
C<action_eligibility_resolvers> instead. That path is slower. Resolvers receive
C<($controller, {action, row_ids, phase})>; phases include C<preview>, C<lookup>
and C<execute>. They can run several times per request and must be read-only
and safe to repeat.

=head2 Conditional forms (variants)

    inputs => {
        complete => {type => 'boolean', label => 'Documents complete',
            required => 1, discriminator => 1},
    },
    variants => [
        {id => 'ready', label => 'Ready', when => {complete => JSON::PP::true}},
        {id => 'follow_up', label => 'Follow up', when => {complete => JSON::PP::false},
            inputs => {reason => {type => 'textarea', label => 'Reason', required => 1}}},
    ],

The selected variant's fields are shown in toolbar dialogs, row forms and
record-editor action forms. Conditions test base input values, never a
submitted variant ID. On the server, L</input_form> resolves the variant
again with L<Selecto::Action/input_form>. Only the effective fields are
validated, and handlers receive the chosen C<variant>. Missing or ambiguous
choices fail closed. Interactive variant forms need JavaScript.

=head2 Row-dependent forms

    action_form_resolvers => {
        release => sub ($c, $request) {    # {action, ids => [$authorized_row_id]}
            return {fixed_inputs => {operation => 'release'}};
        },
    },

This runs after target authorization, for a single row. It may fix a
declared C<select> input to one of its existing choices, which can select a
variant. Row dialogs fetch such forms from
C<GET E<lt>pathE<gt>/actions/:action/form?selected_id=...>. Submissions are
checked against the same restriction. This is a presentation aid, not an
authorization check.

=head2 Lookups

A C<lookup> input names exactly one source. The first kind is a
C<lookup_source> callback, C<($controller, {query, limit, action, input, selected_ids})>,
which returns C<< [{value, label, description}] >>. The second kind is a domain
C<co_domains> entry that searches another governed domain through its query
library:

    co_domains => {
        carriers => {
            domain => 'parties', view => 'carrier_lookup',
            search => {fields => [qw(id party_name city)], mode => 'prefix', rank => 1},
            result => {value_field => 'id', label_field => 'party_name',
                       description_fields => [qw(id city)]},
        },
    },
    # input: {id => 'carrier_party_id', type => 'lookup', co_domain => 'carriers'}

For a co-domain, the explorer supplies C<co_domain_engines> (the target
domain's engine for the request) and, optionally, C<co_domain_scopes>
(a narrowing predicate). The target engine's required predicate always
applies. An action that names a co-domain the request's domain does not
declare is not available, like an unknown action. The lookup route is
C<GET E<lt>pathE<gt>/actions/:action_id/lookups/:input_id>. It reuses action
authorization (the C<lookup> phase) and passes the active selection's row
IDs. The submitted value, not its label, reaches the handler, and the handler
must revalidate it.

=head1 METHODS

All methods are class methods. C<$config> is a request copy of
L<Selecto::Components::Config> (C<< $config->for_request($c) >>).

=head2 available

    my $actions = Selecto::Components::Actions->available(
        $config, $domain, $controller, $phase, $target, %options);

The normalized, authorized actions for a phase (C<preview> by default). Each
carries C<status> (C<enabled> or C<disabled>) and possibly C<status_reason>.
With C<defer_choices>, an action shown in a dialog (toolbar or row dialog)
whose inputs take their choices from a C<choice_source> is marked
C<form_on_open> and its choices are left empty: the Explorer loads its form
from C<PATH/actions/ID/form> when the dialog opens, so a page does not pay
for choices nobody opens.
Hidden actions are left out.

=head2 find

    my $found = Selecto::Components::Actions->find(
        $config, $domain, $controller, $id, $phase, $target);
    # {action => $normalized, decision => {status, reason}}

Resolves one action and its authorization decision, or returns C<undef>.
C<$target> must supply C<< {ids => [...]} >>. Current governed visibility,
SQL eligibility and host eligibility are admitted before choice and row-form
resolvers. Invalid, missing or ineligible targets are refused. Hosts must still
enforce atomic business rules in their mutation transaction.

=head2 definition

    my $action = Selecto::Components::Actions->definition($config, $domain, $controller, $id);

The public form contract, without an authorization decision. Use it for
discovery documents, such as OpenAPI. L</find> and L</authorize> remain
mandatory before execution.

=head2 authorize

    my $decision = Selecto::Components::Actions->authorize(
        $config, $controller, $action, $phase, $target);

Calls C<action_authorizer> and normalizes the result to
C<< {status, reason} >>. An action with a C<capability> and no authorizer is
C<hidden>.

=head2 row_eligibility

    my $eligible = Selecto::Components::Actions->row_eligibility(
        $config, $controller, $action, \@row_ids, $phase);

Returns the C<action_eligibility_resolvers> result, C<< {$id => 0|1} >>, or
C<undef> when none is configured.

=head2 request

    my $request = Selecto::Components::Actions->request(
        $config, $action, \@selected_ids, \%raw_inputs, {group_payload => $json});

Validates a submission. It returns
C<< {valid, errors, action, selected_ids, inputs, groups, variant} >>. This
is the hash action handlers receive.

=head2 input_form

    my $form = Selecto::Components::Actions->input_form($action, \%raw_inputs);

Resolves the effective inputs of a conditional form, returning
C<< {inputs, errors, variant} >>.

=head2 submitted_inputs

    my $raw = Selecto::Components::Actions->submitted_inputs($controller);

Collects C<action_input_*> form parameters. A repeated parameter is marked
invalid.

=head1 SEE ALSO

L<Selecto::Components>, L<Selecto::Action>, L<Selecto::CoDomain>,
L<Selecto::Components::RowActions>, L<Selecto::Components::RecordEditor>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
