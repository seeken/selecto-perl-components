package Selecto::Components::Config;

use Mojo::Base -base, -signatures;
use Selecto::Components::Contract ();
use Scalar::Util qw(blessed refaddr);
use Selecto::DateFormat ();
use Selecto::AsOf ();
use Selecto::Components::DateShortcut ();
use Selecto::Components::I18N ();
use Selecto::Components::ExplorerSession ();
use Selecto::Components::Util qw(humanize);
use Selecto::Components::ThemeStylesheet ();
use Selecto::Analytics::UnitRegistry ();
use Selecto::Retarget ();
use Selecto::Limits ();
use File::Spec ();
use Selecto::Components::QueryOptions ();

has [qw(id title path engine_factory)];
has views         => sub { return [qw(detail aggregate graph)] };
has default_view  => 'detail';
has 'default_as_of';
has 'default_timezone';
has timezone_locked => 0;
has 'clock';
has query_options => sub { [] };
has 'results_note_resolver';
has 'label_domain';
has as_of_control => 1;
has default_row_click_action => '';
has default_fields => sub { return [] };
has default_group  => sub { return [] };
has measures       => sub { return [] };
has default_limit  => 25;
has max_limit      => 100;
# Summary pages hold group rows, not records, and are not counted (Explorer
# model, peek): a bigger page shows a whole report at once.
has aggregate_default_limit => 250;
has aggregate_max_limit     => 1000;
has max_filters    => 20;
has max_grid_cells => 50;
has max_grid_result_cells => 10_000;
has max_grid_columns => 50;
has max_orders     => 10;
has max_measures   => 10;
has max_action_rows => 1000;
has limits => sub { Selecto::Limits->new };
has show_sql       => 0;
# A Detail page with more rows after it shows its rows at once and counts the
# rest afterwards, from the browser (Explorer->count).
has defer_count    => 1;
# Hosts can opt in to fetching inactive detail/summary controls on demand.
has lazy_view_controls => 0;
has action_handlers => sub { return {} };
has choice_sources  => sub { return {} };
has filter_fields   => sub { return [] };
# Star dimensions (association paths) whose lookup tables may be listed whole: a filter on
# the dimension's key or display field then offers the table's rows as a multi-select,
# read per request from the tenant's own table (dimension_filter_choices), and the pivot
# column chooser offers keys no row uses. Only for reference tables that hold nothing
# private, e.g. ['order_states'].
has dimension_filter_choices => sub { return [] };
has lookup_sources  => sub { return {} };
has 'lookup_callers';
has action_eligibility_resolvers => sub { return {} };
has action_form_resolvers => sub { return {} };
has 'action_authorizer';
# Optional coderef ($controller, $config) returning true when the request may
# export results (Excel/CSV/TSV/JSON). Without one, exports are allowed.
has 'export_authorizer';
# Positive finite export budgets. Materializing all-rows models are refused.
has max_export_rows => 10_000;
has max_export_bytes => 16_777_216;
has max_export_seconds => 30;
# Seconds an Explorer result or count query may run before the database stops it (the
# page then says so: Explorer _public_error).
has query_timeout_seconds => 15;
has max_export_temp_bytes => 33_554_432;
has max_concurrent_exports => 4;
has max_actor_exports => 2;
has export_lock_dir => sub { File::Spec->catdir(File::Spec->tmpdir, 'selecto-export-' . $<) };
has 'export_actor';
has 'choice_membership_resolver';
has 'record_editor_handler';
has 'record_editor_context';
has record_editor_max_age => 3600;
has 'saved_query_store';
has 'localizer';
has 'theme_resolver';
has 'page_shell_resolver';
has 'api_console_resolver';
has 'header_links_resolver';
has 'websocket_message_cleanup';
has 'websocket_context';
has 'result_cache_namespace';
has [qw(canonical_api_path canonical_authorizer canonical_publication)];
has canonical_publish_domain => 0;
has canonical_field_encodings => sub { {} };
# remote_query.explorer.v1 routes (Selecto::API::Explorer) on the canonical
# base, on by default: {clock, count_exact, limits, collection_limit, supports,
# services, links}. clock is an RFC 3339 instant or a callback returning one
# (default: the server's current time). A false value turns them off.
has canonical_explorer => sub { {} };
has websocket_mode => 'protected';
has websocket_enabled => 1;
has websocket_session_options => sub { {} };
has 'graph_palettes';

my @DATE_FORMATS = @{Selecto::DateFormat->choices};

sub new ($class, @args) {
    my $self = $class->SUPER::new(@args);
    Selecto::Components::QueryOptions->validate($self);
    die "label_domain must be a Selecto::Domain\n"
        if defined($self->label_domain) && !(blessed($self->label_domain) && $self->label_domain->isa('Selecto::Domain'));
    die "results_note_resolver must be a coderef\n"
        if defined($self->results_note_resolver) && ref($self->results_note_resolver) ne 'CODE';
    Selecto::AsOf->validate($self->default_as_of) if defined $self->default_as_of;
    if (defined $self->default_timezone) {
        require DateTime::TimeZone;
        die "default_timezone must be a valid IANA timezone name\n"
          if ref($self->default_timezone) || !DateTime::TimeZone->is_valid_name($self->default_timezone);
    }
    if (ref($self->timezone_locked)) {
        require JSON::PP;
        die "timezone_locked must be a boolean\n" unless JSON::PP::is_bool($self->timezone_locked);
    }
    Selecto::AsOf->validate($self->clock) if defined($self->clock) && ref($self->clock) ne 'CODE';

    die "limits must be a Selecto::Limits object\n" unless blessed($self->limits) && $self->limits->isa('Selecto::Limits');
    die "explorer id must be a lowercase identifier\n"
        unless defined($self->id) && $self->id =~ /\A[a-z][a-z0-9_-]*\z/;
    die "explorer title is required\n"
        unless defined($self->title) && !ref($self->title) && length($self->title);
    die "explorer path must start with /\n"
        unless defined($self->path) && $self->path =~ m{\A/(?!/)[A-Za-z0-9/_-]*\z};
    die "explorer engine_factory must be a coderef\n" unless ref($self->engine_factory) eq 'CODE';
    if (defined $self->canonical_api_path) {
        die "canonical_api_path must be an absolute path without a trailing slash\n"
            unless !ref($self->canonical_api_path)
                && $self->canonical_api_path =~ m{\A/(?!/)[A-Za-z0-9/_-]*[A-Za-z0-9_-]\z};
        for my $callback (qw(canonical_authorizer canonical_publication)) {
            die "$callback must be a host callback\n" unless ref($self->$callback) eq 'CODE';
        }
    }
    if (my $explorer = $self->canonical_explorer) {
        die "canonical_explorer must be an object of explorer host options\n" unless ref($explorer) eq 'HASH';
        my %allowed = map { ($_ => 1) } qw(clock default_timezone count_exact limits collection_limit supports services links);
        my @unknown = sort grep { !$allowed{$_} } keys %$explorer;
        die "canonical_explorer has unknown options: @unknown\n" if @unknown;
    }
    die "default_limit must be a positive integer\n"
        unless $self->default_limit =~ /\A\d+\z/ && $self->default_limit > 0;
    die "max_limit must be at least default_limit\n"
        unless $self->max_limit =~ /\A\d+\z/ && $self->max_limit >= $self->default_limit;
    die "aggregate_default_limit must be a positive integer\n"
        unless $self->aggregate_default_limit =~ /\A\d+\z/ && $self->aggregate_default_limit > 0;
    die "aggregate_max_limit must be at least aggregate_default_limit\n"
        unless $self->aggregate_max_limit =~ /\A\d+\z/
            && $self->aggregate_max_limit >= $self->aggregate_default_limit;
    die "max_filters must be between 1 and 20\n"
        unless $self->max_filters =~ /\A\d+\z/ && $self->max_filters >= 1 && $self->max_filters <= 20;
    die "max_grid_cells must be between 1 and 100\n"
        unless $self->max_grid_cells =~ /\A\d+\z/
            && $self->max_grid_cells >= 1 && $self->max_grid_cells <= 100;
    die "max_grid_columns must be between 1 and 500\n"
        unless $self->max_grid_columns =~ /\A\d+\z/
            && $self->max_grid_columns >= 1 && $self->max_grid_columns <= 500;
    die "max_grid_result_cells must be between 100 and 100000\n"
        unless $self->max_grid_result_cells =~ /\A\d+\z/
            && $self->max_grid_result_cells >= 100
            && $self->max_grid_result_cells <= 100_000;
    die "max_orders must be between 1 and 20\n"
        unless $self->max_orders =~ /\A\d+\z/ && $self->max_orders >= 1 && $self->max_orders <= 20;
    die "max_measures must be between 1 and 20\n"
        unless $self->max_measures =~ /\A\d+\z/ && $self->max_measures >= 1 && $self->max_measures <= 20;
    die "max_action_rows must be between 1 and 1000\n"
        unless $self->max_action_rows =~ /\A\d+\z/
            && $self->max_action_rows >= 1 && $self->max_action_rows <= 1000;
    die "action_handlers must be an object\n" unless ref($self->action_handlers) eq 'HASH';
    die "choice_sources must be an object\n" unless ref($self->choice_sources) eq 'HASH';
    die "filter_fields must be an array of field paths\n"
        unless ref($self->filter_fields) eq 'ARRAY'
            && !grep { !defined($_) || ref($_) || $_ !~ /\A[a-z][a-z0-9_.]*\z/ }
                @{$self->filter_fields};
    die "lookup_sources must be an object\n" unless ref($self->lookup_sources) eq 'HASH';
    die "lookup_callers must be a coderef\n"
        if defined($self->lookup_callers) && ref($self->lookup_callers) ne 'CODE';
    die "action_eligibility_resolvers must be an object\n"
        unless ref($self->action_eligibility_resolvers) eq 'HASH';
    die "action_form_resolvers must be an object\n"
        unless ref($self->action_form_resolvers) eq 'HASH';
    for my $id (keys %{$self->action_form_resolvers}) {
        die "Invalid action form resolver\n" unless $id =~ /\A[a-z][a-z0-9_-]*\z/
            && ref($self->action_form_resolvers->{$id}) eq 'CODE';
    }
    die "localizer must be a coderef\n"
        if defined($self->localizer) && ref($self->localizer) ne 'CODE';
    die "theme_resolver must be a coderef\n"
        if defined($self->theme_resolver) && ref($self->theme_resolver) ne 'CODE';
    die "page_shell_resolver must be a coderef\n"
        if defined($self->page_shell_resolver) && ref($self->page_shell_resolver) ne 'CODE';
    die "api_console_resolver must be a coderef\n"
        if defined($self->api_console_resolver) && ref($self->api_console_resolver) ne 'CODE';
    die "header_links_resolver must be a coderef\n"
        if defined($self->header_links_resolver) && ref($self->header_links_resolver) ne 'CODE';
    die "websocket_message_cleanup must be a coderef\n"
        if defined($self->websocket_message_cleanup)
            && ref($self->websocket_message_cleanup) ne 'CODE';
    die "result_cache_namespace must be a coderef\n"
        if defined($self->result_cache_namespace) && ref($self->result_cache_namespace) ne 'CODE';
    die "websocket_context must be a coderef\n"
        if defined($self->websocket_context) && ref($self->websocket_context) ne 'CODE';
    die "websocket_mode must be protected or public\n"
        unless $self->websocket_mode =~ /\A(?:protected|public)\z/;
    Selecto::Components::ExplorerSession->validate_options($self->websocket_session_options);
    die "graph_palettes must be an object\n"
        if defined($self->graph_palettes) && ref($self->graph_palettes) ne 'HASH';
    die "default_row_click_action must be empty or a lowercase identifier\n"
        if !defined($self->default_row_click_action)
            || ref($self->default_row_click_action)
            || length($self->default_row_click_action)
                && $self->default_row_click_action !~ /\A[a-z][a-z0-9_-]*\z/;
    die "action_authorizer must be a coderef\n"
        if defined($self->action_authorizer) && ref($self->action_authorizer) ne 'CODE';
    die "export_authorizer must be a coderef\n"
        if defined($self->export_authorizer) && ref($self->export_authorizer) ne 'CODE';
    for my $key (qw(max_export_bytes max_export_temp_bytes max_export_seconds max_concurrent_exports max_actor_exports)) {
        my $value = $self->$key;
        die "Invalid $key\n" unless defined($value) && !ref($value) && "$value" =~ /\A[1-9][0-9]{0,8}\z/;
    }
    die "dimension_filter_choices must be a list of association paths\n"
        unless ref($self->dimension_filter_choices) eq 'ARRAY'
            && !grep { !defined($_) || ref($_) || $_ !~ /\A[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*\z/ }
                @{$self->dimension_filter_choices};
    die "query_timeout_seconds must be a whole number from 1 to 600\n"
        unless defined($self->query_timeout_seconds) && !ref($self->query_timeout_seconds)
            && "@{[$self->query_timeout_seconds]}" =~ /\A[1-9][0-9]{0,2}\z/ && $self->query_timeout_seconds <= 600;
    die "export concurrency cannot exceed 64\n" if $self->max_concurrent_exports > 64 || $self->max_actor_exports > 64;
    die "export_actor must be a coderef\n" if defined($self->export_actor) && ref($self->export_actor) ne 'CODE';
    die "max_export_rows must be a positive integer up to 10000000\n"
        unless ref($self->max_export_rows) eq 'CODE' || _valid_export_rows($self->max_export_rows);
    die "record_editor_context must be a coderef\n"
        if defined($self->record_editor_context) && ref($self->record_editor_context) ne 'CODE';
    die "choice_membership_resolver must be a coderef\n"
        if defined($self->choice_membership_resolver)
            && ref($self->choice_membership_resolver) ne 'CODE';
    die "record_editor_handler must be a coderef\n"
        if defined($self->record_editor_handler)
            && ref($self->record_editor_handler) ne 'CODE';
    die "record_editor_max_age must be between 1 and 86400 seconds\n"
        unless $self->record_editor_max_age =~ /\A[1-9]\d*\z/ && $self->record_editor_max_age <= 86_400;
    if (defined(my $store = $self->saved_query_store)) {
        die "saved_query_store must be an object\n" unless blessed($store);
        for my $method (qw(list delete)) {
            die "saved_query_store must provide $method\n" unless $store->can($method);
        }
        die "saved_query_store must provide save or save_new\n"
            unless $store->can('save') || $store->can('save_new');
    }
    for my $id (keys %{$self->action_handlers}) {
        die "action handler id must be a lowercase identifier\n"
            unless $id =~ /\A[a-z][a-z0-9_-]*\z/;
        die "action handler $id must be a coderef\n"
            unless ref($self->action_handlers->{$id}) eq 'CODE';
    }
    for my $id (keys %{$self->choice_sources}) {
        die "choice source id must be a lowercase identifier\n"
            unless $id =~ /\A[a-z][a-z0-9_-]*\z/;
        die "choice source $id must be a coderef\n"
            unless ref($self->choice_sources->{$id}) eq 'CODE';
    }
    for my $id (keys %{$self->lookup_sources}) {
        die "lookup source id must be a lowercase identifier\n"
            unless $id =~ /\A[a-z][a-z0-9_-]*\z/;
        die "lookup source $id must be a coderef\n"
            unless ref($self->lookup_sources->{$id}) eq 'CODE';
    }
    for my $id (keys %{$self->action_eligibility_resolvers}) {
        die "action eligibility resolver id must be a lowercase identifier\n"
            unless $id =~ /\A[a-z][a-z0-9_-]*\z/;
        die "action eligibility resolver $id must be a coderef\n"
            unless ref($self->action_eligibility_resolvers->{$id}) eq 'CODE';
    }

    my %known_view = map { $_ => 1 } qw(detail aggregate graph);
    my %seen_view;
    my @views = grep { !$seen_view{$_}++ } map { "$_" } @{$self->views // []};
    die "explorer must enable at least one view\n" unless @views;
    die "unsupported explorer view\n" if grep { !$known_view{$_} } @views;
    die "default_view must be enabled\n" unless grep { $_ eq $self->default_view } @views;
    $self->views(\@views);

    my %seen_measure;
    my @measures;
    for my $measure (@{$self->measures // []}) {
        die "measure must be an object\n" unless ref($measure) eq 'HASH';
        my $id = defined($measure->{id}) ? "$measure->{id}" : '';
        my $aggregate = defined($measure->{aggregate}) ? lc("$measure->{aggregate}") : '';
        die "measure id must be an identifier\n" unless $id =~ /\A[A-Za-z][A-Za-z0-9_]*\z/;
        die "duplicate measure id $id\n" if $seen_measure{$id}++;
        die "unsupported aggregate $aggregate\n" unless grep { $_ eq $aggregate } qw(
            count count_distinct avg sum min max true_count false_count true_percentage buckets age_buckets
        );
        die "$aggregate measure $id requires a field\n"
            if $aggregate ne 'count' && (!defined($measure->{field}) || ref($measure->{field}));
        push @measures, {
            id => $id,
            label => defined($measure->{label}) ? "$measure->{label}" : _humanize($id),
            aggregate => $aggregate,
            (defined($measure->{field}) && !ref($measure->{field})
                ? (field => "$measure->{field}") : ()),
        };
    }
    $self->measures(\@measures);
    return $self;
}

sub _valid_export_rows ($value) {
    return defined($value) && !ref($value) && $value =~ /\A[1-9]\d{0,7}\z/ && $value <= 10_000_000;
}

sub export_row_limit ($self, $controller = undef) {
    return $self->{_resolved_export_rows} if exists($self->{_resolved_export_rows});
    my $limit = $self->max_export_rows;
    $controller //= $self->{_localization_controller};
    $limit = $limit->($controller, $self) if ref($limit) eq 'CODE';
    die "max_export_rows callback must return a positive integer up to 10000000\n"
        unless _valid_export_rows($limit);
    $self->{_resolved_export_rows} = $limit if defined $self->{_localization_controller};
    return $limit;
}

sub engine ($self, $controller, $input = undef) {
    return $self->for_request($controller)->engine($controller, $input) unless $self->{_request_config};
    my $context = Selecto::Components::QueryOptions->context($self, $controller, $input);
    my $engine = Selecto::Components::QueryOptions->call_factory($self->engine_factory, $controller, $context, scalar @{$self->query_options});
    $self->export_row_limit($controller);
    die "engine_factory did not return a Selecto::Engine\n"
        unless blessed($engine) && $engine->isa('Selecto::Engine');
    $engine->assert_tenant_boundary(access => 'read');
    return $self->_without_hidden_action_prerequisites($engine, $controller);
}

# A can_<action> prerequisite column is visible only where its action is, so
# drop the columns of actions the action authorizer hides from this request.
# Only a request copy (for_request) remembers the decisions.
sub _without_hidden_action_prerequisites ($self, $engine, $controller) {
    my $domain = $engine->domain;
    return $engine unless $domain->can('action_prerequisite_fields');
    my $fields = $domain->action_prerequisite_fields;
    return $engine unless keys %$fields;
    my $cache = defined($self->{_localization_controller})
        ? ($self->{_hidden_prerequisite_actions} //= {}) : {};
    my $hidden = $cache->{$domain->fingerprint} //= do {
        require Selecto::Components::Actions;
        my $actions = $domain->actions;
        [grep {
            Selecto::Components::Actions->authorize(
                $self, $controller, {%{$actions->{$_}}, id => $_}, 'preview',
            )->{status} eq 'hidden'
        } sort keys %$fields];
    };
    return @$hidden ? $engine->without_action_prerequisites(@$hidden) : $engine;
}


sub allows_view ($self, $view) {
    return scalar grep { $_ eq $view } @{$self->views};
}

# A view's page size and the largest it allows: summary pages have their
# own, and a graph defaults to up to 500 categories, bounded by max_limit.
sub page_limits ($self, $view) {
    my $max = $self->max_limit;
    return ($self->aggregate_default_limit, $self->aggregate_max_limit) if ($view // '') eq 'aggregate';
    return (($max < 500 ? $max : 500), $max) if ($view // '') eq 'graph';
    return ($self->default_limit, $max);
}

sub action_handler ($self, $id) {
    return $self->action_handlers->{$id};
}

sub choice_source ($self, $id) {
    return $self->choice_sources->{$id};
}

sub lookup_source ($self, $id) {
    return $self->lookup_sources->{$id};
}

# Per-request host callback returning {domains => [...], others => {...}, ...}
# for Selecto::Lookup (used for lookup.domain and caller capabilities/filters).
sub resolve_lookup_callers ($self, $controller, $domain) {
    my $cb = $self->lookup_callers;
    return {} unless $cb;
    $controller //= $self->{_localization_controller};
    my $fp = blessed($domain) && $domain->can('fingerprint') ? $domain->fingerprint : '';
    my $cache = $self->{_request_config} ? ($self->{_resolved_lookup_callers} //= {}) : undef;
    return {%{$cache->{$fp}}} if $cache && exists $cache->{$fp};
    my $raw = $cb->($controller, $domain);
    return {} unless defined $raw;
    die "lookup_callers must return a hashref\n" unless ref($raw) eq 'HASH';
    my %clean;
    for my $key (qw(domains others capabilities scopes tenant fields filters read_only max_rows)) {
        $clean{$key} = $raw->{$key} if exists $raw->{$key};
    }
    $cache->{$fp} = \%clean if $cache;
    return {%clean};
}

# Returns lookup metadata for a column whose refers_to target table (or guarding
# association) declares a v3 lookup, or undef when unavailable / not permitted.
sub column_lookup_spec ($self, $controller, $domain, $column, %opts) {
    return undef unless defined($column) && !ref($column);
    return $self->column_lookup_specs($controller, $domain, [$column], %opts)->{$column};
}

# The same for many columns of one domain: {column => metadata}, without the
# columns that have none. The domain document is copied and read once, and only
# columns that can have a lookup are described. Nothing is kept afterwards.
sub column_lookup_specs ($self, $controller, $domain, $columns, %opts) {
    return {} unless blessed($domain) && $domain->isa('Selecto::Domain');
    my @columns = grep { defined && !ref && length } @$columns;
    return {} unless @columns;

    require Selecto::Lookup;
    my $describer = eval { Selecto::Lookup->describer($opts{engine} // $domain) } or return {};
    my $same = !$opts{engine} || refaddr($opts{engine}->domain) == refaddr($domain);
    my $v3 = $same ? $describer->document : eval { $domain->as_document };
    return {} unless ref($v3) eq 'HASH' && ref($v3->{source}) eq 'HASH';

    my %tables = (source => $v3->{source});
    if (ref($v3->{schemas}) eq 'HASH') {
        $tables{$_} = $v3->{schemas}{$_} for keys %{$v3->{schemas}};
    }

    # Fast short-circuit: skip unless at least one table declares a lookup.
    my $has_any_lookup = 0;
    for my $tbl (values %tables) {
        if (ref($tbl) eq 'HASH' && ref($tbl->{lookup}) eq 'HASH') {
            $has_any_lookup = 1;
            last;
        }
    }
    return {} unless $has_any_lookup;

    # Only a column that refers to a table, or is the key of an association of
    # its table, can have a lookup.
    my (%keys_of, %candidates);
    for my $column (@columns) {
        my ($tbl_id, $leaf, $col) = _lookup_column(\%tables, $column);
        next unless $col;
        my $keys = $keys_of{$tbl_id} //= {
            map { map { $_ => 1 } keys %{$_->{on}} }
            grep { ref($_) eq 'HASH' && ref($_->{on}) eq 'HASH' }
            values %{ref($tables{$tbl_id}{associations}) eq 'HASH' ? $tables{$tbl_id}{associations} : {}}
        };
        $candidates{$column} = $col if exists($col->{refers_to}) || $keys->{$leaf};
    }
    return {} unless %candidates;

    my $mode = ($opts{mode} // 'filter') eq 'editor' ? 'editor' : 'filter';
    $controller //= $self->{_localization_controller};
    my $callers = eval { $self->resolve_lookup_callers($controller, $domain) };
    return {} if $@ || ref($callers) ne 'HASH';

    my %specs;
    for my $column (sort keys %candidates) {
        my $described = eval {
            $describer->describe(
                { column => $column },
                %$callers,
                for_filter => ($mode eq 'filter' ? 1 : 0),
            );
        };
        next if $@ || ref($described) ne 'HASH' || ref($described->{lookup}) ne 'HASH';
        my $desc = $described->{lookup};
        my $col_type = lc($candidates{$column}{type} // 'string');
        my $value_type = $col_type =~ /\A(?:integer|bigint|smallint|id)\z/ ? 'integer' : 'string';
        $specs{$column} = {
            lookup_url           => $self->path . '/lookups/' . $mode . '/' . $column,
            minimum_query_length => 1,
            result_limit         => 20,
            direct_entry         => 1,
            value_type           => $value_type,
            search               => $desc->{search} ? 1 : 0,
            (defined($desc->{domain}) ? (domain => $desc->{domain}) : ()),
            (ref($desc->{needs}) eq 'ARRAY' && @{$desc->{needs}} ? (needs => [@{$desc->{needs}}]) : ()),
        };
    }
    return \%specs;
}

# The table id, the name and the declaration of a column path in the tables of
# a v3 document, or nothing.
sub _lookup_column ($tables, $path) {
    my @parts = split /\./, $path;
    my $leaf = pop(@parts) // return;
    my $tbl_id = 'source';
    for my $step (@parts) {
        my $t = $tables->{$tbl_id} or return;
        my $a = ref($t->{associations}) eq 'HASH' ? $t->{associations}{$step} : undef;
        return unless ref($a) eq 'HASH';
        $tbl_id = $a->{schema} // $a->{queryable} // $a->{to} // $step;
    }
    my $tbl = $tables->{$tbl_id} or return;
    my $col = ref($tbl->{columns}) eq 'HASH' ? $tbl->{columns}{$leaf} : undef;
    return ref($col) eq 'HASH' ? ($tbl_id, $leaf, $col) : ();
}

sub action_eligibility_resolver ($self, $id) {
    return $self->action_eligibility_resolvers->{$id};
}

sub saved_queries_enabled ($self, $domain) {
    return defined($self->saved_query_store) && $self->query_params_enabled($domain) ? 1 : 0;
}

sub localize ($self, $domain, $semantic, $default, $context = undef) {
    $context = ref($context) eq 'HASH' ? {%$context} : {};
    $context->{controller} = $self->{_localization_controller}
        if defined($self->{_localization_controller}) && !exists($context->{controller});
    return Selecto::Components::I18N->localize(
        $self->localizer, $domain, $semantic, $default, $context,
        $self->{_i18n_metadata_cache},
    );
}

# A request's copy. $options{catalog_cache}: catalogs kept from an earlier
# request on the same connection (an Explorer WebSocket's session).
sub for_request ($self, $controller, %options) {
    my $copy = bless {%$self}, ref($self);
    $copy->{_request_config} = 1;
    delete $copy->{_resolved_export_rows};
    delete $copy->{_query_options_context};
    $copy->{_localization_controller} = $controller;
    delete $copy->{_resolved_theme};
    delete $copy->{_resolved_page_shell};
    delete $copy->{_export_allowed};
    delete $copy->{_hidden_prerequisite_actions};
    delete $copy->{_resolved_lookup_callers};
    # Catalog construction walks the complete domain and localizes every label.
    # A single model/render cycle asks for the same catalogs through several
    # convenience methods, so keep those immutable results on the request copy.
    $copy->{_catalog_cache} = ref($options{catalog_cache}) eq 'HASH' ? $options{catalog_cache} : {};
    $copy->{_i18n_metadata_cache} = {};
    return $copy;
}

# Whether this request may export results (see export_authorizer). Only a
# request copy (for_request) remembers the answer; the shared configuration
# asks the authorizer every time.
sub export_allowed ($self, $controller = undef) {
    return $self->for_request($controller)->export_allowed($controller) unless $self->{_request_config};
    my $authorizer = $self->export_authorizer or return 1;
    my $request_copy = defined $self->{_localization_controller};
    return $self->{_export_allowed}
        if $request_copy && exists $self->{_export_allowed};
    $controller //= $self->{_localization_controller};
    Selecto::Components::QueryOptions->context($self, $controller)
        unless !$controller || ($controller->can('stash') && $controller->stash('selecto_components_query_options'));
    my $allowed = $authorizer->($controller, $self) ? 1 : 0;
    $self->{_export_allowed} = $allowed if $request_copy;
    return $allowed;
}

sub api_console_url ($self, $model = undef) {
    my $resolver = $self->api_console_resolver;
    return '' unless $resolver;
    my $url = $resolver->($self->{_localization_controller}, $self, $model);
    return '' unless defined($url) && length("$url");
    die "api_console_resolver must return an absolute same-origin path\n"
        if ref($url) || "$url" !~ m{\A/(?!/)[A-Za-z0-9/_-]+\z};
    return "$url";
}

# The host's extra links for the Explorer's header actions, beside Permalink
# and API: [{label, href}], each href an absolute same-origin path.
sub header_links ($self, $model = undef) {
    my $resolver = $self->header_links_resolver;
    return [] unless $resolver;
    return header_link_list($resolver->($self->{_localization_controller}, $self, $model), 'header_links_resolver');
}

sub header_link_list ($links, $source) {
    return [] unless defined $links;
    die "$source must return an array of links\n" unless ref($links) eq 'ARRAY';
    return [map {
        my $link = $_;
        die "$source links must be objects with a label and href\n"
            unless ref($link) eq 'HASH' && defined($link->{label}) && !ref($link->{label})
                && length("$link->{label}") && defined($link->{href}) && !ref($link->{href});
        die "$source link href must be an absolute same-origin path\n"
            unless "$link->{href}" =~ m{\A/(?![/\\])[^\s"'<>\\]*\z};
        {label => "$link->{label}", href => "$link->{href}"}
    } @$links];
}

# The validated colours as CSS declarations, e.g. "--sc-brand:#123456".
sub theme_style ($self) {
    return join ';', map { "$_->[0]:$_->[1]" }
        @{Selecto::Components::ThemeStylesheet->declarations('explorer', $self->_resolved_theme)};
}

# Same-origin stylesheet URL for the theme colours ('' without colours); the
# page links it instead of an inline style so a strict style-src policy holds.
sub theme_stylesheet ($self) {
    return Selecto::Components::ThemeStylesheet->href('explorer', $self->_resolved_theme);
}

sub theme_scheme ($self) {
    my $theme = $self->_resolved_theme;
    return '' unless defined $theme->{scheme};
    die "theme scheme must be light or dark\n"
        if ref($theme->{scheme}) || "$theme->{scheme}" !~ /\A(?:light|dark)\z/;
    return "$theme->{scheme}";
}

sub _resolved_theme ($self) {
    return $self->{_resolved_theme} if exists $self->{_resolved_theme};
    my $resolver = $self->theme_resolver;
    return $self->{_resolved_theme} = {} unless $resolver;
    my $theme = $resolver->($self->{_localization_controller}, $self);
    $theme = {} unless defined $theme;
    die "theme_resolver must return an object\n" unless ref($theme) eq 'HASH';
    return $self->{_resolved_theme} = {%$theme};
}

sub page_shell ($self, $model = undef) {
    return $self->{_resolved_page_shell} if exists $self->{_resolved_page_shell};
    my $resolver = $self->page_shell_resolver;
    return $self->{_resolved_page_shell} = {} unless $resolver;
    my $shell = $resolver->($self->{_localization_controller}, $self, $model);
    $shell = {} unless defined $shell;
    die "page_shell_resolver must return an object\n" unless ref($shell) eq 'HASH';

    my %resolved;
    for my $key (qw(head_start_html head_html body_start_html)) {
        next unless defined $shell->{$key};
        die "page shell $key must be a scalar\n" if ref($shell->{$key});
        $resolved{$key} = "$shell->{$key}";
    }
    for my $key (qw(body_class content_class)) {
        next unless defined $shell->{$key};
        die "page shell $key must contain CSS class names\n"
            if ref($shell->{$key})
                || "$shell->{$key}" !~ /\A[A-Za-z0-9_-]+(?:\s+[A-Za-z0-9_-]+)*\z/;
        $resolved{$key} = "$shell->{$key}";
    }
    return $self->{_resolved_page_shell} = \%resolved;
}

sub localization_terms ($self, $domain) {
    return Selecto::Components::I18N->terms($domain, {
        title => $self->title,
        measures => $self->measures,
    });
}

sub has_bulk_actions ($self, $domain) {
    return @{$self->bulk_action_catalog($domain)} ? 1 : 0;
}

sub action_column_path ($self, $id) {
    return 'action:' . $id;
}

sub action_id_from_column ($self, $path) {
    return undef unless defined($path) && !ref($path)
        && "$path" =~ /\Aaction:([a-z][a-z0-9_-]*)\z/;
    return $1;
}

sub bulk_action_catalog ($self, $domain, $available = undef) {
    my @actions;
    if (defined($available)) {
        @actions = grep { ref($_) eq 'HASH' && defined($_->{id}) } @{$available // []};
    } else {
        my $specs = $domain->actions;
        return [] unless ref($specs) eq 'HASH';
        for my $id (sort keys %$specs) {
            my $spec = $specs->{$id};
            next unless $self->action_handler($id) && _bulk_action_spec($spec);
            push @actions, {%$spec, id => $id};
        }
    }
    return [map {
        my $id = "$_->{id}";
        my $label = defined($_->{label}) && !ref($_->{label}) ? "$_->{label}"
            : defined($_->{name}) && !ref($_->{name}) ? "$_->{name}" : _humanize($id);
        $label = $self->localize(
            $domain, "actions.$id.label", $label,
            {kind => 'action', id => $id, attribute => 'label'},
        );
        $label = 'Action: ' . $label unless $label =~ /\AAction\s*:/i;
        {
            path => $self->action_column_path($id),
            label => $label,
            type => 'action',
            action_id => $id,
        }
    } sort { $a->{id} cmp $b->{id} } @actions];
}

sub detail_column_catalog ($self, $domain, $available = undef, $rows_of = undef) {
    # Bulk actions act on root rows, so a retargeted grain offers none.
    return [@{$self->field_catalog($domain, {rows_of => $rows_of})}] if defined $rows_of;
    return [
        @{$self->bulk_action_catalog($domain, $available)},
        @{$self->field_catalog($domain)},
    ];
}

sub detail_column_map ($self, $domain, $available = undef, $rows_of = undef) {
    return {map { $_->{path} => {%$_} }
        @{$self->detail_column_catalog($domain, $available, $rows_of)}};
}

# A retarget ("Rows of") target: the relation at an association path that the
# domain allows as a row grain. Undefined when the path is not one. Catalog
# paths for a target stay root-relative: the target's fields are prefixed with
# its path, and the query builder re-roots them.
sub retarget_target ($self, $domain, $path) {
    return undef unless defined($path) && !ref($path)
        && "$path" =~ /\A[A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)*\z/;
    my $cache_key = join "\x1f", 'retarget', $domain->fingerprint, $path;
    my $cache = $self->{_catalog_cache};
    return $cache->{$cache_key} if ref($cache) eq 'HASH' && exists $cache->{$cache_key};
    my $target = eval { Selecto::Retarget->target($domain, "$path") };
    unless ($target) {
        my $error = $@;
        die $error unless blessed($error) && $error->isa('Selecto::Error');
        $cache->{$cache_key} = undef if ref($cache) eq 'HASH';
        return undef;
    }
    my $retarget = $domain->retarget_config // {};
    my $declared = ref($retarget->{targets}) eq 'HASH' ? $retarget->{targets} : {};
    my $spec = ref($declared->{$path}) eq 'HASH' ? $declared->{$path} : {};
    my @associations = @{$domain->resolve_association("$path")->{associations}};
    my ($last) = "$path" =~ /([^.]+)\z/;
    my $resolved = {
        path => "$path",
        label => $self->localize(
            $domain, "retarget.targets.$path.label", $spec->{label} // _humanize($last),
            {kind => 'retarget_target', path => "$path", attribute => 'label'},
        ),
        domain => Selecto::Retarget->relation_domain($domain, $target),
        primary_key => $target->{primary_key},
        to_many => (grep { $_->cardinality eq 'many' } @associations) ? 1 : 0,
        declared => exists($declared->{$path}) ? 1 : 0,
        default_selected => [map { "$path.$_" } @{$spec->{default_selected} // []}],
    };
    $cache->{$cache_key} = $resolved if ref($cache) eq 'HASH';
    return $resolved;
}

# The targets a "Rows of" picker offers: the domain's declared targets.
sub retarget_targets ($self, $domain) {
    my $retarget = $domain->retarget_config;
    return [] unless ref($retarget) eq 'HASH' && ref($retarget->{targets}) eq 'HASH';
    return [grep { defined } map { $self->retarget_target($domain, $_) }
        sort keys %{$retarget->{targets}}];
}

sub _retarget_or_die ($self, $domain, $path) {
    return $self->retarget_target($domain, $path)
        // die "retarget target $path is not available\n";
}

# Root-relative copy of a target catalog entry.
sub _prefixed_catalog_entry ($entry, $prefix) {
    my %copy = %$entry;
    $copy{path} = "$prefix.$entry->{path}";
    $copy{picker_group_key} = defined($entry->{association})
        ? (split /\./, $entry->{association})[0] : '';
    $copy{association} = defined($entry->{association})
        ? "$prefix.$entry->{association}" : $prefix;
    $copy{link} = {%{$entry->{link}}, id_field => "$prefix.$entry->{link}{id_field}"}
        if ref($entry->{link}) eq 'HASH' && defined $entry->{link}{id_field};
    if (ref($entry->{dimension}) eq 'HASH') {
        my %dimension = %{$entry->{dimension}};
        for my $key (qw(key_field display_field association)) {
            $dimension{$key} = "$prefix.$dimension{$key}" if defined $dimension{$key};
        }
        $copy{dimension} = \%dimension;
    }
    return \%copy;
}

sub primary_key ($self, $domain, $rows_of = undef) {
    if (defined $rows_of) {
        my $target = $self->_retarget_or_die($domain, $rows_of);
        return "$target->{path}.$target->{primary_key}";
    }
    my $contract = Selecto::Components::Contract::view($domain);
    my $primary_key = ref($contract) eq 'HASH' && ref($contract->{source}) eq 'HASH'
        ? $contract->{source}{primary_key} : undef;
    $primary_key = 'id' unless defined($primary_key) && !ref($primary_key)
        && "$primary_key" =~ /\A[A-Za-z][A-Za-z0-9_]*\z/;
    return "$primary_key";
}

sub field_catalog ($self, $domain, $options = undef) {
    $options //= {};
    die "field catalog options must be an object\n" unless ref($options) eq 'HASH';
    my $include_internal = $options->{include_internal} ? 1 : 0;
    my $rows_of = $options->{rows_of};
    my $cache_key = join "\x1f", 'fields', $domain->fingerprint,
        $include_internal ? 'internal' : 'public', $rows_of // '';
    my $cache = $self->{_catalog_cache};
    return $cache->{$cache_key} if ref($cache) eq 'HASH' && exists $cache->{$cache_key};
    if (defined $rows_of) {
        my $target = $self->_retarget_or_die($domain, $rows_of);
        my $catalog = [map { _prefixed_catalog_entry($_, $target->{path}) } @{$self->field_catalog(
            $target->{domain}, {include_internal => $include_internal},
        )}];
        $cache->{$cache_key} = $catalog if ref($cache) eq 'HASH';
        return $catalog;
    }
    my @catalog;
    my $fields = $domain->fields;
    my ($dimensions_by_key, $dimensions_by_display) = _star_dimensions($domain);
    my $contract = Selecto::Components::Contract::view($domain);
    my $source = ref($contract) eq 'HASH' && ref($contract->{source}) eq 'HASH'
        ? $contract->{source} : {};
    my $columns = ref($source->{columns}) eq 'HASH' ? $source->{columns} : {};
    my $annotations = ref($contract) eq 'HASH' && ref($contract->{annotations}) eq 'HASH'
        ? $contract->{annotations} : {};
    my $display_map = ref($annotations->{display}) eq 'HASH' ? $annotations->{display} : {};
    my $html_formats = ref($annotations->{html_formats}) eq 'HASH' ? $annotations->{html_formats} : {};
    my $components = $domain->components;
    my %visible_id = map { $_ => 1 }
        @{$components->{picker_visible_id_paths} // []};
    my $source_associations = ref($source->{associations}) eq 'HASH'
        ? $source->{associations} : {};
    my %reference_keys;
    for my $name (keys %$source_associations) {
        my $spec = $source_associations->{$name};
        next unless ref($spec) eq 'HASH';
        my $owner_key = $spec->{owner_key};
        next unless defined($owner_key) && !ref($owner_key)
            && $owner_key ne ($source->{primary_key} // 'id');
        $reference_keys{$owner_key} = 1;
    }
    for my $path (sort keys %$fields) {
        next if !$include_internal && !$domain->field_is_public($path);
        my $link = _field_link($domain, $path, $columns->{$path});
        my $display = ref($display_map->{$path}) eq 'HASH' ? $display_map->{$path} : undef;
        my $html_format = _field_html_format($path, $html_formats->{$path}, $display);
        my $label = _field_label($path, $columns->{$path});
        my $dimension = $dimensions_by_key->{$path};
        $label = $dimension ? $dimension->{key_label} : $label;
        $label = $self->localize(
            $domain, "fields.$path.label", $label,
            {kind => 'field', path => $path, attribute => 'label'},
        );
        my $description = $self->_field_description($domain, $path);
        push @catalog, {
            path => $path,
            label => $label,
            (defined($description) ? (description => $description) : ()),
            type => $fields->{$path},
            association => undef,
            internal => $domain->field_is_public($path) ? 0 : 1,
            (_picker_hidden_id($path, $source->{primary_key}, $dimension,
                \%visible_id, \%reference_keys)
                || (ref($columns->{$path}) eq 'HASH' && $columns->{$path}{picker_hidden})
                ? (picker_hidden => 1) : ()),
            ($display ? (display => {%$display}) : ()),
            (defined($domain->field_unit($path))
                ? (unit => $domain->field_unit($path)) : ()),
            (defined($domain->field_behavior($path))
                ? (behavior => $domain->field_behavior($path)) : ()),
            (defined($link) ? (link => $link) : ()),
            (defined($html_format) ? (html_format => $html_format) : ()),
            ($dimension ? (dimension => {%$dimension}) : ()),
        };
    }
    for my $table (@{Selecto::Components::Contract::joined_tables($domain, $contract)}) {
        my ($association_name, $association, $schema) = @$table;
        my $association_fields = $association->fields;
        my $group_label = _picker_group_label($self, $domain, $contract, $association_name);
        for my $field (sort keys %$association_fields) {
            my $path = "$association_name.$field";
            next if !$include_internal && !$domain->field_is_public($path);
            my $link = _field_link(
                $domain,
                $path,
                $schema->{columns}{$field},
            );
            my $display = ref($display_map->{$path}) eq 'HASH' ? $display_map->{$path} : undef;
            my $html_format = _field_html_format(
                $path,
                $html_formats->{$path},
                $display,
            );
            my $dimension = $dimensions_by_key->{$path}
                // $dimensions_by_display->{$path};
            my $field_label = _field_label(
                $path,
                $schema->{columns}{$field},
                _humanize($field),
            );
            my $label = $dimension ? $dimension->{label}
                : join ' - ', (map { _humanize($_) } split /\./, $association_name), $field_label;
            $label = $self->localize(
                $domain, "fields.$path.label", $label,
                {kind => 'field', path => $path, attribute => 'label'},
            );
            my $description = $self->_field_description($domain, $path);
            push @catalog, {
                path => $path,
                label => $label,
                (defined($description) ? (description => $description) : ()),
                type => $association_fields->{$field},
                association => $association_name,
                picker_group_label => $group_label,
                internal => $domain->field_is_public($path) ? 0 : 1,
                denormalizing => $association->cardinality eq 'many' ? 1 : 0,
                (_picker_hidden_id($path, $schema->{primary_key}, $dimension,
                    \%visible_id, {})
                    || (ref($schema->{columns}{$field}) eq 'HASH' && $schema->{columns}{$field}{picker_hidden})
                    ? (picker_hidden => 1) : ()),
                ($display ? (display => {%$display}) : ()),
                (defined($domain->field_unit($path))
                    ? (unit => $domain->field_unit($path)) : ()),
                (defined($domain->field_behavior($path))
                    ? (behavior => $domain->field_behavior($path)) : ()),
                (defined($link) ? (link => $link) : ()),
                (defined($html_format) ? (html_format => $html_format) : ()),
                ($dimension ? (dimension => {%$dimension}) : ()),
            };
        }
    }
    # A filtered relationship may itself contain a dimension.  These
    # paths are especially useful for tenant-defined option groups: the
    # relationship holds the stable ID, while Explorer presents only the
    # dimension's descriptive value.  Direct dimensions were already
    # added by the loop above; add only nested display paths here.
    for my $path (sort keys %$dimensions_by_display) {
        next unless $path =~ /\A[^.]+\.[^.]+\.[^.]+\z/;
        my $dimension = $dimensions_by_display->{$path};
        next if !$include_internal && (
            !$domain->field_is_public($path) || $dimension->{denormalizing}
        );
        my $label = $self->localize(
            $domain, "fields.$path.label", $dimension->{label},
            {kind => 'field', path => $path, attribute => 'label'},
        );
        my $display = ref($display_map->{$path}) eq 'HASH' ? $display_map->{$path} : undef;
        push @catalog, {
            path => $path,
            label => $label,
            type => $dimension->{display_type},
            association => $dimension->{association},
            picker_group_label => _picker_group_label(
                $self, $domain, $contract, $dimension->{association},
            ),
            internal => $domain->field_is_public($path) ? 0 : 1,
            denormalizing => $dimension->{denormalizing} ? 1 : 0,
            ($display ? (display => {%$display}) : ()),
            (defined($domain->field_unit($path))
                ? (unit => $domain->field_unit($path)) : ()),
            (defined($domain->field_behavior($path))
                ? (behavior => $domain->field_behavior($path)) : ()),
            dimension => {%$dimension},
        };
    }
    @catalog = sort {
        lc($a->{label}) cmp lc($b->{label})
            || $a->{label} cmp $b->{label}
            || $a->{path} cmp $b->{path}
    } @catalog;
    my $catalog = \@catalog;
    $cache->{$cache_key} = $catalog if ref($cache) eq 'HASH';
    return $catalog;
}

# Technical ids stay out of the pickers: a field named id or ending in _id,
# and a root association owner key, except the root primary key. A domain
# keeps identifiers its users know (client or account numbers) visible by
# listing them in components.picker_visible_id_paths.
sub _picker_hidden_id ($path, $primary_key, $dimension, $visible, $reference_keys) {
    return 0 if $visible->{$path};
    return 1 if $dimension && $path eq $dimension->{key_field};
    my ($field) = $path =~ /([^.]+)\z/;
    return 0 unless $field eq 'id' || $field =~ /_id\z/
        || (index($path, '.') < 0 && $reference_keys->{$field});
    return 0 if index($path, '.') < 0 && $field eq ($primary_key // 'id');
    return 1;
}

sub _picker_group_label ($self, $domain, $contract, $association_path) {
    my ($first) = split /\./, $association_path;
    my $assoc = ref($contract->{source}) eq 'HASH'
        && ref($contract->{source}{associations}) eq 'HASH'
        ? $contract->{source}{associations}{$first} : undef;
    my $default = ref($assoc) eq 'HASH' && defined($assoc->{label}) && !ref($assoc->{label}) && length($assoc->{label})
        ? "$assoc->{label}" : _humanize($first);
    return $self->localize(
        $domain, "associations.$first.label", $default,
        {kind => 'association', path => $first, attribute => 'label'},
    );
}

sub _star_dimensions ($domain) {
    my (%by_key, %by_display);
    my $associations = $domain->associations;
    my $contract = Selecto::Components::Contract::view($domain);
    my $source = ref($contract) eq 'HASH' && ref($contract->{source}) eq 'HASH'
        ? $contract->{source} : {};
    my $source_associations = ref($source->{associations}) eq 'HASH'
        ? $source->{associations} : {};
    my $schemas = ref($contract) eq 'HASH'
        && ref($contract->{schemas}) eq 'HASH' ? $contract->{schemas} : {};
    for my $name (sort keys %$associations) {
        my $association = $associations->{$name};
        _record_star_dimension(
            $domain, $contract, \%by_key, \%by_display, $association, $name, '', 0, $source,
        );
        my %nested_names = map { $_ => 1 } keys %{$association->associations};
        my $association_spec = $source_associations->{$name};
        my $queryable = ref($association_spec) eq 'HASH'
            ? $association_spec->{queryable} : $association->queryable;
        my $schema = defined($queryable) ? $schemas->{$queryable} : undef;
        $nested_names{$_} = 1 for keys %{
            ref($schema) eq 'HASH' && ref($schema->{associations}) eq 'HASH'
                ? $schema->{associations} : {}
        };
        for my $nested_name (sort keys %nested_names) {
            my $resolved = eval {
                $domain->resolve_association("$name.$nested_name")
            };
            next unless $resolved && $resolved->{association};
            _record_star_dimension(
                $domain, $contract, \%by_key, \%by_display, $resolved->{association},
                "$name.$nested_name", $name,
                $association->cardinality eq 'many' ? 1 : 0, $schema,
            );
        }
    }
    return (\%by_key, \%by_display);
}

sub _record_star_dimension (
    $domain, $contract, $by_key, $by_display, $association, $association_path,
    $parent_path, $ancestor_denormalizing, $parent_rel
) {
    my $spec = Selecto::Components::Contract::dimension_spec(
        $contract, $association_path, $association, $parent_rel,
    ) or return;
    my $key_field = length($parent_path)
        ? "$parent_path.$spec->{key_column}"
        : $spec->{key_column};
    my $display_field = "$association_path.$spec->{display_column}";
    my $display_type = $association->fields->{$spec->{display_column}};
    my $label = $spec->{display_name};
    $label = _humanize($association_path =~ s/.*\.//r)
        unless defined($label) && length($label);
    my $key_metadata = $domain->field_metadata($key_field);
    my $key_label = _field_label($key_field, $key_metadata, $label . ' ID');
    my $dimension = {
        association => $association_path,
        key_field => $key_field,
        display_field => $display_field,
        display_type => $display_type,
        label => $label,
        key_label => $key_label,
        denormalizing => (
            $ancestor_denormalizing || $association->cardinality eq 'many'
        ) ? 1 : 0,
    };
    die "more than one star dimension uses key $key_field\n" if $by_key->{$key_field};
    $by_key->{$key_field} = $dimension;
    $by_display->{$display_field} = $dimension;
}

sub _field_link ($domain, $path, $column) {
    return undef unless ref($column) eq 'HASH' && exists($column->{link});
    my $link = $column->{link};
    die "link metadata for $path must be an object\n" unless ref($link) eq 'HASH';
    my $template = $link->{url_template};
    die "link URL template for $path must be a safe application path containing {{id}}\n"
        unless defined($template) && !ref($template)
            && "$template" =~ m{\A/(?!/)[^\x00-\x20\x7f\\]*\{\{id\}\}[^\x00-\x20\x7f\\]*\z}
            && do { my $rest = "$template"; $rest =~ s/\{\{id\}\}//g; $rest !~ /[{}]/ };
    my $id_field = exists($link->{id_field}) ? $link->{id_field} : 'id';
    die "link id field for $path must be a relative field name\n"
        unless defined($id_field) && !ref($id_field)
            && "$id_field" =~ /\A[A-Za-z_][A-Za-z0-9_]*\z/;
    my ($association) = "$path" =~ /\A(.+)\.[^.]+\z/;
    my $resolved_id_field = defined($association) ? "$association.$id_field" : "$id_field";
    my $resolved = eval { $domain->resolve($resolved_id_field) };
    die "link id field $resolved_id_field for $path is not queryable\n" unless $resolved;
    my $id_meta = $domain->field_metadata($resolved_id_field);
    return undef if ref($id_meta) eq 'HASH' && ($id_meta->{hidden} || $id_meta->{redacted});
    return {
        url_template => "$template",
        id_field => $resolved_id_field,
    };
}

sub _field_html_format ($path, $format = undef, $display = undef) {
    $format = $display->{html_format} if !defined($format) && ref($display) eq 'HASH' && exists($display->{html_format});
    return undef unless defined $format;
    die "HTML format for $path must be vin_last_six\n"
        unless !ref($format) && "$format" eq 'vin_last_six';
    return "$format";
}

sub _field_label ($path, $column, $fallback = undef) {
    $fallback //= _humanize($path);
    return $fallback unless ref($column) eq 'HASH' && exists($column->{label});
    my $label = $column->{label};
    die "label for $path must be a non-empty scalar no longer than 80 characters\n"
        if !defined($label) || ref($label) || !length("$label") || length("$label") > 80
        || "$label" =~ /[\x00-\x1f\x7f]/;
    return "$label";
}

# A field's description (Selecto::Domain::field_description), localized as
# fields.<path>.description; undef when it has none.
sub _field_description ($self, $domain, $path) {
    my $description = eval { $domain->field_description($path) };
    return undef unless defined $description;
    return $self->localize(
        $domain, "fields.$path.description", $description,
        {kind => 'field', path => $path, attribute => 'description'},
    );
}

sub field_map ($self, $domain, $rows_of = undef) {
    my $cache_key = join "\x1f", 'field-map', $domain->fingerprint, $rows_of // '';
    my $cache = $self->{_catalog_cache};
    return $cache->{$cache_key} if ref($cache) eq 'HASH' && exists $cache->{$cache_key};
    my $map = { map { $_->{path} => { %$_ } }
        @{$self->field_catalog($domain, {rows_of => $rows_of})} };
    $cache->{$cache_key} = $map if ref($cache) eq 'HASH';
    return $map;
}

# Filters always describe root rows (a retarget's context). A retargeted
# grain adds its own fields, prefixed with the target path, which the root
# domain resolves through the same join.
sub filter_catalog ($self, $domain, $rows_of = undef) {
    my $catalog = $self->_root_filter_catalog($domain);
    return $catalog unless defined $rows_of;
    my %present = map { $_->{path} => 1 } @$catalog;
    return [@$catalog, grep { !$present{$_->{path}} }
        @{$self->field_catalog($domain, {rows_of => $rows_of})}];
}

sub _root_filter_catalog ($self, $domain) {
    my %extra = map { $_ => 1 } @{$self->filter_fields};
    my $components = $domain->components;
    my $choice_specs = ref($components->{filter_choices}) eq 'HASH'
        ? $components->{filter_choices} : {};
    my $hidden_paths = ref($components->{filter_picker_hidden_paths}) eq 'ARRAY'
        ? $components->{filter_picker_hidden_paths} : [];
    my @catalog = map {
        my $field = $_;
        my %filter_field = %$field;
        delete $filter_field{picker_hidden};
        my $choice = $choice_specs->{$field->{path}};
        my $picker_hidden = (ref($choice) eq 'HASH' && $choice->{picker_hidden})
            || grep {
                $field->{path} eq $_ || index($field->{path}, "$_.") == 0
            } @$hidden_paths;
        ref($choice) eq 'HASH' ? {
            %filter_field,
            label => $self->localize(
                $domain, "components.filter_choices.$field->{path}.label",
                $choice->{label},
                {kind => 'filter_choice', path => $field->{path}, attribute => 'label'},
            ),
            (defined($choice->{description}) ? (description => $self->localize(
                $domain, "components.filter_choices.$field->{path}.description", $choice->{description},
                {kind => 'filter_choice', path => $field->{path}, attribute => 'description'},
            )) : ()),
            filter_choices => [map { {%$_} } @{$choice->{choices}}],
            # An internal field the host did not list is filterable only
            # through its declared choices.
            ($field->{internal} && !$extra{$field->{path}} ? (choices_only => 1) : ()),
            ($picker_hidden ? (picker_hidden => 1) : ()),
        } : {%filter_field, ($picker_hidden ? (picker_hidden => 1) : ())}
    } grep { !$_->{internal} || $extra{$_->{path}} || $choice_specs->{$_->{path}} }
        @{$self->field_catalog($domain, {include_internal => 1})};
    for my $path (sort keys %$choice_specs) {
        my $choice = $choice_specs->{$path};
        next unless ref($choice->{conditional}) eq 'HASH';
        my $conditional = $choice->{conditional};
        my $when = $domain->resolve($conditional->{when_field});
        my $present = $domain->resolve($conditional->{present_field});
        my $absent = $domain->resolve($conditional->{absent_field});
        die "conditional filter $path references an unavailable field\n"
            unless $when && $present && $absent;
        die "conditional filter $path must compare the same field type\n"
            unless $present->{type} eq $absent->{type};
        push @catalog, {
            path => $path,
            label => $self->localize(
                $domain, "components.filter_choices.$path.label", $choice->{label},
                {kind => 'filter_choice', path => $path, attribute => 'label'},
            ),
            (defined($choice->{description}) ? (description => $self->localize(
                $domain, "components.filter_choices.$path.description", $choice->{description},
                {kind => 'filter_choice', path => $path, attribute => 'description'},
            )) : ()),
            type => $present->{type},
            filter_choices => [map { {%$_} } @{$choice->{choices}}],
            conditional => {%$conditional},
            ((grep { !$domain->field_is_public($conditional->{$_}) }
                qw(when_field present_field absent_field)) ? (choices_only => 1) : ()),
            ($choice->{picker_hidden} ? (picker_hidden => 1) : ()),
        };
    }
    $self->_add_dimension_choices($domain, \@catalog);
    $self->_add_column_lookups($domain, \@catalog);
    return \@catalog;
}

sub _add_column_lookups ($self, $domain, $catalog) {
    my $controller = $self->{_localization_controller};
    return if $self->lookup_callers && !$controller;
    my @open = grep {
        !(ref($_->{filter_choices}) eq 'ARRAY' && @{$_->{filter_choices}}) && !$_->{conditional}
    } @$catalog;
    my $specs = $self->column_lookup_specs($controller, $domain, [map { $_->{path} } @open], mode => 'filter');
    for my $field (@open) {
        $field->{lookup} = $specs->{$field->{path}} if $specs->{$field->{path}};
    }
    return;
}

sub lists_dimension_whole ($self, $path) {
    return defined($path) && (grep { $_ eq $path } @{$self->dimension_filter_choices}) ? 1 : 0;
}

use constant MAX_DIMENSION_CHOICES => 200;

# Filters on an opted-in star dimension (dimension_filter_choices) choose from its table:
# on the key field the value is the key and the label the display text (pick "Delivered",
# filter status D); on the display field both are the display text. Declared filter
# choices win. Read once per request copy (for_request), never cached across requests,
# so each tenant sees its own rows; a table over MAX_DIMENSION_CHOICES rows, or one that
# can't be read, keeps the free-text filter.
sub _add_dimension_choices ($self, $domain, $catalog) {
    my @wanted = @{$self->dimension_filter_choices};
    my $controller = $self->{_localization_controller};
    return unless @wanted && $controller;
    my ($by_key, $by_display) = _star_dimensions($domain);
    my %dimension = map { $_->{association} => $_ } values %$by_key;
    for my $path (@wanted) {
        my $dimension = $dimension{$path} or next;
        my $rows = $self->{_dimension_choice_rows}{$domain->fingerprint}{$path}
            //= $self->_dimension_choice_rows($domain, $controller, $path);
        next unless @$rows;
        my %choices = (
            $dimension->{key_field} => [map { {value => $_->[0], label => $_->[1]} } @$rows],
            $dimension->{display_field} => do {
                my %seen;
                [map { {value => $_->[1], label => $_->[1]} } grep { !$seen{$_->[1]}++ } @$rows];
            },
        );
        for my $field (@$catalog) {
            my $choices = $choices{$field->{path}} or next;
            next if ref($field->{filter_choices}) eq 'ARRAY' && @{$field->{filter_choices}};
            $field->{filter_choices} = [map { {%$_} } @$choices];
        }
    }
}

# [[key, display], ...] from a star dimension's table, by display text; [] if it can't be
# listed (not a plain one-row lookup, too many rows, or the read failed).
sub _dimension_choice_rows ($self, $domain, $controller, $path) {
    my $rows = eval {
        my $association = $domain->resolve_association($path);
        $association = $association->{association} if ref($association) eq 'HASH';
        my $contract = Selecto::Components::Contract::view($domain);
        my $dim = Selecto::Components::Contract::dimension_spec($contract, $path, $association);
        die "not a star dimension\n" unless $dim;
        # A filtered or tenant-scoped relation is not a plain lookup table.
        die "conditional dimension\n" if @{$association->v3_where // []}
            || @{$association->scope_pairs // []} || @{$association->unbound_target_scopes // []}
            || defined($association->target_tenant_field) || defined($association->target_scope_key)
            || @{$association->conditions // []} || $association->through;
        my $request = $self->{_request_config} ? $self : $self->for_request($controller);
        my $dbh = $request->engine($controller)->adapter->dbh;
        my ($table, $key, $display) = ($association->table, $association->related_key, $dim->{display_column});
        die "incomplete dimension\n" unless defined($table) && defined($key) && defined($display);
        my $sql = sprintf 'SELECT %s, %s FROM %s WHERE %s IS NOT NULL AND %s IS NOT NULL ORDER BY %s LIMIT %d',
            (map { $dbh->quote_identifier($_) } $key, $display, $table, $key, $display, $display),
            MAX_DIMENSION_CHOICES + 1;
        $dbh->selectall_arrayref($sql);
    };
    unless ($rows) {
        my $error = $@ // '';
        $controller->app->log->warn("Selecto dimension filter choices for $path unavailable: $error")
            if $controller->can('app') && $error !~ /\A(?:not a star dimension|conditional dimension|incomplete dimension)\n\z/;
        return [];
    }
    return [] if @$rows > MAX_DIMENSION_CHOICES;
    # Keys are trimmed (fixed-width codes come back padded: 'A '); a value with a comma, or a
    # display text with surrounding blanks, can't be a filter choice and is left out.
    my (%seen, @rows);
    for my $row (@$rows) {
        my ($key, $display) = map { "$_" } @$row;
        $key =~ s/\A\s+|\s+\z//g;
        next unless length($key) && length($display) && $key !~ /,/ && $display !~ /,/
            && $display !~ /\A\s|\s\z/ && !$seen{$key}++;
        push @rows, [$key, $display];
    }
    return \@rows;
}

sub filter_map ($self, $domain, $rows_of = undef) {
    return {map { $_->{path} => { %$_ } } @{$self->filter_catalog($domain, $rows_of)}};
}

sub query_field_map ($self, $domain, $rows_of = undef) {
    my $cache_key = join "\x1f", 'query-field-map', $domain->fingerprint, $rows_of // '';
    my $cache = $self->{_catalog_cache};
    return $cache->{$cache_key} if ref($cache) eq 'HASH' && exists $cache->{$cache_key};
    my $map = {
        map { $_->{path} => { %$_ } }
        @{$self->field_catalog($domain, {include_internal => 1, rows_of => $rows_of})}
    };
    $cache->{$cache_key} = $map if ref($cache) eq 'HASH';
    return $map;
}

sub resolved_default_fields ($self, $domain, $rows_of = undef) {
    my $map = $self->detail_column_map($domain, undef, $rows_of);
    my @defaults = defined($rows_of)
        ? @{$self->_retarget_or_die($domain, $rows_of)->{default_selected}}
        : @{$self->default_fields // []};
    my @configured = grep { $map->{$_} } @defaults;
    return \@configured if @configured;
    my $catalog = [grep { !$_->{picker_hidden} }
        @{$self->field_catalog($domain, {rows_of => $rows_of})}];
    return [map { $_->{path} } @{$catalog}[0 .. _last_index($catalog, 6)]];
}

sub resolved_default_group ($self, $domain, $rows_of = undef) {
    my $map = $self->field_map($domain, $rows_of);
    my @configured = grep { $map->{$_} } @{$self->default_group // []};
    return \@configured if @configured;
    my $catalog = $self->field_catalog($domain, {rows_of => $rows_of});
    my ($first) = grep { $_->{type} !~ /\A(?:integer|decimal|number|float|boolean)\z/i }
        grep { !$_->{picker_hidden} } @$catalog;
    ($first) = grep { !$_->{picker_hidden} } @$catalog
        unless $first;
    $first //= $catalog->[0];
    return [$first->{path}];
}

sub measure ($self, $id, $domain = undef, $rows_of = undef) {
    my $measures = defined($domain)
        ? $self->measures_for_domain($domain, $rows_of) : $self->measures;
    for my $measure (@$measures) {
        return { %$measure } if $measure->{id} eq $id;
    }
    return undef;
}

sub measures_for_domain ($self, $domain, $rows_of = undef) {
    my $cache_key = join "\x1f", 'measures', $domain->fingerprint, $rows_of // '';
    my $cache = $self->{_catalog_cache};
    return $cache->{$cache_key} if ref($cache) eq 'HASH' && exists $cache->{$cache_key};
    my $fields = $self->field_map($domain, $rows_of);
    my @measures = map {
        my $measure = $_;
        my $source = defined($measure->{field}) ? $fields->{$measure->{field}} : undef;
        my $source_unit = ref($source) eq 'HASH' ? $source->{unit} : undef;
        my $unit = Selecto::Analytics::UnitRegistry->aggregate_unit(
            $source_unit, $measure->{aggregate},
        );
        +{
            %$measure,
            label => $self->localize(
                $domain, "measures.$measure->{id}.label", $measure->{label},
                {kind => 'measure', id => $measure->{id}, attribute => 'label'},
            ),
            type => defined($measure->{field}) ? $fields->{$measure->{field}}{type} : 'rows',
            curated => 1,
            (defined($source_unit) ? (source_unit => $source_unit) : ()),
            (ref($source) eq 'HASH' && defined($source->{behavior})
                ? (source_behavior => $source->{behavior}) : ()),
            (ref($source) eq 'HASH' && defined($source->{picker_group_label})
                ? (picker_group_label => $source->{picker_group_label}) : ()),
            (ref($source) eq 'HASH' && defined($source->{picker_group_key})
                ? (picker_group_key => $source->{picker_group_key}) : ()),
            (defined($unit) ? (unit => $unit) : ()),
        }
    } grep {
        !defined($_->{field}) || exists($fields->{$_->{field}})
    } @{$self->measures};
    require Selecto::RatioMeasures;
    my $ratios = Selecto::RatioMeasures->definitions($domain);
    for my $id (defined($rows_of) ? () : sort keys %$ratios) {
        my $r = $ratios->{$id};
        next unless exists($fields->{$r->{numerator}{field}}) && exists($fields->{$r->{denominator}{field}});
        die "ratio measure ID conflicts with a configured measure: $id\n" if grep { $_->{id} eq $id } @measures;
        push @measures, {
            %$r, id => $id, aggregate => 'ratio_of_sums', ratio => 1,
            type => 'decimal', curated => 1, source_behavior => 'ratio',
            label => $self->localize($domain, "measures.$id.label", $r->{label},
                {kind => 'measure', id => $id, attribute => 'label'}),
        };
    }
    my %seen = map { $_->{id} => 1 } @measures;
    unless (grep { !defined($_->{field}) && $_->{aggregate} eq 'count' } @measures) {
        push @measures, {
            id => '__row_count__',
            label => $self->localize(
                $domain, 'measures.row_count.label', 'Row count',
                {kind => 'measure', id => '__row_count__', attribute => 'label'},
            ),
            aggregate => 'count',
            type => 'rows', curated => 0, builtin => 1,
            unit => {kind => 'count'},
        };
        $seen{'__row_count__'} = 1;
    }
    for my $column (@{$self->field_catalog($domain, {rows_of => $rows_of})}) {
        my $id = $seen{$column->{path}} ? 'field:' . $column->{path} : $column->{path};
        my $aggregate = _default_measure_function($column->{type});
        my $unit = Selecto::Analytics::UnitRegistry->aggregate_unit(
            $column->{unit}, $aggregate,
        );
        push @measures, {
            id => $id,
            label => $column->{label},
            aggregate => $aggregate,
            field => $column->{path},
            type => $column->{type},
            curated => 0,
            ($column->{picker_hidden} ? (picker_hidden => 1) : ()),
            (defined($column->{picker_group_label})
                ? (picker_group_label => $column->{picker_group_label}) : ()),
            (defined($column->{picker_group_key})
                ? (picker_group_key => $column->{picker_group_key}) : ()),
            (defined($column->{unit}) ? (source_unit => $column->{unit}) : ()),
            (defined($column->{behavior})
                ? (source_behavior => $column->{behavior}) : ()),
            (defined($unit) ? (unit => $unit) : ()),
        };
        $seen{$id} = 1;
    }
    my $measures = \@measures;
    $cache->{$cache_key} = $measures if ref($cache) eq 'HASH';
    return $measures;
}

sub default_measure ($self, $domain, $rows_of = undef) {
    my $measures = $self->measures_for_domain($domain, $rows_of);
    return { %{$measures->[0]} };
}

sub measure_catalog ($self, $domain, $rows_of = undef) {
    return [map {
        my $measure = $_;
        {
            path => $measure->{id},
            label => $measure->{label},
            type => $measure->{type},
            field => $measure->{field},
            default_function => $measure->{aggregate},
            ($measure->{picker_hidden} ? (picker_hidden => 1) : ()),
            (defined($measure->{picker_group_label})
                ? (picker_group_label => $measure->{picker_group_label}) : ()),
            (defined($measure->{picker_group_key})
                ? (picker_group_key => $measure->{picker_group_key}) : ()),
            (defined($measure->{source_unit})
                ? (source_unit => $measure->{source_unit}) : ()),
            (defined($measure->{source_behavior})
                ? (source_behavior => $measure->{source_behavior}) : ()),
            (defined($measure->{unit}) ? (unit => $measure->{unit}) : ()),
        }
    } @{$self->measures_for_domain($domain, $rows_of)}];
}

sub measure_functions ($self, $type, $row_count = 0) {
    return [[count => 'Count']] if $row_count;
    return [
        [count => 'Count'], [count_distinct => 'Count distinct'],
        [avg => 'Average'], [sum => 'Sum'], [min => 'Minimum'], [max => 'Maximum'],
        [buckets => 'Buckets'], [age_buckets => 'Age buckets'],
    ] if $self->numeric_type($type);
    return [
        [count => 'Count'], [count_distinct => 'Count distinct'],
        [min => 'Minimum'], [max => 'Maximum'], [age_buckets => 'Age buckets'],
    ] if $self->temporal_type($type);
    return [
        [count => 'Count'], [true_count => 'True count'], [false_count => 'False count'],
        [true_percentage => 'Percent true'],
    ] if $self->boolean_type($type);
    return [
        [count => 'Count'], [count_distinct => 'Count distinct'],
        [min => 'Minimum'], [max => 'Maximum'],
    ];
}

sub allows_measure_function ($self, $type, $function, $row_count = 0) {
    return scalar grep { $_->[0] eq $function } @{$self->measure_functions($type, $row_count)};
}

sub group_formats ($self, $type) {
    return [
        [default => 'Default'],
        (map { [$_->{id}, $_->{label}] } grep { !$_->{display} } @DATE_FORMATS),
        [age_buckets => 'Age buckets'],
        [custom_buckets => 'Relative date buckets'],
        [year_buckets => 'Year buckets'],
        [month_buckets => 'Month buckets'],
    ] if $self->temporal_type($type);
    return [[default => 'Default'], [buckets => 'Buckets'], [age_buckets => 'Age buckets']] if $self->numeric_type($type);
    return [[default => 'Default'], [text_prefix => 'Text prefix']]
        if defined($type) && !ref($type) && "$type" =~ /(?:string|text|char|citext)/i;
    return [[default => 'Default']];
}

sub allows_group_format ($self, $type, $format) {
    $format = 'default' unless defined($format) && length("$format");
    return scalar grep { $_->[0] eq "$format" } @{$self->group_formats($type)};
}

sub date_formats ($self) { return [map { { %$_ } } @DATE_FORMATS]; }

sub allows_date_format ($self, $format) {
    return 1 unless defined($format) && length("$format");
    return scalar grep { $_->{id} eq "$format" } @DATE_FORMATS;
}

sub temporal_type ($self, $type) {
    return defined($type) && !ref($type) && "$type" =~ /(?:date|time)/i ? 1 : 0;
}

sub numeric_type ($self, $type) {
    return defined($type) && !ref($type)
        && "$type" =~ /\A(?:integer|int|smallint|bigint|id|decimal|number|numeric|float|double|real)\z/i
        ? 1 : 0;
}

sub boolean_type ($self, $type) {
    return defined($type) && !ref($type) && "$type" =~ /\A(?:bool|boolean)\z/i ? 1 : 0;
}

sub filter_operators ($self, $type) {
    return [
        [eq => 'is'],
        [is_null => 'is empty'],
        [not_null => 'is not empty'],
    ] if $self->boolean_type($type);
    return [
        [eq => 'on'], [ne => 'not on'],
        [gt => 'after'], [gte => 'on or after'],
        [lt => 'before'], [lte => 'on or before'],
        [between => 'between'], [date_shortcut => 'quick select'],
        [is_null => 'is empty'], [not_null => 'is not empty'],
    ] if $self->temporal_type($type);
    return [
        [eq => 'equals'], [ne => 'does not equal'],
        [gte => 'at least'], [gt => 'greater than'],
        [lte => 'at most'], [lt => 'less than'],
        [between => 'between'], [in => 'one of'], [not_in => 'not one of'],
        [is_null => 'is empty'], [not_null => 'is not empty'],
    ] if $self->numeric_type($type);
    return [
        [eq => 'equals'], [ne => 'does not equal'], [in => 'one of'],
        [not_in => 'not one of'],
        (($type // '') =~ /\A(?:string|text)\z/ ? (
            [text_contains_ci => 'contains (ignore case)'],
            [starts_with_ci => 'starts with (ignore case)'],
            [ends_with_ci => 'ends with (ignore case)'],
            [text_contains => 'contains (match case)'],
            [starts_with => 'starts with (match case)'],
            [ends_with => 'ends with (match case)'],
        ) : ()),
        [is_null => 'is empty'], [not_null => 'is not empty'],
    ];
}

sub allows_filter_operator ($self, $type, $operator) {
    return scalar grep { $_->[0] eq $operator } @{$self->filter_operators($type)};
}

sub filter_input_type ($self, $type) {
    return 'date' if defined($type) && !ref($type) && lc("$type") eq 'date';
    return 'datetime-local' if $self->temporal_type($type);
    return 'number' if $self->numeric_type($type);
    return 'text';
}

sub date_shortcuts ($self) { return Selecto::Components::DateShortcut->choices; }

sub query_params_enabled ($self, $domain) {
    return 1 unless blessed($domain) && $domain->can('components');
    my $components = $domain->components;
    return 1 unless ref($components) eq 'HASH' && exists $components->{query_params};
    return $components->{query_params} ? 1 : 0;
}

sub validate_domain ($self, $domain) {
    my $map = $self->field_map($domain);
    my $detail_map = $self->detail_column_map($domain);
    # A default field or measure on a field withheld from this request
    # (internal, for example by a host field policy) is valid: the resolved
    # defaults and measures_for_domain leave it out.
    my %internal = map { $_->{path} => $_ }
        @{$self->field_catalog($domain, {include_internal => 1})};
    for my $field (@{$self->default_fields}) {
        die "configured explorer field $field is outside the domain\n"
            unless $detail_map->{$field} || $internal{$field};
    }
    for my $field (@{$self->default_group}) {
        die "configured explorer field $field is outside the domain\n"
            unless $map->{$field} || $internal{$field};
    }
    for my $measure (@{$self->measures}) {
        next unless defined $measure->{field};
        my $source = $internal{$measure->{field}};
        die "configured measure field $measure->{field} is outside the domain\n"
            unless $source;
        die "configured measure function $measure->{aggregate} is unavailable for $measure->{field}\n"
            unless $self->allows_measure_function(
                $source->{type}, $measure->{aggregate}, 0
            );
    }
    return $self;
}

sub _last_index ($catalog, $maximum) {
    my $last = @$catalog - 1;
    return $last < $maximum - 1 ? $last : $maximum - 1;
}

sub _bulk_action_spec ($spec) {
    return 0 unless ref($spec) eq 'HASH';
    my $place = ref($spec->{form}) eq 'HASH' ? lc($spec->{form}{place} // '') : '';
    return 0 if $place eq 'detail';
    return 1 if ref($spec->{targets}) eq 'HASH' || ref($spec->{groups}) eq 'HASH';
    return 1 if $place =~ /\A(?:toolbar|row_dialog|row_inline)\z/;
    return 0 if exists($spec->{insert}) && !exists($spec->{update}) && !exists($spec->{delete}) && !exists($spec->{host}) && !exists($spec->{events}) && !exists($spec->{cases});
    return 1 if grep { exists $spec->{$_} } qw(update delete upsert host events cases);
    return 0;
}

sub _humanize ($value) { return humanize($value); }

sub _default_measure_function ($type) {
    return 'avg' if defined($type) && !ref($type) && "$type" =~ /\A(?:float|double|real)\z/i;
    return 'count';
}

1;

__END__

=encoding utf8

=head1 NAME

Selecto::Components::Config - Validated configuration for one Selecto explorer

=head1 SYNOPSIS

    use Selecto::Components::Config;

    my $config = Selecto::Components::Config->new(
        id             => 'products',
        title          => 'Products',
        path           => '/explore/products',
        engine_factory => sub ($c, $context = {}) { $engine },
        default_limit  => 50,
    );

    my $request_config = $config->for_request($c);
    my $catalog = $request_config->field_catalog($engine->domain);

=head1 DESCRIPTION

This class holds one explorer's options and validates them. Hosts normally
never construct it themselves: the L<Selecto::Components> plugin builds one
for each entry of its C<explorers> hash. It fills in C<id>, a default C<path>
and a default C<title>, and copies the plugin-level C<websocket_context>,
C<websocket_session_options> and C<lazy_view_controls> defaults.

Every option, with its default, range and callback signature, is documented
in L<Selecto::Components/EXPLORER OPTIONS>. C<new> dies with a
one-line message for any invalid value.

=head1 METHODS

The methods most useful to hosts and to code that works with an explorer
model (C<< $model->{config} >>) are listed here. Other methods serve the
renderer and may change.

=head2 new

    my $config = Selecto::Components::Config->new(%options);

Validates and returns the configuration. C<id>, C<title>, C<path> and
C<engine_factory> are required.

=head2 for_request

    my $request_config = $config->for_request($controller);

Returns a shallow copy bound to one request. The copy resolves the theme,
page shell, export permission and localized catalogs once and caches them.
L<Selecto::Components::Explorer/model> does this for you.

=head2 engine

    my $engine = $config->engine($controller);

Parses host query options, stashes their effective values and calls
C<engine_factory>, checking that it returned a L<Selecto::Engine>.
C<engine($controller, $input)> explicitly supplies message or saved-query
input; omitted input comes from the current request or message.

=head2 export_allowed

    my $ok = $request_config->export_allowed;

Returns the C<export_authorizer> decision, or true without one. A request
copy asks once and remembers the answer.

=head2 query_params_enabled

    my $shareable = $config->query_params_enabled($domain);

False when the domain sets C<< components => {query_params => 0} >>.

=head2 field_catalog, filter_catalog, measure_catalog

    my $fields = $request_config->field_catalog($domain);

These return the localized, sorted pickers the UI offers: each entry has a
C<path>, a C<label> and a C<type>, plus presentation metadata.
C<< field_catalog($domain, {include_internal => 1}) >> adds internal fields.

=head2 localize

    my $text = $request_config->localize($domain, 'fields.unit_price.label', 'Unit price');

Runs the configured C<localizer> for one semantic term. See
L<Selecto::Components::I18N>.

=head2 localization_terms

    my $terms = $config->localization_terms($domain);

Lists every term this explorer can localize, including its title and curated
measures.

=head1 SECURITY-RELEVANT OPTIONS

=over 4

=item query_options

A host-declared array of closed string choices, parsed before the engine is
built. For example:

    query_options => [{
        name => 'backend', label => 'Query backend',
        choices => [[postgresql => 'Live'], [duckdb => 'DuckDB snapshot']],
        default => 'postgresql', control => 'checkbox',
        checkbox_label => 'Use DuckDB snapshot',
        help_link => {href => '/snapshot-status', label => 'Snapshot status'},
        offered => sub ($c, $config) { ... },
    }],

C<control> defaults to C<select>. A checkbox needs exactly two choices: its
first choice is the default, and its second is the checked value. Names must
be unique lowercase identifiers, distinct from builder and transport keys.
C<offered> is an optional boolean or callback C<($controller, $config)>;
false hides the control and refuses non-default input. Invalid values are
errors. Missing and explicit default values select the default, which is
omitted from serialized URLs and saved queries. Changing the control runs
the query; ordinary form submission also works without JavaScript.

The component does not accept client-selected adapters: it only validates
these host-declared strings. Only the host's C<engine_factory> maps an option
to an engine, connection, adapter or trusted scope.

The factory receives C<($controller, {query_options =E<gt> {backend =E<gt>
'duckdb'}, input =E<gt> $raw_input})>. C<query_options> includes defaults.
C<input> is a deep copy of the request's raw parameter hash or the effective
WebSocket message after applying its patch. Changes to the copy do not affect
the request or parsed state.

A factory for an explorer with query options must accept a second argument,
e.g. C<sub ($c, $context = {})>. With declared options it is called as
C<($controller, $context)>; without declarations it is called as
C<($controller)>, exactly as before. There is no signature inspection or retry.

C<selecto_components_query_options> is stashed before the factory, action
and export authorizers, row-limit resolver and note resolver run. It lasts
through HTTP request rendering, or through one WebSocket message and its
cleanup callback, then is restored. Nested engine reads on that message use
the same raw input. Options participate in result/count cache and socket
session identities. API Console links carry non-default options as URL
parameters; the host Console integration must propagate them to its API.

=item results_note_resolver

An optional C<($controller, $config, $model)> callback returning plain text or
undef. HTML escapes the note above results in every view. Export callbacks
receive a query model (config, engine, domain, input, state and result query
metadata), before streaming; they must not require materialized rows.
JSON includes C<meta.results_note>. XLSX stores the note as a comment on
header cell A1, preserving the first-row header and data positions. CSV/TSV
omit it because an extra title/comment row would break machine readers.

=item label_domain

An optional L<Selecto::Domain> used to localize the page's C<domain.title>.
With C<query_options>, the page uses the Explorer's own C<title>, rather than
an alternative engine's title. Supply the page's original domain as
C<label_domain> to retain its localization namespace and title term. Without
query options, existing engine-domain localization is unchanged.

=item show_sql

Defaults to false. When true, every explorer response renders the Query Debug
panel with the generated SQL B<and its bound parameters>. Bound parameters
include the values of required predicates and scope filters, such as tenant
IDs, owner IDs and other row-level security inputs, as well as every filter
value a user typed. B<show_sql must be off in production.> Enable it only in
trusted development environments. The plugin logs a warning at registration
when an explorer enables it while the application runs in C<production> mode.

=item defer_count

Defaults to true. A Detail page fetches one row beyond its size, so a page
that ends the results is its own total. One with more after it would wait for
a count query; with C<defer_count> the page returns at once ("25 rows on this
page · counting…") and the browser asks the explorer's C<count> route
(C<PATH/count> with the page's query) for the total and pagination. It needs
the query in the URL: with C<query_params> off the page counts first. Set it
false to count before every such page returns.

=item export_authorizer, max_export_rows

Decide who may export, and cap the size of every all-rows query.
C<max_export_rows> is a positive integer up to 10000000 (default 10000), or a
callback C<($controller, $config)> returning such an integer. The callback
runs with validated options in the stash. C<export_row_limit> returns the
resolved value; a request copy remembers it for rendering and streaming.

=item dimension_filter_choices

Star dimensions, by association path, whose lookup tables may be listed
whole: C<['order_states']>. Default none. Filters on a listed dimension offer
its rows as choices. The pivot column chooser and chosen column headings then
include keys that no row uses, provided the association's declared tenant and
scope pairs carry the engine's whole read scope to the lookup table. In every
other case both read only keys that the engine's own read reaches. List only
reference tables that hold nothing private.

=item action_authorizer

Required for any action that declares a C<capability>. Without it, such
actions stay hidden. On the page and on the SPA bridge it is asked again with
the validated target, inputs and groups before a request is previewed (SPA)
or run.

=back

=head1 SEE ALSO

L<Selecto::Components>, L<Selecto::Components::Explorer>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
