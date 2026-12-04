package Selecto::Components::Renderer::Results;

use utf8;
use Mojo::Base -base, -signatures;
use Selecto::Limits ();
use Selecto::OperationBudget ();
use Selecto::Components::PivotValues ();
use Selecto::Components::GroupValue ();
use Selecto::Components::ResponseBudget ();
use Mojo::JSON qw(to_json);
use Mojo::URL ();
use Mojo::Util qw(url_escape);
use POSIX qw(ceil);
use Digest::MD5 ();
use Mojo::Util ();
use Selecto::Components::Renderer::Markup;
use Selecto::Components::Renderer::Debug ();
use Selecto::Components::RowActions ();
use Selecto::Analytics::Pipeline ();
use Math::BigFloat ();
use Selecto::Components::Graph::Colors ();

sub _results ($class, $model) {
    return '<div class="sc-empty"><h2>Query unavailable</h2><p>Correct the controls and try again.</p></div>'
        unless $model->{state}->valid && $model->{result};
    my $result = $model->{result};
    $class->_prepare_number_columns($result);
    my $heading = $class->heading_for_view($model->{state}->view);
    my $meta = '<div class="sc-result-meta"><div><h2>' . _h($heading) .
        '</h2>' . $class->_retarget_note($model) . '</div><div>' . $class->_matched($model) .
        ' · <strong>' . _h($result->{elapsed_ms}) . ' ms</strong> query time</div></div>';
    my $actions = $model->{state}->view eq 'detail'
        ? $class->_bulk_actions($model) : '';
    my $grid_warning = $result->{grid_limit_exceeded}
            && ($result->{grid_limit} // {})->{kind} && $result->{grid_limit}{kind} eq 'columns'
        ? '<div class="sc-grid-warning" role="status">This grid has more than ' .
          _h($result->{grid_limit}{limit}) .
          ' columns. Choose the values, or show the top N; add filters or show a lower-cardinality group as columns before displaying it.</div>'
        : $result->{grid_limit_exceeded}
        ? '<div class="sc-grid-warning" role="status">This grid requires more than ' .
          _h($model->{config}->max_grid_result_cells) .
          ' display cells. Add filters or choose lower-cardinality groups before displaying it.</div>'
        : $model->{state}->view eq 'aggregate' && $model->{state}->aggregate_grid
            && !$result->{grid_data}
        ? '<div class="sc-grid-warning" role="status">Grid view requires exactly two Group By fields and one Aggregate.' .
          (@{$model->{state}->groups} >= 2 && @{$model->{state}->measures} >= 1 && !defined($model->{state}->pivot_column)
            ? ' For more, mark one Group By as Show as columns.' : '') . '</div>'
        : '';
    # One group shown as columns in the summary table.
    my $pivot = $result->{pivot_data};
    my $pivot_limit = $pivot ? $pivot->{limit} : undef;
    $grid_warning = '<div class="sc-grid-warning" role="status">' . ($pivot_limit->{kind} eq 'columns'
        ? 'Showing this group as columns needs more than ' . _h($pivot_limit->{limit}) .
          ' columns. Choose the values, or show the top N; add filters or show a lower-cardinality group as columns.'
        : 'This page needs more than ' . _h($pivot_limit->{limit}) .
          ' display cells. Show fewer rows per page, add filters, or show a lower-cardinality group as columns.') .
        '</div>' if $pivot_limit;
    $grid_warning = '<div class="sc-grid-warning" role="status">Show as columns needs at least one other Group By ' .
        'and one Aggregate. The table below has every group as rows.</div>'
        if !$pivot && !$result->{grid_data} && !$result->{graph} && !length($grid_warning)
            && $model->{state}->view eq 'aggregate' && !$model->{state}->aggregate_grid
            && defined($model->{state}->pivot_column);
    my $body = $result->{grid_limit_exceeded} || $pivot_limit ? ''
        : $result->{graph} ? $class->_graph($result, $model)
        : $result->{grid_data} ? $class->_grid($result, $model)
        : $pivot ? $class->_summary_pivot_table($result, $model)
        : $class->_table($result, $model);
    my $top_pagination = $class->_pagination($model, 'top');
    my $bottom_pagination = $class->_pagination($model, 'bottom');
    my $debug = Selecto::Components::Renderer::Debug->_debug_panel($result, $model);
    return $meta . $actions . $grid_warning . $top_pagination . $body .
        $bottom_pagination . $debug;
}

# Include every presentation of a measure when choosing optional precision.
sub _prepare_number_columns ($class, $result) {
    for my $column (grep { $_->{measure} } @{$result->{columns}}) {
        my $key = $column->{key};
        my @values = map { $_->{$key} } @{$result->{records}};
        if (my $grid = $result->{grid_data}) {
            for my $row (values %{$grid->{cells}}) {
                push @values, map { $_->{values}{$key} } values %$row;
            }
            if (my $totals = $grid->{totals}) {
                push @values, map { $_->{values}{$key} } values %{$totals->{rows}}, values %{$totals->{columns}};
                push @values, $totals->{grand}{values}{$key} if $totals->{grand};
            }
        }
        if (my $pivot = $result->{pivot_data}) {
            if (!$pivot->{limit}) {
                for my $record (@{$result->{records}}) {
                    push @values, map { $_->{$key} } values %{$pivot->{cells_for}->($record)};
                }
            }
        }
        Selecto::Components::NumberFormat->prepare($column, \@values);
    }
}

# How many rows matched. An aggregate page with more after it was not counted
# (no count query): it says what is known. A Detail page whose count was
# deferred (Explorer defer_count) says it is counting and names its count URL,
# which the browser fetches to replace this (deferred_count).
sub _matched ($class, $model) {
    my $result = $model->{result};
    my $counted = !exists($result->{total_known}) || $result->{total_known};
    my $page_rows = $counted ? '' : '<strong>' . _h($result->{count}) . '</strong> ' .
        (($result->{count} // 0) == 1 ? 'row' : 'rows') . ' on this page · ';
    my $html = $counted
        ? '<strong>' . _h($result->{total_count}) . '</strong> ' .
          (($result->{total_count} // 0) == 1 ? 'row matched' : 'rows matched') .
          ' · <strong>' . _h($result->{total_pages}) . '</strong> ' . ($result->{total_pages} == 1 ? 'page' : 'pages')
        : $result->{count_deferred}
        ? $page_rows . '<span data-sc-count-status>counting all matches…</span>'
        : $page_rows . 'more on the next';
    my $url = $result->{count_deferred} ? $class->_count_url($model) : undef;
    return '<span data-sc-result-matched' . (defined($url) ? ' data-sc-deferred-count="' . _h($url) . '"' : '') .
        '>' . $html . '</span>';
}

sub _count_url ($class, $model) {
    my $query = Mojo::URL->new($model->{canonical_url} // '')->query->to_string;
    return length($query) ? $model->{config}->path . '/count?' . $query : undef;
}

# The count route's answer (Selecto::Components::Explorer->count): the matched
# rows and both paginations, rendered as the page would have with its total,
# for the browser to put in place of the deferred ones.
sub deferred_count ($class, $model) {
    my $result = $model->{result};
    return {
        total_count => 0 + $result->{total_count},
        total_pages => 0 + $result->{total_pages},
        matched => $class->_matched($model),
        pagination => {map { ($_ => $class->_pagination($model, $_)) } qw(top bottom)},
        ($model->{config}->show_sql ? (count_ms => $result->{count_ms},
            count_round_trips => Selecto::Components::Renderer::Debug->_debug_count_round_trips($result->{round_trips})) : ()),
    };
}

# Says which rows a retargeted result shows, and how to return to root rows
# when the grain was chosen from the selected columns.
sub _retarget_note ($class, $model) {
    my $retarget = ref($model->{result}) eq 'HASH' ? $model->{result}{retarget} : undef;
    return '' unless ref($retarget) eq 'HASH';
    my $root = $model->{domain}->name;
    my $note = 'One row per ' . _h($retarget->{label}) . ' for the ' . _h($root) .
        ' rows that match the filters.';
    if ($retarget->{auto}) {
        $note = 'One row per ' . _h($retarget->{label}) . ', because every column is a ' .
            _h($retarget->{label}) . ' field.';
        if ($model->{config}->query_params_enabled($model->{domain})) {
            my $url = Mojo::URL->new($model->{canonical_url});
            $url->query->merge(rows_of => '-', page => 1);
            $note .= ' <a href="' . _h($url->to_string) . '">Show one row per ' . _h($root) .
                ' instead</a>';
        }
    }
    return '<p class="sc-note" data-sc-retarget="' .
        _h($retarget->{path}) . '">' . $note . '</p>';
}

sub heading_for_view ($class, $kind) {
    return $kind eq 'detail' ? 'Detail results'
        : $kind eq 'aggregate' ? 'Aggregate results' : 'Graph results';
}
sub _bulk_actions ($class, $model) {
    my $actions = $model->{bulk_actions} // [];
    return '' unless @$actions && $model->{result} && defined($model->{result}{action_key});
    my $config = $model->{config};
    my ($panels, $row_definitions) = ('', '');
    for my $action (@$actions) {
        if (($action->{selection}{mode} // 'rows') eq 'groups') {
            $panels .= _grouped_action_panel($model, $action);
            next;
        }
        my $presentation = $action->{selection}{presentation} // 'toolbar';
        next if $presentation eq 'row_inline';
        my $id = $action->{id};
        my $dialog_id = 'selecto-action-' . $config->id . '-' . $id;
        my $dialog_title_id = $dialog_id . '-title';
        my $enabled = ($action->{status} // 'enabled') eq 'enabled';
        my $dialog = _action_dialog(
            $model, $action, $dialog_id, $dialog_title_id,
            $presentation eq 'row_dialog' ? 1 : 0,
        );
        if ($presentation eq 'row_dialog') {
            $row_definitions .= '<div class="sc-row-action-definition" data-sc-bulk-action ' .
                'data-sc-action-id="' . _h($id) . '" data-sc-action-mode="row-dialog" ' .
                'data-sc-action-max-rows="1" data-sc-action-submit-label="' .
                _h($action->{submit_label}) . '">' . $dialog . '</div>';
            next;
        }
        my $button = '<button type="button" class="sc-button sc-secondary" data-sc-action-open="' .
            _h($dialog_id) . '" data-sc-action-disabled="' . ($enabled ? '0' : '1') . '" disabled' .
            ($enabled ? '' : ' title="' . _h($action->{status_reason} // 'Action unavailable') . '"') .
            '>' . _h($action->{label}) . '</button>';
        $panels .= '<section class="sc-bulk-action" data-sc-bulk-action data-sc-action-id="' .
            _h($id) . '" data-sc-action-mode="rows" data-sc-action-max-rows="' .
            _h($action->{selection}{max_rows}) . '" data-sc-action-submit-label="' .
            _h($action->{submit_label}) . '"><div role="status" aria-live="polite" aria-atomic="true"><strong ' .
            'data-sc-selection-count>0</strong> ' .
            '<span data-sc-selection-label>rows selected</span></div>' . $button . $dialog . '</section>';
    }
    return ($panels ? '<div class="sc-bulk-actions" data-sc-bulk-actions>' . $panels . '</div>' : '') .
        $row_definitions;
}

sub _action_dialog ($model, $action, $dialog_id, $dialog_title_id, $single_row = 0) {
    my $config = $model->{config};
    my $id = $action->{id};
    # Its form loads when it opens: a single row's host-resolved form, or
    # choices left for then (Actions available defer_choices).
    my $target_form = ($single_row && $config->action_form_resolvers->{$id}) || $action->{form_on_open};
    my $inputs = $target_form ? '' : _action_inputs($action);
    my $description = length($action->{description} // '')
        ? '<p class="sc-action-description">' . _h($action->{description}) . '</p>' : '';
    my $summary = $single_row
        ? '<p class="sc-action-target-summary">Apply to this row.</p>'
        : '<p class="sc-action-target-summary">Apply to <strong data-sc-action-selection-count>0</strong> selected rows.</p>';
    return '<dialog class="sc-action-dialog" id="' . _h($dialog_id) .
        '" aria-labelledby="' . _h($dialog_title_id) . '" data-sc-action-dialog>' .
        '<form method="post" action="' . _h($config->path . '/actions/' . $id) .
        '" data-sc-action-form' . ($target_form ? ' data-sc-action-form-url="' .
            _h($config->path . '/actions/' . $id . '/form') . '" data-sc-action-form-ready="0"' : '') .
        '><header><div><p class="sc-eyebrow">' .
        ($single_row ? 'Row action' : 'Selected-row action') . '</p><h3 id="' .
        _h($dialog_title_id) . '">' . _h($action->{label}) .
        '</h3></div><button type="button" class="sc-action-close" ' .
        'data-sc-action-close aria-label="Close action form">×</button></header>' .
        $description . $summary . '<input type="hidden" name="csrf_token" value="' .
        _h($model->{csrf_token} // '') . '"><input type="hidden" name="return_to" value="' .
        _h($model->{canonical_url}) . '">' . Selecto::Components::Renderer::Builder->query_options_hidden($model) . '<div data-sc-action-targets></div>' .
        '<div class="sc-action-inputs" data-sc-action-fields>' . $inputs . '</div>' .
        '<div class="sc-action-result" data-sc-action-result role="status" hidden></div>' .
        '<footer><button type="button" class="sc-button sc-secondary" data-sc-action-close>Cancel</button>' .
        '<button type="submit" class="sc-button sc-primary">' .
        _h($action->{submit_label}) . '</button></footer></form></dialog>';
}

sub _grouped_action_panel ($model, $action) {
    my $config = $model->{config};
    my $id = $action->{id};
    my $dialog_id = 'selecto-action-' . $config->id . '-' . $id;
    my $dialog_title_id = $dialog_id . '-title';
    my $enabled = ($action->{status} // 'enabled') eq 'enabled';
    my $description = length($action->{description} // '')
        ? '<p class="sc-action-description">' . _h($action->{description}) . '</p>' : '';
    my $button = '<button type="button" class="sc-button sc-secondary" data-sc-action-open="' .
        _h($dialog_id) . '" data-sc-action-disabled="' . ($enabled ? '0' : '1') . '" disabled' .
        ($enabled ? '' : ' title="' . _h($action->{status_reason} // 'Action unavailable') . '"') .
        '>' . _h($action->{label}) . '</button>';
    my $dialog = '<dialog class="sc-action-dialog sc-group-action-dialog" id="' . _h($dialog_id) .
        '" aria-labelledby="' . _h($dialog_title_id) .
        '" data-sc-action-dialog><form method="post" action="' .
        _h($config->path . '/actions/' . $id) .
        '" data-sc-action-form><header><div><p class="sc-eyebrow">Grouped-row action</p><h3 id="' .
        _h($dialog_title_id) . '">' .
        _h($action->{label}) . '</h3></div><button type="button" class="sc-action-close" ' .
        'data-sc-action-close aria-label="Close action form">×</button></header>' . $description .
        '<p class="sc-action-target-summary">Apply to <strong data-sc-action-group-count>0</strong> ' .
        'groups of <strong data-sc-action-selection-count>0</strong> selected rows.</p>' .
        '<input type="hidden" name="csrf_token" value="' . _h($model->{csrf_token} // '') . '">' .
        '<input type="hidden" name="return_to" value="' . _h($model->{canonical_url}) . '">' .
        Selecto::Components::Renderer::Builder->query_options_hidden($model) .
        '<input type="hidden" name="action_groups" value="[]" data-sc-action-groups>' .
        '<div data-sc-action-targets></div><div class="sc-action-inputs">' .
        _action_inputs($action) . '</div><div class="sc-group-action-groups" ' .
        'data-sc-group-action-groups></div>' .
        '<div class="sc-action-result" data-sc-action-result role="status" hidden></div>' .
        '<footer><button type="button" class="sc-button sc-secondary" data-sc-action-close>Cancel</button>' .
        '<button type="submit" class="sc-button sc-primary">' .
        _h($action->{submit_label}) . '</button></footer></form></dialog>';
    return '<section class="sc-bulk-action sc-group-action" data-sc-bulk-action ' .
        'data-sc-action-id="' . _h($id) . '" data-sc-action-mode="groups" ' .
        'data-sc-action-state-key="' . _h($config->id . ':' . $id) . '" ' .
        'data-sc-action-submit-label="' . _h($action->{submit_label}) . '" ' .
        'data-sc-action-markers="' . _h(to_json($action->{selection}{markers})) . '" ' .
        'data-sc-group-inputs="' . _h(to_json($action->{selection}{group_inputs})) . '">' .
        '<div role="status" aria-live="polite" aria-atomic="true"><strong ' .
        'data-sc-selection-count>0</strong> <span data-sc-selection-label>rows assigned</span>' .
        '<span class="sc-group-count-summary"> · <strong data-sc-group-count>0</strong> groups</span></div>' .
        $button . $dialog . '</section>';
}

sub _action_inputs ($action, $instance = '') {
    my $base = join '', map { _action_input($_, $action->{id}, $instance) } @{$action->{inputs}};
    return $base unless exists $action->{variants};
    my $metadata = {inputs => $action->{inputs}, variants => [map { +{
        id => $_->{id}, label => $_->{label}, when => $_->{when},
        fields => [map { $_->{id} } @{$_->{inputs}}],
    } } @{$action->{variants}}]};
    return '<div class="sc-action-inputs" data-sc-action-variants="' . _h(to_json($metadata)) . '">' .
        '<div class="sc-action-inputs" data-sc-action-base>' . $base . '</div>' .
        '<p data-sc-action-variant-status role="status" aria-live="polite">Choose the action options to show the appropriate fields.</p>' .
        '<noscript>JavaScript is required to choose an action form.</noscript>' .
        join('', map {
            my $variant = $_;
            '<fieldset hidden disabled data-sc-action-variant="' . _h($variant->{id}) . '"><legend>' .
            _h($variant->{label}) . '</legend>' .
            (length($variant->{description} // '') ? '<p>' . _h($variant->{description}) . '</p>' : '') .
            '<div class="sc-action-inputs">' . join('', map {
                _action_input($_, $action->{id}, $instance . '-variant-' . $variant->{id})
            } @{$variant->{inputs}}) . '</div></fieldset>'
        } @{$action->{variants}}) . '</div>';
}

sub _action_input ($input, $action_id = 'action', $instance_id = '') {
    my $name = 'action_input_' . $input->{id};
    my $required = $input->{required} && !$input->{server_default} ? ' required aria-required="true"' : '';
    my $marker = $required ? ' <span aria-hidden="true">*</span>' : '';
    my $default = $input->{default};
    $default = "$default" =~ /\A(?:true|1)\z/i ? 'true' : 'false'
        if $input->{type} eq 'boolean' && defined($default);
    $default = to_json($default) if $input->{type} eq 'collection' && ref($default) eq 'ARRAY';
    $default = '' if !defined($default) || ref($default);
    my $control;
    if ($input->{fixed}) {
        my ($option) = @{$input->{options}};
        $control = '<strong>' . _h($option->{label}) . '</strong><input type="hidden" name="' .
            _h($name) . '" value="' . _h($default) . '">';
    } elsif ($input->{type} eq 'lookup') {
        my $results_id = 'sc-action-lookup-' . $action_id . '-' . $input->{id} .
            (length($instance_id) ? '-' . $instance_id : '');
        my $placeholder = $input->{placeholder}
            // ('Search and choose ' . lc($input->{label}));
        my $hint = $input->{direct_entry}
            ? 'Search and choose a result, or enter a known ID.'
            : 'Search and choose a result.';
        $control = '<div class="sc-action-lookup" data-sc-action-lookup>' .
            '<input type="hidden" name="' . _h($name) . '" data-sc-lookup-value>' .
            '<input type="search" class="sc-action-lookup-query" autocomplete="off" spellcheck="false" ' .
            'data-sc-lookup-query data-sc-lookup-url="' . _h($input->{lookup_url}) . '" ' .
            'data-sc-lookup-input="' . _h($input->{id}) . '" ' .
            'data-sc-lookup-minimum-length="' . _h($input->{minimum_query_length} // 2) . '" ' .
            'data-sc-lookup-direct-entry="' . ($input->{direct_entry} ? 1 : 0) . '" ' .
            'data-sc-lookup-value-type="' . _h($input->{value_type} // 'string') . '" ' .
            'data-sc-lookup-selected-value="" placeholder="' . _h($placeholder) . '" ' .
            'role="combobox" aria-autocomplete="list" aria-expanded="false" ' .
            'aria-controls="' . _h($results_id) . '" aria-label="' . _h($input->{label}) . '"' .
            $required . '><div class="sc-action-lookup-results" data-sc-lookup-results id="' .
            _h($results_id) . '" role="listbox" hidden></div>' .
            '<small class="sc-action-lookup-hint">' . _h($hint) . '</small></div>';
    } elsif ($input->{type} eq 'select' || $input->{type} eq 'boolean') {
        my $choices = $input->{type} eq 'boolean'
            ? [{value => 'true', label => 'Yes'}, {value => 'false', label => 'No'}]
            : $input->{options} // [];
        my $options = '<option value="">Choose ' . _h(lc($input->{label})) . '</option>' .
            join('', map {
                '<option value="' . _h($_->{value}) . '"' .
                    ("$_->{value}" eq "$default" ? ' selected' : '') . '>' . _h($_->{label}) . '</option>'
            } @$choices);
        $control = '<select name="' . _h($name) . '"' . $required . '>' . $options . '</select>';
    } elsif ($input->{type} eq 'textarea' || $input->{type} eq 'collection') {
        my $rows = $input->{rows} // 4;
        my $maxlength = defined($input->{max_length})
            ? ' maxlength="' . _h($input->{max_length}) . '"' : '';
        my $minlength = defined($input->{min_length})
            ? ' minlength="' . _h($input->{min_length}) . '"' : '';
        $control = '<textarea name="' . _h($name) . '" rows="' . _h($rows) . '"' .
            $maxlength . $minlength . $required . '>' . _h($default) . '</textarea>' .
            ($input->{type} eq 'collection' ? '<small>Enter a JSON array of items.</small>' : '');
    } else {
        my $type = $input->{type} =~ /\A(?:string|utc_datetime)\z/ ? 'text'
            : $input->{type} eq 'integer' ? 'number' : $input->{type};
        my $maxlength = defined($input->{max_length})
            ? ' maxlength="' . _h($input->{max_length}) . '"' : '';
        my $minlength = defined($input->{min_length})
            ? ' minlength="' . _h($input->{min_length}) . '"' : '';
        $control = '<input type="' . _h($type) . '" name="' . _h($name) . '"' .
            ' value="' . _h($default) . '"' .
            ($type eq 'number' ? ' step="' . ($input->{type} eq 'integer' ? '1' : 'any') . '"' : '') .
            $maxlength . $minlength . $required . '>';
    }
    my $element = $input->{fixed} || $input->{type} eq 'lookup' ? 'div' : 'label';
    $control .= '<small>Leave blank to use the server default.</small>' if $input->{server_default};
    return '<' . $element . ' class="sc-action-input" data-sc-action-input-id="' . _h($input->{id}) . '"><span>' . _h($input->{label}) . $marker .
        '</span>' . $control . '</' . $element . '>';
}

sub _row_inline_action ($model, $action, $target, $row_number) {
    my $id = $action->{id};
    my $instance = 'row-' . $row_number;
    my $inputs = _action_inputs($action, $instance);
    my $enabled = ($action->{status} // 'enabled') eq 'enabled';
    my $disabled = $enabled ? '' : ' disabled';
    my $title = $enabled ? ''
        : ' title="' . _h($action->{status_reason} // 'Action unavailable') . '"';
    return '<div class="sc-row-inline-action" data-sc-bulk-action data-sc-action-id="' .
        _h($id) . '" data-sc-action-mode="row-inline" data-sc-row-id="' . _h($target) .
        '" data-sc-action-max-rows="1" data-sc-action-submit-label="' .
        _h($action->{submit_label}) . '"><form method="post" action="' .
        _h($model->{config}->path . '/actions/' . $id) . '" data-sc-action-form' . $title . '>' .
        '<input type="hidden" name="csrf_token" value="' . _h($model->{csrf_token} // '') . '">' .
        '<input type="hidden" name="return_to" value="' . _h($model->{canonical_url}) . '">' .
        Selecto::Components::Renderer::Builder->query_options_hidden($model) .
        '<div data-sc-action-targets></div><fieldset' . $disabled . '><div class="sc-row-inline-inputs">' .
        $inputs . '</div><button type="submit" class="sc-button sc-primary">' .
        _h($action->{submit_label}) . '</button></fieldset>' .
        '<div class="sc-action-result" data-sc-action-result role="status" hidden></div>' .
        '</form></div>';
}

sub _table ($class, $result, $model) {
    my $detail = $result->{detail}
        || ($model->{state} && $model->{state}->view eq 'detail');
    my %actions = map { $_->{id} => $_ } @{$model->{bulk_actions} // []};
    my @columns = grep { !$_->{action_id} || $actions{$_->{action_id}} } @{$result->{columns}};
    my $head = join '', map {
        my $column = $_;
        if ($column->{action_id}) {
            my $action = $actions{$column->{action_id}};
            my $presentation = $action->{selection}{presentation} // 'toolbar';
            ($action->{selection}{mode} // 'rows') eq 'groups'
                ? '<th scope="col" class="sc-select-column sc-group-select-column" ' .
                    'data-sc-action-column="' . _h($column->{action_id}) . '">' .
                    _h($column->{label}) . '</th>'
                : $presentation ne 'toolbar'
                ? '<th scope="col" class="sc-select-column sc-row-action-column" ' .
                    'data-sc-action-column="' . _h($column->{action_id}) . '">' .
                    _h($column->{label}) . '</th>'
                : '<th scope="col" class="sc-select-column" data-sc-action-column="' .
                    _h($column->{action_id}) . '"><label><input type="checkbox" data-sc-select-page ' .
                    'data-sc-action-id="' . _h($column->{action_id}) . '" aria-label="Select every row for ' .
                    _h($column->{label}) . '"><span>' . _h($column->{label}) . '</span></label></th>';
        } else {
            my $described = defined($column->{description}) && length($column->{description});
            my @classes = ((_numeric_measure_class($column, $model) ? 'sc-numeric-measure' : ()),
                ($described ? 'sc-described' : ()));
            '<th scope="col"' . (@classes ? ' class="' . join(' ', @classes) . '"' : '')
                . ($described ? ' title="' . _h($column->{description}) . '"' : '')
                . '>' . _h($column->{label}) . '</th>';
        }
    } @columns;
    my $extra_column = $result->{extra_column};
    $head .= '<th scope="col">' . _h($extra_column->{label}) . '</th>'
        if $extra_column;
    my @group_indexes = grep { !$columns[$_]{measure} && !$columns[$_]{action_id} } 0 .. $#columns;
    my %group_position = map { $group_indexes[$_] => $_ } 0 .. $#group_indexes;
    my $rows = '';
    my $row_dialog_id = 'selecto-row-dialog-' .
        ($model->{config} && $model->{config}->can('id') ? $model->{config}->id : 'results');
    my $row_dialog_action;
    my $row_dialog_count = 0;
    for my $index (0 .. $#{$result->{records}}) {
        my $record = $result->{records}[$index];
        my $continued = $result->{rollup} && $record->{__selecto_rollup_continued};
        my $level = $result->{rollup}
            ? $record->{__selecto_rollup_level} : scalar(@group_indexes);
        my $row_class = !$result->{rollup} ? ''
            : $continued
                ? ' class="sc-rollup-row sc-rollup-continued" data-rollup-level="' .
                    _h($level) . '" data-rollup-continued="1"'
            : $level == 0 ? ' class="sc-rollup-row sc-rollup-total" data-rollup-level="0"'
            : $level < @group_indexes
                ? ' class="sc-rollup-row sc-rollup-subtotal" data-rollup-level="' . _h($level) . '"'
                : ' class="sc-rollup-row sc-rollup-detail" data-rollup-level="' . _h($level) . '"';
        my $row_action = $continued ? undef : Selecto::Components::RowActions->resolve(
            $result->{row_click_action}, $record, $result->{row_click_fields},
        );
        if ($row_action) {
            if ($row_action->{type} eq 'record_editor') {
                $row_action->{url} = $model->{config}->path . '/records/' .
                    url_escape($row_action->{target_id}) . '/edit?editor=' .
                    url_escape($row_action->{editor}) . '&return_to=' .
                    url_escape($model->{canonical_url});
                my $url = Mojo::URL->new($row_action->{url});
                $url->query->param($_ => $model->{state}->query_options->{$_})
                    for grep { $model->{state}->query_options->{$_} ne $model->{state}->query_option_defaults->{$_} }
                        sort keys %{$model->{state}->query_options // {}};
                $row_action->{url} = $url->to_string;
            }
            $row_class = ' class="sc-clickable-row" tabindex="0" data-sc-row-click ' .
                'data-sc-row-click-type="' . _h($row_action->{type}) . '" ' .
                'data-sc-row-click-url="' . _h($row_action->{url}) . '" ';
            if ($row_action->{type} eq 'iframe_modal' || $row_action->{type} eq 'record_editor') {
                $row_dialog_action //= $row_action;
                $row_dialog_count++;
                $row_class .= 'data-sc-row-dialog-id="' . _h($row_dialog_id) . '" ' .
                    'data-sc-row-click-title="' . _h($row_action->{title}) . '" ' .
                    'aria-label="' . _h($row_action->{type} eq 'record_editor'
                        ? $row_action->{title} : 'Preview ' . $row_action->{title}) . '"';
            } else {
                $row_class .= 'data-sc-row-click-target="' . _h($row_action->{target}) . '" ' .
                    'aria-label="' . _h('Open ' . $result->{row_click_action}{name}) . '"';
            }
        }
        my $cells = '';
        for my $column_index (0 .. $#columns) {
            my $column = $columns[$column_index];
            if ($column->{action_id}) {
                my $target = $record->{$result->{action_key}};
                my $action = $actions{$column->{action_id}};
                my $eligibility_field = $result->{action_eligibility_fields}{$column->{action_id}}
                    // $action->{selection}{eligibility_field};
                my $eligible = !defined($eligibility_field)
                    || $record->{$eligibility_field} ? 1 : 0;
                unless ($eligible && defined($target) && "$target" ne '') {
                    $cells .= '<td class="sc-select-column sc-action-ineligible" ' .
                        'data-sc-action-column="' . _h($column->{action_id}) . '" ' .
                        'data-sc-action-eligible="0"></td>';
                    next;
                }
                if (($action->{selection}{mode} // 'rows') eq 'groups') {
                    my $detail_specs = $result->{action_row_details}{$column->{action_id}} // [];
                    my @row_details = map {
                        +{
                            id => $_->{id},
                            label => $_->{label},
                            value => defined($record->{$_->{key}}) && !ref($record->{$_->{key}})
                                ? "$record->{$_->{key}}" : '',
                        }
                    } grep { ref($_) eq 'HASH' } @$detail_specs;
                    my $row_details = @row_details
                        ? ' data-sc-row-details="' . _h(to_json(\@row_details)) . '"' : '';
                    $cells .= '<td class="sc-select-column sc-group-select-column" ' .
                        'data-sc-action-column="' . _h($column->{action_id}) . '"><div ' .
                        'class="sc-group-markers" data-sc-group-markers data-sc-action-id="' .
                        _h($column->{action_id}) . '" data-sc-row-id="' .
                        _h($target) . '"' . $row_details . '></div></td>';
                } else {
                    my $presentation = $action->{selection}{presentation} // 'toolbar';
                    if ($presentation eq 'row_dialog') {
                        my $dialog_id = 'selecto-action-' . $model->{config}->id . '-' .
                            $column->{action_id};
                        my $enabled = ($action->{status} // 'enabled') eq 'enabled';
                        $cells .= '<td class="sc-select-column sc-row-action-column" ' .
                            'data-sc-action-column="' . _h($column->{action_id}) . '">' .
                            '<button type="button" class="sc-button sc-secondary sc-row-action-button" ' .
                            'data-sc-action-open="' . _h($dialog_id) . '" data-sc-action-id="' .
                            _h($column->{action_id}) . '" data-sc-row-action-target="' . _h($target) . '"' .
                            ($enabled ? '' : ' disabled title="' .
                                _h($action->{status_reason} // 'Action unavailable') . '"') . '>' .
                            _h($action->{label}) . '</button></td>';
                    } elsif ($presentation eq 'row_inline') {
                        $cells .= '<td class="sc-select-column sc-row-action-column sc-row-inline-column" ' .
                            'data-sc-action-column="' . _h($column->{action_id}) . '">' .
                            _row_inline_action($model, $action, $target, $index + 1) . '</td>';
                    } else {
                        $cells .= '<td class="sc-select-column" data-sc-action-column="' .
                            _h($column->{action_id}) . '"><input type="checkbox" data-sc-row-select ' .
                            'data-sc-action-id="' . _h($column->{action_id}) . '" value="' .
                            _h($target) . '" aria-label="Select row ' .
                            _h($index + 1) . ' for ' . _h($column->{label}) . '"' .
                            '></td>';
                    }
                }
                next;
            }
            if ($column->{nested}) {
                $cells .= '<td class="sc-nested-cell">' .
                    _nested_table($column, $record->{$column->{key}}, $index + 1) . '</td>';
                next;
            }
            if ($column->{measure}) {
                $cells .= '<td' . _numeric_measure_class($column, $model) . '>' .
                    ($continued
                        ? '<span class="sc-rollup-continued-measure">-</span>'
                        : _html_display($column, $record->{$column->{key}})) . '</td>';
                next;
            }
            my $group_index = $group_position{$column_index};
            my $content = '';
            if ($result->{rollup} && $level == 0) {
                $content = $group_index == 0 ? '<span class="sc-rollup-total-label">Total</span>' : '';
            } elsif (!$result->{rollup} || $group_index == $level - 1) {
                my $value = $record->{$column->{key}};
                my $label_html = $detail && !defined($value)
                    ? '' : _html_display($column, $value, 1);
                my $pairs = $result->{drilldowns}[$index][$group_index];
                if ($continued) {
                    my $continued_label = '<span class="sc-rollup-continued-label">' .
                        $label_html . ' <span>(continued)</span></span>';
                    $content = $pairs
                        ? $class->_drilldown_control(
                            $model, $pairs, $continued_label, $group_index + 1,
                        )
                        : $continued_label;
                } else {
                    $content = $pairs
                        ? $class->_drilldown_control(
                            $model, $pairs, $label_html, $group_index + 1,
                        )
                        : $column->{link}
                            ? _object_link($column, $record, $label_html)
                            : $label_html;
                }
            }
            $cells .= '<td>' . $content . '</td>';
        }
        my $record_id = $row_action && $row_action->{type} eq 'record_editor'
            ? $row_action->{target_id}
            : defined($result->{action_key}) ? $record->{$result->{action_key}} : undef;
        my $record_attribute = defined($record_id) && !ref($record_id)
            ? ' data-sc-record-id="' . _h($record_id) . '"' : '';
        $cells .= '<td>' . $extra_column->{cell}->($record, $index) . '</td>'
            if $extra_column;
        $rows .= '<tr' . $record_attribute . $row_class . '>' . $cells . '</tr>';
    }
    my $column_count = scalar(@columns) + ($extra_column ? 1 : 0);
    $rows ||= '<tr><td class="sc-empty-cell" colspan="' . $column_count . '">No rows matched this query.</td></tr>';
    my $dialog = !$row_dialog_action ? ''
        : $row_dialog_action->{type} eq 'record_editor'
            ? _row_record_editor_dialog($row_dialog_id, $row_dialog_action, $row_dialog_count)
            : _row_iframe_dialog($row_dialog_id, $row_dialog_action, $row_dialog_count);
    return $class->table_markup($head, $rows) . $dialog;
}

sub table_markup ($class, $head, $rows) {
    return '<div class="sc-table-wrap"><table><caption class="sc-visually-hidden">Query results</caption>' .
        '<thead><tr>' . $head . '</tr></thead><tbody>' . $rows . '</tbody></table></div>';
}

sub _grid ($class, $result, $model) {
    my $grid = $result->{grid_data};
    return $class->_pivot_grid($result, $model) if $grid->{pivot};
    my $state = $model->{state};
    # Which group is down and which is across: 0 and 1 unless grid_column says otherwise.
    my $row_group = $grid->{row_indexes} ? $grid->{row_indexes}[0] : 0;
    my $column_group = $grid->{column_index} // 1;
    my $cell_values = sub ($row_value, $column_value) {
        my @values;
        @values[$row_group, $column_group] = ($row_value, $column_value);
        return \@values;
    };
    my $colorize = $state->aggregate_grid_colorize ? 1 : 0;
    my $scale = $state->aggregate_grid_color_scale;
    my $heading = '<div class="sc-grid-heading"><strong>Aggregate Grid</strong>' .
        ($colorize ? '<span>' . _h(_humanize($scale)) . ' heat scale</span>' : '') .
        '</div>';
    my $legend = '';
    if ($colorize) {
        my $swatches = join '', map {
            '<span class="' . _grid_heat_class($_) . '"></span>'
        } (10, 16, 22, 28, 34, 40, 46, 52, 58, 64);
        $legend = '<div class="sc-grid-legend"><strong>Color legend</strong><span>Low</span>' .
            '<span class="sc-grid-legend-scale" aria-label="Grid color legend">' .
            $swatches . '</span><span>High</span></div>';
    }

    my $method = $model->{config}->query_params_enabled($model->{domain}) ? 'get' : 'post';
    my $hidden = '';
    my $selection_pairs = $grid->{selection_pairs} // [];
    for (my $index = 0; $index < @$selection_pairs; $index += 2) {
        $hidden .= _hidden($selection_pairs->[$index], $selection_pairs->[$index + 1]);
    }
    my $column_index = 0;
    my $head = '<th scope="col" class="sc-grid-corner"><label class="sc-grid-axis-toggle">' .
        '<input class="sc-grid-axis-input" type="checkbox" data-sc-grid-toggle-all ' .
        'aria-label="Select all grid cells">' .
        '<span>' . _h($grid->{row_axis}{label}) . '<small> / ' .
        _h($grid->{column_axis}{label}) . '</small></span></label></th>' . join('', map {
            my $column = $_;
            my $index = $column_index++;
            '<th scope="col"><label class="sc-grid-axis-toggle"><input class="sc-grid-axis-input" ' .
                'type="checkbox" name="grid_axis" value="' .
                _h(to_json({axis => $column_group, value => $column->{selection_value}})) . '" ' .
                'data-sc-grid-column-toggle="' . _h($index) . '" aria-label="Select column ' .
                _h(_display_group($column->{value}, $grid->{column_axis})) . '"><span>' .
                _h(Selecto::Components::PivotValues->rank_prefix($grid->{column_axis}, $column)) .
                _html_display($grid->{column_axis}, $column->{value}, 1) . '</span></label></th>'
        } @{$grid->{columns}});
    my $totals = $grid->{totals};
    my $measure_class = _numeric_measure_class($grid->{measure}, $model) ? ' sc-numeric-measure' : '';
    # A total cell. Its value comes from the database, not from adding the
    # visible cells, so averages and distinct counts are right as well.
    my $total_cell = sub ($total, $kind) {
        return '<td class="sc-grid-total sc-grid-total-' . $kind . $measure_class . '"><strong>' .
            (ref($total) eq 'HASH' ? _html_display($grid->{measure}, $total->{value}) : '—') .
            '</strong></td>';
    };
    my $total_columns = $totals && ($grid->{total_columns} // 1);
    $head .= '<th scope="col" class="sc-grid-total-heading">Total</th>' if $total_columns;

    my $rows = '';
    my $row_index = 0;
    for my $row (@{$grid->{rows}}) {
        my $current_row = $row_index++;
        my $cells = '<th scope="row"><label class="sc-grid-axis-toggle"><input ' .
            'class="sc-grid-axis-input" type="checkbox" name="grid_axis" value="' .
            _h(to_json({axis => $row_group, value => $row->{selection_value}})) . '" ' .
            'data-sc-grid-row-toggle="' . _h($current_row) . '" aria-label="Select row ' .
            _h(_display_group($row->{value}, $grid->{row_axis})) . '"><span>' .
            _html_display($grid->{row_axis}, $row->{value}, 1) . '</span></label></th>';
        my $current_column = 0;
        for my $column (@{$grid->{columns}}) {
            my $row_cells = $grid->{cells}{$row->{key}};
            my $cell = ref($row_cells) eq 'HASH' ? $row_cells->{$column->{key}} : undef;
            unless ($cell) {
                $cells .= '<td class="sc-grid-cell sc-grid-empty-cell" data-sc-grid-row="' .
                    _h($current_row) . '" data-sc-grid-column="' .
                    _h($current_column) . '"><label class="sc-grid-cell-toggle"><input ' .
                    'class="sc-grid-cell-input" type="checkbox" name="grid_cell" value="' .
                    _h(to_json($cell_values->($row->{selection_value}, $column->{selection_value}))) . '" ' .
                    'data-sc-grid-cell data-sc-grid-row="' . _h($current_row) .
                    '" data-sc-grid-column="' . _h($current_column) . '" aria-label="Select empty ' .
                    _h(_display_group($row->{value}, $grid->{row_axis}) . ', ' .
                        _display_group($column->{value}, $grid->{column_axis})) . '"><span class="sc-grid-cell-value">—</span>' .
                    '<span class="sc-grid-cell-selected" aria-hidden="true">&#10003;</span></label></td>';
                $current_column++;
                next;
            }
            my $heat = $colorize ? _grid_heat_percentage(
                $cell->{value}, $grid->{maximum_positive}, $scale,
            ) : undef;
            my $heat_attribute = defined($heat)
                ? ' data-sc-grid-heat="' . _h($heat) . '"' : '';
            $cells .= '<td class="sc-grid-cell' .
                (_numeric_measure_class($grid->{measure}, $model) ? ' sc-numeric-measure' : '') .
                (defined($heat) ? ' ' . _grid_heat_class($heat) : '') .
                '" data-sc-grid-row="' . _h($current_row) . '" data-sc-grid-column="' .
                _h($current_column) . '"' . $heat_attribute . '><label class="sc-grid-cell-toggle"><input ' .
                'class="sc-grid-cell-input" type="checkbox" ' .
                'name="grid_cell" value="' . _h(to_json($cell->{selection_values})) . '" ' .
                'data-sc-grid-cell data-sc-grid-row="' . _h($current_row) .
                '" data-sc-grid-column="' . _h($current_column) . '" aria-label="Select ' .
                _h(_display_group($row->{value}, $grid->{row_axis}) . ', ' .
                    _display_group($column->{value}, $grid->{column_axis})) . '"><span class="sc-grid-cell-value">' .
                _html_display($grid->{measure}, $cell->{value}) .
                '</span><span class="sc-grid-cell-selected" aria-hidden="true">&#10003;</span></label></td>';
            $current_column++;
        }
        $cells .= $total_cell->($totals->{rows}{$row->{key}}, 'row') if $total_columns;
        $rows .= '<tr>' . $cells . '</tr>';
    }
    if ($totals && $rows) {
        $rows .= '<tr class="sc-grid-total-row"><th scope="row" class="sc-grid-total-heading">Total</th>' .
            join('', map { $total_cell->($totals->{columns}{$_->{key}}, 'column') } @{$grid->{columns}}) .
            ($total_columns ? $total_cell->($totals->{grand}, 'grand') : '') . '</tr>';
    }
    my $column_count = 1 + scalar(@{$grid->{columns}}) + ($total_columns ? 1 : 0);
    $rows ||= '<tr><td class="sc-empty-cell" colspan="' . $column_count .
        '">No rows matched this query.</td></tr>';
    my $max_cells = $model->{config}->max_grid_cells;
    my $selection_controls = '<div class="sc-grid-selection-actions"><span role="status" ' .
        'aria-live="polite"><strong data-sc-grid-selection-count>0</strong> ' .
        '<span data-sc-grid-selection-label>cells selected</span></span><span class="sc-grid-selection-buttons">' .
        '<button class="sc-button sc-secondary" type="button" data-sc-grid-clear disabled>Clear</button>' .
        '<button class="sc-button sc-primary" type="submit" data-sc-grid-apply>' .
        'Show selected details</button></span></div><p class="sc-grid-selection-help" ' .
        'data-sc-grid-selection-help>Selections may compile to at most ' .
        _h($max_cells) . ' filter groups. Full rows and columns become one condition.</p>';
    return '<form class="sc-grid-selection-form" action="' . _h($model->{config}->path) .
        '" method="' . $method . '" hx-ws:send data-sc-grid-selection data-sc-grid-max="' .
        _h($max_cells) . '">' . $hidden . $heading . $legend . $selection_controls .
        '<div class="sc-table-wrap sc-aggregate-grid-wrap"><table class="sc-aggregate-grid">' .
        '<caption class="sc-visually-hidden">Aggregate grid of ' .
        _h($grid->{measure}{label}) . ' by ' . _h($grid->{row_axis}{label}) .
        ' and ' . _h($grid->{column_axis}{label}) . '</caption><thead><tr>' .
        $head . '</tr></thead><tbody>' . $rows . '</tbody></table></div>' .
        '<noscript><p class="sc-note">Choose cells and submit with Show selected details.</p></noscript></form>';
}

# The summary table with one group shown as columns. Its rows are the summary
# table's own: the row groups with their rollup subtotal and total rows, in
# the same order, on the same pages, with the same drilldown controls. Each
# column value heads one sub-column per measure, and a last Total group holds
# each row's totals across every column. A value or a column header opens the
# Detail view for the row's values and that column's value.
sub _summary_pivot_table ($class, $result, $model) {
    my $pivot = $result->{pivot_data};
    my @groups = grep { !$_->{measure} && !$_->{action_id} } @{$result->{columns}};
    my @measures = @{$pivot->{measures}};
    my @columns = @{$pivot->{columns}};
    my @row_indexes = @{$pivot->{row_indexes}};
    my $column_group = $pivot->{column_index};
    my $group_count = @row_indexes + 1;

    my $method = $model->{config}->query_params_enabled($model->{domain}) ? 'get' : 'post';
    my $selection_pairs = $pivot->{selection_pairs} // [];
    my $id = 'scp' . substr(Digest::MD5::md5_hex(Mojo::Util::encode('UTF-8', to_json($selection_pairs))), 0, 8);
    # One form carries the query; each value is a button of it that adds the
    # row's values and the column's value, as a grid selection does.
    my $form = '<form id="' . $id . '-drill" class="sc-pivot-drill-form" action="' . _h($model->{config}->path) .
        '" method="' . $method . '" hx-ws:send>';
    for (my $index = 0; $index < @$selection_pairs; $index += 2) {
        $form .= _hidden($selection_pairs->[$index], $selection_pairs->[$index + 1]);
    }
    $form .= '</form>';
    my $drill = sub ($name, $selection, $label_html, $described) {
        return '<button class="sc-drilldown-value sc-pivot-drilldown-value" type="submit" form="' . $id .
            '-drill" name="' . $name . '" value="' . _h(to_json($selection)) . '" aria-label="Show details for ' .
            _h($described) . '">' . $label_html . '</button>';
    };
    # The first sub-column of each column group starts it: a divider sets the
    # groups apart (sc-pivot-group-start), the Total group more strongly.
    my @measure_class_names = map { _numeric_measure_class($_, $model) ? 'sc-numeric-measure' : '' } @measures;
    my $class_of = sub ($index, $total = 0) {
        my $names = join ' ', grep { length } $measure_class_names[$index],
            ($index == 0 ? ('sc-pivot-group-start', ($total ? 'sc-pivot-total-start' : ())) : ());
        return length($names) ? ' class="' . $names . '"' : '';
    };

    # Three header rows: the group shown as columns by name, its values, and
    # the measures under each. Row groups span all three, Total the first two.
    my $axis = $pivot->{column_axis};
    my $axis_described = defined($axis->{description}) && length($axis->{description});
    my $head = join '', map {
        my $group = $groups[$_];
        my $described = defined($group->{description}) && length($group->{description});
        '<th scope="col" rowspan="3" id="' . $id . '-g' . $_ . '"' .
            ($described ? ' class="sc-described" title="' . _h($group->{description}) . '"' : '') .
            '>' . _h($group->{label}) . '</th>'
    } 0 .. $#groups;
    $head .= '<th scope="colgroup" colspan="' . (@columns * @measures) . '" id="' . $id . '-ca" class="sc-pivot-axis-heading sc-pivot-group-start' .
        ($axis_described ? ' sc-described" title="' . _h($axis->{description}) : '') . '">' . _h($axis->{label}) . '</th>'
        if @columns;
    my ($top, $sub) = ('', '');
    for my $index (0 .. $#columns) {
        my $column = $columns[$index];
        $top .= '<th scope="colgroup" colspan="' . scalar(@measures) . '" id="' . $id . '-c' . $index .
            '" class="sc-pivot-group-start">' .
            $drill->('grid_axis', {axis => $column_group, value => $column->{selection_value}},
                _h(Selecto::Components::PivotValues->rank_prefix($pivot->{column_axis}, $column)) .
                _html_display($pivot->{column_axis}, $column->{value}, 1),
                $pivot->{column_axis}{label} . ' ' . _display_group($column->{value}, $pivot->{column_axis})) . '</th>';
        $sub .= join '', map {
            '<th scope="col" id="' . $id . '-c' . $index . 'm' . $_ . '"' . $class_of->($_) . '>' .
                _h($measures[$_]{label}) . '</th>'
        } 0 .. $#measures;
    }
    my $totals = ($pivot->{totals} // 1) ? 1 : 0;
    $head .= '<th scope="colgroup" rowspan="2" colspan="' . scalar(@measures) . '" id="' . $id .
        '-ct" class="sc-pivot-group-start sc-pivot-total-start">Total</th>' if $totals;
    $sub .= join '', map {
        '<th scope="col" id="' . $id . '-ctm' . $_ . '"' . $class_of->($_, 1) . '>' . _h($measures[$_]{label}) . '</th>'
    } $totals ? 0 .. $#measures : ();

    my $rows = '';
    for my $index (0 .. $#{$result->{records}}) {
        my $record = $result->{records}[$index];
        my $continued = $result->{rollup} && $record->{__selecto_rollup_continued};
        my $level = $result->{rollup} ? $record->{__selecto_rollup_level} : scalar(@groups);
        my $row_class = !$result->{rollup} ? ''
            : $continued
                ? ' class="sc-rollup-row sc-rollup-continued" data-rollup-level="' .
                    _h($level) . '" data-rollup-continued="1"'
            : $level == 0 ? ' class="sc-rollup-row sc-rollup-total" data-rollup-level="0"'
            : $level < @groups
                ? ' class="sc-rollup-row sc-rollup-subtotal" data-rollup-level="' . _h($level) . '"'
                : ' class="sc-rollup-row sc-rollup-detail" data-rollup-level="' . _h($level) . '"';
        my $row_id = $id . '-r' . $index;
        my $cells = '';
        # A subtotal or Total row's label spans the row-group columns it
        # leaves empty, so the row reads as one heading with no gaps.
        my $spans_from = $result->{rollup} && $level < @groups ? ($level ? $level - 1 : 0) : undef;
        for my $group_index (0 .. $#groups) {
            last if defined($spans_from) && $group_index > $spans_from;
            my $column = $groups[$group_index];
            my $content = '';
            if ($result->{rollup} && $level == 0) {
                $content = $group_index == 0 ? '<span class="sc-rollup-total-label">Total</span>' : '';
            } elsif (!$result->{rollup} || $group_index == $level - 1) {
                my $label_html = _html_display($column, $record->{$column->{key}}, 1);
                my $pairs = $result->{drilldowns}[$index][$group_index];
                $label_html = '<span class="sc-rollup-continued-label">' . $label_html .
                    ' <span>(continued)</span></span>' if $continued;
                $content = $pairs
                    ? $class->_drilldown_control($model, $pairs, $label_html, $group_index + 1)
                    : $label_html;
            }
            # The row's own header: the cell that names it.
            my $names_row = $result->{rollup} ? $group_index == ($level ? $level - 1 : 0) : $group_index == $#groups;
            my $span = defined($spans_from) && @groups - $group_index > 1
                ? ' colspan="' . (@groups - $group_index) . '"' : '';
            $cells .= $names_row
                ? '<th scope="row" id="' . $row_id . '"' . $span . '>' . $content . '</th>'
                : '<td>' . $content . '</td>';
        }
        # What this row holds: one value per row group it keeps.
        my @held = map { $record->{$_->{drilldown_key} // $_->{key}} } @groups[0 .. $level - 1];
        my $row_label = $level ? join(', ', map { _display_group($record->{$_->{key}}, $_) } @groups[0 .. $level - 1]) : 'Total';
        my $row_cells = $pivot->{cells_for}->($record);
        for my $column_number (0 .. $#columns) {
            my $column = $columns[$column_number];
            my $values = $row_cells->{$column->{key}};
            my ($name, $selection);
            if ($level == @groups) {
                my @all;
                @all[@row_indexes] = @held;
                $all[$column_group] = $column->{selection_value};
                $#all = $group_count - 1;
                ($name, $selection) = (grid_cell => \@all);
            } elsif ($level) {
                ($name, $selection) = (grid_axis => {
                    axes => [@row_indexes[0 .. $level - 1], $column_group],
                    values => [@held, $column->{selection_value}],
                });
            } else {
                ($name, $selection) = (grid_axis => {axis => $column_group, value => $column->{selection_value}});
            }
            for my $measure_index (0 .. $#measures) {
                my $headers = ' headers="' . $row_id . ' ' . $id . '-ca ' . $id . '-c' . $column_number . ' ' .
                    $id . '-c' . $column_number . 'm' . $measure_index . '"';
                my $content = $continued ? '<span class="sc-rollup-continued-measure">-</span>'
                    : !$values ? '—'
                    : $drill->($name, $selection,
                        _html_display($measures[$measure_index], $values->{$measures[$measure_index]{key}}),
                        $row_label . ', ' . _display_group($column->{value}, $pivot->{column_axis}));
                $cells .= '<td' . $class_of->($measure_index) . $headers . '>' . $content . '</td>';
            }
        }
        for my $measure_index ($totals ? 0 .. $#measures : ()) {
            my $measure = $measures[$measure_index];
            $cells .= '<td' . $class_of->($measure_index, 1) . ' headers="' . $row_id . ' ' . $id . '-ct ' .
                $id . '-ctm' . $measure_index . '">' .
                ($continued ? '<span class="sc-rollup-continued-measure">-</span>'
                    : '<strong>' . _html_display($measure, $record->{$measure->{key}}) . '</strong>') . '</td>';
        }
        $rows .= '<tr' . $row_class . '>' . $cells . '</tr>';
    }
    my $column_count = @groups + (@columns + $totals) * @measures;
    $rows ||= '<tr><td class="sc-empty-cell" colspan="' . $column_count . '">No rows matched this query.</td></tr>';
    return $form . '<div class="sc-table-wrap"><table class="sc-pivot-table">' .
        '<caption class="sc-visually-hidden">' . _h(join(', ', map { $_->{label} } @measures)) . ' by ' .
        _h(join(', ', map { $_->{label} } @groups)) . ' across ' . _h($pivot->{column_axis}{label}) .
        '</caption><thead><tr>' . $head . '</tr><tr>' . $top . '</tr><tr>' . $sub . '</tr></thead><tbody>' . $rows .
        '</tbody></table></div>';
}

# The grid with several row groups or several measures: the column group's
# values head groups of columns, one sub-column per measure, and each row
# group has its own header column. Selecting works on whole cells: a cell is
# one row and one column value, whatever the measure.
sub _pivot_grid ($class, $result, $model) {
    my $grid = $result->{grid_data};
    my $state = $model->{state};
    my $colorize = $state->aggregate_grid_colorize ? 1 : 0;
    my $scale = $state->aggregate_grid_color_scale;
    my @measures = @{$grid->{measures}};
    my @row_axes = @{$grid->{row_axes}};
    my @row_indexes = @{$grid->{row_indexes}};
    my $column_group = $grid->{column_index};
    my $totals = $grid->{totals};
    my $group_count = @row_indexes + 1;

    my $heading = '<div class="sc-grid-heading"><strong>Aggregate Grid</strong>' .
        ($colorize ? '<span>' . _h(_humanize($scale)) . ' heat scale, per measure</span>' : '') .
        '</div>';
    my $legend = '';
    if ($colorize) {
        my $swatches = join '', map {
            '<span class="' . _grid_heat_class($_) . '"></span>'
        } (10, 16, 22, 28, 34, 40, 46, 52, 58, 64);
        $legend = '<div class="sc-grid-legend"><strong>Color legend</strong><span>Low</span>' .
            '<span class="sc-grid-legend-scale" aria-label="Grid color legend">' .
            $swatches . '</span><span>High</span></div>';
    }
    my $method = $model->{config}->query_params_enabled($model->{domain}) ? 'get' : 'post';
    my $hidden = '';
    my $selection_pairs = $grid->{selection_pairs} // [];
    for (my $index = 0; $index < @$selection_pairs; $index += 2) {
        $hidden .= _hidden($selection_pairs->[$index], $selection_pairs->[$index + 1]);
    }
    # Header ids tie each cell to its row values, column value and measure.
    # They are stable for one query and distinct between grids on a page.
    my $id = 'scg' . substr(Digest::MD5::md5_hex(Mojo::Util::encode('UTF-8', to_json($selection_pairs))), 0, 8);
    my @measure_classes = map { _numeric_measure_class($_, $model) ? ' sc-numeric-measure' : '' } @measures;
    # The first sub-column of each column group starts it, as in the summary pivot.
    my @group_start = map { $_ == 0 ? ' sc-pivot-group-start' : '' } 0 .. $#measures;

    # Three header rows, as in the summary pivot: the group shown as columns
    # by name, its values, and the measures under each.
    my $head = join '', map {
        my $index = $_;
        '<th scope="col" rowspan="3" id="' . $id . '-g' . $index . '"' .
            ($index == 0 ? ' class="sc-grid-corner"' : '') . '>' .
            ($index == 0
                ? '<label class="sc-grid-axis-toggle"><input class="sc-grid-axis-input" type="checkbox" ' .
                  'data-sc-grid-toggle-all aria-label="Select all grid cells"><span>' .
                  _h($row_axes[$index]{label}) . '</span></label>'
                : _h($row_axes[$index]{label})) . '</th>'
    } 0 .. $#row_axes;
    my $axis = $grid->{column_axis};
    my $axis_described = defined($axis->{description}) && length($axis->{description});
    $head .= '<th scope="colgroup" colspan="' . (@{$grid->{columns}} * @measures) . '" id="' . $id .
        '-ca" class="sc-pivot-axis-heading sc-pivot-group-start' .
        ($axis_described ? ' sc-described" title="' . _h($axis->{description}) : '') . '">' . _h($axis->{label}) . '</th>'
        if @{$grid->{columns}};
    my ($top, $sub) = ('', '');
    my $column_number = 0;
    for my $column (@{$grid->{columns}}) {
        my $index = $column_number++;
        $top .= '<th scope="colgroup" colspan="' . scalar(@measures) . '" id="' . $id . '-c' . $index .
            '" class="sc-pivot-group-start"><label class="sc-grid-axis-toggle"><input class="sc-grid-axis-input" ' .
            'type="checkbox" name="grid_axis" value="' .
            _h(to_json({axis => $column_group, value => $column->{selection_value}})) . '" ' .
            'data-sc-grid-column-toggle="' . _h($index) . '" aria-label="Select column ' .
            _h(_display_group($column->{value}, $grid->{column_axis})) . '"><span>' .
            _h(Selecto::Components::PivotValues->rank_prefix($grid->{column_axis}, $column)) .
                _html_display($grid->{column_axis}, $column->{value}, 1) . '</span></label></th>';
        $sub .= join '', map {
            '<th scope="col" id="' . $id . '-c' . $index . 'm' . $_ . '" class="sc-grid-measure-heading' . $group_start[$_] . '">' .
                _h($measures[$_]{label}) . '</th>'
        } 0 .. $#measures;
    }
    my $total_columns = $totals && ($grid->{total_columns} // 1);
    if ($total_columns) {
        $head .= '<th scope="colgroup" rowspan="2" colspan="' . scalar(@measures) . '" id="' . $id .
            '-ct" class="sc-grid-total-heading sc-pivot-group-start sc-pivot-total-start">Total</th>';
        $sub .= join '', map {
            '<th scope="col" id="' . $id . '-ctm' . $_ . '" class="sc-grid-measure-heading sc-grid-total-heading' .
                ($_ == 0 ? ' sc-pivot-group-start sc-pivot-total-start' : '') . '">' .
                _h($measures[$_]{label}) . '</th>'
        } 0 .. $#measures;
    }

    # Totals are the database's own aggregates, not sums of the cells shown.
    my $total_cells = sub ($total, $kind, $headers, $column_id) {
        return join '', map {
            '<td class="sc-grid-total sc-grid-total-' . $kind . $measure_classes[$_] . $group_start[$_] .
                ($_ == 0 && $kind ne 'column' ? ' sc-pivot-total-start' : '') . '" headers="' .
                $headers . ' ' . $column_id . ' ' . $column_id . 'm' . $_ . '"><strong>' .
                (ref($total) eq 'HASH' ? _html_display($measures[$_], $total->{values}{$measures[$_]{key}}) : '—') .
                '</strong></td>'
        } 0 .. $#measures;
    };

    my $rows = '';
    my $row_number = 0;
    for my $row (@{$grid->{rows}}) {
        my $current_row = $row_number++;
        my $row_label = join ', ', map { _display_group($row->{parts}[$_]{value}, $row_axes[$_]) } 0 .. $#{$row->{parts}};
        # One row group selects as before; several select together.
        my $axis = @row_indexes == 1
            ? {axis => $row_indexes[0], value => $row->{selection_values}[0]}
            : {axes => [@row_indexes], values => $row->{selection_values}};
        my @row_ids = map { $id . '-r' . $current_row . 'g' . $_ } 0 .. $#row_axes;
        my $headers = join ' ', @row_ids;
        my $cells = join '', map {
            my $part = $_;
            '<th scope="row" id="' . $row_ids[$part] . '">' .
                ($part == 0
                    ? '<label class="sc-grid-axis-toggle"><input class="sc-grid-axis-input" type="checkbox" ' .
                      'name="grid_axis" value="' . _h(to_json($axis)) . '" data-sc-grid-row-toggle="' .
                      _h($current_row) . '" aria-label="Select row ' . _h($row_label) . '"><span>' .
                      _html_display($row_axes[$part], $row->{parts}[$part]{value}, 1) . '</span></label>'
                    : _html_display($row_axes[$part], $row->{parts}[$part]{value}, 1)) . '</th>'
        } 0 .. $#row_axes;
        my $current_column = 0;
        for my $column (@{$grid->{columns}}) {
            my $row_cells = $grid->{cells}{$row->{key}};
            my $cell = ref($row_cells) eq 'HASH' ? $row_cells->{$column->{key}} : undef;
            my @selection;
            if ($cell) {
                @selection = @{$cell->{selection_values}};
            } else {
                @selection[@row_indexes] = @{$row->{selection_values}};
                $selection[$column_group] = $column->{selection_value};
                $#selection = $group_count - 1;
            }
            my $cell_id = $id . '-x' . $current_row . '-' . $current_column;
            my $column_id = $id . '-c' . $current_column;
            my $label = _h($row_label . ', ' . _display_group($column->{value}, $grid->{column_axis}));
            for my $measure_index (0 .. $#measures) {
                my $measure = $measures[$measure_index];
                my $value = $cell ? $cell->{values}{$measure->{key}} : undef;
                my $heat = $cell && $colorize ? _grid_heat_percentage(
                    $value, $grid->{maximum_positive_by_measure}{$measure->{key}}, $scale,
                ) : undef;
                my $text = $cell ? _html_display($measure, $value) : '—';
                $cells .= '<td class="sc-grid-cell' . ($cell ? '' : ' sc-grid-empty-cell') .
                    ($cell ? $measure_classes[$measure_index] : '') . $group_start[$measure_index] .
                    (defined($heat) ? ' ' . _grid_heat_class($heat) : '') .
                    '" data-sc-grid-row="' . _h($current_row) . '" data-sc-grid-column="' .
                    _h($current_column) . '"' .
                    (defined($heat) ? ' data-sc-grid-heat="' . _h($heat) . '"' : '') .
                    ' headers="' . $headers . ' ' . $id . '-ca ' . $column_id . ' ' . $column_id . 'm' . $measure_index . '">' .
                    ($measure_index == 0
                        # The cell's one checkbox; the other measures' cells are labels for it.
                        ? '<label class="sc-grid-cell-toggle"><input class="sc-grid-cell-input" type="checkbox" ' .
                          'id="' . $cell_id . '" name="grid_cell" value="' . _h(to_json(\@selection)) . '" ' .
                          'data-sc-grid-cell data-sc-grid-row="' . _h($current_row) .
                          '" data-sc-grid-column="' . _h($current_column) . '" aria-label="Select ' .
                          ($cell ? '' : 'empty ') . $label . '"><span class="sc-grid-cell-value">' . $text .
                          '</span><span class="sc-grid-cell-selected" aria-hidden="true">&#10003;</span></label>'
                        : '<label class="sc-grid-cell-toggle" for="' . $cell_id .
                          '"><span class="sc-grid-cell-value">' . $text . '</span></label>') .
                    '</td>';
            }
            $current_column++;
        }
        $cells .= $total_cells->($totals->{rows}{$row->{key}}, 'row', $headers, $id . '-ct') if $total_columns;
        $rows .= '<tr>' . $cells . '</tr>';
    }
    if ($totals && $rows) {
        my $total_id = $id . '-rt';
        my $column = 0;
        $rows .= '<tr class="sc-grid-total-row"><th scope="row" colspan="' . scalar(@row_axes) .
            '" id="' . $total_id . '" class="sc-grid-total-heading">Total</th>' .
            join('', map {
                $total_cells->($totals->{columns}{$_->{key}}, 'column', $total_id, $id . '-c' . $column++)
            } @{$grid->{columns}}) .
            ($total_columns ? $total_cells->($totals->{grand}, 'grand', $total_id, $id . '-ct') : '') . '</tr>';
    }
    my $column_count = @row_axes + (@{$grid->{columns}} + ($total_columns ? 1 : 0)) * @measures;
    $rows ||= '<tr><td class="sc-empty-cell" colspan="' . $column_count .
        '">No rows matched this query.</td></tr>';
    my $max_cells = $model->{config}->max_grid_cells;
    my $selection_controls = '<div class="sc-grid-selection-actions"><span role="status" ' .
        'aria-live="polite"><strong data-sc-grid-selection-count>0</strong> ' .
        '<span data-sc-grid-selection-label>cells selected</span></span><span class="sc-grid-selection-buttons">' .
        '<button class="sc-button sc-secondary" type="button" data-sc-grid-clear disabled>Clear</button>' .
        '<button class="sc-button sc-primary" type="submit" data-sc-grid-apply>' .
        'Show selected details</button></span></div><p class="sc-grid-selection-help" ' .
        'data-sc-grid-selection-help>Selections may compile to at most ' .
        _h($max_cells) . ' filter groups. Full rows and columns become one condition.</p>';
    return '<form class="sc-grid-selection-form" action="' . _h($model->{config}->path) .
        '" method="' . $method . '" hx-ws:send data-sc-grid-selection data-sc-grid-max="' .
        _h($max_cells) . '">' . $hidden . $heading . $legend . $selection_controls .
        '<div class="sc-table-wrap sc-aggregate-grid-wrap"><table class="sc-aggregate-grid sc-pivot-grid">' .
        '<caption class="sc-visually-hidden">Aggregate grid of ' .
        _h(join(', ', map { $_->{label} } @measures)) . ' by ' .
        _h(join(', ', map { $_->{label} } @row_axes)) .
        ' across ' . _h($grid->{column_axis}{label}) . '</caption><thead><tr>' . $head . '</tr><tr>' .
        $top . '</tr><tr>' . $sub . '</tr></thead><tbody>' . $rows . '</tbody></table></div>' .
        '<noscript><p class="sc-note">Choose cells and submit with Show selected details.</p></noscript></form>';
}

sub _grid_heat_percentage ($value, $maximum, $scale) {
    return undef unless defined($value) && !ref($value) && _numeric($value)
        && $value > 0 && defined($maximum) && $maximum > 0;
    my $ratio = $scale eq 'log'
        ? log($value + 1) / log($maximum + 1)
        : $value / $maximum;
    my $bucket = ceil($ratio * 10);
    $bucket = 1 if $bucket < 1;
    $bucket = 10 if $bucket > 10;
    return 10 + (($bucket - 1) * 6);
}

# The shared theme colours heat buckets by class (sc-heat-0 is 10%, sc-heat-9
# is 64%) so a strict style-src policy needs no inline style.
sub _grid_heat_class ($percentage) {
    return 'sc-heat-' . int(($percentage - 10) / 6);
}

sub _numeric_measure_class ($column, $model) {
    return '' unless $column->{measure};
    my $config = $model->{config};
    return '' unless $config && $config->can('numeric_type')
        && $config->numeric_type($column->{type});
    return ' class="sc-numeric-measure"';
}

sub _row_iframe_dialog ($dialog_id, $action, $row_count) {
    my $title_id = $dialog_id . '-title';
    my $navigation = $action->{navigation_enabled} ? '' : ' hidden';
    my $allow = defined($action->{allow})
        ? ' allow="' . _h($action->{allow}) . '"' : '';
    my $sandbox = defined($action->{sandbox})
        ? ' sandbox="' . _h($action->{sandbox}) . '"' : '';
    return '<dialog class="sc-row-dialog sc-row-dialog-' . _h($action->{size}) . '" id="' .
        _h($dialog_id) . '" aria-labelledby="' . _h($title_id) . '" data-sc-row-dialog ' .
        'data-sc-row-dialog-navigation="' . ($action->{navigation_enabled} ? '1' : '0') . '">' .
        '<section class="sc-row-dialog-panel"><header><div><p class="sc-eyebrow">Result details</p>' .
        '<h3 id="' . _h($title_id) . '" data-sc-row-dialog-title>' . _h($action->{title}) .
        '</h3></div><button type="button" class="sc-action-close" data-sc-row-dialog-close ' .
        'aria-label="Close detail preview">×</button></header>' .
        '<div class="sc-row-dialog-toolbar"><div class="sc-row-dialog-navigation"' . $navigation .
        '><button type="button" class="sc-button sc-secondary" data-sc-row-dialog-nav="previous">' .
        'Previous</button><button type="button" class="sc-button sc-secondary" ' .
        'data-sc-row-dialog-nav="next">Next</button></div>' .
        '<span data-sc-row-dialog-position aria-live="polite">Row 1 of ' . _h($row_count) .
        ' on this page</span><a class="sc-button sc-secondary" href="#" target="_blank" ' .
        'rel="noopener noreferrer" data-sc-row-dialog-open>Open full page</a></div>' .
        '<div class="sc-row-dialog-frame-shell"><div class="sc-row-dialog-loading" ' .
        'data-sc-row-dialog-loading role="status" hidden>Loading details…</div>' .
        '<iframe data-sc-row-dialog-frame title="' . _h($action->{title}) . '" loading="lazy" ' .
        'referrerpolicy="' . _h($action->{referrer_policy}) . '"' . $allow . $sandbox . '></iframe></div>' .
        '<footer><button type="button" class="sc-button sc-secondary" ' .
        'data-sc-row-dialog-close>Close</button></footer></section></dialog>';
}

sub _row_record_editor_dialog ($dialog_id, $action, $row_count) {
    my $title_id = $dialog_id . '-title';
    my $navigation = $action->{navigation_enabled} ? '' : ' hidden';
    return '<dialog class="sc-row-dialog sc-row-editor-dialog sc-row-dialog-' .
        _h($action->{size}) . '" id="' . _h($dialog_id) . '" aria-labelledby="' .
        _h($title_id) . '" data-sc-row-dialog data-sc-row-dialog-kind="record_editor" ' .
        'data-sc-row-dialog-navigation="' . ($action->{navigation_enabled} ? '1' : '0') . '">' .
        '<section class="sc-row-dialog-panel"><header><div><p class="sc-eyebrow">Edit record</p>' .
        '<h3 id="' . _h($title_id) . '" data-sc-row-dialog-title>' . _h($action->{title}) .
        '</h3></div><button type="button" class="sc-action-close" data-sc-row-dialog-close ' .
        'aria-label="Close record editor">×</button></header>' .
        '<div class="sc-row-dialog-toolbar"><div class="sc-row-dialog-navigation"' . $navigation .
        '><button type="button" class="sc-button sc-secondary" data-sc-row-dialog-nav="previous">' .
        'Previous</button><button type="button" class="sc-button sc-secondary" ' .
        'data-sc-row-dialog-nav="next">Next</button></div>' .
        '<span data-sc-row-dialog-position aria-live="polite">Row 1 of ' . _h($row_count) .
        ' on this page</span></div><div class="sc-row-dialog-frame-shell">' .
        '<div class="sc-row-dialog-loading" data-sc-row-dialog-loading role="status" hidden>' .
        'Loading editor…</div><div class="sc-row-editor-body" data-sc-row-editor-body></div></div>' .
        '</section></dialog>';
}

sub _nested_table ($column, $value, $row_number = undef) {
    my $limits = $Selecto::Components::ResponseBudget::CURRENT
        ? $Selecto::Components::ResponseBudget::CURRENT->{limits} : Selecto::Limits->new;
    if (ref($value) eq 'ARRAY') {
        $limits->check_count('max_collection_rows', scalar(@$value), 'response_limit_exceeded', 'Nested items');
        Selecto::OperationBudget->new(limits => $limits, code => 'response_limit_exceeded')->check_tree(
            $value, bytes_limit => 'max_response_bytes', scalar_limit => 'max_result_cell_bytes');
    }
    my @fields = @{$column->{nested_fields} // []};
    return '<span class="sc-nested-empty">No data</span>' unless @fields;
    my $caption = defined($row_number)
        ? ($column->{label} // 'Nested data') . ', result row ' . $row_number
        : ($column->{label} // 'Nested data');
    my $head = '<thead><tr>' . join('', map {
        '<th scope="col">' . _h($_->{label}) . '</th>'
    } @fields) . '</tr></thead>';
    my $rows = ref($value) eq 'ARRAY' && @$value ? join('', map {
        my $record = ref($_) eq 'HASH' ? $_ : {};
        Selecto::Components::ResponseBudget->fragment('<tr>' . join('', map {
            my $cell = $record->{$_->{field}};
            my $display = ref($cell) ? to_json($cell)
                : defined($cell) ? "$cell" : '';
            my $content = _html_display($_, $display);
            if (my $link = $_->{link}) {
                my $prefix = $link->{url_prefix};
                if (defined(my $parent_field = $link->{parent_field})) {
                    my $parent_id = $record->{'__selecto_parent_' . $parent_field};
                    $prefix = defined($parent_id) && !ref($parent_id)
                        && "$parent_id" =~ /\A[1-9]\d*\z/
                        ? $prefix . $parent_id . '/' : undef;
                }
                $content = _object_link({
                    link => {url_template => $prefix . '{{id}}',
                        numeric_id => 1, target => '_top'},
                    link_key => $_->{field},
                }, $record, defined($link->{text}) ? _h($link->{text}) : $content)
                    if defined $prefix;
            }
            '<td>' . $content . '</td>'
        } @fields) . '</tr>')
    } @$value) : '<tr><td class="sc-nested-empty" colspan="' . scalar(@fields) . '">No data</td></tr>';
    return '<table class="sc-nested-table"><caption class="sc-visually-hidden">' .
        _h($caption) . '</caption>' . $head . '<tbody>' . $rows . '</tbody></table>';
}

sub _graph ($class, $result, $model) {
    my @measures = grep { $_->{measure} } @{$result->{columns}};
    my @dimensions = grep { !$_->{measure} } @{$result->{columns}};
    my @records = @{$result->{records}};
    my $series_group = $model->{state}->graph_series_group // '';
    my ($series_dimension) = grep {
        length($series_group) && ($_->{field} // '') eq $series_group
    } @dimensions;
    my @axis_dimensions = $series_dimension
        ? grep { ($_->{field} // '') ne $series_group } @dimensions
        : @dimensions;
    my (@points, %point_index, @series_values, %series_seen, %record_for);
    for my $record_index (0 .. $#records) {
        my $record = $records[$record_index];
        my @axis_values = map { Selecto::Components::GroupValue->display($_, $record->{$_->{key}}) } @axis_dimensions;
        my $point_key = to_json([map { $record->{$_->{drilldown_key} // $_->{key}} } @axis_dimensions]);
        unless (exists $point_index{$point_key}) {
            $point_index{$point_key} = scalar @points;
            push @points, {
                key => $point_key,
                label => join(' · ', map { _display($_) } @axis_values),
                record_index => $record_index,
            };
        }
        my $series_key = '__all';
        if ($series_dimension) {
            my $series_value = $record->{$series_dimension->{key}};
            my $identity = $record->{$series_dimension->{drilldown_key} // $series_dimension->{key}};
            $series_key = to_json([defined($identity) ? "$identity" : undef]);
            unless ($series_seen{$series_key}++) {
                push @series_values, {
                    key => $series_key,
                    label => _display(Selecto::Components::GroupValue->display($series_dimension, $series_value)),
                    value => $series_value, selection_value => $identity,
                };
            }
        }
        $record_for{$point_key}{$series_key} = $record_index;
    }
    if ($series_dimension && $series_dimension->{pivot_values}) {
        @series_values = map { +{
            key => to_json(["$_->{selection_value}"]), label => _display(Selecto::Components::GroupValue->display($series_dimension, $_->{value})),
            value => $_->{value}, selection_value => $_->{selection_value},
        } } Selecto::Components::PivotValues->layout($series_dimension);
    } elsif ($series_dimension && $series_dimension->{value_order}) {
        my $order = Selecto::Components::PivotValues->entry_order($series_dimension);
        @series_values = sort { $order->($a, $b) } @series_values;
    }
    @series_values = ({key => '__all', label => ''}) unless $series_dimension;
    my @labels = map { $_->{label} } @points;
    my $palettes = Selecto::Components::Graph::Colors->palettes($model->{config}->graph_palettes);
    my $palette_id = $model->{state}->graph_palette // 'default';
    my $resolved_palette_id = $palette_id eq 'auto' || !exists($palettes->{$palette_id})
        ? 'default' : $palette_id;
    my @palette = @{$palettes->{$resolved_palette_id}};
    my @datasets;
    my (%display_values, %raw_values);
    my %axes;
    my $global_type = $model->{state}->chart_type;
    my $mixed_series = $global_type =~ /\A(?:bar|line|area)\z/ ? 1 : 0;
    my $value_axes = $mixed_series || $global_type eq 'horizontal_bar' || $global_type eq 'stacked_bar';
    for my $measure_index (0 .. $#measures) {
        my $measure = $measures[$measure_index];
        for my $series_index (0 .. $#series_values) {
            my $breakout = $series_values[$series_index];
            my @record_indices = map {
                $record_for{$_->{key}}{$breakout->{key}}
            } @points;
            my @aggregate_values = map {
                defined($_) ? $records[$_]{$measure->{key}} : undef
            } @record_indices;
            my $series = $measure->{series} // {};
            # The analytics decimal parser accepts plain decimals only; Perl
            # stringifies small numeric alphas in exponent notation.
            my $transforms = [map {
                $_->{type} eq 'exponential_moving_average'
                    ? +{%$_, parameters => {%{$_->{parameters}},
                        alpha => Math::BigFloat->new($_->{parameters}{alpha})->bstr}}
                    : $_
            } @{$series->{transforms} // []}];
            my $analysis = @$transforms
                ? Selecto::Analytics::Pipeline->apply(
                    \@aggregate_values,
                    $transforms,
                    $series->{raw_unit},
                    $series->{behavior},
                )
                : {
                    unit => $series->{unit},
                    points => [map {
                        my $value = defined($_) ? _number($_) : undef;
                        +{raw_value => $value, value => $value, derivation => []}
                    } @aggregate_values],
                };
            my @values = map { $_->{value} } @{$analysis->{points}};
            my @raw = map { $_->{raw_value} } @{$analysis->{points}};
            for my $point_index (0 .. $#record_indices) {
                my $record_index = $record_indices[$point_index];
                next unless defined $record_index;
                $display_values{$measure->{key}}[$record_index] = $values[$point_index];
                $raw_values{$measure->{key}}[$record_index] = $raw[$point_index];
            }
            my $configured_color = $series->{color} // '';
            my $series_identity = $series->{id} // 'series_' . ($measure_index + 1);
            my $color = Selecto::Components::Graph::Colors->resolve_series(
                color => $series_dimension ? '' : $configured_color,
                palette => $palette_id,
                palettes => $model->{config}->graph_palettes,
                series_id => $series_identity . ($series_dimension ? ':' . $breakout->{key} : ''),
            );
            my $data = \@values;
            if ($global_type eq 'scatter') {
                my @scatter_points = map {
                    my $index = $_;
                    my $record_index = $record_indices[$index];
                    my $raw_x = defined($record_index) && @axis_dimensions
                        ? $records[$record_index]{$axis_dimensions[0]{key}} : $index + 1;
                    +{
                        x => _numeric($raw_x) ? 0 + $raw_x : $index + 1,
                        y => $values[$index],
                        label => $labels[$index],
                    }
                } 0 .. $#points;
                $data = \@scatter_points;
            }
            my $series_type = $series->{chart_type} // 'auto';
            $series_type = $global_type if $series_type eq 'auto';
            my $resolved_axis = $series->{axis} // 'left';
            my $axis_id = $resolved_axis eq 'right' ? 'y1' : 'y';
            my $duration_profile = ref($analysis->{unit}) eq 'HASH' && ($analysis->{unit}{kind} // '') eq 'duration'
                ? Selecto::Components::NumberFormat->profile({%$measure,
                    series => {unit => $analysis->{unit}}}) : undef;
            my %duration_display = $duration_profile
                ? (displayDecimals => $duration_profile->{decimals}) : ();

            my $stack = $series->{stack} // '';
            if ($value_axes) {
                $axes{$axis_id} //= {
                    side => $resolved_axis,
                    label => _graph_unit_label($series->{unit}),
                    %duration_display,
                    (defined($series->{unit}) ? (unit => $series->{unit}) : ()),
                };
                $axes{$axis_id}{stacked} = 1 if length($stack) || $global_type eq 'stacked_bar';
            }
            my $dataset_label = $series_dimension
                ? (@measures > 1
                    ? $measure->{label} . ' · ' . $breakout->{label}
                    : $breakout->{label})
                : $measure->{label};
            push @datasets, {
                label => $dataset_label,
                data => $data,
                backgroundColor => $global_type =~ /\A(?:pie|doughnut)\z/
                    ? [map {
                        my $record_index = $record_indices[$_];
                        _category_color(
                            $model->{state}, $axis_dimensions[0],
                            defined($record_index) ? $records[$record_index] : undef,
                            $palette[$_ % @palette],
                        )
                    } 0 .. $#points] : $color,
                borderColor => $color,
                borderWidth => 2,
                colorAuto => (length($configured_color) && !$series_dimension)
                    || $palette_id ne 'auto' ? 0 : 1,
                fillOpacity => defined($series->{fill_opacity}) ? $series->{fill_opacity} : 0.22,
                rawData => \@raw,
                drilldownIndices => \@record_indices,
                transforms => [map { $_->{type} } @{$series->{transforms} // []}],
                unit => $analysis->{unit},
                %duration_display,
                ($value_axes ? (
                    yAxisID => $axis_id,
                    (length($stack) ? (stack => $stack) : ()),
                ) : ()),
                ($mixed_series ? (
                    type => $series_type eq 'area' ? 'line' : $series_type,
                    scType => $series_type,
                    seriesId => ($series->{id} // 'series_' . ($measure_index + 1)) .
                        ($series_dimension ? '_breakout_' . ($series_index + 1) : ''),
                ) : ()),
            };
        }
    }
    my @axis_drilldown_indices = $series_dimension
        ? map { scalar(@records) + $_ } 0 .. $#points
        : map { $_ } 0 .. $#points;
    my $chart_data = to_json({
        labels => \@labels,
        datasets => \@datasets,
        axisDrilldownIndices => \@axis_drilldown_indices,
        ($value_axes ? (axes => \%axes) : ()),
    });
    my @values = map {
        my $record_index = $_;
        map { _number($display_values{$_->{key}}[$record_index]) } @measures
    } 0 .. $#records;
    my $max = 0;
    for my $value (@values) {
        $max = $value if $value > $max;
    }
    $max = 1 unless $max > 0;
    my $bars = join '', map {
        my $record_index = $_;
        my $record = $records[$record_index];
        my $group_label = join(' · ', map { _display(Selecto::Components::GroupValue->display($_, $record->{$_->{key}})) } @dimensions);
        join '', map {
            my $measure = $_;
            my $display_value = $display_values{$measure->{key}}[$record_index];
            my $raw_value = $raw_values{$measure->{key}}[$record_index];
            my $value = _number($display_value);
            my $label = length($group_label)
                ? $group_label . ' · ' . $measure->{label} : $measure->{label};
            my $raw_note = @{$measure->{series}{transforms} // []}
                ? '<small>Raw: ' . _h(_display($raw_value)) . '</small>' : '';
            '<li><span class="sc-graph-label">' . _h($label) . '</span><meter min="0" max="' .
            _h($max) . '" value="' . _h($value) . '"></meter><strong>' .
            _html_display({%$measure, series => {%{$measure->{series}},
                raw_unit => $measure->{series}{unit}}}, $display_value) . '</strong>' . $raw_note . '</li>'
        } @measures
    } 0 .. $#records;
    $bars ||= '<li class="sc-empty-cell">No rows matched this query.</li>';
    my $drilldown_forms = '';
    my $method = $model->{config}->query_params_enabled($model->{domain}) ? 'get' : 'post';
    for my $record_index (0 .. $#records) {
        my $row_drilldowns = $result->{drilldowns}[$record_index] // [];
        next unless @$row_drilldowns;
        my $pairs = $row_drilldowns->[-1];
        my $hidden = '';
        for (my $pair_index = 0; $pair_index < @$pairs; $pair_index += 2) {
            $hidden .= _hidden($pairs->[$pair_index], $pairs->[$pair_index + 1]);
        }
        $drilldown_forms .= '<form action="' . _h($model->{config}->path) . '" method="' .
            $method . '" hx-ws:send data-sc-graph-drilldown="' . _h($record_index) .
            '">' . $hidden . '</form>';
    }
    if ($series_dimension) {
        for my $point_index (0 .. $#points) {
            my $record_index = $points[$point_index]{record_index};
            my $pairs = $result->{graph_axis_drilldowns}[$record_index] // [];
            next unless @$pairs;
            my $hidden = '';
            for (my $pair_index = 0; $pair_index < @$pairs; $pair_index += 2) {
                $hidden .= _hidden($pairs->[$pair_index], $pairs->[$pair_index + 1]);
            }
            $drilldown_forms .= '<form action="' . _h($model->{config}->path) . '" method="' .
                $method . '" hx-ws:send data-sc-graph-drilldown="' .
                _h(scalar(@records) + $point_index) . '">' . $hidden . '</form>';
        }
    }
    my @raw_columns = map {
        my $column = $_;
        my $transforms = ref($column->{series}) eq 'HASH'
            && ref($column->{series}{transforms}) eq 'ARRAY'
            ? $column->{series}{transforms} : [];
        @$transforms
            ? +{%$column, label => $column->{raw_label} // $column->{label}}
            : $column
    } @{$result->{columns}};
    my %raw_result = (%$result, columns => \@raw_columns);
    my $categories = $result->{graph_categories};
    my $category_note = $categories ? '<p class="sc-chart-categories" role="status">' .
        ($categories->{shown} < $categories->{total} ? 'Top ' : 'Showing ') .
        _h($categories->{shown}) . ' of ' . ($categories->{more} ? 'more than ' : '') .
        _h($categories->{total}) . ' categories</p>' : '';
    return $category_note . '<div class="sc-chart sc-chart-' . _h($model->{state}->chart_type) .
        '" role="group" aria-label="Selected measures by selected groups" aria-busy="true" data-sc-chart ' .
        'data-chart-type="' . _h($model->{state}->chart_type) . '" data-chart-data="' .
        _h($chart_data) . '"><div class="sc-chart-canvas"><canvas role="img" aria-label="' .
        _h(_humanize($model->{state}->chart_type) . ' chart of selected measures by selected groups') .
        '"></canvas></div><div class="sc-chart-fallback"><ul>' . $bars . '</ul></div>' .
        '<p class="sc-chart-hint">Click a data point or horizontal-axis label to drill down to detail rows.</p>' .
        '<div class="sc-chart-drilldowns" hidden>' . $drilldown_forms . '</div></div>' .
        ($model->{state}->graph_show_table ? $class->_table(\%raw_result, $model) : '');
}

sub _category_color ($state, $dimension, $record, $fallback) {
    return $fallback unless $dimension && ref($record) eq 'HASH';
    my $field = $dimension->{field} // '';
    my $format = $dimension->{format} // '';
    my $value = $record->{$dimension->{key}};
    my $normalized = defined($value) && !ref($value) ? "$value" : '';
    for my $override (@{$state->graph_category_colors // []}) {
        return $override->{color}
            if $override->{field} eq $field
                && ($override->{format} // '') eq $format
                && $override->{value} eq $normalized;
    }
    return $fallback;
}

sub _graph_unit_label ($unit) {
    return '' unless ref($unit) eq 'HASH';
    my $kind = $unit->{kind} // '';
    return 'Count' if $kind eq 'count';
    return $unit->{code} // 'Currency' if $kind eq 'currency';
    return _graph_unit_label($unit->{numerator}) . ' per ' . _graph_unit_label($unit->{denominator})
        if $kind eq 'ratio' && $unit->{numerator} && $unit->{denominator};
    return 'Percent' if $kind eq 'percentage';
    return ucfirst($kind) . (defined($unit->{code}) ? ' (' . $unit->{code} . ')' : '')
        if length($kind);
    return '';
}

sub _drilldown_control ($class, $model, $pairs, $label_html, $level, $options = undef) {
    $options = {} unless ref($options) eq 'HASH';
    my $method = $model->{config}->query_params_enabled($model->{domain}) ? 'get' : 'post';
    my $hidden = '';
    for (my $index = 0; $index < @$pairs; $index += 2) {
        $hidden .= _hidden($pairs->[$index], $pairs->[$index + 1]);
    }
    my $button_class = $options->{grid}
        ? 'sc-drilldown-value sc-grid-drilldown-value'
        : 'sc-drilldown-value sc-rollup-level-' . int($level);
    return '<form class="sc-drilldown-form" action="' . _h($model->{config}->path) . '" method="' .
        $method . '" hx-ws:send>' . $hidden .
        '<button class="' . $button_class . '" type="submit">' . $label_html . '</button></form>';
}

sub _pagination ($class, $model, $position = 'bottom') {
    my $state = $model->{state};
    return '' if $model->{result}{grid_data} || $state->view eq 'graph';
    my $current_page = $state->page;
    my $total_pages = $model->{result}{total_pages};
    my $counted = !exists($model->{result}{total_known}) || $model->{result}{total_known};
    my $buttons = $class->pagination_buttons($current_page, $total_pages);
    my $hidden = '';
    my $pairs = $state->query_pairs;
    for (my $index = 0; $index < @$pairs; $index += 2) {
        next if $pairs->[$index] eq 'page';
        $hidden .= _hidden($pairs->[$index], $pairs->[$index + 1]);
    }
    my $method = $model->{config}->query_params_enabled($model->{domain}) ? 'get' : 'post';
    my $controls = $total_pages > 1
        ? '<form action="' . _h($model->{config}->path) . '" method="' . $method . '" hx-ws:send>' .
          _hidden('render_scope', 'results') . _hidden('reuse_count', 1) .
          $hidden . $buttons . '</form>'
        : '<span></span>';
    return '<nav class="sc-pagination sc-pagination-' . _h($position) .
        '" data-sc-pagination-position="' . _h($position) .
        '" aria-label="Results pages, ' . _h($position) . '"><span>Page ' . _h($current_page) .
        ($counted ? ' of ' . _h($total_pages) : '') . '<span class="sc-pagination-status" ' .
        'data-sc-pagination-status role="status" aria-live="polite" hidden></span></span>' .
        $controls . '</nav>';
}

sub pagination_buttons ($class, $current_page, $total_pages) {
    my @buttons;
    if ($current_page > 1) {
        push @buttons, _page_button($current_page - 1, 'Previous', 'sc-page-direction');
    }
    my $previous_page;
    for my $page (@{_pagination_pages($current_page, $total_pages)}) {
        push @buttons, '<span class="sc-page-gap" aria-hidden="true">…</span>'
            if defined($previous_page) && $page > $previous_page + 1;
        push @buttons, $page == $current_page
            ? '<span class="sc-page-current" aria-current="page" aria-label="Page ' .
                _h($page) . ', current page">' . _h($page) . '</span>'
            : _page_button($page, $page, 'sc-page-number');
        $previous_page = $page;
    }
    if ($current_page < $total_pages) {
        push @buttons, _page_button($current_page + 1, 'Next', 'sc-page-direction');
    }
    return join '', @buttons;
}

sub _pagination_pages ($current_page, $total_pages) {
    return [1 .. $total_pages] if $total_pages <= 7;
    my %pages = (1 => 1, $total_pages => 1);
    for my $page ($current_page - 2 .. $current_page + 2) {
        $pages{$page} = 1 if $page > 1 && $page < $total_pages;
    }
    return [sort { $a <=> $b } keys %pages];
}

sub _page_button ($page, $label, $kind) {
    return '<button class="sc-button sc-secondary ' . _h($kind) .
        '" type="submit" name="page" value="' . _h($page) .
        '" aria-label="Page ' . _h($page) . '">' . _h($label) . '</button>';
}

1;

__END__

=head1 NAME

Selecto::Components::Renderer::Results - HTML for Explorer result tables, grids, charts and pagination

=head1 DESCRIPTION

This module is an internal part of L<Selecto::Components>. Its interface may
change without notice; use the plugin and its documented host modules
instead.

=head1 SEE ALSO

L<Selecto::Components>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
