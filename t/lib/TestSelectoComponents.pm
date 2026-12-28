package TestSelectoComponents;

use 5.034;
use strict;
use warnings;
use JSON::PP ();
use Mojolicious;
use Selecto;
use Selecto::Adapter ();
use Selecto::Components ();
use Selecto::Domain ();
use Selecto::Engine ();
use Selecto::Statement ();

our @ACTION_REQUESTS;
our @LOOKUP_REQUESTS;
our @ELIGIBILITY_REQUESTS;
our @SAVED_QUERY_REQUESTS;
our $CHOICE_SOURCE_CALLS = 0;
our @WEBSOCKET_MESSAGE_CLEANUPS;
our @SAVED_QUERIES = (
    {name => 'Zulu inventory', url => '/explore/products?q=1&view=detail&field=product_name&limit=25&page=1'},
    {name => 'alpha inventory', url => '/explore/products?q=1&view=detail&field=product_name&limit=25&page=1'},
    {name => 'Wrong explorer', url => '/explore/elsewhere?q=1'},
);

sub domain {
    return _domain();
}

sub private_domain {
    return _domain({ query_params => JSON::PP::false });
}

sub carrier_domain {
    return Selecto::Domain->parse({
        schema_version => 3,
        name => 'Carriers',
        source => {
            source_table => 'parties', primary_key => 'id', rows => 'shared',
            label_field => 'party_name',
            lookup => {
                search => [qw(party_name site_code city region)],
                show => [qw(id site_code city region)],
                order_by => [['party_name', 'asc'], ['id', 'asc']],
            },
            columns => {
                id => {type => 'integer', label => 'Party ID'},
                party_name => {type => 'string', label => 'Company'},
                site_code => {type => 'string', label => 'Site code'},
                city => {type => 'string', label => 'City'},
                region => {type => 'string', label => 'Region'},
                active => {type => 'string'},
            },
        },
        query_library => {
            segments => {
                carriers => {filters => [['eq', 'active', 'yes']]},
            },
            projections => {
                carrier_lookup => {fields => [qw(id party_name site_code city region)]},
            },
            orderings => {
                company_name => {order_by => [['party_name', 'asc'], ['id', 'asc']]},
            },
            views => {
                carrier_lookup => {
                    segments => ['carriers'], projection => 'carrier_lookup',
                    ordering => 'company_name',
                },
            },
        },
    }, strict => 1);
}

sub _domain {
    my ($components) = @_;
    return Selecto::Domain->parse({
        schema_version => 3,
        domain_version => '1.0.0',
        name => 'Products',
        source => {
            source_table => 'products',
            primary_key => 'id',
            rows => 'shared',
            columns => {
                id => { type => 'integer' },
                product_name => {
                    type => 'string',
                    write => ['update'],
                    link => {
                        url_template => '/products/view?id={{id}}',
                        id_field => 'id',
                    },
                },
                category_id => { type => 'integer' },
                unit_price => {
                    type => 'decimal',
                    write => ['update'],
                    unit => {kind => 'currency', code => 'USD'},
                    behavior => 'flow',
                },
                units_in_stock => { type => 'integer' },
                created_on => { type => 'date', write => ['update'] },
                discontinued => { type => 'boolean', write => ['update'] },
                consolidate_ready => {
                    type => 'boolean',
                    picker_hidden => JSON::PP::true,
                    computed => {
                        kind => 'predicate',
                        expression => ['gt', 'units_in_stock', 0],
                    },
                },
            },
            associations => {
                category => {
                    to => 'categories',
                    on => { category_id => 'id' },
                    join => 'inner',
                    cardinality => 'one',
                },
            },
        },
        schemas => {
            categories => {
                source_table => 'categories',
                primary_key => 'id',
                rows => 'shared',
                columns => {
                    id => { type => 'integer' },
                    category_name => { type => 'string' },
                },
            },
            carriers => {
                source_table => 'parties',
                primary_key => 'id',
                rows => 'shared',
                label_field => 'party_name',
                lookup => {
                    search => [qw(party_name site_code city region)],
                    show => [qw(id site_code city region)],
                    order_by => [['party_name', 'asc'], ['id', 'asc']],
                },
                columns => {
                    id => {type => 'integer', label => 'Party ID'},
                    party_name => {type => 'string', label => 'Company'},
                    site_code => {type => 'string', label => 'Site code'},
                    city => {type => 'string', label => 'City'},
                    region => {type => 'string', label => 'Region'},
                    active => {type => 'string'},
                },
            },
        },
        writes => {
            update => {},
        },
        query_library => {
            segments => {
                low_stock => {
                    label => 'Low stock',
                    description => 'Products below the supplied stock threshold.',
                    filters => [['lt', 'units_in_stock', ['param', 'threshold']]],
                    parameters => {
                        threshold => {
                            type => 'integer', required => JSON::PP::true, label => 'Stock threshold',
                        },
                    },
                },
                premium => {
                    label => 'Premium products',
                    filters => [['gte', 'unit_price', ['param', 'minimum_price']]],
                    parameters => {
                        minimum_price => {type => 'decimal', required => JSON::PP::true},
                    },
                },
            },
            projections => {
                product_summary => {
                    fields => [qw(id product_name unit_price units_in_stock)],
                    associations => [{name => 'category', fields => ['category_name']}],
                },
            },
            orderings => {
                price_desc => {order_by => [['unit_price', 'desc'], ['id', 'asc']]},
            },
            views => {
                low_stock_products => {
                    label => 'Low stock products',
                    description => 'Reusable inventory review preset.',
                    segments => ['low_stock'],
                    projection => 'product_summary',
                    ordering => 'price_desc',
                },
            },
        },
        actions => {
            add_product_note => {
                label => 'Add Product Note',
                description => 'Add a note to selected products.',
                targets => { min => 1, max => 1000 },
                inputs => {
                    note_type => {
                        label => 'Note type', type => 'string', control => 'select',
                        required => JSON::PP::true,
                    },
                    comment => {
                        label => 'Comment', type => 'string', control => 'textarea',
                        required => JSON::PP::true,
                        rules => [{ length => { min => 1, max => 255 } }],
                    },
                },
                host => { command => 'add_product_note' },
            },
            mark_for_review => {
                label => 'Mark for Review',
                description => 'Mark selected products for review.',
                targets => { min => 1, max => 1000 },
                inputs => {
                    reason => {
                        label => 'Reason', type => 'string', control => 'textarea',
                        required => JSON::PP::true,
                        rules => [{ length => { min => 1, max => 120 } }],
                    },
                },
                host => { command => 'mark_for_review' },
            },
            edit_one_product => {
                label => 'Edit One Product',
                description => 'Edit one product through a row dialog.',
                targets => { min => 1, max => 1 },
                form => { place => 'row_dialog' },
                inputs => {note => {
                    label => 'Note', type => 'string', required => JSON::PP::true,
                    rules => [{ length => { min => 1, max => 80 } }],
                }},
                host => { command => 'edit_one_product' },
            },
            set_reorder_level => {
                label => 'Set Reorder Level',
                description => 'Set a compact value directly in the result row.',
                targets => { min => 1, max => 1 },
                form => { place => 'row_inline' },
                inputs => {level => {
                    label => 'Level', type => 'decimal', required => JSON::PP::true,
                    rules => [{ gte => 0 }],
                }},
                host => { command => 'set_reorder_level' },
            },
            consolidate => {
                label => 'Consolidate',
                description => 'Consolidate selected products into orders.',
                targets => { min => 1, max => 1000 },
                form => {
                    submit_label => 'Consolidate',
                    palette => 'lucky_charms',
                    offer_if => 'consolidate_ready',
                    row_details => [{
                        id => 'stock', label => 'Stock', field => 'units_in_stock',
                    }],
                },
                groups => {
                    max => 6,
                    inputs => {
                        carrier_party_id => {
                            label => 'Carrier', type => 'integer',
                            refers_to => { schema => 'carriers', where => [['eq', 'active', 'yes']] },
                            direct_entry => JSON::PP::true, minimum_query_length => 2,
                            placeholder => 'Carrier name, site code, ID, city, or region',
                            required => JSON::PP::true, rules => [{ gte => 1 }],
                        },
                    },
                },
                host => { command => 'consolidate' },
            },
        },
        annotations => {
            action_choice_sources => {
                add_product_note => { note_type => 'product_note_types' },
            },
            explorer => {
                editors => {
                    product_profile => {
                        label => 'Edit product', submit_label => 'Save product',
                        fields => [
                            {field => 'id', label => 'Product ID', readonly => JSON::PP::true,
                                section => 'Identity'},
                            {field => 'product_name', required => JSON::PP::true, section => 'Profile'},
                            {field => 'unit_price', control => 'number', nullable => JSON::PP::true,
                                section => 'Profile', help => 'Selling price per unit.'},
                            {field => 'created_on', control => 'date', nullable => JSON::PP::true,
                                section => 'Profile'},
                            {field => 'discontinued', required => JSON::PP::true, section => 'Profile'},
                        ],
                        actions => ['edit_one_product'],
                    },
                },
                detail_actions => {
                    open_product => {
                        name => 'Open product maintenance',
                        description => 'Open this product in maintenance.',
                        type => 'iframe_modal',
                        required_fields => [qw(id product_name)],
                        payload => {
                            url_template => '/products/maint?id={{id}}&name={{product_name}}',
                            title => 'Product {{product_name}}',
                            size => 'fullscreen',
                            referrer_policy => 'same-origin',
                            navigation_enabled => JSON::PP::true,
                        },
                    },
                    open_product_page => {
                        name => 'Open product page',
                        description => 'Leave the explorer and open product maintenance.',
                        type => 'external_link',
                        required_fields => ['id'],
                        payload => {
                            url_template => '/products/maint?id={{id}}',
                            target => '_self',
                        },
                    },
                    edit_product => {
                        name => 'Edit product', type => 'record_editor',
                        required_fields => [qw(id product_name)],
                        payload => {
                            editor => 'product_profile', target_field => 'id',
                            title => 'Edit {{product_name}}', size => 'lg',
                            navigation_enabled => JSON::PP::true,
                        },
                    },
                },
                (defined($components) ? (components => $components) : ()),
            },
        },
    }, strict => 1);
}

sub config {
    return {websocket_mode => 'public',
        record_editor_context => sub {
            return {actor => 'synthetic-actor', policy => 'synthetic-policy', source => 'synthetic-source'};
        },
        result_cache_namespace => sub { 'synthetic-test-source:public:v1' },
        path => '/explore/products',
        title => 'Product Explorer',
        engine_factory => sub {
            return Selecto::Engine->new(
                domain => domain(),
                adapter => TestSelectoComponents::Adapter->new(dbh => bless({}, 'TestSelectoComponents::DBH')),
            );
        },
        default_fields => [qw(product_name category.category_name unit_price)],
        default_row_click_action => 'open_product',
        default_group => ['category.category_name'],
        measures => [
            { id => 'count', label => 'Product count', aggregate => 'count' },
            { id => 'total_price', label => 'Total price', aggregate => 'sum', field => 'unit_price' },
        ],
        choice_sources => {
            product_note_types => sub {
                $CHOICE_SOURCE_CALLS++;
                return [
                    {value => 'internal', label => 'Internal'},
                    {value => 'public', label => 'Public'},
                ];
            },
        },
        lookup_sources => {
            carriers => sub {
                my ($controller, $request) = @_;
                push @LOOKUP_REQUESTS, {%$request};
                return [
                    {
                        value => 501,
                        label => 'North Yard Carrier',
                        description => 'ID 501 · Site NORTH · Detroit, MI',
                    },
                    {
                        value => 777,
                        label => 'South Yard Carrier',
                        description => 'ID 777 · Chicago, IL',
                    },
                ];
            },
        },
        action_handlers => {
            add_product_note => sub {
                my ($controller, $request) = @_;
                push @ACTION_REQUESTS, $request;
                return {
                    ok => 1,
                    applied_count => scalar(@{$request->{selected_ids}}),
                    message => 'Product note added.',
                };
            },
            mark_for_review => sub {
                my ($controller, $request) = @_;
                push @ACTION_REQUESTS, $request;
                return {
                    ok => 1,
                    applied_count => scalar(@{$request->{selected_ids}}),
                    message => 'Products marked for review.',
                };
            },
            edit_one_product => sub {
                my ($controller, $request) = @_;
                push @ACTION_REQUESTS, $request;
                return {
                    ok => 1, applied_count => scalar(@{$request->{selected_ids}}),
                    message => 'Product edited.',
                };
            },
            set_reorder_level => sub {
                my ($controller, $request) = @_;
                push @ACTION_REQUESTS, $request;
                return {
                    ok => 1, applied_count => scalar(@{$request->{selected_ids}}),
                    message => 'Reorder level set.',
                };
            },
            consolidate => sub {
                my ($controller, $request) = @_;
                push @ACTION_REQUESTS, $request;
                return {
                    ok => 1,
                    applied_count => scalar(@{$request->{selected_ids}}),
                    built_count => scalar(@{$request->{groups}}),
                    message => 'Orders consolidated.',
                };
            },
        },
        action_eligibility_resolvers => {
            edit_one_product => sub {
                my ($controller, $request) = @_;
                push @ELIGIBILITY_REQUESTS, {%$request};
                my %eligible = map {
                    my $id = "$_";
                    ($id => $id eq '101' ? 1 : 0)
                } @{$request->{row_ids} // []};
                return \%eligible;
            },
        },
        saved_query_store => TestSelectoComponents::SavedQueryStore->new,
        websocket_message_cleanup => sub {
            my ($controller, $config) = @_;
            push @WEBSOCKET_MESSAGE_CLEANUPS, $config->id;
        },
        show_sql => 1,
    };
}

sub app {
    my $app = Mojolicious->new;
    $app->secrets(['test-only-secret']);
    my $private = config();
    $private->{path} = '/explore/private-products';
    $private->{title} = 'Private Product Explorer';
    $private->{engine_factory} = sub {
        return Selecto::Engine->new(
            domain => private_domain(),
            adapter => TestSelectoComponents::Adapter->new(
                dbh => bless({}, 'TestSelectoComponents::DBH')
            ),
        );
    };
    $app->plugin('Selecto::Components' => {
        explorers => { products => config(), private_products => $private },
    });
    return $app;
}

package TestSelectoComponents::SavedQueryStore;

sub new { return bless {}, shift }

sub list {
    return [map { {%$_} } @TestSelectoComponents::SAVED_QUERIES];
}

sub save {
    my ($self, $controller, $config, $request) = @_;
    push @TestSelectoComponents::SAVED_QUERY_REQUESTS, {operation => 'save', %$request};
    @TestSelectoComponents::SAVED_QUERIES = (
        grep { $_->{name} ne $request->{name} } @TestSelectoComponents::SAVED_QUERIES,
        {name => $request->{name}, url => $request->{url}},
    );
    return 1;
}

sub delete {
    my ($self, $controller, $config, $request) = @_;
    push @TestSelectoComponents::SAVED_QUERY_REQUESTS, {operation => 'delete', %$request};
    @TestSelectoComponents::SAVED_QUERIES = grep {
        $_->{name} ne $request->{name}
    } @TestSelectoComponents::SAVED_QUERIES;
    return 1;
}

package TestSelectoComponents::Adapter;

use Mojo::Base 'Selecto::Adapter', -signatures;
use Selecto::Statement ();

our (
    $LAST_QUERY, $LAST_COUNT_QUERY, $LAST_COUNT_STATEMENT,
    $LAST_COMPILED_QUERY, $LAST_DATA_QUERY, $COUNT_EXECUTIONS, $DATA_EXECUTIONS, $LAST_WRITE, $WRITE_ERROR,
);
our $RECORD_PRODUCT_NAME = 'Test Widget';
# Rows a page query returns (one with a limit). Of the 42 rows matched, 2 by
# default: a short last page. 'full' returns as many as the query asks for (a
# page and the row beyond it), so the Explorer counts.
our $PAGE_ROWS = 2;
# Rows a capped read (a grid's or graph's cell cap, above 1000) returns.
our $CAPPED_ROWS = 42;

sub name { return 'test'; }
sub placeholder ($self, $n) { return '?' }
sub _sql_name ($self, $name) { (my $q = "$name") =~ s/"/""/g; return qq{"$q"} }
sub _relation_sql ($self, $domain, $table) { return $self->_sql_name($table) }
sub _qualified ($self, $alias, $col) { return $self->_sql_name($alias) . '.' . $self->_sql_name($col) }
sub _like_sql ($self, $col_sql, $ph, $ci = 0) { return $ci ? "LOWER($col_sql) LIKE $ph ESCAPE '!'" : "$col_sql LIKE $ph ESCAPE '!'" }
sub _in_list_sql ($self, $col_sql, $markers) { return "$col_sql IN (" . join(', ', @$markers) . ')' }
sub _compile_expression ($self, $domain, $expr, $params) {
    require Selecto::SQLite;
    my $sqlite = Selecto::SQLite->new(dbh => $self->dbh);
    local $sqlite->{_v3_local_alias} = $self->{_v3_local_alias};
    return $sqlite->_compile_expression($domain, $expr, $params);
}
sub read_clock ($self, %options) {
    my $zone = $options{timezone} // $options{default_timezone} // 'UTC';
    return {timezone => $zone, today => Selecto::AsOf->date($options{today} // Selecto::AsOf->_now, $zone)};
}

sub bounded_result_statement ($self, $statement, %options) {
    my $copy = Selecto::Statement->new(sql => $statement->sql, params => $statement->params,
        columns => $statement->columns, adapter_name => $statement->adapter_name);
    $copy->{_test_bounded} = 1;
    return $copy;
}
sub bounded_stream_supported { 1 }
sub query_budget_supported { 1 }
sub begin_query_budget { bless {}, 'TestSelectoComponents::Budget' }
sub dialect { return __PACKAGE__; }
sub supports ($self, $feature) { return $feature eq 'stream' || $feature eq 'rollup' ? 1 : 0; }
sub compile ($self, $domain, $query) {
    $LAST_COMPILED_QUERY = $query;
    if (defined $query->limit_value) {
        $LAST_QUERY = $query;
    } else {
        $LAST_COUNT_QUERY = $query;
    }
    my @columns = map {
        defined($_->alias_name) ? $_->alias_name
            : $_->kind eq 'field' ? $_->arguments->[0] : $_->kind
    } @{$query->selections};
    return Selecto::Statement->new(
        sql => 'SELECT governed_test_query',
        params => _predicate_values($query->predicate),
        columns => \@columns,
        adapter_name => 'test',
    );
}
sub execute_query ($self, $statement) {
    if (@{$statement->columns} == 1 && $statement->columns->[0] eq 'selecto_total_count') {
        $LAST_COUNT_STATEMENT = $statement;
        $COUNT_EXECUTIONS++;
        return { columns => $statement->columns, rows => [[42]] };
    }
    if (@{$statement->columns} && $statement->columns->[0] eq 'id'
        && @{$statement->columns} <= 2) {
        my @ids = grep { defined($_) && /\A(?:10[1-4]|202)\z/ } @{$statement->params};
        if (@ids) {
            return {columns => $statement->columns, rows => [map {
                [0 + $_, (@{$statement->columns} == 2 ? ($_ != 102 ? 1 : 0) : ())]
            } @ids]};
        }
    }
    $DATA_EXECUTIONS++;
    $LAST_DATA_QUERY = $LAST_COMPILED_QUERY;
    # This fixture has two editable records. Identify the row by the actual
    # bound identity, independent of the handler's paging/lookahead size.
    my ($record_id) = grep { defined($_) && !ref($_) && /\A10[12]\z/ } @{$statement->params};
    if (join(',', @{$statement->columns}) eq
            'id,product_name,unit_price,created_on,discontinued'
        && defined($record_id)) {
        return {
            columns => $statement->columns,
            rows => [[0 + $record_id, $RECORD_PRODUCT_NAME, 12.5, '2026-09-15', 0]],
        };
    }
    my $rollup = grep { $_ eq '__selecto_rollup_grouping' } @{$statement->columns};
    my $group_count = $rollup ? scalar(@{$LAST_DATA_QUERY->groups}) : 0;
    my @rows;
    my $row_count = !defined($LAST_DATA_QUERY->limit_value)
        ? ($PAGE_ROWS eq 'full' ? 42 : $PAGE_ROWS)
        : $LAST_DATA_QUERY->limit_value <= 1000
        ? ($PAGE_ROWS eq 'full' ? $LAST_DATA_QUERY->limit_value : $PAGE_ROWS) : $CAPPED_ROWS;
    for my $row_index (1 .. $row_count) {
        my $row = [map {
                $_ eq '__selecto_rollup_grouping' ? 0
                : $_ eq '__selecto_action_target' ? 100 + $row_index
                : $_ eq 'consolidate_ready'
                    ? ($row_index == 1 ? 1 : 0)
                : $_ eq '__selecto_action_consolidate_stock' ? 20 + $row_index
                : /\A__selecto_link_/ ? 100 + $row_index
                : $_ eq 'product_name' && $row_index == 1 ? '=2+2'
                : /(?:count|price)\z/ ? (($_ eq 'count' ? 2 : 10) * $row_index)
                : "Value $row_index"
        } @{$statement->columns}];
        $row->[$group_count - 1] = undef if $rollup && $row_index == 2;
        push @rows, $row;
    }
    if ($rollup) {
        for my $rolled_up (1 .. $group_count) {
            my $retained_groups = $group_count - $rolled_up;
            my $column_index = 0;
            push @rows, [map {
                my $value = $_ eq '__selecto_rollup_grouping' ? (1 << $rolled_up) - 1
                    : $column_index < $retained_groups ? 'Value 1'
                    : $column_index < $group_count ? undef
                    : /(?:count|price)\z/ ? 42 : undef;
                $column_index++;
                $value;
            } @{$statement->columns}];
        }
    }
    return { columns => $statement->columns, rows => \@rows };
}
sub stream_query ($self, $statement, %options) {
    my $result = $self->execute_query($statement);
    if ($statement->{_test_bounded}) {
        push @{$result->{columns}}, 'selecto_transfer_overflow';
        push @$_, 0 for @{$result->{rows}};
    }
    return TestSelectoComponents::Stream->new(
        columns => $result->{columns}, rows => $result->{rows},
    );
}
sub write_capabilities { return {protocol_version => 1, update => 1}; }
sub preview_write { return {}; }
sub execute_write {
    my ($self, $command) = @_;
    die $WRITE_ERROR if $WRITE_ERROR;
    $LAST_WRITE = $command;
    return Selecto::Write::Result->new(
        operation => $command->operation, affected_rows => 1,
    );
}
sub execute_batch { return []; }

sub _predicate_values ($expression) {
    return [] unless $expression;
    my @values;
    _walk($expression, \@values);
    return \@values;
}

sub _walk ($expression, $values) {
    require Scalar::Util;
    # A bucket in a predicate carries its specification, a plain hash.
    return unless Scalar::Util::blessed($expression) && $expression->isa('Selecto::Expression');
    if ($expression->kind eq 'in') {
        push @$values, @{$expression->arguments->[1]}; return;
    }
    if ($expression->kind eq 'literal') {
        push @$values, $expression->arguments->[0];
        return;
    }
    # The shortcut name stands in for the SQL a real adapter would differ by.
    push @$values, $expression->arguments->[1] if $expression->kind eq 'date_shortcut';
    for my $argument (@{$expression->arguments}) {
        if (ref($argument) eq 'ARRAY') {
            for my $item (@$argument) { _walk($item, $values) }
        } else {
            _walk($argument, $values);
        }
    }
}

package TestSelectoComponents::Stream;

use Mojo::Base -base, -signatures;

has 'columns';
has 'rows';

sub new ($class, @args) {
    my $self = $class->SUPER::new(@args);
    $self->{index} = 0;
    return $self;
}

sub next ($self) {
    return undef if $self->{closed};
    my $row = $self->rows->[$self->{index}++];
    $self->{closed} = 1 unless $row;
    return $row;
}

sub close ($self) { $self->{closed} = 1; return $self; }

package TestSelectoComponents::CarrierAdapter;

use Mojo::Base 'Selecto::PostgreSQL', -signatures;
# Keep PostgreSQL's text-search compiler, but route synthetic reads through
# the fixture's guarded statement, budget, stream and overflow sentinel.
sub bounded_result_statement { goto &TestSelectoComponents::Adapter::bounded_result_statement }
sub bounded_stream_supported { 1 }
sub query_budget_supported { 1 }
sub bounded_direct_supported { 0 }
sub begin_query_budget { goto &TestSelectoComponents::Adapter::begin_query_budget }
sub stream_query { goto &TestSelectoComponents::Adapter::stream_query }

sub execute_query ($self, $statement) {
    my %values = (
        id => 501,
        party_name => 'North Yard Carrier',
        site_code => 'NORTH',
        city => 'Detroit',
        region => 'MI',
    );
    return {
        columns => $statement->columns,
        rows => [[map { $values{$_} } @{$statement->columns}]],
    };
}

package TestSelectoComponents::Controller;

use Mojo::Base -base, -signatures;
use Mojo::Message::Request ();

has params => sub { {} };

sub req ($self) {
    my $request = Mojo::Message::Request->new;
    for my $name (keys %{$self->params}) {
        my $value = $self->params->{$name};
        $request->params->append($name => $_) for ref($value) eq 'ARRAY' ? @$value : ($value);
    }
    return $request;
}

sub every_param ($self, $name) {
    my $value = $self->params->{$name};
    return () unless defined $value;
    return @$value if ref($value) eq 'ARRAY';
    return ($value);
}

sub stash ($self, @args) {
    $self->{stash} //= {};
    return $self->{stash}{$args[0]} if @args == 1;
    my %values = @args;
    @{$self->{stash}}{keys %values} = values %values;
    return $self;
}

1;

package TestSelectoComponents::Budget;
sub check { 1 }
sub close { 1 }
1;

package TestSelectoComponents::DBH;
sub selectrow_array { return ('UTC', '2026-03-15') }
sub selectall_arrayref {
    my ($self, $sql, $attr, @params) = @_;
    push @TestSelectoComponents::LOOKUP_REQUESTS, { sql => $sql, params => [@params] };
    return [[501, 'North Yard Carrier', 'NORTH', 'Detroit', 'MI']];
}
package TestSelectoComponents::CompileDBH;
our @ISA = ('TestSelectoComponents::DBH');
1;
