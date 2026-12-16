package Selecto::Components::Spa::UrlState;

use 5.034;
use strict;
use warnings;

use Mojo::Base -strict, -signatures;
use JSON::PP ();
use Mojo::Parameters ();
use Mojo::URL ();
use Scalar::Util qw(blessed);
use Selecto::AsOf ();
use Selecto::Error ();
use Selecto::Components::QueryOptions ();
use Selecto::Components::Spa::Descriptor ();

my $JSON = JSON::PP->new->utf8;

my %NATIVE_OP_TO_SPA = (
    eq               => 'equals',
    ne               => 'not_equals',
    gt               => 'greater_than',
    gte              => 'greater_than_or_equal',
    lt               => 'less_than',
    lte              => 'less_than_or_equal',
    between          => 'between',
    in               => 'in',
    not_in           => 'not_in',
    text_contains    => 'contains',
    text_contains_ci => 'contains_ci',
    starts_with      => 'starts_with',
    starts_with_ci   => 'starts_with_ci',
    ends_with        => 'ends_with',
    ends_with_ci     => 'ends_with_ci',
    on               => 'on',
    date_shortcut    => 'date_shortcut',
    is_null          => 'is_null',
    not_null         => 'is_not_null',
);

my %SPA_OP_TO_NATIVE = (
    equals                => 'eq',
    not_equals            => 'ne',
    greater_than          => 'gt',
    greater_than_or_equal => 'gte',
    less_than             => 'lt',
    less_than_or_equal    => 'lte',
    between               => 'between',
    in                    => 'in',
    not_in                => 'not_in',
    contains              => 'text_contains',
    contains_ci           => 'text_contains_ci',
    starts_with           => 'starts_with',
    starts_with_ci        => 'starts_with_ci',
    ends_with             => 'ends_with',
    ends_with_ci          => 'ends_with_ci',
    on                    => 'on',
    date_shortcut         => 'date_shortcut',
    is_null               => 'is_null',
    is_not_null           => 'not_null',
);

my %SUPPORTED_NATIVE_PARAMS = map { $_ => 1 } qw(
    q view chart_type graph_show_table graph_series_group graph_palette
    aggregate_grid aggregate_grid_colorize aggregate_grid_color_scale
    row_click_action
    field field_alias field_format
    filter_field filter_op filter_value filter_values_json filter_value_end filter_group filter_clause
    filter_promote_field filter_promote_index
    group group_alias group_format
    measure measure_alias measure_function measure_ignore_nulls
    query_library_view query_library_materialized_view query_library_segment
    query_library_param_name query_library_param_value
    order direction limit page
    as_of timezone query_signature
);

my %SPA_AGGREGATES = map { $_ => 1 } qw(
    count count_distinct sum avg min max true_count false_count true_percentage
);

my %SUPPORTED_CHART_TYPES = map { $_ => 1 } qw(
    bar horizontal_bar stacked_bar line area pie doughnut scatter dumbbell
);

sub _refuse ($message, $details = {}) {
    Selecto::Error->throw('untranslatable_state', $message, $details);
}

sub _parse_params ($input) {
    if (!defined $input) {
        return {};
    }
    if (blessed($input) && $input->isa('Mojo::URL')) {
        $input = $input->query;
    }
    if (blessed($input) && $input->isa('Mojo::Parameters')) {
        my %out;
        for my $name (@{$input->names}) {
            my $vals = $input->every_param($name);
            $out{$name} = [@$vals];
        }
        return \%out;
    }
    if (!ref($input)) {
        my $url = Mojo::URL->new("$input");
        return _parse_params($url->query);
    }
    if (ref($input) eq 'HASH') {
        my %out;
        for my $k (keys %$input) {
            my $v = $input->{$k};
            $out{$k} = ref($v) eq 'ARRAY' ? [@$v] : [defined($v) ? "$v" : ''];
        }
        return \%out;
    }
    _refuse('Native URL state must be a URL string, Mojo::URL, Mojo::Parameters, or hashref.');
}

sub _normalize_brackets ($params) {
    my %out;
    for my $k (sort keys %$params) {
        my $base = $k =~ s/\[\]\z//r;
        push @{$out{$base}}, @{$params->{$k}};
    }
    return \%out;
}

sub _first ($params, $name) {
    my $arr = $params->{$name};
    return (ref($arr) eq 'ARRAY' && @$arr) ? $arr->[0] : undef;
}

sub _list ($params, $name) {
    my $arr = $params->{$name};
    return ref($arr) eq 'ARRAY' ? $arr : [];
}

sub _nonempty ($v) {
    return defined($v) && !ref($v) && length("$v") ? 1 : 0;
}

sub has_native_params ($class, $input) {
    my $params = _normalize_brackets(_parse_params($input));
    return 1 if grep { exists $params->{$_} } qw(
        q view field filter_field group measure order query_library_view query_library_segment as_of
    );
    return 0;
}

sub native_to_spa ($class, $config, $domain, $input, %options) {
    die "native_to_spa requires a Selecto::Components::Config\n"
        unless blessed($config) && $config->isa('Selecto::Components::Config');
    die "native_to_spa requires a Selecto::Domain\n"
        unless blessed($domain) && $domain->isa('Selecto::Domain');

    my $params = _normalize_brackets(_parse_params($input));

    # Identify declared query options
    my %query_opt_defs = map { $_->{name} => $_ } @{$config->query_options // []};

    # Strictly refuse any unsupported or unknown non-empty native parameter
    for my $key (sort keys %$params) {
        next if $SUPPORTED_NATIVE_PARAMS{$key} || $query_opt_defs{$key};
        next if $key =~ /\A(?:selecto_state|selecto_saved_view)\z/;
        # Allow default/empty placeholders emitted by native query_pairs
        my @nonempty = grep {
            defined($_) && length("$_")
                && !($key eq 'graph_palette' && $_ eq 'default')
                && !($key eq 'group_prefix_length' && $_ eq '2')
                && !($key eq 'group_exclude_articles' && $_ eq '0')
                && !($key eq 'measure_chart_type' && $_ eq 'auto')
                && !($key eq 'measure_axis' && $_ eq 'auto')
                && !($key eq 'measure_series_id' && /\Aseries_[0-9]+\z/)
        } @{$params->{$key}};
        next unless @nonempty;
        _refuse("Cannot translate native parameter '$key' to SPA state.", { parameter => $key });
    }

    my $field_map = $config->field_map($domain);
    my $resolve_wire = sub ($path, $param_name) {
        _refuse("Cannot translate unknown or private field '$path' in parameter '$param_name'.", { field => $path, parameter => $param_name })
            unless defined($path) && !ref($path) && length($path)
                && exists($field_map->{$path}) && $domain->field_is_public($path);
        return Selecto::Components::Spa::Descriptor->wire_field_id($path);
    };

    my $view = _first($params, 'view');
    $view = $config->default_view unless _nonempty($view);
    _refuse("Cannot translate view '$view' to SPA state.", { parameter => 'view', value => $view })
        unless $view =~ /\A(?:detail|aggregate|graph)\z/;

    my %state;

    # Selected fields & columns
    my $raw_fields  = _list($params, 'field');
    my $raw_aliases = _list($params, 'field_alias');
    my $raw_formats = _list($params, 'field_format');
    my (@selected, @columns, %seen_selected, %field_configs);
    if (@$raw_fields) {
        for my $i (0 .. $#$raw_fields) {
            my $path = $raw_fields->[$i];
            next unless _nonempty($path);
            _refuse("Cannot translate action column '$path' in parameter 'field'.", { field => $path, parameter => 'field' })
                if $path =~ /\Aaction:/;
            my $wire_id = $resolve_wire->($path, 'field');
            push @selected, $wire_id unless $seen_selected{$wire_id}++;
            my $alias  = $raw_aliases->[$i];
            my $format = $raw_formats->[$i];
            my %col = (field => $wire_id);
            $col{alias}  = "$alias"  if _nonempty($alias);
            $col{format} = "$format" if _nonempty($format);
            push @columns, \%col;
            if ((_nonempty($alias) || _nonempty($format)) && !exists($field_configs{$wire_id})) {
                $field_configs{$wire_id} = {
                    (_nonempty($alias)  ? (alias  => "$alias")  : ()),
                    (_nonempty($format) ? (format => "$format") : ()),
                };
            }
        }
    }
    if (!@selected) {
        @selected = map { Selecto::Components::Spa::Descriptor->wire_field_id($_) }
            grep { exists($field_map->{$_}) && !/\Aaction:/ }
            @{$config->resolved_default_fields($domain)};
    }
    $state{selected} = \@selected;
    if (@columns > @selected || grep { exists($_->{alias}) || exists($_->{format}) } @columns) {
        $state{columns} = \@columns;
    }
    $state{fieldConfigs} = \%field_configs if keys %field_configs;

    # Groups
    my $raw_groups   = _list($params, 'group');
    my $raw_galiases = _list($params, 'group_alias');
    my $raw_gformats = _list($params, 'group_format');
    my (@group_by, %seen_group, %group_configs);
    for my $i (0 .. $#$raw_groups) {
        my $path = $raw_groups->[$i];
        next unless _nonempty($path);
        my $wire_id = $resolve_wire->($path, 'group');
        _refuse("Cannot translate repeated group field '$path' to SPA state.", { field => $path, parameter => 'group' })
            if $seen_group{$wire_id}++;
        push @group_by, $wire_id;
        my $alias  = $raw_galiases->[$i];
        my $format = $raw_gformats->[$i];
        if (_nonempty($format) && $format eq 'default') { $format = '' }
        if (_nonempty($alias) || _nonempty($format)) {
            $group_configs{$wire_id} = {
                (_nonempty($alias)  ? (alias  => "$alias")  : ()),
                (_nonempty($format) ? (format => "$format") : ()),
            };
        }
    }
    if (!@group_by && ($view eq 'aggregate' || $view eq 'graph')) {
        @group_by = map { Selecto::Components::Spa::Descriptor->wire_field_id($_) }
            grep { exists $field_map->{$_} }
            @{$config->resolved_default_group($domain)};
    }
    $state{groupBy} = \@group_by;
    $state{groupConfigs} = \%group_configs if keys %group_configs;

    # Measures
    my $raw_measures = _list($params, 'measure');
    my $raw_maliases = _list($params, 'measure_alias');
    my $raw_mfuncs   = _list($params, 'measure_function');
    my $raw_mnulls   = _list($params, 'measure_ignore_nulls');
    my %curated_by_id = map { $_->{id} => $_ } @{$config->measures // []};
    my $pk = $domain->primary_key;
    my $pk_wire = (!ref($pk) && exists($field_map->{$pk}))
        ? Selecto::Components::Spa::Descriptor->wire_field_id($pk)
        : undef;
    my (@aggregates, %measure_id_to_alias);
    for my $i (0 .. $#$raw_measures) {
        my $mid = $raw_measures->[$i];
        next unless _nonempty($mid);
        my ($field_wire, $fn, $alias);
        if ($mid eq '__row_count__') {
            _refuse("Cannot translate measure '__row_count__' without a public primary key.", { field => $mid, parameter => 'measure' })
                unless defined $pk_wire;
            $field_wire = $pk_wire;
            $fn         = _nonempty($raw_mfuncs->[$i]) ? lc($raw_mfuncs->[$i]) : 'count';
            $alias      = _nonempty($raw_maliases->[$i]) ? $raw_maliases->[$i] : 'row_count';
        } elsif (my $curated = $curated_by_id{$mid}) {
            $fn = _nonempty($raw_mfuncs->[$i]) ? lc($raw_mfuncs->[$i]) : $curated->{aggregate};
            $field_wire = defined($curated->{field})
                ? $resolve_wire->($curated->{field}, 'measure')
                : ($pk_wire // _refuse("Cannot translate measure '$mid' without a target field.", { field => $mid, parameter => 'measure' }));
            $alias = _nonempty($raw_maliases->[$i]) ? $raw_maliases->[$i] : $curated->{id};
        } else {
            my $selector = $mid =~ s/\Afield://r;
            $field_wire = $resolve_wire->($selector, 'measure');
            $fn = _nonempty($raw_mfuncs->[$i]) ? lc($raw_mfuncs->[$i]) : 'count';
            $alias = _nonempty($raw_maliases->[$i]) ? $raw_maliases->[$i] : undef;
        }
        _refuse("Cannot translate measure function '$fn' for '$mid' to SPA state.", { field => $mid, parameter => 'measure_function' })
            unless $SPA_AGGREGATES{$fn};
        my %agg = (field => $field_wire, function => $fn);
        $agg{alias} = "$alias" if defined($alias) && length($alias);
        my $ign = $raw_mnulls->[$i];
        if (_nonempty($ign) && $ign ne '0') {
            $agg{ignoreNulls} = $ign eq 'auto' ? 'auto' : JSON::PP::true;
        }
        push @aggregates, \%agg;
        my $resolved_alias = $agg{alias} // ($fn . '_' . ($field_wire =~ s/\./_/r));
        $measure_id_to_alias{$mid} = $resolved_alias;
    }
    if (!@aggregates && ($view eq 'aggregate' || $view eq 'graph') && defined($pk_wire)) {
        push @aggregates, { field => $pk_wire, function => 'count', alias => 'row_count' };
    }
    $state{aggregates} = \@aggregates;

    # Orders
    my $raw_orders = _list($params, 'order');
    my $raw_dirs   = _list($params, 'direction');
    my @order_by;
    for my $i (0 .. $#$raw_orders) {
        my $ord = $raw_orders->[$i];
        next unless _nonempty($ord);
        my $dir = _nonempty($raw_dirs->[$i]) ? lc($raw_dirs->[$i]) : 'asc';
        _refuse("Cannot translate sort direction '$dir' in parameter 'direction'.", { parameter => 'direction', value => $dir })
            unless $dir eq 'asc' || $dir eq 'desc';
        my $target;
        if ($ord =~ /\Ameasure:(.+)\z/) {
            my $mref = $1;
            $target = $measure_id_to_alias{$mref}
                // _refuse("Cannot translate order '$ord': measure is not selected.", { field => $ord, parameter => 'order' });
        } elsif (exists $measure_id_to_alias{$ord}) {
            $target = $measure_id_to_alias{$ord};
        } else {
            $target = $resolve_wire->($ord, 'order');
        }
        push @order_by, { field => $target, direction => $dir };
    }
    $state{orderBy} = \@order_by;

    # Graph & aggregate grid options
    my $chart_type = _first($params, 'chart_type');
    my $series_grp = _first($params, 'graph_series_group');
    my $show_tbl   = _first($params, 'graph_show_table');
    my $gpalette   = _first($params, 'graph_palette');
    if (_nonempty($chart_type) || _nonempty($series_grp) || _nonempty($show_tbl) || (_nonempty($gpalette) && $gpalette ne 'default')) {
        my %graph;
        if (_nonempty($chart_type)) {
            _refuse("Cannot translate chart_type '$chart_type' to SPA state.", { parameter => 'chart_type', value => $chart_type })
                unless $SUPPORTED_CHART_TYPES{$chart_type};
            $graph{chartType} = $chart_type;
        }
        if (_nonempty($series_grp)) {
            $graph{seriesGroup} = $resolve_wire->($series_grp, 'graph_series_group');
        }
        if (_nonempty($show_tbl)) {
            $graph{showTable} = $show_tbl ? JSON::PP::true : JSON::PP::false;
        }
        if (_nonempty($gpalette) && $gpalette ne 'default') {
            _refuse("Cannot translate graph_palette '$gpalette' to SPA state.", { parameter => 'graph_palette', value => $gpalette })
                unless $gpalette =~ /\A[a-z][a-z0-9_-]{0,31}\z/;
            $graph{palette} = $gpalette;
        }
        $state{graph} = \%graph;
    }

    if (_nonempty(_first($params, 'aggregate_grid')) && _first($params, 'aggregate_grid')) {
        $state{aggregateGrid} = JSON::PP::true;
        $state{rollup} = JSON::PP::false;
        if (_nonempty(_first($params, 'aggregate_grid_colorize')) && _first($params, 'aggregate_grid_colorize')) {
            $state{aggregateGridColorize} = JSON::PP::true;
        }
        my $scale = _first($params, 'aggregate_grid_color_scale');
        if (_nonempty($scale)) {
            _refuse("Cannot translate aggregate_grid_color_scale '$scale'.", { parameter => 'aggregate_grid_color_scale' })
                unless $scale eq 'linear' || $scale eq 'log';
            $state{aggregateGridColorScale} = $scale;
        }
    }

    my $row_click = _first($params, 'row_click_action');
    $state{rowClickAction} = "$row_click" if defined($row_click) && length($row_click);

    # Query library
    my $ql_view   = _first($params, 'query_library_view');
    my $ql_segs   = [grep { _nonempty($_) } @{_list($params, 'query_library_segment')}];
    my $ql_pnames = _list($params, 'query_library_param_name');
    my $ql_pvals  = _list($params, 'query_library_param_value');
    my %ql_params;
    for my $i (0 .. $#$ql_pnames) {
        next unless _nonempty($ql_pnames->[$i]);
        $ql_params{$ql_pnames->[$i]} = $ql_pvals->[$i] // '';
    }
    if (_nonempty($ql_view) || @$ql_segs || keys %ql_params) {
        $state{queryLibrary} = {
            (_nonempty($ql_view) ? (view => "$ql_view") : ()),
            segments   => $ql_segs,
            parameters => \%ql_params,
        };
    }

    # Query options
    if (keys %query_opt_defs) {
        my %raw_opts;
        for my $name (keys %query_opt_defs) {
            next unless exists $params->{$name};
            $raw_opts{$name} = @{$params->{$name}} == 1 ? $params->{$name}[0] : $params->{$name};
        }
        if (keys %raw_opts) {
            my $parsed = Selecto::Components::QueryOptions->parse($config, \%raw_opts, $options{controller});
            _refuse(join(' ', @{$parsed->{errors}}), { parameter => 'query_options' }) if @{$parsed->{errors}};
            my %non_default = map { ($_ => $parsed->{values}{$_}) }
                grep { $parsed->{values}{$_} ne $query_opt_defs{$_}{default} }
                keys %{$parsed->{values}};
            $state{queryOptions} = \%non_default if keys %non_default;
        }
    }

    # Filters (including groups via filter_clause / filter_group)
    my $filters = _native_filters_to_spa($params, $field_map, $domain, $resolve_wire);

    # Pagination
    my $limit = _first($params, 'limit');
    my $page_num = _first($params, 'page');
    my $page = {
        number => (_nonempty($page_num) && $page_num =~ /\A[1-9][0-9]*\z/) ? 0 + $page_num : 1,
        size   => (_nonempty($limit) && $limit =~ /\A[1-9][0-9]*\z/) ? 0 + $limit : 0 + $config->default_limit,
    };

    # Presentation (as_of and timezone)
    my %presentation;
    my $as_of = _first($params, 'as_of');
    if (_nonempty($as_of)) {
        eval { Selecto::AsOf->validate($as_of); 1 }
            or _refuse("Cannot translate invalid as_of '$as_of'.", { parameter => 'as_of', value => $as_of });
        $presentation{asOf} = "$as_of";
    }
    my $tz = _first($params, 'timezone');
    if (_nonempty($tz)) {
        require DateTime::TimeZone;
        _refuse("Cannot translate invalid timezone '$tz'.", { parameter => 'timezone', value => $tz })
            unless DateTime::TimeZone->is_valid_name($tz);
        $presentation{timezone} = "$tz";
    }

    return {
        domainId => $options{domain_id} // $config->id,
        view     => $view,
        state    => \%state,
        filters  => $filters,
        page     => $page,
        (keys %presentation ? (presentation => \%presentation) : ()),
    };
}

sub _native_filters_to_spa ($params, $field_map, $domain, $resolve_wire) {
    my $ffields = _list($params, 'filter_field');
    my $fops    = _list($params, 'filter_op');
    my $fvals   = _list($params, 'filter_value');
    my $fvjson  = _list($params, 'filter_values_json');
    my $fends   = _list($params, 'filter_value_end');
    my $fgroups = _list($params, 'filter_group');
    my $fclause = _list($params, 'filter_clause');

    return { conjunction => 'and', items => [] } unless @$ffields;

    my %clauses;
    my @clause_order;
    my @root_items;

    for my $i (0 .. $#$ffields) {
        my $path = $ffields->[$i];
        next unless _nonempty($path);
        my $grouped = $fgroups->[$i] // 0;
        _refuse("Cannot translate grouped post-aggregate filter on '$path' (filter_group=$grouped) to SPA filters.",
            { field => $path, parameter => 'filter_group' })
            if _nonempty($grouped) && "$grouped" ne '0';

        my $wire_id = $resolve_wire->($path, 'filter_field');
        my $native_op = _nonempty($fops->[$i]) ? lc($fops->[$i]) : 'eq';
        my $spa_op = $NATIVE_OP_TO_SPA{$native_op}
            // _refuse("Cannot translate filter operator '$native_op' on field '$path'.",
                { field => $path, parameter => 'filter_op', operator => $native_op });

        my $wire_type = Selecto::Components::Spa::Descriptor->wire_type($field_map->{$path}{type});
        my %rule = (
            id       => 'native-' . ($i + 1),
            field    => $wire_id,
            operator => $spa_op,
        );

        if ($spa_op eq 'in' || $spa_op eq 'not_in') {
            my $vals;
            if (_nonempty($fvjson->[$i])) {
                $vals = eval { $JSON->decode($fvjson->[$i]) };
                _refuse("Cannot translate malformed filter_values_json on field '$path'.",
                    { field => $path, parameter => 'filter_values_json' })
                    unless ref($vals) eq 'ARRAY' && @$vals;
            } elsif (_nonempty($fvals->[$i])) {
                $vals = [grep { length } map { s/\A\s+|\s+\z//gr } split /,/, $fvals->[$i]];
            }
            _refuse("Filter '$spa_op' on field '$path' requires at least one value.",
                { field => $path, parameter => 'filter_value' })
                unless ref($vals) eq 'ARRAY' && @$vals;
            $rule{value} = [map { _coerce_value($_, $wire_type, $path) } @$vals];
        } elsif ($spa_op eq 'between') {
            my ($v1, $v2) = ($fvals->[$i], $fends->[$i]);
            _refuse("Filter 'between' on field '$path' requires both start and end values.",
                { field => $path, parameter => 'filter_value_end' })
                unless _nonempty($v1) && _nonempty($v2);
            $rule{value}   = _coerce_value($v1, $wire_type, $path);
            $rule{valueTo} = _coerce_value($v2, $wire_type, $path);
        } elsif ($spa_op eq 'is_null' || $spa_op eq 'is_not_null') {
            # No value needed
        } else {
            my $v = $fvals->[$i];
            _refuse("Filter '$spa_op' on field '$path' requires a value.",
                { field => $path, parameter => 'filter_value' })
                unless defined($v) && length("$v");
            $rule{value} = $spa_op eq 'date_shortcut' ? "$v" : _coerce_value($v, $wire_type, $path);
        }

        my $clause = $fclause->[$i] // '';
        if (_nonempty($clause)) {
            if ($clause =~ /\A(or|and):([A-Za-z0-9_-]+)\z/i) {
                my ($conj, $gid) = (lc($1), $2);
                my $key = "$conj:$gid";
                push @clause_order, $key unless exists $clauses{$key};
                push @{$clauses{$key}{items}}, \%rule;
                $clauses{$key}{conjunction} = $conj;
            } elsif ($clause =~ /\A(?:or|any)\z/i) {
                my $key = 'or:__default__';
                push @clause_order, $key unless exists $clauses{$key};
                push @{$clauses{$key}{items}}, \%rule;
                $clauses{$key}{conjunction} = 'or';
            } elsif ($clause =~ /\A(?:and|all)\z/i) {
                push @root_items, \%rule;
            } else {
                _refuse("Cannot translate filter_clause '$clause' on field '$path'.",
                    { field => $path, parameter => 'filter_clause' });
            }
        } else {
            push @root_items, \%rule;
        }
    }

    for my $key (@clause_order) {
        push @root_items, {
            conjunction => $clauses{$key}{conjunction},
            items       => $clauses{$key}{items},
        };
    }

    return { conjunction => 'and', items => \@root_items };
}

sub _coerce_value ($val, $wire_type, $path) {
    return $val unless defined($val) && !ref($val);
    if ($wire_type eq 'boolean') {
        return JSON::PP::true  if lc($val) =~ /\A(?:1|true|t|yes|y)\z/;
        return JSON::PP::false if lc($val) =~ /\A(?:0|false|f|no|n)\z/;
        _refuse("Cannot translate boolean filter value '$val' on field '$path'.", { field => $path, parameter => 'filter_value' });
    }
    if ($wire_type eq 'integer') {
        return 0 + $val if $val =~ /\A-?[0-9]{1,15}\z/;
        _refuse("Cannot translate integer filter value '$val' on field '$path'.", { field => $path, parameter => 'filter_value' });
    }
    if ($wire_type eq 'decimal' || $wire_type eq 'float') {
        return 0 + $val if $val =~ /\A-?[0-9]{1,15}(?:\.[0-9]{1,15})?\z/;
        _refuse("Cannot translate numeric filter value '$val' on field '$path'.", { field => $path, parameter => 'filter_value' });
    }
    return "$val";
}

sub spa_to_native ($class, $config, $domain, $spa, %options) {
    die "spa_to_native requires a Selecto::Components::Config\n"
        unless blessed($config) && $config->isa('Selecto::Components::Config');
    die "spa_to_native requires a Selecto::Domain\n"
        unless blessed($domain) && $domain->isa('Selecto::Domain');
    _refuse('SPA state must be a hashref.') unless ref($spa) eq 'HASH';

    my $field_map = $config->field_map($domain);
    my $to_selector = sub ($wire_id, $param_name) {
        _refuse("Cannot translate missing field in '$param_name'.", { parameter => $param_name })
            unless defined($wire_id) && !ref($wire_id) && length($wire_id);
        my $sel = Selecto::Components::Spa::Descriptor->domain_selector($wire_id);
        _refuse("Cannot translate unknown or private field '$wire_id' in '$param_name'.", { field => $wire_id, parameter => $param_name })
            unless exists($field_map->{$sel}) && $domain->field_is_public($sel);
        return $sel;
    };

    my $view = $spa->{view} // $config->default_view;
    _refuse("Cannot translate SPA view '$view' to native URL.", { parameter => 'view', value => $view })
        unless $view =~ /\A(?:detail|aggregate|graph)\z/;

    my $state = ref($spa->{state}) eq 'HASH' ? $spa->{state} : {};
    my @pairs = (q => 1, view => $view);

    # Query options
    if (ref($state->{queryOptions}) eq 'HASH') {
        my %defs = map { $_->{name} => $_ } @{$config->query_options // []};
        for my $name (sort keys %{$state->{queryOptions}}) {
            _refuse("Cannot translate undeclared query option '$name'.", { parameter => $name })
                unless exists $defs{$name};
            my $val = $state->{queryOptions}{$name};
            next unless defined($val) && !ref($val) && $val ne $defs{$name}{default};
            push @pairs, $name => "$val";
        }
    }

    # Presentation (as_of, timezone)
    my $pres = ref($spa->{presentation}) eq 'HASH' ? $spa->{presentation} : {};
    my $as_of = $pres->{asOf} // $state->{asOf};
    push @pairs, as_of => "$as_of" if _nonempty($as_of);
    push @pairs, timezone => "$pres->{timezone}" if _nonempty($pres->{timezone});

    # Query library
    if (ref($state->{queryLibrary}) eq 'HASH') {
        my $ql = $state->{queryLibrary};
        push @pairs, query_library_view => "$ql->{view}" if _nonempty($ql->{view});
        for my $seg (@{$ql->{segments} // []}) {
            push @pairs, query_library_segment => "$seg" if _nonempty($seg);
        }
        if (ref($ql->{parameters}) eq 'HASH') {
            for my $k (sort keys %{$ql->{parameters}}) {
                push @pairs, query_library_param_name => $k, query_library_param_value => "$ql->{parameters}{$k}";
            }
        }
    }

    # Graph options
    if (ref($state->{graph}) eq 'HASH') {
        my $g = $state->{graph};
        for my $unsupported (qw(valueScale xScale showValues relativeMultiplier colorBy patternBy colorPalette referenceLines)) {
            _refuse("Cannot translate SPA graph option '$unsupported' to native URL.", { parameter => "graph.$unsupported" })
                if exists($g->{$unsupported}) && defined($g->{$unsupported});
        }
        push @pairs, chart_type => $g->{chartType} if _nonempty($g->{chartType});
        push @pairs, graph_show_table => 1 if $g->{showTable};
        push @pairs, graph_palette => $g->{palette} if _nonempty($g->{palette});
        if (_nonempty($g->{seriesGroup})) {
            push @pairs, graph_series_group => $to_selector->($g->{seriesGroup}, 'graph.seriesGroup');
        }
    }

    # Aggregate grid
    if ($state->{aggregateGrid}) {
        push @pairs, aggregate_grid => 1;
        push @pairs, aggregate_grid_colorize => 1 if $state->{aggregateGridColorize};
        push @pairs, aggregate_grid_color_scale => $state->{aggregateGridColorScale}
            if _nonempty($state->{aggregateGridColorScale});
    }

    if (_nonempty($state->{rowClickAction}) && $state->{rowClickAction} ne '__default_modal__') {
        push @pairs, row_click_action => $state->{rowClickAction};
    }

    # Columns / selected fields
    my $cols = ref($state->{columns}) eq 'ARRAY' && @{$state->{columns}}
        ? $state->{columns}
        : [map {
            my $fc = ref($state->{fieldConfigs}) eq 'HASH' ? ($state->{fieldConfigs}{$_} // {}) : {};
            +{ field => $_, (defined($fc->{alias}) ? (alias => $fc->{alias}) : ()), (defined($fc->{format}) ? (format => $fc->{format}) : ()) };
        } @{$state->{selected} // []}];
    for my $col (@$cols) {
        my $sel = $to_selector->($col->{field}, 'selected');
        push @pairs,
            field        => $sel,
            field_alias  => $col->{alias} // '',
            field_format => $col->{format} // '';
    }

    # Filters
    if (ref($spa->{filters}) eq 'HASH') {
        _spa_filters_to_native($spa->{filters}, \@pairs, $to_selector, 0, undef);
    }

    # Groups
    for my $g (@{$state->{groupBy} // []}) {
        my $sel = $to_selector->($g, 'groupBy');
        my $gc = ref($state->{groupConfigs}) eq 'HASH' ? ($state->{groupConfigs}{$g} // {}) : {};
        push @pairs,
            group        => $sel,
            group_alias  => $gc->{alias} // '',
            group_format => $gc->{format} // '';
    }

    # Aggregates / measures
    my %agg_alias_to_native;
    for my $a (@{$state->{aggregates} // []}) {
        my $sel = $to_selector->($a->{field}, 'aggregates');
        my $fn  = $a->{function} // 'count';
        _refuse("Cannot translate aggregate function '$fn' to native URL.", { field => $a->{field}, parameter => 'aggregates' })
            unless $SPA_AGGREGATES{$fn};
        my $alias = $a->{alias} // '';
        my $ign = !exists($a->{ignoreNulls}) ? 0
            : (!ref($a->{ignoreNulls}) && $a->{ignoreNulls} eq 'auto') ? 'auto'
            : $a->{ignoreNulls} ? 1 : 0;
        push @pairs,
            measure              => $sel,
            measure_alias        => $alias,
            measure_function     => $fn,
            measure_ignore_nulls => $ign;
        my $id = length($alias) ? $alias : ($fn . '_' . ($a->{field} =~ s/\./_/r));
        $agg_alias_to_native{$id} = "measure:$sel";
    }

    # Orders
    for my $o (@{$state->{orderBy} // []}) {
        my $f = $o->{field};
        my $dir = ($o->{direction} // 'asc') eq 'desc' ? 'desc' : 'asc';
        my $native_ord = exists($agg_alias_to_native{$f}) ? $agg_alias_to_native{$f} : $to_selector->($f, 'orderBy');
        push @pairs, order => $native_ord, direction => $dir;
    }

    # Pagination
    if (ref($spa->{page}) eq 'HASH') {
        push @pairs, limit => 0 + $spa->{page}{size}   if defined($spa->{page}{size});
        push @pairs, page  => 0 + $spa->{page}{number} if defined($spa->{page}{number}) && $spa->{page}{number} > 1;
    }

    my $base_path = $options{path} // $config->path;
    my $url = Mojo::URL->new($base_path);
    $url->query(\@pairs);
    return $url;
}

sub _spa_filters_to_native ($group, $pairs, $to_selector, $depth, $clause) {
    my $conj  = $group->{conjunction} // 'and';
    my $items = $group->{items} // [];
    return unless @$items;
    my $sub_idx = 0;
    for my $item (@$items) {
        if (ref($item) eq 'HASH' && exists($item->{items})) {
            _refuse('Cannot translate filter group nested deeper than 2 levels to native URL.', { parameter => 'filters' })
                if $depth >= 1;
            my $sub_conj = $item->{conjunction} // 'and';
            ++$sub_idx;
            _spa_filters_to_native($item, $pairs, $to_selector, $depth + 1, "$sub_conj:g$sub_idx");
        } elsif (ref($item) eq 'HASH') {
            my $sel = $to_selector->($item->{field}, 'filters');
            my $op  = $item->{operator} // '';
            my $native_op = $SPA_OP_TO_NATIVE{$op}
                // _refuse("Cannot translate SPA filter operator '$op' on field '$item->{field}' to native URL.",
                    { field => $item->{field}, parameter => 'filters', operator => $op });
            my ($val, $vjson, $vend) = ('', '', '');
            if ($op eq 'in' || $op eq 'not_in') {
                my $arr = $item->{value};
                _refuse("Cannot translate '$op' filter on '$item->{field}' without array value.", { field => $item->{field}, parameter => 'filters' })
                    unless ref($arr) eq 'ARRAY' && @$arr;
                $vjson = $JSON->encode([map { _stringify_scalar($_) } @$arr]);
                $val   = join(',', map { _stringify_scalar($_) } @$arr);
            } elsif ($op eq 'between') {
                $val  = _stringify_scalar($item->{value});
                $vend = _stringify_scalar($item->{valueTo});
            } elsif ($op ne 'is_null' && $op ne 'is_not_null') {
                $val = _stringify_scalar($item->{value});
            }
            my $effective_clause = defined($clause) ? $clause : ($conj eq 'or' ? 'or:root' : '');
            push @$pairs,
                filter_field       => $sel,
                filter_op          => $native_op,
                filter_value       => $val,
                filter_values_json => $vjson,
                filter_value_end   => $vend,
                filter_group       => 0,
                filter_clause      => $effective_clause;
        }
    }
}

sub _stringify_scalar ($v) {
    return '' unless defined $v;
    return $v ? 'true' : 'false' if JSON::PP::is_bool($v);
    return "$v";
}

1;

__END__

=head1 NAME

Selecto::Components::Spa::UrlState - Bidirectional translator between native Explorer URLs and SPA state

=head1 DESCRIPTION

Translates query state between the native HTMX Explorer query-string format
(L<Selecto::Components::State>) and the C<selecto.spa.*/v1> state structure in
both directions. Any field, filter operator, or parameter that cannot be
represented cleanly throws a C<Selecto::Error> with code
C<untranslatable_state> naming the offending field or parameter.

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=cut
