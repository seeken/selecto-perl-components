package TestSelectoComponents;

use 5.034;
use strict;
use warnings;
use File::Basename qw(dirname);
use File::Spec ();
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
our @WEBSOCKET_MESSAGE_CLEANUPS;
our @SAVED_QUERIES = (
    {name => 'Zulu inventory', url => '/explore/products?q=1&view=detail&field=product_name&limit=25&page=1'},
    {name => 'alpha inventory', url => '/explore/products?q=1&view=detail&field=product_name&limit=25&page=1'},
    {name => 'Wrong explorer', url => '/explore/elsewhere?q=1'},
);

sub template_order_manifest {
    return _protocol_fixture('order-browser.compile.json') // {
        schema => 'selecto.template.compile-manifest.v1',
        profile => 'templates.query.v1',
        template => {name => 'order_browser', version => '1', fingerprint => 'test-order'},
        inputs => [],
        state => [
            {name => 'search', type => 'string', default => {type => 'string', value => ''}},
            {name => 'selected_order_id', type => 'integer?'},
        ],
        sources => [{
            id => 'orders', domain => 'orders', domain_fingerprint => 'test-orders',
            authorization => {
                mode => 'host_required', template_scope => 'constrain_only',
                domain_requires_tenant => JSON::PP::true,
            },
            query => {
                select => [qw(id order_number ordered_at status), 'customer.id'],
                segments => [{
                    id => 'searchable_orders',
                    bindings => {value => {expression => 'state.search'}},
                }],
                order_by => [
                    {field => 'ordered_at', direction => 'desc'},
                    {field => 'id', direction => 'desc'},
                ],
                collections => [], limit => 25,
            },
        }],
        events => [
            {
                name => 'search_changed', payload => {value => 'string'},
                actions => [
                    {kind => 'set_state', state => 'search',
                        value => {expression => 'event.value'}},
                    {kind => 'reload_source', source => 'orders', reset_page => JSON::PP::true},
                ],
            },
            {
                name => 'order_selected', payload => {value => 'integer'},
                actions => [{
                    kind => 'set_state', state => 'selected_order_id',
                    value => {expression => 'event.value'},
                }],
            },
        ],
        view => {
            schema => 'selecto.template.view.v1',
            nodes => [
                {
                    kind => 'component', name => 'SearchInput', node_id => 'root.children.5',
                    events => {change => 'search_changed'}, children => [],
                    props => {value => {
                        kind => 'binding', type => 'string', expression => 'state.search',
                    }},
                },
                {
                    kind => 'component', name => 'OrderTable', node_id => 'root.children.6',
                    events => {select => 'order_selected'}, children => [],
                    props => {rows => {
                        kind => 'binding', type => 'rows', expression => 'orders.rows',
                    }},
                },
                {
                    kind => 'condition', node_id => 'root.children.7', else => [],
                    test => {
                        kind => 'binding', type => 'boolean',
                        expression => 'present(state.selected_order_id)',
                    },
                    then => [{
                        kind => 'include', template => 'order_editor',
                        node_id => 'root.children.7.children.0',
                        bindings => {order_id => {
                            kind => 'binding', type => 'integer',
                            expression => 'state.selected_order_id',
                        }},
                    }],
                },
            ],
        },
    };
}

sub template_customer_manifest {
    return _protocol_fixture('customer-summary.compile.json') // {
        schema => 'selecto.template.compile-manifest.v1',
        profile => 'templates.query.v1',
        template => {name => 'customer_summary', version => '1', fingerprint => 'test-customer'},
        inputs => [{name => 'customer', type => 'source<customers?>'}],
        state => [], sources => [], events => [],
        view => {
            schema => 'selecto.template.view.v1',
            nodes => [{
                kind => 'component', name => 'Card', node_id => 'root.children.2',
                events => {},
                props => {class => {
                    kind => 'literal', type => 'string', value => 'customer-summary',
                }},
                children => [{
                    kind => 'condition', node_id => 'root.children.2.children.0',
                    test => {
                        kind => 'binding', type => 'boolean', expression => 'present(customer)',
                    },
                    then => [
                        {
                            kind => 'element', name => 'h2',
                            node_id => 'root.children.2.children.0.children.0', attributes => {},
                            children => [{
                                kind => 'expression',
                                node_id => 'root.children.2.children.0.children.0.children.0',
                                value => {
                                    kind => 'binding', type => 'any',
                                    expression => 'customer.company_name',
                                },
                            }],
                        },
                        {
                            kind => 'element', name => 'p',
                            node_id => 'root.children.2.children.0.children.1', attributes => {},
                            children => [
                                {
                                    kind => 'expression',
                                    node_id => 'root.children.2.children.0.children.1.children.0',
                                    value => {
                                        kind => 'binding', type => 'any',
                                        expression => 'customer.address.city',
                                    },
                                },
                                {
                                    kind => 'text',
                                    node_id => 'root.children.2.children.0.children.1.children.1',
                                    value => ',',
                                },
                                {
                                    kind => 'expression',
                                    node_id => 'root.children.2.children.0.children.1.children.2',
                                    value => {
                                        kind => 'binding', type => 'any',
                                        expression => 'customer.address.region',
                                    },
                                },
                            ],
                        },
                    ],
                    else => [{
                        kind => 'component', name => 'EmptyState',
                        node_id => 'root.children.2.children.0.else.0',
                        events => {}, props => {},
                        children => [{
                            kind => 'text',
                            node_id => 'root.children.2.children.0.else.0.children.0',
                            value => 'No customer is assigned.',
                        }],
                    }],
                }],
            }],
        },
    };
}

sub template_domain_catalog {
    return _protocol_fixture('domains.json') // {domains => {orders => {
        schema_version => 1,
        domain_version => '1.0.0',
        domain_fingerprint => 'test-orders',
        name => 'Orders',
        source => {
            source_table => 'orders', primary_key => 'id', tenant_field => 'tenant_id',
            fields => [qw(id tenant_id order_number ordered_at status customer_id)],
            columns => {
                id => {type => 'integer'}, tenant_id => {type => 'integer', internal => 1},
                order_number => {type => 'string'}, ordered_at => {type => 'utc_datetime'},
                status => {type => 'string'}, customer_id => {type => 'integer'},
            },
            associations => {customer => {
                queryable => 'customers', owner_key => 'customer_id', related_key => 'id',
                cardinality => 'one', source_scope_key => 'tenant_id',
                target_scope_key => 'tenant_id',
            }},
        },
        schemas => {customers => {
            source_table => 'customers', primary_key => 'id',
            fields => [qw(id tenant_id company_name)],
            columns => {
                id => {type => 'integer'}, tenant_id => {type => 'integer', internal => 1},
                company_name => {type => 'string'},
            },
            associations => {},
        }},
        joins => {customer => {type => 'left'}},
        query_library => {
            segments => {searchable_orders => {
                filters => [['eq', 'order_number', ['param', 'value']]],
                parameters => {value => {type => 'string', required => 1}},
            }},
            projections => {}, orderings => {}, views => {},
        },
    }}};
}

sub template_event_transport_fixture {
    return _protocol_fixture('event-transport.cases.json') // {
        max_value_bytes => 16_384,
        events => [
            {name => 'changed', payload => {value => 'string'}},
            {name => 'selected', payload => {value => 'integer'}},
            {name => 'toggled', payload => {value => 'boolean'}},
        ],
        cases => [
            {id => 'string', event => 'changed', params => {value => 'cafe'},
                outcome => 'ok', payload => {value => 'cafe'}},
            {id => 'integer_string', event => 'selected', params => {value => '17'},
                outcome => 'ok', payload => {value => 17}},
            {id => 'boolean_true_string', event => 'toggled', params => {value => 'true'},
                outcome => 'ok', payload => {value => JSON::PP::true}},
            {id => 'unknown_event', event => 'missing', params => {value => 'x'},
                outcome => 'error', code => 'unknown_event'},
            {id => 'missing_value', event => 'changed', params => {},
                outcome => 'error', code => 'invalid_event_params'},
            {id => 'extra_param', event => 'changed',
                params => {value => 'x', tenant_id => 9},
                outcome => 'error', code => 'invalid_event_params'},
            {id => 'leading_zero', event => 'selected', params => {value => '017'},
                outcome => 'error', code => 'invalid_event_value'},
            {id => 'integer_overflow', event => 'selected',
                params => {value => '9223372036854775808'},
                outcome => 'error', code => 'invalid_event_value'},
        ],
    };
}

sub template_render_url_fixture {
    return _protocol_fixture('render-url.cases.json')
        // die "selecto-protocol render URL fixture is required\n";
}

sub _protocol_fixture {
    my ($name) = @_;
    my $repo = File::Spec->rel2abs(File::Spec->catdir(dirname(__FILE__), '..', '..'));
    my @roots = grep { defined($_) && length($_) } (
        $ENV{SELECTO_PROTOCOL_ROOT},
        File::Spec->catdir($repo, '..', 'selecto-protocol'),
    );
    for my $root (@roots) {
        my $path = File::Spec->catfile($root, 'spec', 'fixtures', 'templates', $name);
        next unless -f $path;
        open my $handle, '<:raw', $path or die "cannot read $path: $!";
        local $/;
        return JSON::PP->new->utf8(1)->decode(<$handle>);
    }
    return undef;
}

sub domain {
    return _domain();
}

sub private_domain {
    return _domain({ query_params => 0 });
}

sub carrier_domain {
    return Selecto::Domain->parse({
        schema_version => 1,
        name => 'Clients',
        source => {
            source_table => 'parties', primary_key => 'id',
            fields => [qw(id party_name cl_key city state status)],
            columns => {
                id => {type => 'integer', label => 'Client ID'},
                party_name => {type => 'string', label => 'Company'},
                cl_key => {type => 'string', label => 'Key'},
                city => {type => 'string', label => 'City'},
                state => {type => 'string', label => 'State'},
                status => {type => 'string'},
            },
            associations => {},
        },
        schemas => {}, joins => {},
        query_library => {
            segments => {
                carriers => {filters => [['eq', 'status', 'A']]},
            },
            projections => {
                carrier_lookup => {fields => [qw(id party_name cl_key city state)]},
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
        schema_version => 1,
        domain_version => '1.0.0',
        name => 'Products',
        source => {
            source_table => 'products',
            primary_key => 'id',
            fields => [qw(
                id product_name category_id unit_price units_in_stock created_on discontinued
                build_shipments_eligible
            )],
            columns => {
                id => { type => 'integer' },
                product_name => {
                    type => 'string',
                    link => {
                        url_template => '/products/view?id={{id}}',
                        id_field => 'id',
                    },
                },
                category_id => { type => 'integer' },
                unit_price => {
                    type => 'decimal',
                    unit => {kind => 'currency', code => 'USD'},
                    behavior => 'flow',
                },
                units_in_stock => { type => 'integer' },
                created_on => { type => 'date' },
                discontinued => { type => 'boolean' },
                build_shipments_eligible => {
                    type => 'boolean',
                    internal => 1,
                    computed => {
                        kind => 'predicate',
                        expression => ['gt', 'units_in_stock', 0],
                    },
                },
            },
            associations => {
                category => {
                    queryable => 'categories',
                    owner_key => 'category_id',
                    related_key => 'id',
                },
            },
        },
        schemas => {
            categories => {
                source_table => 'categories',
                primary_key => 'id',
                fields => [qw(id category_name)],
                columns => {
                    id => { type => 'integer' },
                    category_name => { type => 'string' },
                },
                associations => {},
            },
        },
        joins => { category => { type => 'inner' } },
        writes => {
            operations => {update => {enabled => 1}},
            fields => {
                product_name => {updatable => 1},
                unit_price => {updatable => 1},
                created_on => {updatable => 1},
                discontinued => {updatable => 1},
            },
        },
        editors => {
            product_profile => {
                label => 'Edit product', submit_label => 'Save product',
                fields => [
                    {field => 'id', label => 'Product ID', readonly => 1,
                        section => 'Identity'},
                    {field => 'product_name', required => 1, section => 'Profile'},
                    {field => 'unit_price', control => 'number', nullable => 1,
                        section => 'Profile', help => 'Selling price per unit.'},
                    {field => 'created_on', control => 'date', nullable => 1,
                        section => 'Profile'},
                    {field => 'discontinued', required => 1, section => 'Profile'},
                ],
                actions => ['edit_one_product'],
            },
        },
        query_library => {
            segments => {
                low_stock => {
                    label => 'Low stock',
                    description => 'Products below the supplied stock threshold.',
                    filters => [['lt', 'units_in_stock', ['param', 'threshold']]],
                    parameters => {
                        threshold => {
                            type => 'integer', required => 1, label => 'Stock threshold',
                        },
                    },
                },
                premium => {
                    label => 'Premium products',
                    capability => 'products.read',
                    filters => [['gte', 'unit_price', ['param', 'minimum_price']]],
                    parameters => {
                        minimum_price => {type => 'decimal', required => 1},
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
        co_domains => {
            carriers => {
                domain => 'client', view => 'carrier_lookup',
                search => {
                    fields => [qw(id party_name cl_key city state)],
                    mode => 'prefix', rank => 1,
                },
                result => {
                    value_field => 'id', label_field => 'party_name',
                    description_fields => [qw(id cl_key city state)],
                },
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
                    navigation_enabled => 1,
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
                    navigation_enabled => 1,
                },
            },
        },
        actions => {
            add_product_note => {
                label => 'Add Product Note',
                description => 'Add a note to selected products.',
                type => 'bulk_action',
                scope => 'bulk',
                inputs => {
                    note_type => {
                        label => 'Note type', type => 'select',
                        choice_source => 'product_note_types', required => 1,
                    },
                    comment => {
                        label => 'Comment', type => 'textarea',
                        required => 1, min_length => 1, max_length => 255,
                    },
                },
                execution => {kind => 'host', operation => 'add_product_note'},
            },
            mark_for_review => {
                label => 'Mark for Review',
                description => 'Mark selected products for review.',
                type => 'bulk_action',
                scope => 'bulk',
                inputs => {
                    reason => {
                        label => 'Reason', type => 'textarea',
                        required => 1, min_length => 1, max_length => 120,
                    },
                },
                execution => {kind => 'host', operation => 'mark_for_review'},
            },
            edit_one_product => {
                label => 'Edit One Product',
                description => 'Edit one product through a row dialog.',
                type => 'bulk_action', scope => 'row', bulk => {enabled => 1},
                selection => {
                    mode => 'rows', min_rows => 1, max_rows => 1,
                    presentation => 'row_dialog',
                },
                inputs => {note => {
                    label => 'Note', type => 'string', required => 1,
                    min_length => 1, max_length => 80,
                }},
                execution => {kind => 'host', operation => 'edit_one_product'},
            },
            set_reorder_level => {
                label => 'Set Reorder Level',
                description => 'Set a compact value directly in the result row.',
                type => 'bulk_action', scope => 'row', bulk => {enabled => 1},
                selection => {
                    mode => 'rows', min_rows => 1, max_rows => 1,
                    presentation => 'row_inline',
                },
                inputs => {level => {
                    label => 'Level', type => 'number', required => 1, minimum => 0,
                }},
                execution => {kind => 'host', operation => 'set_reorder_level'},
            },
            build_shipments => {
                label => 'Build Shipments',
                description => 'Group selected products into shipments.',
                type => 'bulk_action',
                scope => 'bulk',
                selection => {
                    mode => 'groups',
                    palette => 'lucky_charms',
                    max_groups => 6,
                    eligibility_field => 'build_shipments_eligible',
                    row_details => [{
                        id => 'stock', label => 'Stock', field => 'units_in_stock',
                    }],
                    group_inputs => [{
                        id => 'carrier_id', label => 'Carrier', type => 'lookup',
                        co_domain => 'carriers', value_type => 'integer',
                        direct_entry => 1, minimum_query_length => 2,
                        placeholder => 'Carrier name, key, ID, city, or state',
                        required => 1, minimum => 1,
                    }],
                },
                submit_label => 'Build shipments',
                execution => {kind => 'host', operation => 'build_shipments'},
            },
        },
        (defined($components) ? (components => $components) : ()),
    }, strict => 1);
}

sub config {
    return {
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
                        label => 'Acme Transport',
                        description => 'ID 501 · Key ACME · Detroit, MI',
                    },
                    {
                        value => 777,
                        label => 'Arrow Logistics',
                        description => 'ID 777 · Chicago, IL',
                    },
                ];
            },
        },
        co_domain_engines => {
            client => sub {
                return Selecto::Engine->new(
                    domain => carrier_domain(),
                    adapter => TestSelectoComponents::CarrierAdapter->new(
                        dbh => bless({}, 'TestSelectoComponents::DBH'),
                    ),
                );
            },
        },
        co_domain_scopes => {
            carriers => sub {
                my ($controller, $request) = @_;
                push @LOOKUP_REQUESTS, {%$request};
                return Selecto::Expression->in('id', [501, 777]);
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
            build_shipments => sub {
                my ($controller, $request) = @_;
                push @ACTION_REQUESTS, $request;
                return {
                    ok => 1,
                    applied_count => scalar(@{$request->{selected_ids}}),
                    built_count => scalar(@{$request->{groups}}),
                    message => 'Shipments built.',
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
    $LAST_COMPILED_QUERY, $LAST_DATA_QUERY, $COUNT_EXECUTIONS, $LAST_WRITE, $WRITE_ERROR,
);
our $RECORD_PRODUCT_NAME = 'Test Widget';

sub name { return 'test'; }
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
    $LAST_DATA_QUERY = $LAST_COMPILED_QUERY;
    if (defined($LAST_DATA_QUERY->limit_value) && $LAST_DATA_QUERY->limit_value == 2
        && join(',', @{$statement->columns}) eq
            'id,product_name,unit_price,created_on,discontinued') {
        return {
            columns => $statement->columns,
            rows => [[101, $RECORD_PRODUCT_NAME, 12.5, '2026-09-15', 0]],
        };
    }
    my $rollup = grep { $_ eq '__selecto_rollup_grouping' } @{$statement->columns};
    my $group_count = $rollup ? scalar(@{$LAST_DATA_QUERY->groups}) : 0;
    my @rows;
    my $row_count = defined($LAST_DATA_QUERY->limit_value)
        && $LAST_DATA_QUERY->limit_value <= 1000 ? 2 : 42;
    for my $row_index (1 .. $row_count) {
        my $row = [map {
                $_ eq '__selecto_rollup_grouping' ? 0
                : $_ eq '__selecto_action_target' ? 100 + $row_index
                : $_ eq 'build_shipments_eligible'
                    ? ($row_index == 1 ? 1 : 0)
                : $_ eq '__selecto_action_build_shipments_stock' ? 20 + $row_index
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
    return TestSelectoComponents::Stream->new(
        columns => $result->{columns}, rows => $result->{rows},
    );
}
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
    return unless ref($expression) && $expression->isa('Selecto::Expression');
    if ($expression->kind eq 'literal') {
        push @$values, $expression->arguments->[0];
        return;
    }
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

sub execute_query ($self, $statement) {
    my %values = (
        id => 501,
        party_name => 'Acme Transport',
        cl_key => 'ACME',
        city => 'Detroit',
        state => 'MI',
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
