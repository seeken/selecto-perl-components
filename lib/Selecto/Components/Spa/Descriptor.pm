package Selecto::Components::Spa::Descriptor;

use 5.034;
use strict;
use warnings;

use Mojo::Base -strict, -signatures;
use JSON::PP ();
use List::Util qw(max);
use Scalar::Util qw(blessed);
use Storable qw(dclone);
use Selecto::Components::Contract ();
use Selecto::Components::Graph::Colors ();
use Selecto::Components::QueryLibrary ();
use Selecto::Components::QueryOptions ();
use Selecto::Components::RowActions ();
use Selecto::QueryLibrary ();

my %COMPARATOR_TO_SPA = (
    eq               => 'equals',
    equals           => 'equals',
    ne               => 'not_equals',
    not_equals       => 'not_equals',
    gt               => 'greater_than',
    greater_than     => 'greater_than',
    gte              => 'greater_than_or_equal',
    greater_than_or_equal => 'greater_than_or_equal',
    lt               => 'less_than',
    less_than        => 'less_than',
    lte              => 'less_than_or_equal',
    less_than_or_equal => 'less_than_or_equal',
    between          => 'between',
    in               => 'in',
    not_in           => 'not_in',
    text_contains    => 'contains',
    contains         => 'contains',
    text_contains_ci => 'contains_ci',
    contains_ci      => 'contains_ci',
    starts_with      => 'starts_with',
    starts_with_ci   => 'starts_with_ci',
    ends_with        => 'ends_with',
    ends_with_ci     => 'ends_with_ci',
    on               => 'on',
    date_shortcut    => 'date_shortcut',
    is_null          => 'is_null',
    not_null         => 'is_not_null',
    is_not_null      => 'is_not_null',
);

my %SPA_AGGREGATES = map { $_ => 1 } qw(
    count count_distinct sum avg min max true_count false_count true_percentage
);

my @TEMPORAL_DISPLAY_FORMATS = qw(
    iso8601 rfc3339_millis epoch_seconds epoch_milliseconds day time day_hour
    week iso_week iso_week_date month quarter year month_of_year day_of_month
    day_of_week day_of_week_num day_of_year hour timezone_offset
);

my %DISPLAY_FORMATS_BY_TYPE = (
    integer  => { map { $_ => 1 } qw(number plain percent) },
    decimal  => { map { $_ => 1 } qw(number plain percent) },
    float    => { map { $_ => 1 } qw(number plain percent) },
    date     => { map { $_ => 1 } (@TEMPORAL_DISPLAY_FORMATS, qw(date_short date_medium date_long)) },
    datetime => { map { $_ => 1 } (@TEMPORAL_DISPLAY_FORMATS, qw(datetime_short datetime_medium)) },
    time     => { map { $_ => 1 } qw(time_short time_medium) },
    boolean  => { map { $_ => 1 } qw(yes_no) },
);

sub wire_field_id ($class, $path) {
    return undef unless defined($path) && !ref($path) && length($path);
    return index($path, '.') < 0 ? "source.$path" : "$path";
}

sub domain_selector ($class, $id) {
    return undef unless defined($id) && !ref($id) && length($id);
    return $id =~ s/\Asource\.//r;
}

sub wire_type ($class, $domain_type) {
    my $t = lc($domain_type // 'string');
    return 'text'     if $t =~ /\A(?:string|text|char|varchar|citext)\z/;
    return 'integer'  if $t =~ /\A(?:integer|int|smallint|bigint|id)\z/;
    return 'decimal'  if $t =~ /\A(?:decimal|numeric|number)\z/;
    return 'float'    if $t =~ /\A(?:float|double|real)\z/;
    return 'boolean'  if $t =~ /\A(?:bool|boolean)\z/;
    return 'date'     if $t eq 'date';
    return 'time'     if $t eq 'time';
    return 'datetime' if $t =~ /\A(?:utc_datetime|naive_datetime|epoch_datetime|datetime|timestamp|timestamptz)\z/;
    return 'uuid'     if $t eq 'uuid';
    return 'json'     if $t =~ /\A(?:json|jsonb)\z/;
    return 'text';
}

sub limits_for_config ($class, $config) {
    die "limits_for_config requires a Selecto::Components::Config\n"
        unless blessed($config) && $config->isa('Selecto::Components::Config');
    my $domain_max_fields = eval { $config->limits->get('max_fields') } // 50;
    my $default_selected = scalar(@{$config->default_fields // []});
    my $selected = max(20, $default_selected + 10, ($domain_max_fields < 50 ? $domain_max_fields : 50));
    return {
        selected     => $selected,
        columns      => max(40, $selected * 2),
        order_by     => max(6, $config->max_orders),
        aggregates   => max(8, $config->max_measures),
        filter_rules => max(20, $config->max_filters),
        page_size    => max(100, $config->max_limit),
        groups       => max(1000, $config->aggregate_max_limit),
    };
}

sub limits_for_configs ($class, $configs) {
    my %merged;
    for my $config (@{$configs // []}) {
        next unless blessed($config) && $config->isa('Selecto::Components::Config');
        my $limits = $class->limits_for_config($config);
        for my $k (keys %$limits) {
            $merged{$k} = max($merged{$k} // 0, $limits->{$k});
        }
    }
    return \%merged;
}

sub build ($class, $config, $domain, $controller = undef, %options) {
    die "descriptor requires a Selecto::Components::Config\n"
        unless blessed($config) && $config->isa('Selecto::Components::Config');
    die "descriptor requires a Selecto::Domain\n"
        unless blessed($domain) && $domain->isa('Selecto::Domain');

    my $req = $config->{_request_config} ? $config
        : defined($controller) ? $config->for_request($controller) : $config;

    my $catalog = $req->field_catalog($domain);
    my $filter_map = $req->filter_map($domain);
    my $identifier_paths = _identifier_paths($domain);
    my $contract = Selecto::Components::Contract::view($domain);
    my $display_ann = ref($contract->{annotations}) eq 'HASH'
        && ref($contract->{annotations}{display}) eq 'HASH'
        ? $contract->{annotations}{display} : {};

    my (@fields, %field_by_selector, %field_by_id);
    for my $entry (@$catalog) {
        my $path = $entry->{path};
        next unless $domain->field_is_public($path);
        my $id = $class->wire_field_id($path);
        my $wire_type = $class->wire_type($entry->{type});
        my $meta = $domain->field_metadata($path);
        my $display_format = _field_display_format(
            $wire_type, $meta, $identifier_paths->{$path} ? 1 : 0,
            ref($display_ann->{$path}) eq 'HASH' ? $display_ann->{$path} : undef,
        );

        my $is_many = $entry->{denormalizing} ? 1 : 0;
        if (!$is_many && index($path, '.') >= 0) {
            my $resolved_field = eval { $domain->resolve($path) };
            $is_many = 1 if $resolved_field && grep { $_->cardinality eq 'many' } @{$resolved_field->{associations} // []};
        }

        my $selectable   = _cap_flag($meta, [qw(selectable selectable? detail_selectable detail_selectable?)], 1);
        my $filterable   = _cap_flag($meta, [qw(filterable filterable? query_filterable query_filterable?)], 1);
        my $sortable     = $is_many ? 0 : _cap_flag($meta, [qw(sortable sortable?)], 1);
        my $groupable    = _cap_flag($meta, [qw(groupable groupable?)], 1);
        my $aggregatable = _cap_flag($meta, [qw(aggregatable aggregatable?)], 1);

        my $operators = $filterable ? _filter_operators($req, $entry->{type}, $wire_type, $meta) : [];
        my $agg_funcs = $aggregatable ? _aggregate_functions($req, $entry->{type}, $wire_type, $meta) : [];
        $filterable = 0 unless @$operators;
        $aggregatable = 0 unless @$agg_funcs;

        my $choices = _field_choices($req, $entry, $filter_map->{$path}, $meta, $controller);

        my %field = (
            id                 => $id,
            label              => $entry->{label},
            type               => $wire_type,
            selectable         => $selectable ? JSON::PP::true : JSON::PP::false,
            filterable         => $filterable ? JSON::PP::true : JSON::PP::false,
            sortable           => $sortable ? JSON::PP::true : JSON::PP::false,
            groupable          => $groupable ? JSON::PP::true : JSON::PP::false,
            aggregatable       => $aggregatable ? JSON::PP::true : JSON::PP::false,
            filterOperators    => $operators,
            aggregateFunctions => $agg_funcs,
        );
        $field{description} = $entry->{description} if defined $entry->{description};
        $field{pickerHidden} = JSON::PP::true if $entry->{picker_hidden};
        $field{unit} = dclone($entry->{unit}) if ref($entry->{unit}) eq 'HASH';
        $field{behavior} = $entry->{behavior} if defined $entry->{behavior};
        $field{format} = $display_format if defined $display_format;
        $field{htmlFormat} = $entry->{html_format} if defined $entry->{html_format};
        $field{choices} = $choices if $choices && @$choices;
        if ($filterable && !($choices && @$choices)
            && ref($filter_map->{$path}) eq 'HASH'
            && ref($filter_map->{$path}{lookup}) eq 'HASH') {
            my $lk = $filter_map->{$path}{lookup};
            $field{lookup} = {
                search             => $lk->{search} ? JSON::PP::true : JSON::PP::false,
                minimumQueryLength => $lk->{minimum_query_length} // 1,
                resultLimit        => $lk->{result_limit} // 20,
                valueType          => $lk->{value_type} // 'string',
                (defined($lk->{domain}) ? (domain => $lk->{domain}) : ()),
                (ref($lk->{needs}) eq 'ARRAY' && @{$lk->{needs}} ? (needs => [@{$lk->{needs}}]) : ()),
            };
        }

        if (index($path, '.') >= 0) {
            my @parts = split /\./, $path;
            $field{source} = $parts[0];
            $field{path} = \@parts;
            $field{metadata} = { selectoSelector => $path };
            if ($is_many) {
                $field{relationship} = {
                    path            => [$parts[0]],
                    cardinality     => 'many',
                    collectionId    => $parts[0],
                    collectionLabel => $entry->{picker_group_label} // $parts[0],
                    targetSchema    => $parts[0],
                    field           => join('.', @parts[1 .. $#parts]),
                };
            }
        }
        if (ref($entry->{link}) eq 'HASH' && defined($entry->{link}{url_template})) {
            my $target_sel = $entry->{link}{id_field} // $domain->primary_key;
            if (_link_target_fetchable($domain, $path, $target_sel)) {
                my $target = $class->wire_field_id($target_sel);
                $field{link} = {
                    urlTemplate => $entry->{link}{url_template},
                    (defined($target) ? (targetField => $target) : ()),
                };
            }
        }
        if (ref($entry->{dimension}) eq 'HASH') {
            $field{dimension} = {
                keyField     => $class->wire_field_id($entry->{dimension}{key_field}),
                displayField => $class->wire_field_id($entry->{dimension}{display_field}),
                (defined($entry->{dimension}{label}) ? (label => $entry->{dimension}{label}) : ()),
            };
        }

        push @fields, \%field;
        $field_by_selector{$path} = \%field;
        $field_by_id{$id} = \%field;
    }

    my @views = map {
        +{ id => $_, kind => $_, label => ucfirst($_) }
    } @{$req->views};

    my %caps = map { $_ => 1 } @{$req->views};
    $caps{aggregate_grid} = 1 if $caps{aggregate};
    $caps{export} = 1 if $req->export_allowed($controller);
    $caps{saved_views} = 1 if $req->saved_query_store;

    my $query_library = _build_query_library($class, $req, $domain, \%field_by_selector);
    $caps{query_library} = 1
        if $query_library && (@{$query_library->{segments}} || @{$query_library->{views}});

    my ($row_actions, $detail_actions) = _build_row_actions($class, $req, $domain, \%field_by_selector);
    my $default_row_click = $req->default_row_click_action // '';
    if (length($default_row_click)) {
        $default_row_click = '' unless grep { $_->{id} eq $default_row_click } @$row_actions;
    } else {
        $default_row_click = '__default_modal__';
    }

    my $pk_selector = $domain->primary_key;
    my $pk_id = ref($pk_selector) ? undef : $class->wire_field_id($pk_selector);

    my @default_selected = grep { exists $field_by_id{$_} }
        map { $class->wire_field_id($_) }
        grep { !/\Aaction:/ }
        @{$req->resolved_default_fields($domain)};
    if (!@default_selected && @fields) {
        @default_selected = map { $_->{id} } grep { !$_->{pickerHidden} } @fields;
        @default_selected = @default_selected[0 .. ($#default_selected > 5 ? 5 : $#default_selected)];
        @default_selected = ($fields[0]{id}) unless @default_selected;
    }

    my @default_group = grep { exists $field_by_id{$_} && $field_by_id{$_}{groupable} }
        map { $class->wire_field_id($_) }
        @{$req->resolved_default_group($domain)};

    my ($presets, $default_aggregates) = _build_measures($class, $req, $domain, \%field_by_selector, $pk_id, \@fields);

    my @default_order;
    my $is_sortable_field = sub ($f) {
        return $f && $f->{sortable}
            && !(ref($f->{relationship}) eq 'HASH' && ($f->{relationship}{cardinality} // '') eq 'many');
    };
    if (defined($pk_id) && $is_sortable_field->($field_by_id{$pk_id})) {
        @default_order = ({ field => $pk_id, direction => 'asc' });
    } elsif (my ($first_sortable) = grep { $is_sortable_field->($_) } @fields) {
        @default_order = ({ field => $first_sortable->{id}, direction => 'asc' });
    }

    my $query_options = _build_query_options($req, $controller);

    my $name = $req->localize(
        $domain, 'name', $req->title // $domain->name,
        { kind => 'domain', attribute => 'name' },
    );

    my $descriptor = {
        schema        => 'selecto.spa.domain-descriptor/v1',
        schemaVersion => 1,
        id            => $options{id} // $req->id,
        name          => $name,
        source        => $domain->table,
        fields        => \@fields,
        views         => \@views,
        capabilities  => [sort keys %caps],
        defaults      => {
            selected               => \@default_selected,
            groupBy                => \@default_group,
            aggregates             => $default_aggregates,
            orderBy                => \@default_order,
            pageSize               => 0 + $req->default_limit,
            maxPageSize            => 0 + $req->max_limit,
            aggregatePageSize      => 0 + $req->aggregate_default_limit,
            preventDenormalization => JSON::PP::true,
            rollup                 => JSON::PP::true,
            rowClickAction         => $default_row_click,
            ($req->defer_count ? (deferCount => JSON::PP::true) : ()),
        },
        rowActions    => $row_actions,
        detailActions => $detail_actions,
    };
    $descriptor->{aggregatePresets} = $presets if @$presets;
    $descriptor->{queryLibrary} = $query_library
        if $query_library && (@{$query_library->{segments}} || @{$query_library->{views}} || @{$query_library->{segmentPickerGroups} // []});
    $descriptor->{queryOptions} = $query_options if @$query_options;
    if ($req->as_of_control || defined($req->default_as_of) || defined($req->default_timezone) || $req->timezone_locked) {
        $descriptor->{asOf} = {
            enabled => $req->as_of_control ? JSON::PP::true : JSON::PP::false,
            (defined($req->default_as_of)    ? (defaultAsOf     => $req->default_as_of)    : ()),
            (defined($req->default_timezone) ? (defaultTimezone => $req->default_timezone) : ()),
            ($req->timezone_locked           ? (timezoneLocked  => JSON::PP::true)         : ()),
        };
    }
    if (defined $req->graph_palettes) {
        $descriptor->{graphPalettes} = Selecto::Components::Graph::Colors->palettes($req->graph_palettes);
    }
    if ($caps{aggregate}) {
        $descriptor->{gridLimits} = {
            maxCells       => 0 + $req->max_grid_cells,
            maxColumns     => 0 + $req->max_grid_columns,
            maxResultCells => 0 + $req->max_grid_result_cells,
        };
    }

    if (defined $controller) {
        my $api_console = eval { $req->api_console_url } // '';
        $descriptor->{artifacts}{apiConsole} = $api_console if length $api_console;
        my $links = eval { $req->header_links } // [];
        $descriptor->{metadata}{headerLinks} = $links if @$links;
    }

    return $descriptor;
}

sub _link_target_fetchable ($domain, $owner_path, $target_sel) {
    return 0 unless defined($target_sel) && !ref($target_sel) && length($target_sel);
    my $resolved = eval { $domain->resolve($target_sel) };
    return 0 unless $resolved;
    my $meta = $domain->field_metadata($target_sel);
    return 0 if ref($meta) eq 'HASH' && ($meta->{hidden} || $meta->{redacted});
    my @assocs = @{$resolved->{associations} // []};
    if (grep { $_->cardinality eq 'many' } @assocs) {
        return 0 unless @assocs == 1;
        my $owner_resolved = eval { $domain->resolve($owner_path) };
        my @owner_assocs = $owner_resolved ? @{$owner_resolved->{associations} // []} : ();
        return 0 unless @owner_assocs == 1
            && ($owner_resolved->{association_path} // '') eq ($resolved->{association_path} // '');
    }
    return 1;
}

sub _identifier_paths ($domain) {
    my %ids;
    for my $pk (@{$domain->primary_keys // []}) {
        $ids{$pk} = 1 if defined($pk) && !ref($pk) && length($pk);
    }
    my $contract = Selecto::Components::Contract::view($domain);
    for my $table (@{Selecto::Components::Contract::joined_tables($domain, $contract)}) {
        my ($assoc_path, $assoc) = @$table;
        next unless blessed($assoc);
        my $parent = $assoc_path =~ s/\.?[^.]+\z//r;
        for my $owner_key (grep { defined && !ref && length } (
            @{$assoc->owner_keys // []},
            $assoc->source_scope_key,
        )) {
            $ids{length($parent) ? "$parent.$owner_key" : $owner_key} = 1;
        }
        for my $rel_key (grep { defined && !ref && length } (
            @{$assoc->related_keys // []},
            (map { ref($_) eq 'ARRAY' ? @$_ : $_ } $assoc->target_primary_key),
            $assoc->target_scope_key,
        )) {
            $ids{"$assoc_path.$rel_key"} = 1;
        }
    }
    return \%ids;
}

sub _field_display_format ($wire_type, $meta, $is_identifier, $display = undef) {
    my $allowed = $DISPLAY_FORMATS_BY_TYPE{$wire_type};
    if (ref($meta) eq 'HASH' && defined($meta->{format}) && !ref($meta->{format})) {
        return "$meta->{format}" if $allowed && $allowed->{$meta->{format}};
    }
    if ($wire_type eq 'integer' || $wire_type eq 'decimal' || $wire_type eq 'float') {
        if (ref($meta) eq 'HASH' && exists($meta->{identifier})) {
            return $meta->{identifier} ? 'plain' : undef;
        }
        if (ref($display) eq 'HASH' && exists($display->{identifier})) {
            return $display->{identifier} ? 'plain' : undef;
        }
        return 'plain' if $is_identifier;
    }
    return undef;
}

sub _cap_flag ($meta, $keys, $default) {
    return $default unless ref($meta) eq 'HASH';
    for my $k (@$keys) {
        next unless exists $meta->{$k};
        return $meta->{$k} ? 1 : 0;
    }
    return $default;
}

sub _filter_operators ($config, $domain_type, $wire_type, $meta) {
    my @ops;
    if ($wire_type eq 'boolean') {
        @ops = qw(equals is_null is_not_null);
    } elsif ($wire_type eq 'date' || $wire_type eq 'datetime' || $wire_type eq 'time') {
        @ops = qw(equals not_equals greater_than greater_than_or_equal less_than less_than_or_equal between on date_shortcut is_null is_not_null);
    } elsif ($wire_type eq 'integer' || $wire_type eq 'decimal' || $wire_type eq 'float') {
        @ops = qw(equals not_equals greater_than greater_than_or_equal less_than less_than_or_equal between in not_in is_null is_not_null);
    } elsif ($wire_type eq 'uuid') {
        @ops = qw(equals not_equals in not_in is_null is_not_null);
    } elsif ($wire_type eq 'json') {
        @ops = qw(is_null is_not_null);
    } else {
        @ops = qw(equals not_equals in not_in contains_ci starts_with_ci ends_with_ci contains starts_with ends_with is_null is_not_null);
    }
    if (ref($meta) eq 'HASH' && ref($meta->{comparators}) eq 'ARRAY') {
        my %allowed;
        for my $c (@{$meta->{comparators}}) {
            next unless defined($c) && !ref($c);
            my $mapped = $COMPARATOR_TO_SPA{$c};
            $allowed{$mapped} = 1 if defined $mapped;
        }
        @ops = grep { $allowed{$_} } @ops;
    }
    return \@ops;
}

sub _aggregate_functions ($config, $domain_type, $wire_type, $meta) {
    my @funcs;
    if ($wire_type eq 'boolean') {
        @funcs = qw(count true_count false_count true_percentage);
    } elsif ($wire_type eq 'integer' || $wire_type eq 'decimal' || $wire_type eq 'float') {
        @funcs = qw(count count_distinct sum avg min max);
    } elsif ($wire_type eq 'json') {
        @funcs = qw(count);
    } else {
        @funcs = qw(count count_distinct min max);
    }
    if (ref($meta) eq 'HASH' && ref($meta->{aggregate_functions}) eq 'ARRAY') {
        my %allowed = map { ($_ => 1) } grep { defined($_) && !ref($_) && $SPA_AGGREGATES{$_} } @{$meta->{aggregate_functions}};
        @funcs = grep { $allowed{$_} } @funcs;
    }
    return \@funcs;
}

sub _field_choices ($config, $catalog_entry, $filter_entry, $meta, $controller) {
    if (ref($filter_entry) eq 'HASH' && ref($filter_entry->{filter_choices}) eq 'ARRAY' && @{$filter_entry->{filter_choices}}) {
        return [map {
            +{ value => $_->{value}, label => $_->{label} // "$_->{value}" }
        } @{$filter_entry->{filter_choices}}];
    }
    if (ref($meta) eq 'HASH' && ref($meta->{choices}) eq 'ARRAY' && @{$meta->{choices}}) {
        return [map {
            +{ value => $_->{value}, label => $_->{label} // "$_->{value}" }
        } grep { ref($_) eq 'HASH' && defined($_->{value}) } @{$meta->{choices}}];
    }
    return undef;
}

sub _build_measures ($class, $config, $domain, $field_by_selector, $pk_id, $all_fields) {
    my @presets;
    my $fallback_field = $pk_id // ($all_fields->[0] ? $all_fields->[0]{id} : undef);
    for my $measure (@{$config->measures // []}) {
        my $fn = $measure->{aggregate} // 'count';
        next unless $SPA_AGGREGATES{$fn};
        my $field_id;
        if (defined $measure->{field}) {
            my $f = $field_by_selector->{$measure->{field}};
            next unless $f && $f->{aggregatable};
            next unless grep { $_ eq $fn } @{$f->{aggregateFunctions} // []};
            $field_id = $f->{id};
        } else {
            next unless defined $fallback_field;
            $field_id = $fallback_field;
        }
        my $label = $config->localize(
            $domain, "measures.$measure->{id}.label", $measure->{label},
            { kind => 'measure', id => $measure->{id}, attribute => 'label' },
        );
        push @presets, {
            id       => $measure->{id},
            label    => $label,
            field    => $field_id,
            function => $fn,
            alias    => $measure->{id},
        };
    }
    my @defaults;
    if (@presets) {
        push @defaults, {
            field    => $presets[0]{field},
            function => $presets[0]{function},
            alias    => $presets[0]{alias},
        };
    } elsif (defined $fallback_field) {
        push @defaults, {
            field    => $fallback_field,
            function => 'count',
            alias    => 'row_count',
        };
    }
    return (\@presets, \@defaults);
}

sub _build_query_library ($class, $config, $domain, $field_by_selector) {
    my $raw_segments = Selecto::Components::QueryLibrary->entries($domain, 'segments', $config);
    my $raw_views    = Selecto::Components::QueryLibrary->entries($domain, 'views', $config);
    my $raw_groups   = Selecto::Components::QueryLibrary->segment_picker_groups($domain, $config);
    return undef unless @$raw_segments || @$raw_views || @$raw_groups;

    my @segments = map {
        my $seg = $_;
        my $params = Selecto::Components::QueryLibrary->parameter_entries($domain, undef, [$seg->{id}], $config);
        +{
            id          => $seg->{id},
            label       => $seg->{label},
            (length($seg->{description} // '') ? (description => $seg->{description}) : ()),
            ($seg->{picker_hidden} ? (pickerHidden => JSON::PP::true) : ()),
            parameters  => [map {
                +{
                    id       => $_->{id},
                    label    => $_->{label},
                    type     => $_->{type},
                    required => $_->{required} ? JSON::PP::true : JSON::PP::false,
                    (defined($_->{default}) ? (default => $_->{default}) : ()),
                    (length($_->{description} // '') ? (description => $_->{description}) : ()),
                }
            } @$params],
        };
    } @$raw_segments;

    my $view_defs = Selecto::QueryLibrary->definitions($domain, 'views');
    my $proj_defs = Selecto::QueryLibrary->definitions($domain, 'projections');
    my $ord_defs  = Selecto::QueryLibrary->definitions($domain, 'orderings');

    my @views = map {
        my $v = $_;
        my $def = $view_defs->{$v->{id}} // {};
        my $segs = Selecto::Components::QueryLibrary->view_segment_ids($domain, $v->{id});
        my @selected;
        if (defined($def->{projection}) && ref($proj_defs->{$def->{projection}}) eq 'HASH') {
            my $pfields = $proj_defs->{$def->{projection}}{fields} // $proj_defs->{$def->{projection}}{select} // [];
            @selected = map { $field_by_selector->{$_}{id} }
                grep { !ref($_) && exists($field_by_selector->{$_}) } @$pfields;
        }
        my @order_by;
        if (defined($def->{ordering}) && ref($ord_defs->{$def->{ordering}}) eq 'HASH') {
            my $oitems = $ord_defs->{$def->{ordering}}{order_by} // $ord_defs->{$def->{ordering}}{fields} // [];
            for my $item (@$oitems) {
                my ($f, $dir) = ref($item) eq 'HASH' ? ($item->{field}, $item->{direction} // 'asc')
                    : ref($item) eq 'ARRAY' ? ($item->[0], $item->[1] // 'asc')
                    : ($item, 'asc');
                next unless defined($f) && exists($field_by_selector->{$f}) && $field_by_selector->{$f}{sortable};
                push @order_by, { field => $field_by_selector->{$f}{id}, direction => lc($dir) eq 'desc' ? 'desc' : 'asc' };
            }
        }
        +{
            id       => $v->{id},
            label    => $v->{label},
            (length($v->{description} // '') ? (description => $v->{description}) : ()),
            ($v->{picker_hidden} ? (pickerHidden => JSON::PP::true) : ()),
            segments => $segs,
            preset   => {
                selected => \@selected,
                orderBy  => \@order_by,
            },
        };
    } @$raw_views;

    my %hidden_seg = map { $_->{id} => 1 } grep { $_->{picker_hidden} } @$raw_segments;
    my @groups = grep { @{$_->{choices}} } map {
        my $g = $_;
        my @choices = grep { !$hidden_seg{$_->{segment}} } @{$g->{choices} // []};
        +{
            id           => $g->{id},
            label        => $g->{label},
            (length($g->{description} // '') ? (description => $g->{description}) : ()),
            (defined($g->{off_label}) ? (offLabel => $g->{off_label}) : ()),
            (defined($g->{default}) && !$hidden_seg{$g->{default}} ? (default => $g->{default}) : ()),
            (ref($g->{default_views}) eq 'ARRAY' ? (defaultViews => [@{$g->{default_views}}]) : ()),
            choices      => [map { +{ segment => $_->{segment}, label => $_->{label} } } @choices],
        };
    } @$raw_groups;

    return {
        views    => \@views,
        segments => \@segments,
        (@groups ? (segmentPickerGroups => \@groups) : ()),
    };
}

sub _build_query_options ($config, $controller) {
    my @out;
    for my $opt (@{$config->query_options // []}) {
        next unless Selecto::Components::QueryOptions->offered($config, $opt, $controller);
        push @out, {
            name    => $opt->{name},
            label   => $opt->{label},
            default => $opt->{default},
            control => $opt->{control} // 'select',
            (defined($opt->{checkbox_label}) ? (checkboxLabel => $opt->{checkbox_label}) : ()),
            (ref($opt->{help_link}) eq 'HASH' ? (helpLink => { href => $opt->{help_link}{href}, label => $opt->{help_link}{label} }) : ()),
            choices => [map { +{ value => $_->[0], label => $_->[1] } } @{$opt->{choices}}],
        };
    }
    return \@out;
}

sub _build_row_actions ($class, $config, $domain, $field_by_selector) {
    my $catalog = Selecto::Components::RowActions->catalog($domain, $config);
    my (@row_actions, @detail_actions);
    for my $action (@$catalog) {
        my $type = $action->{type};
        my $payload = $action->{payload} // {};
        my %wire_payload;
        if ($type eq 'record_editor') {
            my $target_sel = $payload->{target_field};
            next unless defined($target_sel) && exists($field_by_selector->{$target_sel});
            $wire_payload{editor}      = $payload->{editor};
            $wire_payload{targetField} = $field_by_selector->{$target_sel}{id};
            $wire_payload{title}       = $payload->{title} if defined $payload->{title};
            $wire_payload{size}        = $payload->{size}  if defined $payload->{size};
            $wire_payload{navigationEnabled} = $payload->{navigation_enabled} ? JSON::PP::true : JSON::PP::false
                if exists $payload->{navigation_enabled};
        } else {
            my $url = $payload->{url_template};
            # Relative host URLs only, matching Spa::Wire->configure checks.
            next unless defined($url) && !ref($url) && $url =~ m{\A/(?!/)} && $url !~ /[\x00-\x20\x7f\\]/;
            $wire_payload{urlTemplate} = $url;
            $wire_payload{target}      = $payload->{target} if defined $payload->{target};
            $wire_payload{title}       = $payload->{title}  if defined $payload->{title};
            $wire_payload{size}        = $payload->{size}   if defined $payload->{size};
            $wire_payload{allow}       = $payload->{allow}  if defined $payload->{allow};
            $wire_payload{sandbox}     = $payload->{sandbox} if defined $payload->{sandbox};
            $wire_payload{referrerPolicy} = $payload->{referrer_policy} if defined $payload->{referrer_policy};
            $wire_payload{navigationEnabled} = $payload->{navigation_enabled} ? JSON::PP::true : JSON::PP::false
                if exists $payload->{navigation_enabled};
        }

        my @required;
        my $missing = 0;
        for my $req_field (@{$action->{required_fields} // []}) {
            if (exists $field_by_selector->{$req_field}) {
                push @required, $field_by_selector->{$req_field}{id};
            } else {
                $missing = 1;
                last;
            }
        }
        next if $missing;

        my $entry = {
            id             => $action->{id},
            name           => $action->{name},
            (defined($action->{description}) ? (description => $action->{description}) : ()),
            type           => $type,
            requiredFields => \@required,
            payload        => \%wire_payload,
        };
        push @row_actions, $entry;
        push @detail_actions, dclone($entry) if $type eq 'iframe_modal' || $type eq 'modal';
    }
    return (\@row_actions, \@detail_actions);
}

1;

__END__

=head1 NAME

Selecto::Components::Spa::Descriptor - Derive SPA domain descriptors and limits from Config

=head1 DESCRIPTION

Builds a C<selecto.spa.domain-descriptor/v1> document and matching
L<Selecto::API::Spa> limits from a L<Selecto::Components::Config> and
L<Selecto::Domain>, preserving localized labels, field capabilities, filter
choices, measures, query-library views/segments/picker groups, query options,
row actions, and export/saved-view capabilities.

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=cut
