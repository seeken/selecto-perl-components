package Selecto::Components::Explorer;

use Mojo::Base -base, -signatures;
use Mojo::JSON qw(encode_json to_json);
use Mojo::URL ();
use File::Temp qw(tempfile tempdir);
use File::Find ();
use Encode qw(encode);
use Selecto::Components::ExportStream ();
use Selecto::Components::ExportBudget ();
use Selecto::Components::APIHandoff ();
use Selecto::BoundedQuery ();
use Digest::SHA qw(sha256_hex);
use Scalar::Util qw(blessed looks_like_number);
use Math::BigFloat ();
use Time::HiRes qw(time);
use Selecto::Components::NumberFormat ();
use Selecto::Components::GroupValue ();
use Selecto::Components::PivotValues ();
use Selecto::Components::QueryBuilder ();
use Selecto::Components::RoundTrips ();
use Selecto::Components::State ();
use Selecto::Statement ();

has 'config';

sub input_from_controller ($self, $controller) {
    my %input;
    for my $name (@{Selecto::Components::State->parameter_names}, map { $_->{name} } @{$self->config->query_options}) {
        my @values = map { ref($_) eq 'ARRAY' ? @$_ : $_ }
            ($controller->every_param($name), $controller->every_param("$name\[\]"));
        next unless @values;
        $input{$name} = @values == 1 ? $values[0] : \@values;
    }
    my @group_names = grep { /\Aquery_library_segment_choice_[A-Za-z][A-Za-z0-9_]*\z/ && length($_) <= 128 }
        @{$controller->req->params->names};
    for my $name (@group_names[0 .. ($#group_names < 31 ? $#group_names : 31)]) {
        next unless defined $name;
        my @values = $controller->every_param($name);
        next unless @values;
        $input{$name} = @values == 1 ? $values[0] : \@values;
    }
    return \%input;
}

# Trusted request snapshot, separate from the raw URL token. Bucket labels and
# every compilation use the same effective date without rewriting saved state.
sub _read_clock ($config, $engine, $state, $controller) {
    my $clock = $config->clock;
    $clock = $clock->($controller) if ref($clock) eq 'CODE';
    my $read = $engine->adapter->read_clock(
        default_timezone => $config->default_timezone, today => $clock);
    $state->read_clock($read);
    my $day = defined($state->as_of)
        ? Selecto::AsOf->date(Selecto::AsOf->resolve($state->as_of, $read->{timezone}, $read->{today}), $read->{timezone})
        : $read->{today};
    $_->{as_of} = $day for values %{$state->group_configs};
    return $read;
}

sub model ($self, $controller, $input = undef, $options = undef) {
    my $model_started = time;
    $options //= {};
    die "explorer model options must be an object\n" unless ref($options) eq 'HASH';
    # Optional result cache keyed by the exact compiled SQL and bound values
    # (see result_cache_key). Hosts such as dashboards use it to reuse results
    # across requests. WebSocket sessions supply a bounded connection-local cache.
    die "Use a bounded stream export for all_rows requests\n" if $options->{all_rows};
    my $result_cache = $options->{result_cache};
    die "explorer result_cache must provide fetch and store\n"
        if defined($result_cache)
            && !(blessed($result_cache) && $result_cache->can('fetch') && $result_cache->can('store'));
    my %cache_info = (hits => 0, misses => 0);
    my $cache_namespace;
    my $input_supplied = defined $input;
    my $config = $options->{_clock_config} // $self->config->for_request($controller, catalog_cache => $options->{catalog_cache});
    $cache_namespace = $options->{cache_namespace};
    _cache_identity($cache_namespace, 'namespace')
        if defined($cache_namespace) || ($result_cache && !$config->result_cache_namespace);
    my $engine;
    my $round_trips;
    my $state;
    my $all_rows = 0;
    my $grid_all_rows = 0;
    my $model = {
        config => $config,
        input => $input // $self->input_from_controller($controller),
        result => undef,
        runtime_error => undef,
    };
    my $ok = eval {
        my $setup_started = time;
        $engine = $options->{_clock_engine} // $config->engine($controller, $input);
        $cache_namespace //= $config->result_cache_namespace->($controller, $config)
            if $config->result_cache_namespace;
        $cache_namespace = encode_json([$options->{cache_scope}, $cache_namespace]) if exists($options->{cache_scope});
        _cache_identity($cache_namespace, 'namespace') if $result_cache || defined($cache_namespace);
        # (Query Debug: the round trips the rest of the model makes.)
        $round_trips = Selecto::Components::RoundTrips->start($engine->adapter) if $config->show_sql;
        my $phase = sub ($name, $code) { $round_trips ? $round_trips->during($name, $code) : $code->() };
        $config->limits($config->limits->intersect($engine->limits)) if $engine->can('limits');
        if ($result_cache && $result_cache->can('bind_domain')) {
            $result_cache->bind_domain($engine->domain->fingerprint . Selecto::Components::QueryOptions->fingerprint($config));
            $config->{_catalog_cache} = $result_cache->catalogs if $result_cache->can('catalogs');
        }
        $all_rows = $options->{all_rows}
            && $config->query_params_enabled($engine->domain) ? 1 : 0;
        $input = $input_supplied || $config->query_params_enabled($engine->domain)
            ? ($input // $self->input_from_controller($controller))
            : {};
        $model->{input} = $input;
        $state = Selecto::Components::State->from_input(
            $config, $engine->domain, $input
        );
        $model->{engine} = $engine;
        $model->{domain} = $engine->domain;
        $model->{state} = $state;
        $model->{canonical_url} = $self->canonical_url($state, $engine->domain);
        my $setup_ms = _elapsed_ms($setup_started);
        return $model unless $state->valid;
        if ($engine->adapter->can('_bounded_clock_scope_needed') && $engine->adapter->_bounded_clock_scope_needed) {
            $model = $engine->adapter->_guarded_read(
                Selecto::Statement->new(sql => 'SELECT 1', params => [], columns => [], adapter_name => $engine->adapter->name),
                sub { $self->model($controller, $input, {%$options, _clock_engine => $engine, _clock_config => $config}) });
            return 1;
        }
        local $engine->adapter->{_selecto_read_clock} = _read_clock($config, $engine, $state, $controller);

        _resolve_top_columns($config, $engine, $state);
        _resolve_formatted_pivot_values($config, $engine, $state);
        _resolve_pivot_labels($config, $engine, $state);
        my $build_started = time;
        my $built = Selecto::Components::QueryBuilder->build(
            $config, $engine->domain, $state,
            {paginate => !$all_rows, rollup => _rollup_supported($engine), cube => _cube_supported($engine), grouping_sets => _grouping_sets_supported($engine)}
        );
        _cap_export($config, $built) if $all_rows;
        my $build_ms = _elapsed_ms($build_started);
        $grid_all_rows = $built->{aggregate_grid} ? 1 : 0;
        my $started = time;
        my $compile_started = time;
        my $prepared = Selecto::BoundedQuery->prepare($engine, $built->{query}, limits => $config->limits);
        my $statement = $prepared->{statement};
        my $compile_ms = _elapsed_ms($compile_started);
        my $data_started = time;
        my $raw = $phase->(data => sub {
            _execute($engine, $prepared, $result_cache, \%cache_info, $cache_namespace, $config);
        });
        my $data_query_ms = _elapsed_ms($data_started);
        _validate_result($raw, $config->limits);
        my $grid_limit_exceeded = $grid_all_rows
            && @{$raw->{rows}} > $config->max_grid_result_cells ? 1 : 0;
        my $unpaged = $all_rows || $grid_all_rows || $built->{graph};
        my $total_count;
        my $count_stats = {};
        # A peeked page (QueryBuilder fetched one row beyond it) needs no count query
        # without that row: it is the last page and the total is known. With it,
        # another page follows: an aggregate leaves the total unknown (undef), and
        # Detail (count_beyond_page) counts, as it does for an empty page past the
        # first, which may lie past the end.
        my $more_pages;
        my $count = !$built->{peek} && !$unpaged;
        if ($built->{peek}) {
            $more_pages = @{$raw->{rows}} > $state->limit ? 1 : 0;
            $raw = {%$raw, rows => [@{$raw->{rows}}[0 .. $state->limit - 1]]} if $more_pages;
            $total_count = $more_pages ? undef : ($state->page - 1) * $state->limit + @{$raw->{rows}};
            $count = $built->{count_beyond_page} && ($more_pages || (!@{$raw->{rows}} && $state->page > 1));
            $total_count = undef if $count;
        } elsif ($unpaged) {
            $total_count = scalar @{$raw->{rows}};
        }
        if ($count) {
            # A Detail page asked to defer its count (defer_count) leaves the total for its
            # count URL (Explorer->count) unless a reused count is at hand.
            my $defer = $options->{defer_count} && $built->{count_beyond_page} && !$result_cache
                && $config->query_params_enabled($engine->domain);
            (my $counted, $count_stats) = _matched_rows($controller, $engine, $built, $prepared, $config,
                {input => $input, result_cache => $result_cache, cache_info => \%cache_info,
                    cache_namespace => $cache_namespace, phase => $phase, defer => $defer});
            $total_count = $counted;
        }
        my $elapsed_ms = _elapsed_ms($started);
        my $total_pages = $unpaged ? 1
            : !defined($total_count) ? $state->page + 1   # at least the next one
            : int(($total_count + $state->limit - 1) / $state->limit);
        $total_pages = 1 if $total_pages < 1;
        my $transform_started = time;
        my @records = map {
            my %record;
            @record{@{$raw->{columns}}} = @$_;
            \%record;
        } @{$raw->{rows}};
        @records = () if $grid_limit_exceeded;
        # Graph limits count axis categories, not cells: keep all breakout series
        # for the first N categories in the query's existing order. Execution is
        # still bounded by max_grid_result_cells and the engine's response budget.
        my $graph_categories;
        if ($built->{graph}) {
            # Past the cell cap the category total is only a lower bound; drop
            # the probe row so a category is never shown cut short.
            my $capped = @records > $config->max_grid_result_cells ? 1 : 0;
            splice @records, $config->max_grid_result_cells if $capped;
            my @dimensions = grep { !$_->{measure}
                && ($_->{field} // '') ne ($state->graph_series_group // '') } @{$built->{columns}};
            my %rank;
            my $total = 0;
            @records = grep {
                my $record = $_;
                my $key = to_json([map { $record->{$_->{drilldown_key} // $_->{key}} } @dimensions]);
                $rank{$key} //= ++$total;
                $rank{$key} <= $state->limit;
            } @records;
            $graph_categories = {shown => $total < $state->limit ? $total : $state->limit, total => $total,
                ($capped ? (more => 1) : ())};
        }
        my $returned_count = scalar(@records);
        _prepare_pivot_records($built, \@records);
        _prepare_nested_records($built, \@records);
        _prepare_rollup_records($built, \@records);
        _prepend_continued_rollup_records($built, \@records)
            if !$all_rows && !$grid_all_rows && $state->page > 1;
        my $drilldown_grain = _drilldown_grain($config, $engine->domain, $state);
        my $drilldowns = _drilldowns($state, $built, \@records, $drilldown_grain);
        my $graph_axis_drilldowns = _graph_axis_drilldowns(
            $state, $built, \@records, $drilldown_grain,
        );
        my $grid_data = _aggregate_grid_data(
            $state, $built, \@records, $drilldowns,
            $config->max_grid_result_cells, $config->max_grid_columns,
        );
        # One group shown as columns in the summary table: the page's rows
        # are in hand; fetch the cells under each column value for them.
        my $pivot_data = $built->{pivot} ? _summary_pivot(
            $config, $engine, $state, $built, \@records, sub ($query) {
                my $part = Selecto::BoundedQuery->prepare($engine, $query, limits => $config->limits);
                my $rows = $phase->(data => sub {
                    _execute($engine, $part, $result_cache, \%cache_info, $cache_namespace, $config);
                });
                _validate_result($rows, $config->limits);
                return $rows;
            },
        ) : undef;
        my $grid_limit;
        if (ref($grid_data) eq 'HASH' && $grid_data->{limit_exceeded}) {
            $grid_limit_exceeded = 1;
            $grid_limit = $grid_data->{limit};
            $grid_data = undef;
        }
        my $transform_ms = _elapsed_ms($transform_started);
        $model->{result} = {
            %$built,
            columns => $built->{columns},
            records => \@records,
            ($graph_categories ? (graph_categories => $graph_categories) : ()),
            drilldowns => $drilldowns,
            graph_axis_drilldowns => $graph_axis_drilldowns,
            (defined($grid_data) ? (grid_data => $grid_data) : ()),
            (defined($pivot_data) ? (pivot_data => $pivot_data) : ()),
            grid_limit_exceeded => $grid_limit_exceeded,
            ($grid_limit ? (grid_limit => $grid_limit) : ()),
            count => $returned_count,
            total_count => $total_count,
            total_known => defined($total_count) ? 1 : 0,   # an aggregate page with more after it: no
            ($count_stats->{deferred} ? (count_deferred => 1) : ()),   # Detail: counted after the page
            total_pages => $total_pages,
            has_more => !$unpaged && $state->page < $total_pages ? 1 : 0,
            all_rows => $all_rows,
            grid_all_rows => $grid_all_rows,
            elapsed_ms => $elapsed_ms,
            adapter_name => $engine->adapter->name,
            ($result_cache ? (cache => {
                hit => $cache_info{misses} ? 0 : 1,
                (defined($cache_info{created_at}) ? (created_at => $cache_info{created_at}) : ()),
            }) : ()),
            ($config->show_sql ? (
                sql => $statement->sql,
                params => $statement->params,
                debug => {
                    data_query => {
                        sql => $statement->sql,
                        params => $statement->params,
                    },
                    (defined($count_stats->{statement}) ? (
                        count_query => {
                            sql => $count_stats->{statement}->sql,
                            params => $count_stats->{statement}->params,
                        },
                    ) : ()),
                    stats => {
                        adapter => $engine->adapter->name,
                        view => $state->view,
                        returned_rows => $returned_count,
                        matched_rows => $total_count,
                        page => $all_rows || $grid_all_rows ? 1 : $state->page,
                        total_pages => $total_pages,
                        page_size => $all_rows || $grid_all_rows
                            ? scalar(@records) : $state->limit,
                        compile_ms => $compile_ms + ($count_stats->{compile_ms} // 0),
                        data_query_ms => $data_query_ms,
                        count_compile_ms => $count_stats->{compile_ms},
                        count_query_ms => $count_stats->{query_ms},
                        count_cache_hit => $count_stats->{cache_hit},
                        count_skipped => $built->{peek} && !$count ? 1 : 0,
                        count_deferred => $count_stats->{deferred} ? 1 : 0,
                        total_ms => $elapsed_ms,
                        setup_ms => $setup_ms,
                        build_ms => $build_ms,
                        transform_ms => $transform_ms,
                        model_ms => _elapsed_ms($model_started),
                        ($round_trips ? (round_trips => $round_trips->finish) : ()),
                    },
                },
            ) : ()),
        };
        $model->{api_console_handoff} = Selecto::Components::APIHandoff->aggregate($model, $controller)
            if $state->view eq 'aggregate' && ref($config->api_console_resolver) eq 'CODE'
                && $config->query_params_enabled($engine->domain);
        $self->_results_note($controller, $model);
        1;
    };
    unless ($ok) {
        my $error = $@;
        $controller->app->log->error("Selecto explorer model failed: $error")
            if $controller && $controller->can('app');
        $model->{runtime_error} = _public_error($error, $config);
        if (!$state && $engine) {
            $state = Selecto::Components::State->from_input(
                $config, $engine->domain, {}
            );
            $model->{state} = $state;
            $model->{domain} = $engine->domain;
            $model->{canonical_url} = $self->canonical_url($state, $engine->domain);
        }
    }
    return $model;
}

sub _results_note ($self, $controller, $model) {
    my $resolver = $model->{config}->results_note_resolver or return;
    my $note = $resolver->($controller, $model->{config}, $model);
    die "results_note_resolver must return plain text or undef\n" if defined($note) && ref($note);
    $model->{results_note} = $note;
    return $note;
}

# A trusted namespace identifies data source and authorization context.
# Statement equality alone does not imply authority or physical-source equality.
sub _cache_identity ($value, $label) {
    die "result_cache requires a trusted $label\n"
        unless defined($value) && !ref($value) && length($value) && length($value) <= 4096;
    return $value;
}

sub result_cache_key ($class, $statement, $namespace, $domain_fingerprint) {
    return sha256_hex(encode_json([
        'selecto-result-v3',
        _cache_identity($namespace, 'namespace'),
        _cache_identity($domain_fingerprint, 'domain fingerprint'),
        $statement->adapter_name,
        $statement->sql,
        $statement->columns,
        @{$statement->params},
    ]));
}

# Run a statement, through the result cache when one is supplied. fetch($key)
# returns {result => {columns, rows}, created_at => epoch} or undef;
# store($key, {columns, rows}) saves a fresh result.
sub _execute ($engine, $prepared, $cache, $info, $namespace, $config, %options) {
    my $statement = ref($prepared) eq 'HASH' ? $prepared->{statement} : $prepared;
    my $collections = ref($prepared) eq 'HASH' ? $prepared->{collections} : [];
    # Grid cells are canonical values (PostgreSQL otherwise returns its driver's).
    # A statement known to return fewer rows (max_rows: a count's one) runs
    # directly, without a cursor (Selecto::BoundedQuery).
    my %bounds = (limits => $config->limits, max_rows => $options{max_rows} // $config->max_grid_result_cells + 1,
        canonical_values => 1, timeout_ms => $config->query_timeout_seconds * 1000);
    return Selecto::BoundedQuery->execute($engine, $prepared, %bounds) unless $cache;
    my $key = __PACKAGE__->result_cache_key($statement, $namespace, $engine->domain->fingerprint . Selecto::Components::QueryOptions->fingerprint($config));
    my $entry = $cache->fetch($key);
    if (ref($entry) eq 'HASH' && ref($entry->{result}) eq 'HASH'
        && eval { Selecto::BoundedQuery->validate_result($entry->{result}, $config->limits, $collections); 1 }) {
        $info->{hits}++;
        my $created = $entry->{created_at};
        $info->{created_at} = $created
            if defined($created) && (!defined($info->{created_at}) || $created < $info->{created_at});
        return $entry->{result};
    }
    my $raw = Selecto::BoundedQuery->execute($engine, $prepared, %bounds);
    _validate_result($raw, $config->limits);
    $info->{misses}++;
    $info->{created_at} //= time;  # the oldest part of the result decides its age
    $cache->store($key, {columns => $raw->{columns}, rows => $raw->{rows}});
    return $raw;
}

sub prepare ($self, $controller, $input = undef) {
    my $config = $self->config->for_request($controller);
    my $engine = $config->engine($controller, $input);
    $input //= $config->query_params_enabled($engine->domain)
        ? $self->input_from_controller($controller) : {};
    my $state = Selecto::Components::State->from_input($config, $engine->domain, $input);
    my $model = {
        config => $config,
        engine => $engine,
        domain => $engine->domain,
        input => $input,
        state => $state,
        result => undef,
        runtime_error => undef,
        canonical_url => $self->canonical_url($state, $engine->domain),
    };
    return $model unless $state->valid;
    local $engine->adapter->{_selecto_read_clock} = _read_clock($config, $engine, $state, $controller);
    my $built = Selecto::Components::QueryBuilder->build(
        $config, $engine->domain, $state, {paginate => 1},
    );
    $model->{prepared} = $built;
    $model->{statement} = $engine->assert_tenant_boundary(access => 'read')->compile($built->{query});
    return $model;
}

sub _elapsed_ms ($started) {
    return int((time - $started) * 1000 + 0.5);
}

# The rows a page's query matches: [$total, \%stats]. A count reused on this
# connection (reuse_count) is taken as it is; otherwise the count query runs,
# unless $options->{defer} leaves it for later ($total undef, stats deferred).
# Stats: statement, compile_ms, query_ms, cache_hit, deferred.
sub _matched_rows ($controller, $engine, $built, $prepared, $config, $options) {
    my $result_cache = $options->{result_cache};
    my $cache_namespace = $options->{cache_namespace};
    my %stats;
    my $count_query = defined($built->{count_selections})
        ? $prepared->{query}->count_query($built->{count_selections})
        : $prepared->{query}->count_query;
    my $compile_started = time;
    $stats{statement} = _count_statement($engine->assert_tenant_boundary(access => 'read')->compile($count_query));
    $stats{compile_ms} = _elapsed_ms($compile_started);
    my $count_key = defined($cache_namespace) ? __PACKAGE__->result_cache_key(
        $stats{statement}, $cache_namespace, $engine->domain->fingerprint . Selecto::Components::QueryOptions->fingerprint($config)) : undef;
    my $total = !$result_cache && defined($count_key) && _wants_cached_count($options->{input})
        ? _cached_count($controller, $count_key) : undef;
    if (defined $total) {
        @stats{qw(cache_hit query_ms)} = (1, 0);
        return ($total, \%stats);
    }
    if ($options->{defer}) {
        $stats{deferred} = 1;
        return (undef, \%stats);
    }
    my $cache_info = $options->{cache_info} // {hits => 0, misses => 0};
    my $phase = $options->{phase} // sub ($name, $code) { $code->() };
    my $started = time;
    my $hits_before = $cache_info->{hits};
    my $raw = $phase->(count => sub {
        _execute($engine, $stats{statement}, $result_cache, $cache_info, $cache_namespace, $config, max_rows => 1);
    });
    $stats{query_ms} = _elapsed_ms($started);
    _validate_result($raw, $config->limits);
    $total = _total_count($raw);
    _store_count($controller, $count_key, $total) if !$result_cache && defined($count_key);
    $stats{cache_hit} = $cache_info->{hits} > $hits_before ? 1 : 0;
    return ($total, \%stats);
}

# The count a Detail page deferred (Explorer model defer_count): its query,
# from the request as the page's canonical URL gives it, counted. Returns the
# model the count response renders: config, domain, state, and result
# {total_count, total_pages, total_known, count_ms}. Dies for a query the page
# could not have deferred.
sub count ($self, $controller, $read_engine = undef) {
    my $config = $self->config->for_request($controller);
    my $engine = $read_engine // $config->engine($controller);
    $config->limits($config->limits->intersect($engine->limits)) if $engine->can('limits');
    die "Counting later needs the query in the URL\n" unless $config->query_params_enabled($engine->domain);
    my $input = $self->input_from_controller($controller);
    my $state = Selecto::Components::State->from_input($config, $engine->domain, $input);
    die join('; ', @{$state->errors}) . "\n" unless $state->valid;
    if ($engine->adapter->can('_bounded_clock_scope_needed') && $engine->adapter->_bounded_clock_scope_needed) {
        return $engine->adapter->_guarded_read(
            Selecto::Statement->new(sql => 'SELECT 1', params => [], columns => [], adapter_name => $engine->adapter->name),
            sub { $self->count($controller, $engine) });
    }
    local $engine->adapter->{_selecto_read_clock} = _read_clock($config, $engine, $state, $controller);
    my $built = Selecto::Components::QueryBuilder->build(
        $config, $engine->domain, $state, {paginate => 1, rollup => _rollup_supported($engine), cube => _cube_supported($engine), grouping_sets => _grouping_sets_supported($engine)},
    );
    die "Only Detail pages are counted later\n" unless $built->{count_beyond_page};
    my $prepared = Selecto::BoundedQuery->prepare($engine, $built->{query}, limits => $config->limits);
    # (Query Debug: the count's own round trips, for the page's count box.)
    my $trips = $config->show_sql ? Selecto::Components::RoundTrips->start($engine->adapter) : undef;
    my ($total, $stats) = _matched_rows($controller, $engine, $built, $prepared, $config, {input => $input,
        ($trips ? (phase => sub ($name, $code) { $trips->during($name, $code) }) : ())});
    my $total_pages = int(($total + $state->limit - 1) / $state->limit);
    return {
        config => $config, domain => $engine->domain, state => $state,
        canonical_url => $self->canonical_url($state, $engine->domain),
        result => {
            total_count => $total, total_known => 1,
            total_pages => $total_pages < 1 ? 1 : $total_pages,
            count_ms => $stats->{query_ms},
            ($trips ? (round_trips => $trips->finish) : ()),
        },
    };
}

sub _wants_cached_count ($input) {
    return 0 unless ref($input) eq 'HASH';
    my $value = $input->{reuse_count};
    $value = $value->[0] if ref($value) eq 'ARRAY';
    return defined($value) && !ref($value) && "$value" eq '1' ? 1 : 0;
}

sub _cached_count ($controller, $key) {
    my $cache = $controller->stash('selecto_count_cache');
    return undef unless ref($cache) eq 'HASH';
    my $entry = $cache->{$key};
    return undef unless ref($entry) eq 'HASH';
    if (($entry->{expires_at} // 0) <= time) {
        delete $cache->{$key};
        return undef;
    }
    return $entry->{count};
}

sub _store_count ($controller, $key, $count) {
    my $cache = $controller->stash('selecto_count_cache');
    unless (ref($cache) eq 'HASH') {
        $cache = {};
        $controller->stash(selecto_count_cache => $cache);
    }
    my $now = time;
    delete @{$cache}{grep {
        ref($cache->{$_}) ne 'HASH' || ($cache->{$_}{expires_at} // 0) <= $now
    } keys %$cache};
    if (keys(%$cache) >= 32) {
        my ($oldest) = sort {
            ($cache->{$a}{created_at} // 0) <=> ($cache->{$b}{created_at} // 0)
        } keys %$cache;
        delete $cache->{$oldest} if defined $oldest;
    }
    $cache->{$key} = {
        count => $count,
        created_at => $now,
        expires_at => $now + 30,
    };
    return $count;
}

sub _prepare_nested_records ($built, $records) {
    my @columns = grep { $_->{nested} } @{$built->{columns} // []};
    return unless @columns;
    for my $record (@$records) {
        for my $column (@columns) {
            # Selecto::Engine and Selecto::BoundedQuery decode collections.
            my $value = $record->{$column->{key}};
            if (ref($value) eq 'ARRAY'
                && !grep { ref($_) ne 'HASH' } @$value) {
                $record->{$column->{key}} = $value;
            } else {
                $record->{$column->{key}} = [];
            }
        }
    }
}

# Aggregate subtotals use GROUP BY ROLLUP. Adapters without it (SQLite,
# MySQL and SQL Server in selecto-perl) get plainly grouped aggregates.
sub _rollup_supported ($engine) {
    return $engine->adapter->supports('rollup') ? 1 : 0;
}

sub _grouping_sets_supported ($engine) {
    return $engine->adapter->supports('grouping_sets') ? 1 : 0;
}

sub _cube_supported ($engine) {
    return $engine->adapter->supports('cube') ? 1 : 0;
}

sub _prepare_rollup_records ($built, $records) {
    return unless $built->{rollup};
    my $group_count = $built->{group_count};
    my $rollup_key = $built->{rollup_key};
    my $maximum_mask = (1 << $group_count) - 1;
    for my $record (@$records) {
        my $mask = $record->{$rollup_key};
        die "aggregate rollup returned invalid grouping metadata\n"
            unless defined($mask) && !ref($mask) && "$mask" =~ /\A\d+\z/
                && $mask <= $maximum_mask && ($built->{cube} || (($mask & ($mask + 1)) == 0));
        my $rolled_up = 0;
        my $remaining = 0 + $mask;
        while ($remaining) {
            $rolled_up += $remaining & 1;
            $remaining >>= 1;
        }
        $record->{__selecto_rollup_level} = $group_count - $rolled_up;
        # In a cube a row may keep a later dimension and drop an earlier one,
        # so its level alone does not say which dimensions it has.
        $record->{__selecto_grouping_mask} = 0 + $mask if $built->{cube};
    }
}

sub _prepend_continued_rollup_records ($built, $records) {
    return 0 unless $built->{rollup} && ref($records) eq 'ARRAY' && @$records;
    my $first = $records->[0];
    my $level = $first->{__selecto_rollup_level};
    return 0 unless defined($level) && !ref($level) && "$level" =~ /\A\d+\z/
        && $level > 1;

    my @groups = grep { !$_->{measure} } @{$built->{columns} // []};
    my @measures = grep { $_->{measure} } @{$built->{columns} // []};
    my $group_count = scalar(@groups);
    return 0 if !$group_count || $level > $group_count;

    my @continued;
    for my $parent_level (1 .. $level - 1) {
        my %record = (
            __selecto_rollup_level => $parent_level,
            __selecto_rollup_continued => 1,
        );
        for my $group_index (0 .. $parent_level - 1) {
            my $group = $groups[$group_index];
            for my $key (grep { defined && length } $group->{key}, $group->{drilldown_key}) {
                $record{$key} = $first->{$key} if exists $first->{$key};
            }
        }
        $record{$_->{key}} = undef for @measures;
        if (defined(my $rollup_key = $built->{rollup_key})) {
            $record{$rollup_key} = (1 << ($group_count - $parent_level)) - 1;
        }
        push @continued, \%record;
    }
    unshift @$records, @continued;
    return scalar(@continued);
}

# A summary drilldown opens the rows its measures counted: when the summary
# reads a single to-many association, the detail view is retargeted to it.
sub _drilldown_grain ($config, $domain, $state) {
    return undef if $state->view eq 'detail';
    my $path = Selecto::Components::State->aggregate_grain($config, $domain, $state);
    return undef unless defined $path;
    return {path => $path} if ($state->retarget // '') eq $path;
    return {path => $path, fields => $config->resolved_default_fields($domain, $path)};
}

sub _drilldowns ($state, $built, $records, $grain = undef) {
    return [] if $state->view eq 'detail';
    my @groups = grep { !$_->{measure} } @{$built->{columns}};
    my @drilldowns;
    for my $record (@$records) {
        my $available_levels = $built->{rollup}
            ? $record->{__selecto_rollup_level} : scalar(@groups);
        # A cube row that drops an earlier dimension has no prefix to drill
        # into; the grid builds the drilldowns of its totals itself.
        my $mask = $record->{__selecto_grouping_mask} // 0;
        $available_levels = 0 if $mask & ($mask + 1);
        my @row_drilldowns;
        for my $group_index (0 .. $available_levels - 1) {
            push @row_drilldowns, _drilldown_for_group_indexes(
                $state, \@groups, $record, [0 .. $group_index], $grain,
            );
        }
        push @drilldowns, \@row_drilldowns;
    }
    return \@drilldowns;
}

sub _drilldown_for_group_indexes ($state, $groups, $record, $indexes, $grain = undef) {
    # A grouping predicate narrows the existing query; it does not replace
    # filters already applied to that field.  This is especially important for
    # temporal groups: a clicked weekday must remain inside the selected date
    # range rather than matching that weekday across all history.
    my @filters = map { { %$_ } } @{$state->filters};
    for my $group_index (@$indexes) {
        my $group = $groups->[$group_index];
        next unless $group;
        my $value_key = $group->{drilldown_key} // $group->{key};
        my $value = $record->{$value_key};
        push @filters, {
            field => $group->{drilldown_field} // $group->{field},
            op => defined($value) ? 'eq' : 'is_null',
            value => defined($value) ? "$value" : '',
            value_end => '',
            grouped => exists($group->{drilldown_grouped})
                ? $group->{drilldown_grouped}
                : (length($group->{format} // '')
                    && ($group->{format} // '') ne 'default' ? 1 : 0),
            promoted => 1,
        };
    }
    push @filters, @{_group_filter_inputs($state, $groups, \@filters)};
    my $drilldown = Selecto::Components::State->new(
        %{$state->as_hash},
        view => 'detail',
        limit => undef,   # Detail's own page size, not the summary's
        # Aggregate measure aliases cannot order the underlying Detail rows.
        orders => [grep { $_->{field} !~ /\Ameasure:/ } @{$state->orders // []}],
        filters => \@filters,
        page => 1,
        errors => [],
        ($grain ? (
            rows_of => $grain->{path},
            retarget => $grain->{path},
            retarget_auto => 0,
            # The root grain's columns and sort do not exist at the target.
            ($grain->{fields} ? (
                fields => [@{$grain->{fields}}],
                field_configs => {map { $_ => {alias => '', format => ''} } @{$grain->{fields}}},
                field_config_list => [map { {alias => '', format => ''} } @{$grain->{fields}}],
                orders => [],
            ) : ()),
        ) : ()),
    );
    return $drilldown->query_pairs;
}

sub _graph_axis_drilldowns ($state, $built, $records, $grain = undef) {
    return [] unless $state->view eq 'graph'
        && length($state->graph_series_group // '');
    my @groups = grep { !$_->{measure} } @{$built->{columns}};
    my @indexes = grep {
        ($groups[$_]{field} // '') ne $state->graph_series_group
    } 0 .. $#groups;
    return [] unless @indexes;
    return [map {
        _drilldown_for_group_indexes($state, \@groups, $_, \@indexes, $grain)
    } @$records];
}

# The aggregate grid: one group across, the others down, and every measure in
# each cell. $built->{grid} says which group is the columns; totals come from
# the query's own grouping sets, never from adding cells.
sub _aggregate_grid_data ($state, $built, $records, $drilldowns, $maximum_cells = undef, $maximum_columns = undef) {
    return undef unless $built->{aggregate_grid};
    my @groups = grep { !$_->{measure} } @{$built->{columns} // []};
    my @measures = grep { $_->{measure} } @{$built->{columns} // []};
    return undef unless @groups >= 2 && @measures >= 1;
    my $plan = $built->{grid} // {column => 1, rows => [0], totals => $built->{cube} ? 1 : 0};
    my $column_index = $plan->{column};
    my @row_indexes = @{$plan->{rows}};
    return undef unless @row_indexes && @row_indexes + 1 == @groups;
    # The original shape keeps its original rules and rendering.
    my $pivot = @row_indexes > 1 || @measures > 1 ? 1 : 0;
    my $totals = $plan->{totals} && $built->{cube} ? 1 : 0;
    # The Total row may stand without the Total columns.
    my $total_columns = $totals && ($plan->{total_columns} // 1) ? 1 : 0;

    # Grouping mask bits follow the groups, first group highest; a set bit
    # means the row leaves that group out.
    my $bit = sub ($index) { 1 << ($#groups - $index) };
    my $column_bit = $bit->($column_index);
    my $row_bits = 0;
    $row_bits |= $bit->($_) for @row_indexes;

    my $key_of = sub ($record, @indexes) {
        encode_json([map {
            my $value = $record->{$groups[$_]{drilldown_key} // $groups[$_]{key}};
            [defined($value) ? 1 : 0, defined($value) ? "$value" : '']
        } @indexes]);
    };
    my $measured = sub ($record) { +{map { ($_->{key} => $record->{$_->{key}}) } @measures} };

    my (@rows, @columns);
    my (%seen_row, %seen_column, %cells);
    my (%row_totals, %column_totals, $grand_total);
    my %maximum_positive;
    for my $record_index (0 .. $#$records) {
        my $record = $records->[$record_index];
        next if $record->{__selecto_rollup_continued};
        my $mask = $record->{__selecto_grouping_mask};
        my $detail = $built->{cube} ? defined($mask) && $mask == 0
            : !$built->{rollup} || ($record->{__selecto_rollup_level} // -1) == @groups;
        if (!$detail) {
            next unless $totals && defined $mask;
            my $values = $measured->($record);
            my $total = {value => $values->{$measures[0]{key}}, values => $values};
            if ($mask == $row_bits) { $column_totals{$key_of->($record, $column_index)} = $total }
            elsif (!$total_columns) { }
            elsif ($mask == $column_bit) { $row_totals{$key_of->($record, @row_indexes)} = $total }
            elsif ($mask == ($row_bits | $column_bit)) { $grand_total = $total }
            next;
        }

        my $row_key = $key_of->($record, @row_indexes);
        my $column_key = $key_of->($record, $column_index);
        unless ($seen_row{$row_key}++) {
            my @parts = map {
                my $group = $groups[$_];
                {
                    value => $record->{$group->{key}},
                    (defined($group->{sort_key}) ? (sort_value => $record->{$group->{sort_key}}) : ()),
                    selection_value => $record->{$group->{drilldown_key} // $group->{key}},
                }
            } @row_indexes;
            push @rows, {
                key => $row_key,
                parts => \@parts,
                # The first row group, as the original single-row-group grid reads it.
                value => $parts[0]{value},
                (exists($parts[0]{sort_value}) ? (sort_value => $parts[0]{sort_value}) : ()),
                selection_value => $parts[0]{selection_value},
                selection_values => [map { $_->{selection_value} } @parts],
                drilldown => _drilldown_for_group_indexes(
                    $state, \@groups, $record, [@row_indexes],
                ),
            };
        }
        unless ($seen_column{$column_key}++) {
            my $group = $groups[$column_index];
            push @columns, {
                key => $column_key,
                value => $record->{$group->{key}},
                (defined($group->{sort_key})
                    ? (sort_value => $record->{$group->{sort_key}}) : ()),
                selection_value => $record->{$group->{drilldown_key} // $group->{key}},
                drilldown => _drilldown_for_group_indexes(
                    $state, \@groups, $record, [$column_index],
                ),
            };
        }
        my $values = $measured->($record);
        $cells{$row_key}{$column_key} = {
            value => $values->{$measures[0]{key}},
            values => $values,
            drilldown => $drilldowns->[$record_index][-1],
            # One value per group, in group order.
            selection_values => [map {
                my $value_key = $_->{drilldown_key} // $_->{key};
                $record->{$value_key}
            } @groups],
        };
        for my $measure (@measures) {
            my $value = $values->{$measure->{key}};
            next unless defined($value) && !ref($value) && looks_like_number($value) && $value > 0;
            $maximum_positive{$measure->{key}} = 0 + $value
                if !defined($maximum_positive{$measure->{key}}) || $value > $maximum_positive{$measure->{key}};
        }
    }

    if ($plan->{explicit}) {
        my $group = $groups[$column_index];
        for my $entry (_pivot_layout($group)) {
            my ($label, $selection) = @{$entry}{qw(value selection_value)};
            my $record = {$group->{key} => $label, ($group->{drilldown_key} // $group->{key}) => $selection};
            my $key = $key_of->($record, $column_index);
            next if $seen_column{$key}++;
            push @columns, {
                key => $key, value => $label, selection_value => $selection,
                drilldown => _drilldown_for_group_indexes($state, \@groups, $record, [$column_index]),
            };
        }
    }
    my @row_orders = map { _grid_entry_order($groups[$_]) } @row_indexes;
    @rows = sort {
        my $order = 0;
        for my $part (0 .. $#row_orders) {
            $order = $row_orders[$part]->($a->{parts}[$part], $b->{parts}[$part]) and last;
        }
        $order;
    } @rows;
    @columns = @{_sort_grid_entries(\@columns, $groups[$column_index])};
    return {limit_exceeded => 1, limit => {kind => 'columns', limit => $maximum_columns}}
        if ($pivot || $plan->{explicit}) && defined($maximum_columns) && @columns > $maximum_columns;
    if ($pivot) {
        # Everything the table renders: each measure in each cell, with totals.
        my $rendered = (@rows + $totals) * (@columns + $total_columns) * @measures;
        return {limit_exceeded => 1, limit => {kind => 'cells', limit => $maximum_cells}}
            if defined($maximum_cells) && $rendered > $maximum_cells;
    } else {
        return {limit_exceeded => 1}
            if defined($maximum_cells) && @rows * @columns > $maximum_cells;
    }
    return {
        pivot => $pivot,
        row_axes => [@groups[@row_indexes]],
        row_indexes => \@row_indexes,
        row_axis => $groups[$row_indexes[0]],
        column_axis => $groups[$column_index],
        column_index => $column_index,
        measures => \@measures,
        measure => $measures[0],
        rows => \@rows,
        columns => \@columns,
        cells => \%cells,
        maximum_positive => $maximum_positive{$measures[0]{key}},
        maximum_positive_by_measure => \%maximum_positive,
        ($totals ? (totals => {
            rows => \%row_totals, columns => \%column_totals, grand => $grand_total,
        }) : ()),
        total_columns => $total_columns,
        selection_pairs => _grid_selection_pairs($state),
    };
}

# The cells of a summary pivot for one page. The page's rows come from the
# ordinary summary query of the row groups, so their order, rollup rows and
# paging are the summary table's own, and their measures are each row's total
# across the columns. Here: one grouped query for the column values (which is
# also the Total row's cells, over the whole result), and one for each rollup
# level the page shows, restricted to that page's rows. Every page therefore
# has the same columns, and totals never depend on the page.
sub _summary_pivot ($config, $engine, $state, $built, $records, $run) {
    my $plan = $built->{pivot};
    my @groups = grep { !$_->{measure} && !$_->{action_id} } @{$built->{columns} // []};
    my @measures = grep { $_->{measure} } @{$built->{columns} // []};
    my $records_of = sub ($raw) {
        my $records = [map { my %record; @record{@{$raw->{columns}}} = @$_; \%record } @{$raw->{rows}}];
        return $records;
    };
    my $key_of = sub ($record, $columns) {
        encode_json([map {
            my $value = $record->{$_->{drilldown_key} // $_->{key}};
            [defined($value) ? 1 : 0, defined($value) ? "$value" : '']
        } @$columns]);
    };
    my $measured = sub ($record, $from) {
        +{map { ($measures[$_]{key} => $record->{$from->[$_]{key}}) } 0 .. $#measures}
    };

    # Level 0: every column value, with the whole result's measures.
    my $top = Selecto::Components::QueryBuilder->pivot_cells($config, $engine->domain, $state, 0);
    my ($column_axis) = grep { !$_->{measure} } @{$top->{columns}};
    my @top_measures = grep { $_->{measure} } @{$top->{columns}};
    my (@columns, %cells);
    my $top_records = $records_of->($run->($top->{query}));
    _prepare_pivot_records($top, $top_records);
    for my $record (@$top_records) {
        my $key = $key_of->($record, [$column_axis]);
        push @columns, {
            key => $key,
            value => $record->{$column_axis->{key}},
            (defined($column_axis->{sort_key}) ? (sort_value => $record->{$column_axis->{sort_key}}) : ()),
            selection_value => $record->{$column_axis->{drilldown_key} // $column_axis->{key}},
        };
        $cells{0}{'[]'}{$key} = $measured->($record, \@top_measures);
    }
    for my $entry (_pivot_layout($column_axis)) {
        my ($label, $selection) = @{$entry}{qw(value selection_value)};
        my $key = $key_of->({$column_axis->{key} => $label, ($column_axis->{drilldown_key} // $column_axis->{key}) => $selection}, [$column_axis]);
        next if $cells{0}{'[]'}{$key};
        push @columns, {key => $key, value => $label, selection_value => $selection};
        $cells{0}{'[]'}{$key} = undef;
    }
    delete $cells{0}{'[]'}{$_} for grep { !defined $cells{0}{'[]'}{$_} } keys %{$cells{0}{'[]'}};
    @columns = @{_sort_grid_entries(\@columns, $column_axis)};
    return {limit => {kind => 'columns', limit => $config->max_grid_columns}}
        if @columns > $config->max_grid_columns;
    my @shown = grep { !$_->{__selecto_rollup_continued} } @$records;
    my $totals = ($plan->{totals} // 1) ? 1 : 0;
    my $rendered = @shown * (@columns + $totals) * @measures;
    return {limit => {kind => 'cells', limit => $config->max_grid_result_cells}}
        if $rendered > $config->max_grid_result_cells;

    # The page's rows by rollup level; a plain (no rollup) summary has one level.
    my %by_level;
    for my $record (@shown) {
        my $level = $built->{rollup} ? $record->{__selecto_rollup_level} : scalar(@groups);
        next unless $level;
        $by_level{$level}{$key_of->($record, [@groups[0 .. $level - 1]])} //= [map {
            {field => $_->{drilldown_field} // $_->{field},
                value => $record->{$_->{drilldown_key} // $_->{key}},
                grouped => exists($_->{drilldown_grouped}) ? $_->{drilldown_grouped}
                    : (length($_->{format} // '') && ($_->{format} // '') ne 'default' ? 1 : 0)}
        } @groups[0 .. $level - 1]];
    }
    for my $level (sort { $a <=> $b } keys %by_level) {
        my $part = Selecto::Components::QueryBuilder->pivot_cells(
            $config, $engine->domain, $state, $level, [values %{$by_level{$level}}],
        );
        my @part_groups = grep { !$_->{measure} } @{$part->{columns}};
        my $part_column = pop @part_groups;
        my @part_measures = grep { $_->{measure} } @{$part->{columns}};
        my $part_records = $records_of->($run->($part->{query}));
        _prepare_pivot_records($part, $part_records);
        for my $record (@$part_records) {
            $cells{$level}{$key_of->($record, \@part_groups)}{$key_of->($record, [$part_column])}
                = $measured->($record, \@part_measures);
        }
    }
    return {
        column_axis => $column_axis,
        column_index => $plan->{column_index},
        row_indexes => $plan->{row_indexes},
        columns => \@columns,
        measures => \@measures,
        totals => $totals,
        # The cells of one page row: {column key => {measure key => value}}.
        cells_for => sub ($record) {
            return {} if $record->{__selecto_rollup_continued};
            my $level = $built->{rollup} ? $record->{__selecto_rollup_level} : scalar(@groups);
            return $cells{$level}{$key_of->($record, [@groups[0 .. $level - 1]])} // {};
        },
        selection_pairs => _grid_selection_pairs($state),
    };
}

# A group that leaves out rows with no value does so in the summary. The
# Detail view a summary row opens has no groups, so it gets the same
# condition as an ordinary filter, unless the row already fixes that field.
sub _group_filter_inputs ($state, $groups, $filters) {
    my %key_field = map { ($_->{field} => $_->{drilldown_field} // $_->{field}) } @{$groups // []};
    my %fixed = map { ($_->{field} => 1) } grep { ($_->{op} // '') =~ /\A(?:eq|not_null)\z/ && !$_->{grouped} } @$filters;
    # A row that already names its bucket is inside the ranges.
    my %bucket_fixed = map { (($_->{grouped} eq '1' ? $_->{field} : $_->{grouped}) => 1) } grep { ($_->{op} // '') eq 'eq' && $_->{grouped} } @$filters;
    return [map {
        my $field = $key_field{$_->{from_group}} // $_->{field};
        $_->{grouped}
            ? ($bucket_fixed{$_->{from_group}} ? ()
                : {field => $_->{field}, op => 'ne', value => $_->{value}, value_end => '', grouped => $_->{grouped}})
            : $fixed{$field} ? () : {field => $field, op => 'not_null', value => '', value_end => '', grouped => 0}
    } @{$state->group_filters}];
}

# The labels of a group bucketed by ranges, in the order the ranges were
# given. A pivot shows each as a column whether or not any row falls in it:
# the ranges are the report's layout.

# Resolve the global column list before any rows query or page limit. The
# same list governs every rollup level, grid, export and Detail drilldown.
sub _resolve_top_columns ($config, $engine, $state) {
    return unless $state->pivot_column_top && !@{$state->pivot_column_values // []};
    my $field = $state->pivot_column // return;
    my $ranking = Selecto::Components::State->new(%{$state->as_hash},
        orders => [{field => 'measure:' . $state->pivot_column_top_measure, direction => 'desc'}]);
    my $top = Selecto::Components::QueryBuilder->pivot_cells($config, $engine->domain, $ranking, 0);
    my ($axis) = grep { !$_->{measure} } @{$top->{columns}};
    my $raw = Selecto::BoundedQuery->all($engine, $top->{query}->limit($state->pivot_column_top), limits => $config->limits);
    my %index; @index{@{$raw->{columns}}} = 0 .. $#{$raw->{columns}};
    my @rows = @{$raw->{rows}};
    if (($state->pivot_column_top_order // 'rank') eq 'natural') {
        my $order = _grid_entry_order($axis);
        my $entry = sub ($row) { +{
            value => $row->[$index{$axis->{key}}],
            selection_value => $row->[$index{$axis->{drilldown_key} // $axis->{key}}],
            (defined($axis->{sort_key}) ? (sort_value => $row->[$index{$axis->{sort_key}}]) : ()),
        } };
        # Sort only the already chosen rows; the measure and tie breakers
        # still decide membership before this comparison is applied.
        @rows = sort { $order->($entry->($a), $entry->($b)) } @rows;
    }
    my @values = map { $_->[$index{$axis->{drilldown_key} // $axis->{key}}] } @rows;
    my %used = map { defined($_) ? ("$_" => 1) : () } @values;
    my $missing = '__selecto_pivot_missing__'; $missing .= '_' while $used{$missing};
    my $other = '__selecto_pivot_other__'; $other .= '_' while $used{$other};
    my $gc = $state->group_configs->{$field};
    my $source = $state->group_field($field);
    for my $i (0 .. $#values) {
        if (!defined($values[$i])) {
            $values[$i] = $missing;
            $gc->{pivot_null_value} = $missing;
            $state->pivot_column_value_null($i);
        }
    }
    # An empty source has no ranked column values.
    return unless @values;
    my $dimension = $config->field_map($engine->domain, $state->retarget)->{$source}{dimension};
    @{$gc}{qw(pivot_values pivot_other pivot_other_value pivot_key_field)} =
        (\@values, $state->pivot_column_other ? 1 : 0, $other, $dimension ? $dimension->{key_field} : $source);
    $gc->{pivot_ranked} = ($state->pivot_column_top_order // 'rank') eq 'rank' ? 1 : 0;
    # Detail must keep the global list rather than rerank its narrower rows.
    $state->{_pivot_resolved_values} = [@values];
}

# A formatted Top N selects group labels, whereas the chosen-value CASE
# compares source keys. Resolve that finite mapping through a bounded core
# query. It does not rank and is independent of the Detail drilldown's rows;
# engine predicates still govern the source. Unformatted groups need no lookup.
sub _resolve_formatted_pivot_values ($config, $engine, $state) {
    my $field = $state->pivot_column // return;
    my $gc = $state->group_configs->{$field} // return;
    my $source = $state->group_field($field);
    return unless @{$gc->{pivot_values} // []}
        && length($gc->{format} // '') && $gc->{format} ne 'default';
    my %original = %$gc;
    delete $original{pivot_values};
    my $type = $config->field_map($engine->domain, $state->retarget)->{$source}{type};
    my $group = Selecto::Components::QueryBuilder::_group_expression({field => $source, type => $type}, \%original);
    my @values = grep { !defined($gc->{pivot_null_value}) || $_ ne $gc->{pivot_null_value} } @{$gc->{pivot_values}};
    my @conditions = ((@values ? (Selecto::Expression->in($group, \@values)) : ()),
        (defined($gc->{pivot_null_value}) ? (Selecto::Expression->is_null($group)) : ()));
    my $query = Selecto::Query->new->select(Selecto::Expression->field($source)->as('source_value'), $group->as('group_value'))
        ->group_by([$source, $group])->where(Selecto::Expression->any(\@conditions));
    $query = $query->as_of($state->as_of) if defined $state->as_of;
    my $raw = Selecto::BoundedQuery->all($engine, $query, limits => $config->limits);
    my %matches;
    for my $row (@{$raw->{rows}}) {
        my $label = $row->[1] // $gc->{pivot_null_value};
        push @{$matches{$label}}, $row->[0];
    }
    $gc->{pivot_value_matches} = \%matches;
}

# Values are always keys; never infer identity from a display label. A key no
# row in scope uses has a label only if the host lists its dimension whole.
sub _resolve_pivot_labels ($config, $engine, $state) {
    my $field = $state->pivot_column // return;
    my $gc = $state->group_configs->{$field} // return;
    my $source = $state->group_field($field);
    return unless @{$gc->{pivot_values} // []};
    my %labels = map { ("$_" => "$_") } @{$gc->{pivot_values}};
    my $dimension = $config->field_map($engine->domain, $state->retarget)->{$source}{dimension};
    if ($dimension) {
        my @keys = grep { !defined($gc->{pivot_null_value}) || $_ ne $gc->{pivot_null_value} } @{$gc->{pivot_values}};
        my $rows = @keys ? Selecto::Components::PivotValues->dimension_rows($engine, $dimension, as_of => $state->as_of, values => \@keys, limit => scalar(@keys),
            whole_table => $config->lists_dimension_whole($dimension->{association})) : [];
        %labels = ();
        $labels{"$_->[0]"} = $_->[1] for @$rows;
    } else {
        my $catalog = $config->filter_map($engine->domain, $state->retarget)->{$source} // {};
        $labels{"$_->{value}"} = $_->{label} for @{$catalog->{filter_choices} // []};
    }
    my $type = $config->field_map($engine->domain, $state->retarget)->{$source}{type};
    if (!$dimension && $config->boolean_type($type)) {
        # Boolean presentation belongs to the column, not the chosen-key map.
        # Keep it raw here so a host label is never formatted twice.
        $labels{$_} = "$_" for @{$gc->{pivot_values}};
    }
    $labels{$gc->{pivot_null_value}} = '[NULL]' if defined($gc->{pivot_null_value});
    $gc->{pivot_labels} = \%labels;
}

sub _prepare_pivot_records ($built, $records) {
    for my $column (grep { $_->{pivot_values} } @{$built->{columns}}) {
        for my $record (@$records) {
            my $value = $record->{$column->{drilldown_key} // $column->{key}};
            next unless defined $value;
            $record->{$column->{key}} = $value eq $column->{pivot_other_value} ? 'Other'
                : $column->{pivot_labels}{$value} // $record->{$column->{key}};
        }
    }
}

sub _pivot_layout ($axis) {
    return map { {value => $_, selection_value => $_} } _bucket_labels($axis)
        unless $axis->{pivot_values};
    return Selecto::Components::PivotValues->layout($axis);
}

sub _bucket_labels ($axis) {
    my $rank = $axis->{bucket_order};
    return () unless ref($rank) eq 'HASH';
    return sort { $rank->{$a} <=> $rank->{$b} } keys %$rank;
}

sub _grid_selection_pairs ($state) {
    my @kept = map { { %$_ } } grep { !defined($_->{clause}) } @{$state->filters};
    my $detail = Selecto::Components::State->new(
        %{$state->as_hash},
        view => 'detail',
        limit => undef,   # Detail's own page size, not the summary's
        aggregate_grid => 0,
        aggregate_grid_colorize => 0,
        filters => [@kept, @{_group_filter_inputs($state, undef, \@kept)}],
        page => 1,
        errors => [],
    );
    return $detail->query_pairs;
}

sub _grid_value_key ($value) {
    return encode_json([defined($value) ? 1 : 0, defined($value) ? "$value" : '']);
}

sub _sort_grid_entries ($entries, $column) {
    my $order = _grid_entry_order($column);
    return [sort { $order->($a, $b) } @$entries];
}

# How two entries of one grid axis compare: by the group's own sort key when
# it has one (bucket ranges in the order they were given), by number or time
# where the format says so, otherwise as text. A missing value goes last.
sub _grid_entry_order ($column) {
    return Selecto::Components::PivotValues->entry_order($column)
        if $column->{pivot_values} || $column->{value_order};
    if ($column->{boolean_labels}) {
        return sub ($left, $right) {
            !defined($left->{value}) <=> !defined($right->{value})
                || (defined($left->{value}) && defined($right->{value})
                    ? ((Selecto::Components::GroupValue->boolean_key($left->{value}) // '') eq 'true')
                        <=> ((Selecto::Components::GroupValue->boolean_key($right->{value}) // '') eq 'true') : 0)
        };
    }
    my $format = $column->{format} // '';
    my $type = $column->{source_type} // $column->{type} // '';
    my $has_sort_key = defined($column->{sort_key}) ? 1 : 0;
    my $numeric = $format =~ /\A(?:epoch_seconds|epoch_milliseconds|year|month_of_year|day_of_month|day_of_week_num|day_of_year|hour)\z/;
    my $lexical = $format =~ /\A(?:iso8601|rfc3339_millis|day|time|day_hour|week|iso_week|iso_week_date|month|quarter)\z/
        || ((!length($format) || $format eq 'default') && $type =~ /(?:date|time)/i);
    my $timezone = $format eq 'timezone_offset' ? 1 : 0;
    # Plain values sort too: a column axis is collected across rows, so its
    # encounter order is not the query's order.
    my $plain = !($has_sort_key || $numeric || $lexical || $timezone);
    # PostgreSQL money arrives formatted for its locale (such as $1,234.00),
    # not as a number, so it sorts as text like any other plain value.
    $numeric ||= $plain && $type =~ /\A(?:integer|bigint|smallint|numeric|decimal|float|double|real)/i;
    if (my $buckets = $column->{bucket_order}) {
        # Buckets keep the order their ranges were given in; a label outside
        # them (such as Other) follows, and a missing value is last.
        my $rank = ref($buckets) eq 'HASH'
            ? sub ($value) { $buckets->{$value} // 9**9**9 }
            : sub ($value) { "$value" =~ /\A\s*(-?\d+(?:\.\d+)?)/ ? 0 + $1 : 9**9**9 };
        return sub ($left, $right) {
            !defined($left->{value}) <=> !defined($right->{value})
                || (defined($left->{value})
                    ? $rank->($left->{value}) <=> $rank->($right->{value})
                        || _compare_grid_entry_text($left->{value}, $right->{value})
                    : 0)
        };
    }
    return sub ($left, $right) {
        !defined($left->{value}) <=> !defined($right->{value})
            || ($plain && !$numeric
                ? _compare_grid_entry_text($left->{value}, $right->{value})
                : _compare_grid_entry_values(
                    $left, $right, $has_sort_key, $numeric, $timezone,
                ))
    };
}

sub _compare_grid_entry_text ($left, $right) {
    return 0 unless defined($left) && defined($right);
    # Empty text goes last, beside missing values.
    return !length("$left") <=> !length("$right")
        || fc("$left") cmp fc("$right") || "$left" cmp "$right";
}

sub _compare_grid_entry_values ($left, $right, $has_sort_key, $numeric, $timezone) {
    my $left_value = $has_sort_key ? $left->{sort_value} : $left->{value};
    my $right_value = $has_sort_key ? $right->{sort_value} : $right->{value};
    my $defined_order = !defined($left_value) <=> !defined($right_value);
    return $defined_order if $defined_order;
    return 0 unless defined($left_value) && defined($right_value);
    if (($has_sort_key || $numeric)
        && looks_like_number($left_value) && looks_like_number($right_value)) {
        return $left_value <=> $right_value;
    }
    if ($timezone) {
        my $left_offset = _timezone_offset_minutes($left_value);
        my $right_offset = _timezone_offset_minutes($right_value);
        return $left_offset <=> $right_offset
            if defined($left_offset) && defined($right_offset);
    }
    return "$left_value" cmp "$right_value";
}

sub _timezone_offset_minutes ($value) {
    return undef unless defined($value) && !ref($value)
        && "$value" =~ /\A([+-])(\d{2}):(\d{2})\z/;
    my $minutes = ($2 * 60) + $3;
    return $1 eq '-' ? -$minutes : $minutes;
}

# derive: a count wrapped around a compiled statement stays generated, so it keeps its
# relations, and with them its pin and guards.
sub _count_statement ($source) {
    return $source->derive(
        sql => 'SELECT COUNT(*) AS selecto_total_count FROM (' . $source->sql .
            ') AS selecto_count_source',
        columns => ['selecto_total_count'],
    );
}

sub _total_count ($raw) {
    die "count query returned an invalid result\n"
        unless @{$raw->{columns}} == 1 && @{$raw->{rows}} == 1
            && @{$raw->{rows}[0]} == 1;
    my $value = $raw->{rows}[0][0];
    die "count query returned an invalid total\n"
        unless defined($value) && !ref($value) && "$value" =~ /\A\d+\z/;
    return 0 + $value;
}

sub canonical_url ($self, $state, $domain = undef) {
    return $self->config->path
        if $domain && !$self->config->query_params_enabled($domain);
    my $url = Mojo::URL->new($self->config->path);
    $url->query($state->query_pairs);
    return $url->to_string;
}

# Applies the host's row ceiling before transfer admission.
sub _cap_export ($config, $built) {
    my $max = $config->export_row_limit or return;
    my $query = $built->{query};
    my $current = $query->limit_value;
    $built->{query} = $query->limit($max) if !defined($current) || $current > $max;
    return;
}

sub stream_export ($self, $controller, $format) {
    return undef unless $format eq 'csv' || $format eq 'tsv' || $format eq 'json';
    my $config = $self->config->for_request($controller);
    my $engine = $config->engine($controller);
    return undef unless $config->query_params_enabled($engine->domain);
    die "Adapter does not support bounded streaming exports\n" unless $engine->adapter->supports('stream')
        && $engine->adapter->can('stream_query');
    my $input = $self->input_from_controller($controller);
    my $state = Selecto::Components::State->from_input(
        $config, $engine->domain, $input,
    );
    die join('; ', @{$state->errors}) . "\n" unless $state->valid;
    my $budget = Selecto::Components::ExportBudget->new($config, $engine, $controller);
    local $engine->adapter->{_selecto_read_clock} = _read_clock($config, $engine, $state, $controller);
    my $built = Selecto::Components::QueryBuilder->build(
        $config, $engine->domain, $state,
        {paginate => 0, rollup => _rollup_supported($engine), cube => _cube_supported($engine), grouping_sets => _grouping_sets_supported($engine)},
    );
    # Grids need the bounded matrix transformation; their fallback export is
    # deliberately capped by max_grid_result_cells.
    die "Aggregate grid exports require a bounded job\n" if $built->{aggregate_grid};
    die "Pivot exports require a bounded job\n" if $built->{pivot};
    _cap_export($config, $built);
    my $note = $self->_results_note($controller, {
        config => $config, engine => $engine, domain => $engine->domain, state => $state,
        input => $input, result => $built,
    });
    my $stream = Selecto::Components::ExportStream->new($engine, $built->{query}, $config);
    $budget->on_cancel(sub { eval { $stream->close } });
    $controller->on(finish => sub { eval { $stream->close }; eval { $budget->close } }) if $controller->can('on');
    my @result_columns = @{$stream->columns};
    my @columns = grep { !$_->{action_id} } @{$built->{columns}};
    my @headers = _unique_headers(map { $_->{label} } @columns);
    my $delimiter = $format eq 'csv' ? ',' : "\t";
    my $started = 0;
    my $finished = 0;
    my $closed = 0;
    my $first_json_row = 1;
    my $row_count = 0;
    my $next_record = sub {
        $budget->check;
        my $row = $stream->next;
        return undef unless $row;
        $budget->row($row);
        my %record;
        @record{@result_columns} = @$row;
        my @record = (\%record);
        _prepare_nested_records($built, \@record);
        _prepare_rollup_records($built, \@record);
        $row_count++;
        return \%record;
    };
    my $next_chunk = sub {
        return undef if $finished;
        my $chunk = '';
        unless ($started) {
            $started = 1;
            if ($format eq 'json') {
                $chunk = '{"scope":"all","row_limit":' . $config->export_row_limit . ',"page":1,"total_pages":1,"columns":' .
                    to_json(\@headers) . (defined($note) ? ',"meta":' . to_json({results_note => $note}) : '') . ',"rows":[';
            } else {
                $chunk = join($delimiter, map { _delimited_cell($_) } @headers) . "\r\n";
            }
        }
        my $batch_count = 0;
        while ($batch_count < 1) {
            my $record = $next_record->();
            unless ($record) {
                $finished = 1;
                $chunk .= $format eq 'json'
                    ? '],"row_count":' . $row_count . ',"total_count":' . $row_count . "}\n"
                    : '';
                last;
            }
            if ($format eq 'json') {
                my %row = map {
                    my $index = $_;
                    $headers[$index] => _json_value($record->{$columns[$index]{key}})
                } 0 .. $#columns;
                $chunk .= ',' unless $first_json_row;
                $chunk .= to_json(\%row);
                $first_json_row = 0;
            } else {
                $chunk .= join($delimiter, map {
                    _delimited_cell(Selecto::Components::GroupValue->display($_, $record->{$_->{key}}))
                } @columns) . "\r\n";
            }
            $batch_count++;
        }
        $budget->output($chunk);
        return length($chunk) ? $chunk : undef;
    };
    return {
        config => $config, budget => $budget,
        next_chunk => $next_chunk,
        close => sub {
            return if $closed++;
            my $error;
            eval { $stream->close; 1 } or $error = $@;
            $budget->close;
            die $error if $error;
        },
    };
}

sub xlsx_file_export ($self, $controller) {
    my $config = $self->config->for_request($controller);
    my $engine = $config->engine($controller);
    return undef unless $config->query_params_enabled($engine->domain);
    die "Adapter does not support bounded streaming exports\n" unless $engine->adapter->supports('stream')
        && $engine->adapter->can('stream_query');
    my $input = $self->input_from_controller($controller);
    my $state = Selecto::Components::State->from_input(
        $config, $engine->domain, $input,
    );
    die join('; ', @{$state->errors}) . "\n" unless $state->valid;
    my $budget = Selecto::Components::ExportBudget->new($config, $engine, $controller);
    local $engine->adapter->{_selecto_read_clock} = _read_clock($config, $engine, $state, $controller);
    my $built = Selecto::Components::QueryBuilder->build(
        $config, $engine->domain, $state,
        {paginate => 0, rollup => _rollup_supported($engine), cube => _cube_supported($engine), grouping_sets => _grouping_sets_supported($engine)},
    );
    die "Aggregate grid exports require a bounded job\n" if $built->{aggregate_grid};
    die "Pivot exports require a bounded job\n" if $built->{pivot};
    _cap_export($config, $built);
    my $note = $self->_results_note($controller, {
        config => $config, engine => $engine, domain => $engine->domain, state => $state,
        input => $input, result => $built,
    });
    my $spool = File::Temp->newdir('selecto-xlsx-XXXXXX', TMPDIR => 1, CLEANUP => 1);
    my ($output_handle, $output_path) = tempfile(DIR => "$spool", SUFFIX => '.xlsx', UNLINK => 0);
    close $output_handle or die "could not prepare Excel export file\n";
    my ($stream, $workbook);
    my $spool_reserved = 262_144;
    my $reserve_cell = sub ($text) {
        $budget->check;
        $spool_reserved += 4 * (1024 + 6 * length(encode('UTF-8', $text)));
        die "Excel temporary disk limit exceeded\n" if $spool_reserved > $config->max_export_temp_bytes;
    };
    my $spool_check = sub {
        $budget->check;
        my $bytes = 0;
        File::Find::find(sub { $bytes += -s $_ if -f $_ }, "$spool");
        die "Excel temporary disk limit exceeded\n" if $bytes > $config->max_export_temp_bytes;
    };
    $budget->on_cancel(sub { eval { $stream->close } if $stream; unlink $output_path if -f $output_path; undef $spool });
    $controller->on(finish => sub { eval { $stream->close } if $stream; eval { $budget->close } }) if $controller->can('on');
    my $ok = eval {
        $stream = Selecto::Components::ExportStream->new($engine, $built->{query}, $config);
        my @result_columns = @{$stream->columns};
        my @columns = grep { !$_->{action_id} } @{$built->{columns}};
        require Excel::Writer::XLSX;
        $workbook = Excel::Writer::XLSX->new($output_path)
            or die "could not create Excel export\n";
        $workbook->set_tempdir("$spool");
        $workbook->set_optimization if $workbook->can('set_optimization');
        my $header_format = $workbook->add_format(
            bold => 1, bg_color => '#DCE6F1', bottom => 1,
        );
        # BigFloat below avoids the writer's native-number coercion losing
        # database numeric digits before the value is serialized to XML.
        my @number_formats = map {
            my $format = Selecto::Components::NumberFormat->xlsx_format($_);
            defined($format) ? $workbook->add_format(num_format => $format) : undef
        } @columns;
        my ($worksheet, $sheet_index, $row_index, @widths);
        my $start_sheet = sub {
            $sheet_index++;
            $worksheet = $workbook->add_worksheet(
                $sheet_index == 1 ? 'Export' : "Export $sheet_index",
            );
            @widths = ();
            for my $column_index (0 .. $#columns) {
                my $label = defined($columns[$column_index]{label})
                    ? "$columns[$column_index]{label}" : '';
                $reserve_cell->($label);
                $worksheet->write_string(0, $column_index, $label, $header_format);
                $widths[$column_index] = length($label);
            }
            if (defined($note)) {
                $reserve_cell->($note);
                $budget->output($note);
                $worksheet->write_comment(0, 0, $note);
            }
            $worksheet->freeze_panes(1, 0);
            $row_index = 1;
        };
        my $finish_sheet = sub {
            return unless $worksheet;
            $worksheet->autofilter(0, 0, $row_index - 1, $#columns) if @columns;
            for my $column_index (0 .. $#columns) {
                my $width = ($widths[$column_index] // 0) + 2;
                $width = 10 if $width < 10;
                $width = 60 if $width > 60;
                $worksheet->set_column($column_index, $column_index, $width);
            }
        };
        $start_sheet->();
        while (1) {
            $spool_check->();
            my $row = $stream->next or last;
            $budget->row($row);
            if ($row_index >= 1_048_576) {
                $finish_sheet->();
                $start_sheet->();
            }
            my %record;
            @record{@result_columns} = @$row;
            my @record = (\%record);
            _prepare_nested_records($built, \@record);
            _prepare_rollup_records($built, \@record);
            for my $column_index (0 .. $#columns) {
                my $value = Selecto::Components::GroupValue->display($columns[$column_index], $record{$columns[$column_index]{key}});
                if (!defined($value)) {
                    $reserve_cell->('');
                    $worksheet->write_blank($row_index, $column_index, undef);
                    next;
                }
                my $text = _flat_value($value);
                # XML escaping can expand bytes sixfold; reserve conservatively
                # before the writer retains or flushes the cell.
                $budget->output($text);
                $reserve_cell->($text);

                if (!ref($value) && looks_like_number($value) && $text !~ /\A[+-]?0\d/) {
                    $worksheet->write_number($row_index, $column_index, Math::BigFloat->new("$value"), $number_formats[$column_index]);
                } else {
                    $worksheet->write_string($row_index, $column_index, $text);
                }
                $widths[$column_index] = length($text)
                    if length($text) > ($widths[$column_index] // 0);
            }
            $row_index++;
        }
        $stream->close;
        undef $stream;
        $finish_sheet->();
        $workbook->close or die "could not finish Excel export\n";
        undef $workbook;
        $spool_check->();
        die "Excel output exceeds byte limit\n" if -s $output_path > $config->max_export_bytes;
        1;
    };
    unless ($ok) {
        my $error = $@ || 'could not create Excel export';
        eval { $stream->close } if $stream;
        eval { $workbook->close } if $workbook;
        unlink $output_path if -f $output_path;
        die $error;
    }
    # Keep both spool ownership and concurrency lease alive through delivery.
    return {config => $config, budget => $budget, path => $output_path,
        close => sub { $budget->close; unlink $output_path if -f $output_path; undef $spool }};
}

sub export ($self, $model, $format) {
    return $self->csv($model) if $format eq 'csv';
    return $self->tsv($model) if $format eq 'tsv';
    return $self->json($model) if $format eq 'json';
    return $self->xlsx($model) if $format eq 'xlsx';
    die "unsupported export format\n";
}

sub csv ($self, $model) {
    return $self->_delimited($model, ',');
}

sub tsv ($self, $model) {
    return $self->_delimited($model, "\t");
}

sub json ($self, $model) {
    _assert_exportable($model);
    my ($columns, $records) = _export_dataset($model);
    my @columns = @$columns;
    my @headers = _unique_headers(map { $_->{label} } @columns);
    my @rows = map {
        my $record = $_;
        +{
            map {
                my $index = $_;
                $headers[$index] => _json_value($record->{$columns[$index]{key}})
            } 0 .. $#columns
        }
    } @$records;
    return to_json({
        (defined($model->{results_note}) ? (meta => {results_note => $model->{results_note}}) : ()),
        scope => $model->{result}{all_rows} ? 'all' : 'page',
        page => $model->{result}{all_rows} ? 1 : $model->{state}->page,
        total_pages => $model->{result}{total_pages},
        total_count => $model->{result}{total_count},
        row_count => scalar(@rows),
        columns => \@headers,
        rows => \@rows,
    }) . "\n";
}

sub xlsx ($self, $model) {
    _assert_exportable($model);
    require Excel::Writer::XLSX;
    my ($columns, $records) = _export_dataset($model);
    my @columns = @$columns;
    my ($output_handle) = tempfile(SUFFIX => '.xlsx', UNLINK => 1);
    binmode $output_handle;
    my $workbook = Excel::Writer::XLSX->new($output_handle)
        or die "could not create Excel export\n";
    my $worksheet = $workbook->add_worksheet('Export');
    $worksheet->write_comment(0, 0, $model->{results_note}) if defined($model->{results_note});
    my $header_format = $workbook->add_format(
        bold => 1,
        bg_color => '#DCE6F1',
        bottom => 1,
    );
    my @number_formats = map {
        my $format = Selecto::Components::NumberFormat->xlsx_format($_);
        defined($format) ? $workbook->add_format(num_format => $format) : undef
    } @columns;
    my @widths;
    for my $column_index (0 .. $#columns) {
        my $label = defined($columns[$column_index]{label})
            ? "$columns[$column_index]{label}" : '';
        $worksheet->write_string(0, $column_index, $label, $header_format);
        $widths[$column_index] = length($label);
    }
    my $row_index = 1;
    for my $record (@$records) {
        for my $column_index (0 .. $#columns) {
            my $value = Selecto::Components::GroupValue->display($columns[$column_index], $record->{$columns[$column_index]{key}});
            if (!defined($value)) {
                $worksheet->write_blank($row_index, $column_index, undef);
                next;
            }
            my $text = _flat_value($value);
            if (!ref($value) && looks_like_number($value) && $text !~ /\A[+-]?0\d/) {
                $worksheet->write_number($row_index, $column_index, Math::BigFloat->new("$value"), $number_formats[$column_index]);
            } else {
                $worksheet->write_string($row_index, $column_index, $text);
            }
            $widths[$column_index] = length($text)
                if length($text) > ($widths[$column_index] // 0);
        }
        $row_index++;
    }
    if (@columns) {
        my $grid = $model->{result}{grid_data};
        $worksheet->freeze_panes(1, !$grid ? 0 : $grid->{pivot} ? scalar @{$grid->{row_axes}} : 1);
        $worksheet->autofilter(0, 0, $row_index - 1, $#columns);
        for my $column_index (0 .. $#columns) {
            my $width = ($widths[$column_index] // 0) + 2;
            $width = 10 if $width < 10;
            $width = 60 if $width > 60;
            $worksheet->set_column($column_index, $column_index, $width);
        }
    }
    $workbook->close or die "could not finish Excel export\n";
    seek $output_handle, 0, 0 or die "could not rewind Excel export buffer\n";
    local $/;
    my $output = <$output_handle>;
    close $output_handle or die "could not close Excel export buffer\n";
    return $output;
}

sub _delimited ($self, $model, $delimiter) {
    _assert_exportable($model);
    die "cannot export an invalid query\n"
        unless $delimiter eq ',' || $delimiter eq "\t";
    my @lines;
    my ($columns, $records) = _export_dataset($model);
    my @columns = @$columns;
    push @lines, join($delimiter, map { _delimited_cell($_->{label}) } @columns);
    for my $record (@$records) {
        push @lines, join($delimiter, map {
            _delimited_cell(Selecto::Components::GroupValue->display($_, $record->{$_->{key}}))
        } @columns);
    }
    return join("\r\n", @lines) . "\r\n";
}

sub _assert_exportable ($model) {
    die "cannot export an invalid query\n"
        unless $model->{state} && $model->{state}->valid && $model->{result};
}

sub _export_columns ($model) {
    return grep { !$_->{action_id} } @{$model->{result}{columns}};
}

sub _export_dataset ($model) {
    my $grid = $model->{result}{grid_data};
    return _summary_pivot_export_dataset($model)
        if !$grid && $model->{result}{pivot_data} && !$model->{result}{pivot_data}{limit};
    return ([ _export_columns($model) ], $model->{result}{records}) unless $grid;
    return _pivot_export_dataset($grid) if $grid->{pivot};

    my @columns = ({
        %{$grid->{row_axis}}, key => '__selecto_grid_row',
        label => $grid->{row_axis}{label},
    });
    for my $column_index (0 .. $#{$grid->{columns}}) {
        push @columns, {
            %{$grid->{measure}},
            key => '__selecto_grid_column_' . $column_index,
            label => Selecto::Components::PivotValues->rank_prefix($grid->{column_axis}, $grid->{columns}[$column_index]) . _grid_export_label($grid->{columns}[$column_index]{value}, $grid->{column_axis}),
        };
    }
    my @records;
    for my $row (@{$grid->{rows}}) {
        my %record = (__selecto_grid_row => _grid_export_label($row->{value}));
        for my $column_index (0 .. $#{$grid->{columns}}) {
            my $column = $grid->{columns}[$column_index];
            my $row_cells = $grid->{cells}{$row->{key}};
            my $cell = ref($row_cells) eq 'HASH' ? $row_cells->{$column->{key}} : undef;
            $record{'__selecto_grid_column_' . $column_index} = $cell
                ? $cell->{value} : undef;
        }
        push @records, \%record;
    }
    return (\@columns, \@records);
}

# A pivot grid as a flat table: one column per row group, then one per column
# value and measure, headed "<column value> · <measure label>", with the
# totals where the grid shows them.
sub _pivot_export_dataset ($grid) {
    my @measures = @{$grid->{measures}};
    my $totals = $grid->{totals};
    my @columns = map {
        {%{$grid->{row_axes}[$_]}, key => '__selecto_grid_row_' . $_}
    } 0 .. $#{$grid->{row_axes}};
    my @value_columns;
    for my $column_index (0 .. $#{$grid->{columns}}) {
        for my $measure_index (0 .. $#measures) {
            push @value_columns, {
                %{$measures[$measure_index]},
                key => "__selecto_grid_column_${column_index}_$measure_index",
                label => Selecto::Components::PivotValues->rank_prefix($grid->{column_axis}, $grid->{columns}[$column_index]) . _grid_export_label($grid->{columns}[$column_index]{value}, $grid->{column_axis}) . " \x{b7} " . $measures[$measure_index]{label},
                column => $grid->{columns}[$column_index]{key}, measure => $measures[$measure_index]{key},
            };
        }
    }
    if ($totals && ($grid->{total_columns} // 1)) {
        push @value_columns, map { {
            %{$measures[$_]},
            key => "__selecto_grid_total_$_", label => "Total \x{b7} " . $measures[$_]{label},
            total => 1, measure => $measures[$_]{key},
        } } 0 .. $#measures;
    }
    push @columns, map { +{%$_} } @value_columns;
    my $record = sub ($labels, $cells, $total) {
        my %record;
        $record{'__selecto_grid_row_' . $_} = $labels->[$_] for 0 .. $#{$grid->{row_axes}};
        for my $column (@value_columns) {
            my $source = $column->{total} ? $total : $cells->{$column->{column}};
            $record{$column->{key}} = ref($source) eq 'HASH' ? $source->{values}{$column->{measure}} : undef;
        }
        return \%record;
    };
    my @records = map {
        my $row = $_;
        $record->([map { _grid_export_label($_->{value}) } @{$row->{parts}}],
            $grid->{cells}{$row->{key}} // {}, $totals ? $totals->{rows}{$row->{key}} : undef);
    } @{$grid->{rows}};
    push @records, $record->(['Total', map { '' } 1 .. $#{$grid->{row_axes}}],
        $totals->{columns}, $totals->{grand}) if $totals && @records;
    return (\@columns, \@records);
}

# A summary pivot as a flat table: the row groups, then one column per column
# value and measure headed "<column value> · <measure label>", then the row
# totals. Subtotal and total rows are included, as the table shows them.
sub _summary_pivot_export_dataset ($model) {
    my $result = $model->{result};
    my $pivot = $result->{pivot_data};
    my @groups = grep { !$_->{measure} && !$_->{action_id} } @{$result->{columns}};
    my @measures = @{$pivot->{measures}};
    my @columns = map { {%$_} } @groups;
    my @value_columns;
    for my $column_index (0 .. $#{$pivot->{columns}}) {
        push @value_columns, map { {
            %{$measures[$_]},
            key => "__selecto_pivot_${column_index}_$_",
            label => Selecto::Components::PivotValues->rank_prefix($pivot->{column_axis}, $pivot->{columns}[$column_index]) . _grid_export_label($pivot->{columns}[$column_index]{value}, $pivot->{column_axis}) . " \x{b7} " . $measures[$_]{label},
            column => $pivot->{columns}[$column_index]{key}, measure => $measures[$_]{key},
        } } 0 .. $#measures;
    }
    my $totals = ($pivot->{totals} // 1) ? 1 : 0;
    push @columns, (map { +{%$_} } @value_columns),
        map { {%{$measures[$_]}, key => "__selecto_pivot_total_$_", label => "Total \x{b7} " . $measures[$_]{label}} }
            $totals ? 0 .. $#measures : ();
    my @records;
    for my $record (@{$result->{records}}) {
        next if $record->{__selecto_rollup_continued};
        my $level = $result->{rollup} ? $record->{__selecto_rollup_level} : scalar(@groups);
        my %row = map { ($groups[$_]{key} => $_ < $level ? $record->{$groups[$_]{key}} : undef) } 0 .. $#groups;
        $row{$groups[0]{key}} = 'Total' if $result->{rollup} && $level == 0;
        my $cells = $pivot->{cells_for}->($record);
        $row{$_->{key}} = ($cells->{$_->{column}} // {})->{$_->{measure}} for @value_columns;
        $row{"__selecto_pivot_total_$_"} = $record->{$measures[$_]{key}} for $totals ? 0 .. $#measures : ();
        push @records, \%row;
    }
    return (\@columns, \@records);
}

sub _grid_export_label ($value, $column = undef) {
    $value = Selecto::Components::GroupValue->display($column, $value);
    return defined($value) && !ref($value) ? "$value" : '[NULL]';
}

sub _unique_headers (@labels) {
    my %counts;
    return map {
        my $label = defined($_) ? "$_" : '';
        my $count = ++$counts{$label};
        $count == 1 ? $label : "$label ($count)"
    } @labels;
}

sub _json_value ($value) {
    return undef unless defined($value);
    return [map { _json_value($_) } @$value] if ref($value) eq 'ARRAY';
    return {map { $_ => _json_value($value->{$_}) } keys %$value}
        if ref($value) eq 'HASH';
    return "$value" if ref($value);
    return $value;
}

sub _flat_value ($value) {
    return '' unless defined($value);
    return to_json(_json_value($value)) if ref($value);
    return "$value";
}

sub _validate_result ($result, $limits = undef) {
    Selecto::BoundedQuery->validate_result($result, $limits // Selecto::Limits->new);
    die "adapter returned an invalid result\n" unless ref($result) eq 'HASH';
    die "adapter result columns must be an array\n" unless ref($result->{columns}) eq 'ARRAY';
    die "adapter result rows must be an array\n" unless ref($result->{rows}) eq 'ARRAY';
    for my $row (@{$result->{rows}}) {
        die "adapter result row must be an array\n" unless ref($row) eq 'ARRAY';
        die "adapter result row width does not match columns\n"
            unless @$row == @{$result->{columns}};
    }
}

# A user-safe message for a failed model. A query that ran out of time (the database
# cancelled it, or the time budget ran out between fetches) says so, with the limit.
sub _public_error ($error, $config = undef) {
    if (blessed($error) && $error->isa('Selecto::Error')) {
        my $details = ref($error->details) eq 'HASH' ? $error->details : {};
        if ($error->code eq 'query_budget_exceeded'
            || ($error->code eq 'query_error' && ($details->{category} // '') eq 'query_canceled')) {
            my $seconds = $config ? $config->query_timeout_seconds : undef;
            return ($seconds ? "The query took longer than $seconds seconds and was stopped."
                : 'The query took too long and was stopped.')
                . ' Add a filter or choose a segment to narrow it.';
        }
        return $error->message;
    }
    return 'The query could not be completed.';
}

sub _delimited_cell ($value) {
    $value = _flat_value($value);
    $value = "'$value" if $value =~ /\A[=+\-@\t\r\n]/;
    $value =~ s/"/""/g;
    return qq{"$value"};
}

1;

__END__

=head1 NAME

Selecto::Components::Explorer - Build, run and export one explorer's governed query

=head1 SYNOPSIS

    # Inside a Mojolicious action, with the plugin registered:
    my $explorer = $c->selecto_components_explorer('products');

    my $model = $explorer->model($c, {
        q => 1, view => 'detail',
        field => ['product_name', 'unit_price'],
        filter_field => 'unit_price', filter_op => 'gte', filter_value => 10,
    });

    if ($model->{state}->valid && !$model->{runtime_error}) {
        my $rows  = $model->{result}{records};
        my $total = $model->{result}{total_count};
        my $csv   = $explorer->export($model, 'csv');
    }

=head1 DESCRIPTION

An Explorer ties one L<Selecto::Components::Config> to query execution. It
parses the input into a L<Selecto::Components::State>, which validates it
against the domain. It then builds the L<Selecto::Query>, compiles it with the
request's engine, runs the data and count statements, and shapes the rows for
rendering or export.

The plugin creates one Explorer per configured explorer and uses it for every
route. Hosts use it directly mainly for dashboards
(L<Selecto::Components::Dashboard>) and for their own exports or reports that
must match the explorer's semantics exactly.

=head1 ATTRIBUTES

=head2 config

The L<Selecto::Components::Config> this explorer runs. Required by C<new>:

    my $explorer = Selecto::Components::Explorer->new(config => $config);

=head1 METHODS

=head2 model

    my $model = $explorer->model($controller);
    my $model = $explorer->model($controller, \%input);
    my $model = $explorer->model($controller, \%input, {result_cache => $cache});

Runs one request. Without C<\%input>, the state is read from the controller's
query parameters. In private URL mode those are ignored and the domain
defaults apply. C<\%input> uses the same parameter names as the canonical URL
(see L<Selecto::Components/URL STATE>). Scalars are single values and array
references are repeated values.

Options:

=over 4

=item result_cache

An object with C<fetch($key)> and C<store($key, $result)>, and optionally
C<bind_domain($fingerprint)>. A trusted C<cache_namespace> model option or
C<result_cache_namespace> configuration callback is mandatory. It covers physical
data source, tenant/principal policy and policy epoch; request data must not
select it. Results are keyed by L</result_cache_key>, including the domain, so
any difference in SQL or bound values, including scope, is a different
entry. L<Selecto::Components::ExplorerSession> is one implementation.

=item all_rows

Rejected. Use C<stream_export> or C<xlsx_file_export> with a bounded adapter.

=back

The returned hash contains C<config> (the request copy), C<input>, C<engine>,
C<domain>, C<state>, C<canonical_url>, C<runtime_error> (a user-safe message
or C<undef>) and C<result>. When the state is valid and the query succeeded,
C<result> holds C<records>, C<columns>, C<count>, C<total_count>,
C<total_pages>, C<has_more> and C<elapsed_ms>. It also holds C<sql>,
C<params> and C<debug> when C<show_sql> is on. Database errors are logged and
reported as a generic C<runtime_error>. C<model> does not die for query
failures.

=head2 input_from_controller

    my $input = $explorer->input_from_controller($c);

Collects the known state parameters from the request.

=head2 canonical_url

    my $url = $explorer->canonical_url($model->{state}, $model->{domain});

The explorer path plus the normalized query string. In private URL mode this
is the bare path.

=head2 export

    my $data = $explorer->export($model, $format);   # csv | tsv | json | xlsx

Serializes a successful model's rows. The C<csv>, C<tsv>, C<json> and C<xlsx>
methods do the same for one format. Text formats return a character string
for the caller to encode; C<xlsx> returns bytes. Hidden helper columns and
action columns are left out. Delimited formats neutralize spreadsheet formulas.

=head2 stream_export, xlsx_file_export

    my $stream = $explorer->stream_export($c, 'csv');   # or undef
    my $file   = $explorer->xlsx_file_export($c);       # or undef

These are the plugin's all-rows exports for the current request.
C<stream_export> returns C<< {config, next_chunk, close} >> when the adapter
supports streaming. C<xlsx_file_export> returns C<< {config, path} >> for a
temporary Excel file. Both return C<undef> when they do not apply, for example
in private URL mode or for an aggregate grid.

=head2 result_cache_key

    my $key = Selecto::Components::Explorer->result_cache_key($statement, $namespace, $domain_fingerprint);

A SHA-256 over the adapter name, SQL, columns and bound values of a
L<Selecto::Statement>.

=head1 SEE ALSO

L<Selecto::Components>, L<Selecto::Components::Dashboard>,
L<Selecto::Components::ExplorerSession>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
