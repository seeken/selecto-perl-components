package Selecto::Components;

use Mojolicious 9.49 ();
use Mojo::Base 'Mojolicious::Plugin', -signatures;
use Encode qw(encode);
use Mojo::File qw(path);
use Mojo::IOLoop ();
use Mojo::JSON qw(encode_json from_json);
use Mojo::WebSocket qw(WS_PING);
use Scalar::Util qw(blessed);
use Time::HiRes qw(time);
use Selecto::Components::Config ();
use Selecto::Components::ReceiveBudget ();
use Selecto::Components::Canonical ();
use Selecto::Components::CannedPage ();
use Selecto::Components::Controller::Actions ();
use Selecto::Components::Controller::Explorer ();
use Selecto::Components::Controller::Lookups ();
use Selecto::Components::Controller::RecordEditor ();
use Selecto::Components::Controller::SavedQueries ();
use Selecto::Components::Explorer ();
use Selecto::Components::ExplorerSession ();
use Selecto::Components::Renderer ();
use Selecto::Components::ThemeStylesheet ();
use Selecto::Components::Util qw(humanize);
use Selecto::Components::WebSocketPolicy ();

our $VERSION = '0.6.0';

my %EXPORT_FORMATS = (
    csv => {
        extension => 'csv',
        content_type => 'text/csv; charset=UTF-8',
        utf8 => 1,
    },
    tsv => {
        extension => 'tsv',
        content_type => 'text/tab-separated-values; charset=UTF-8',
        utf8 => 1,
    },
    json => {
        extension => 'json',
        content_type => 'application/json; charset=UTF-8',
        utf8 => 1,
    },
    xlsx => {
        extension => 'xlsx',
        content_type => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        utf8 => 0,
    },
);

sub normalize_export_format ($value) {
    return '' if !defined($value) || ref($value);
    my $format = lc "$value";
    $format = 'xlsx' if $format eq 'excel';
    return exists($EXPORT_FORMATS{$format}) ? $format : '';
}

sub register ($self, $app, $plugin_config) {
    $plugin_config //= {};
    die "Selecto::Components plugin configuration must be an object\n"
        unless ref($plugin_config) eq 'HASH';
    my $specs = $plugin_config->{explorers} // {};
    my $page_specs = $plugin_config->{pages} // {};
    die "Selecto::Components requires explorers or pages\n"
        unless ref($specs) eq 'HASH' && ref($page_specs) eq 'HASH'
            && (keys(%$specs) || keys(%$page_specs));
    my $origin_check = $plugin_config->{origin_check}
        // \&Selecto::Components::WebSocketPolicy::same_origin;
    die "origin_check must be a coderef\n" unless ref($origin_check) eq 'CODE';
    my ($routes, $route_prefix) = _route_bridge($app, $plugin_config->{route_bridge});
    my $websocket_inactivity_timeout
        = $plugin_config->{websocket_inactivity_timeout} // 3600;
    die "websocket_inactivity_timeout must be an integer between 30 and 86400 seconds\n"
        unless defined($websocket_inactivity_timeout)
            && !ref($websocket_inactivity_timeout)
            && "$websocket_inactivity_timeout" =~ /\A\d+\z/
            && $websocket_inactivity_timeout >= 30
            && $websocket_inactivity_timeout <= 86_400;
    my $websocket_heartbeat_interval
        = $plugin_config->{websocket_heartbeat_interval} // 30;
    die "websocket_heartbeat_interval must be 0 or an integer between 15 and 300 seconds\n"
        unless defined($websocket_heartbeat_interval)
            && !ref($websocket_heartbeat_interval)
            && "$websocket_heartbeat_interval" =~ /\A\d+\z/
            && ($websocket_heartbeat_interval == 0
                || $websocket_heartbeat_interval >= 15
                    && $websocket_heartbeat_interval <= 300);
    die "websocket_heartbeat_interval must be less than websocket_inactivity_timeout\n"
        if $websocket_heartbeat_interval
            && $websocket_heartbeat_interval >= $websocket_inactivity_timeout;

    my $module_lib = path(__FILE__)->to_abs->dirname->dirname;
    my @public_candidates = (
        $module_lib->dirname->child('public'),
        $module_lib->child('auto', 'share', 'dist', 'Selecto-Components', 'public'),
    );
    my ($public_path) = grep { -d $_ } @public_candidates;
    die "Selecto::Components packaged browser assets were not found\n" unless $public_path;
    unshift @{$app->static->paths}, $public_path->to_string;
    Selecto::Components::ThemeStylesheet->install_route($app, $_) for qw(explorer console);

    my %receive_paths;
    Selecto::Components::ReceiveBudget->install($app, \%receive_paths);
    my %explorers;
    for my $id (sort keys %$specs) {
        die "explorer $id configuration must be an object\n" unless ref($specs->{$id}) eq 'HASH';
        my $config = Selecto::Components::Config->new(
            websocket_context => $plugin_config->{websocket_context},
            websocket_mode => $plugin_config->{websocket_mode} // 'protected',
            websocket_enabled => $plugin_config->{websocket_enabled} // 1,
            websocket_session_options => $plugin_config->{websocket_session_options} // {},
            lazy_view_controls => $plugin_config->{lazy_view_controls} // 0,
            %{$specs->{$id}},
            id => $id,
            path => $specs->{$id}{path} // "/explore/$id",
            title => $specs->{$id}{title} // _humanize($id),
        );
        $app->log->warn(
            "Selecto explorer $id has show_sql enabled in production mode. "
            . 'The Query Debug panel renders SQL with bound parameters, '
            . 'including tenant and scope values; disable show_sql in production.'
        ) if $config->show_sql && $app->mode eq 'production';
        die "protected Explorer WebSockets require websocket_context (or websocket_enabled => 0)\n"
            if $config->websocket_enabled && $config->websocket_mode eq 'protected'
                && !$config->websocket_context;
        my $explorer = Selecto::Components::Explorer->new(config => $config);
        $explorers{$id} = $explorer;
        $receive_paths{$config->path} = {limits => $config->limits, explorer => 1, max_action_rows => $config->max_action_rows};
        _routes(
            $routes, $route_prefix, $explorer, $origin_check,
            0 + $websocket_inactivity_timeout,
            0 + $websocket_heartbeat_interval,
        );
        Selecto::Components::Canonical->register($routes, $config,
            _mounted_route_path($config->canonical_api_path, $route_prefix))
            if defined $config->canonical_api_path;
    }
    my %pages;
    my %registered_path = map { $_->config->path => 1 } values %explorers;
    for my $id (sort keys %$page_specs) {
        my $spec = $page_specs->{$id};
        die "canned page $id configuration must be an object\n" unless ref($spec) eq 'HASH';
        my $engine_factory = $spec->{engine_factory};
        my $scope_factory = $spec->{scope_factory};
        my $path = $spec->{path} // "/pages/$id";
        die "duplicate Selecto Components route $path\n" if $registered_path{$path}++;
        my %definition = %$spec;
        delete @definition{qw(engine_factory scope_factory path title record_link websocket_enabled websocket_mode websocket_context column_layout limits query_options)};
        my $page = Selecto::CannedPage->new(%definition, id => $id);
        my $component = Selecto::Components::CannedPage->new(
            page => $page, engine_factory => $engine_factory,
            query_options => $spec->{query_options} // [],
            websocket_mode => $spec->{websocket_mode} // $plugin_config->{websocket_mode} // 'protected',
            websocket_context => $spec->{websocket_context} // $plugin_config->{websocket_context},
            scope_factory => $scope_factory,
            path => $path, title => $spec->{title} // _humanize($id),
            record_link => $spec->{record_link},
            column_layout => $spec->{column_layout},
            (defined($spec->{limits}) ? (limits => $spec->{limits}) : ()),
            websocket_enabled => exists($spec->{websocket_enabled})
                ? ($spec->{websocket_enabled} ? 1 : 0) : ($plugin_config->{websocket_enabled} // 1),
        );
        $receive_paths{$path} = {limits => $component->limits};
        my $route_path = _mounted_route_path($path, $route_prefix);
        $routes->get($route_path)->to(cb => sub ($controller) { $component->handle($controller) });
        $routes->post($route_path)->to(cb => sub ($controller) { $component->handle($controller) });
        if ($component->websocket_enabled) {
            $routes->websocket($route_path . '/ws')->to(cb => sub ($controller) {
                return $controller->finish(1008 => 'WebSocket origin is not allowed')
                    unless $origin_check->($controller);
                $controller->inactivity_timeout($websocket_inactivity_timeout);
                $component->handle_websocket($controller);
            });
        }
        $pages{$id} = $component;
    }
    $app->helper(selecto_components_explorer => sub ($controller, $id) {
        die "unknown Selecto Components explorer $id\n" unless $explorers{$id};
        return $explorers{$id};
    });
    $app->helper(selecto_components_page => sub ($controller, $id) {
        die "unknown Selecto Components page $id\n" unless $pages{$id};
        return $pages{$id};
    });
    return $self;
}


sub _routes (
    $routes, $route_prefix, $explorer, $origin_check,
    $websocket_inactivity_timeout, $websocket_heartbeat_interval,
) {
    my $config = $explorer->config;
    my $route_path = _mounted_route_path($config->path, $route_prefix);
    $routes->get($route_path)->to(cb => sub ($controller) {
        $controller->res->headers->cache_control('private, no-store');
        $controller->res->headers->vary('Cookie, Authorization');
        my $expanded = Selecto::Components::Controller::SavedQueries::_expand_saved_query(
            $controller, $explorer,
        );
        return $expanded if $expanded;
        my $format = normalize_export_format($controller->param('format'));
        return $controller->render(text => 'Export is not allowed.', status => 403)
            if length($format) && !$config->export_allowed($controller);
        if ($format eq 'xlsx') {
            my ($file_export, $error);
            eval { $file_export = $explorer->xlsx_file_export($controller); 1 }
                or $error = $@ || 'Excel export preparation failed';
            return _render_export_preparation_error($controller, $error) if $error;
            return _render_file_export($controller, $file_export, $format)
                if $file_export;
        }
        if ($EXPORT_FORMATS{$format} && $format ne 'xlsx') {
            my ($stream_export, $error);
            eval { $stream_export = $explorer->stream_export($controller, $format); 1 }
                or $error = $@ || 'streaming export preparation failed';
            return _render_export_preparation_error($controller, $error) if $error;
            return _render_stream_export($controller, $stream_export, $format)
                if $stream_export;
        }
        return $controller->render(text => 'This export requires bounded streaming support.', status => 422)
            if $EXPORT_FORMATS{$format};
        my $model = Selecto::Components::Controller::Explorer::_decorate_model($controller, $explorer->model(
            $controller, undef, {all_rows => $EXPORT_FORMATS{$format} ? 1 : 0, defer_count => $config->defer_count},
        ));
        if (!$config->query_params_enabled($model->{domain})
            && length($controller->req->url->query->to_string)) {
            return $controller->redirect_to($config->path);
        }
        if ($config->query_params_enabled($model->{domain}) && $EXPORT_FORMATS{$format}) {
            return _render_export($controller, $explorer, $model, $format);
        }
        return _render_page($controller, $model);
    });

    $routes->post($route_path)->to(cb => sub ($controller) {
        $controller->res->headers->cache_control('private, no-store');
        $controller->res->headers->vary('Cookie, Authorization');
        my $model = Selecto::Components::Controller::Explorer::_decorate_model(
            $controller,
            $explorer->model($controller, $controller->req->params->to_hash),
        );
        return _render_page($controller, $model);
    });

    # The total a Detail page left uncounted (defer_count), for the browser to
    # fill in: its rendered matched rows and pagination.
    $routes->post($route_path . '/column-values')->to(cb => sub ($controller) {
        return $controller->render(text => 'Forbidden', status => 403)
            unless $origin_check->($controller) && _csrf_valid($controller);
        return Selecto::Components::Controller::Explorer::column_values($controller, $explorer);
    });

    $routes->get($route_path . '/count')->to(cb => sub ($controller) {
        my $model;
        unless (eval { $model = $explorer->count($controller); 1 }) {
            my $error = $@ || 'unknown error';
            $error =~ s/\s+\z//;
            $controller->app->log->error("Selecto explorer count failed: $error");
            return $controller->render(json => {error => 'The rows could not be counted.'}, status => 422);
        }
        $controller->res->headers->cache_control('no-store');
        return $controller->render(json => Selecto::Components::Renderer::Results->deferred_count($model));
    });

    $routes->post($route_path . '/controls')->to(cb => sub ($controller) {
        return $controller->render(text => 'Forbidden', status => 403)
            unless $origin_check->($controller) && _csrf_valid($controller);
        return Selecto::Components::Controller::Explorer::view_controls($controller, $explorer);
    });

    $routes->get($route_path . '/actions/:selecto_action_id/form')->to(cb => sub ($controller) {
        return Selecto::Components::Controller::Actions::form($controller, $explorer);
    });
    $routes->post($route_path . '/actions/:selecto_action_id')->to(cb => sub ($controller) {
        return Selecto::Components::Controller::Actions::_run_action($controller, $explorer);
    });

    $routes->get($route_path . '/records/:selecto_record_id/edit')->to(cb => sub ($controller) {
        return Selecto::Components::Controller::RecordEditor->show($controller, $explorer);
    });

    $routes->post($route_path . '/records/:selecto_record_id/edit')->to(cb => sub ($controller) {
        return Selecto::Components::Controller::RecordEditor->save($controller, $explorer);
    });

    $routes->get(
        $route_path . '/actions/:selecto_action_id/lookups/:selecto_input_id'
    )->to(cb => sub ($controller) {
        return Selecto::Components::Controller::Lookups::_run_action_lookup($controller, $explorer);
    });

    $routes->get(
        $route_path . '/lookups/:selecto_lookup_mode/*selecto_column' => [
            selecto_lookup_mode => [qw(filter editor)],
        ]
    )->to(cb => sub ($controller) {
        return Selecto::Components::Controller::Lookups::_run_column_lookup(
            $controller, $explorer, $controller->stash('selecto_lookup_mode'),
        );
    });

    $routes->post($route_path . '/saved-queries')->to(cb => sub ($controller) {
        return Selecto::Components::Controller::SavedQueries::_save_query($controller, $explorer);
    });

    $routes->post($route_path . '/saved-queries/delete')->to(cb => sub ($controller) {
        return Selecto::Components::Controller::SavedQueries::_delete_saved_query($controller, $explorer);
    });

    return unless $config->websocket_enabled;
    $routes->websocket($route_path . '/ws')->to(cb => sub ($controller) {
        unless ($origin_check->($controller)) {
            return $controller->finish(1008 => 'WebSocket origin is not allowed');
        }
        $controller->inactivity_timeout($websocket_inactivity_timeout);
        my $session = Selecto::Components::ExplorerSession->new(%{$config->websocket_session_options});
        $controller->on(finish => sub { $session->clear_results; $session->clear_catalogs; $session->input(undef) });
        if ($websocket_heartbeat_interval) {
            my $heartbeat_id;
            $heartbeat_id = Mojo::IOLoop->recurring(
                $websocket_heartbeat_interval => sub {
                    my $tx = $controller->tx;
                    return Mojo::IOLoop->remove($heartbeat_id)
                        unless $tx && $tx->is_websocket && $tx->established;
                    $controller->send([1, 0, 0, 0, WS_PING, '']);
                },
            );
            $controller->on(finish => sub {
                Mojo::IOLoop->remove($heartbeat_id) if defined $heartbeat_id;
            });
        }
        $controller->on(message => sub ($socket, $message) {
            local $socket->stash->{selecto_components_query_options};
            local $socket->stash->{selecto_components_query_input};
            return $socket->finish(1009 => 'WebSocket message is too large')
                if !defined($message) || length($message) > 131_072;
            my $envelope;
            my $ok = eval { $envelope = from_json($message); 1 };
            return $socket->finish(1003 => 'Expected a JSON message')
                unless $ok && ref($envelope) eq 'HASH' && ref($envelope->{headers}) eq 'HASH';
            my ($response, $encoded_response, $processing_error, $denied);
            my $response_limits = $config->limits;
            my $processed = eval {
                my %input = %$envelope;
                delete $input{headers};
                my $request_id = delete $input{selecto_request_id};
                $request_id = undef
                    unless defined($request_id) && !ref($request_id)
                        && $request_id =~ /\A[a-zA-Z0-9_.:-]{1,128}\z/;
                my $patch = delete $input{selecto_session};
                my $refresh = delete $input{selecto_refresh};
                my $context = $config->websocket_context;
                my $scope = eval { $context ? $context->($socket, $config)
                    : $config->websocket_mode eq 'public' ? 'public' : undef };
                if ($@ || !defined($scope) || ref($scope)) {
                    $denied = 1;
                    $session->clear_results;
                    $session->clear_catalogs;
                } else {
                    $session->bind_scope($scope);
                    my $state_input = $session->prepare(\%input, $patch, $refresh);
                    if (!defined($state_input)) {
                        $response = {selecto => {
                            request_id => $request_id, session => {resync => 1},
                        }};
                    } else {
                        my %options = $config->result_cache_namespace ? (
                            result_cache => $session,
                            cache_scope => $scope,
                        ) : (defer_count => $config->defer_count);
                        # (The socket's catalogs, kept from its earlier messages.)
                        $options{catalog_cache} = $session->catalogs;
                        my $model = Selecto::Components::Controller::Explorer::_decorate_model(
                            $socket, $explorer->model($socket, $state_input, \%options),
                        );
                        $response_limits = $model->{config}->limits;
                        $model->{selecto_request_id} = $request_id if defined $request_id;
                        $response = Selecto::Components::Renderer->websocket_message($model);
                        my $accepted = $model->{state} && $model->{state}->valid
                            && !$model->{runtime_error} && $model->{result};
                        $session->commit($state_input) if $accepted;
                        $response->{selecto}{session} = {
                            revision => $session->revision, accepted => $accepted ? 1 : 0,
                            cache_hit => $model->{result}{cache}{hit} ? 1 : 0,
                        };
                    }
                }
                $encoded_response = Selecto::Components::ResponseBudget->json($response, $response_limits) unless $denied;
                1;
            };
            $processing_error = $@ unless $processed;

            my $cleanup_error;
            if (my $cleanup = $config->websocket_message_cleanup) {
                my $cleaned = eval { $cleanup->($socket, $config); 1 };
                $cleanup_error = $@ unless $cleaned;
            }

            if (!$processed || $cleanup_error) {
                my $error = $processing_error || $cleanup_error || 'unknown WebSocket error';
                $error =~ s/\s+\z//;
                $socket->app->log->error("Selecto WebSocket message failed: $error");
                return $socket->finish(1011 => 'Explorer request could not be completed');
            }
            return $socket->finish(1008 => 'Explorer access is no longer allowed') if $denied;
            return $socket->send({text => $encoded_response});
        });
    });
}

sub _route_bridge ($app, $bridge) {
    return ($app->routes, '') unless defined $bridge;
    die "route_bridge must be an object with routes and prefix\n"
        unless ref($bridge) eq 'HASH';
    my $routes = $bridge->{routes};
    die "route_bridge routes must be a Mojolicious route object\n"
        unless blessed($routes)
            && $routes->can('get') && $routes->can('post') && $routes->can('websocket');
    my $prefix = $bridge->{prefix} // '';
    die "route_bridge prefix must be an absolute path without a trailing slash\n"
        unless !ref($prefix) && "$prefix" =~ m{\A(?:|/[A-Za-z0-9/_-]*[A-Za-z0-9_-])\z};
    return ($routes, "$prefix");
}

sub _mounted_route_path ($path, $prefix) {
    return $path unless length $prefix;
    die "explorer path $path is outside route_bridge prefix $prefix\n"
        unless $path eq $prefix || index($path, "$prefix/") == 0;
    my $relative = substr($path, length($prefix));
    return length($relative) ? $relative : '/';
}

sub _action_response ($controller, $return_to, $result) {
    # The submitted return URL is already validated against the explorer path.
    # Apply that same rule to callback output before serializing any response.
    my $path = Mojo::URL->new($return_to)->path->to_string;
    $result = {%$result};
    $result->{return_to} = _safe_return_path($path, $result->{return_to})
        if exists $result->{return_to};
    if (ref($result->{records}) eq 'ARRAY') {
        $result->{records} = [map { _safe_action_record($_) } @{$result->{records}}];
    }
    my $status = $result->{status} // ($result->{ok} ? 200 : 422);
    if (($controller->req->headers->accept // '') =~ m{application/json}i
        || ($controller->req->headers->header('X-Requested-With') // '') eq 'XMLHttpRequest') {
        return $controller->render(json => $result, status => $status);
    }
    $controller->flash(
        $result->{ok} ? 'selecto_action_notice' : 'selecto_action_error',
        $result->{message},
    );
    return $controller->redirect_to($return_to);
}

# What a page answers when the COMMIT of a write got no answer; undef for any
# other error. It must not read as "not saved".
sub _unknown_outcome ($error) {
    return undef unless blessed($error) && $error->isa('Selecto::Error')
        && $error->code eq 'transaction_outcome_unknown';
    return {
        ok => 0, status => 500, code => $error->code,
        message => 'The connection was lost while the write was being saved. It may have been saved.',
    };
}

# What a page answers when an action that a person has to confirm was refused
# before it changed anything; undef for any other error.
sub _refused_confirmation ($error) {
    return undef unless blessed($error) && $error->isa('Selecto::Error');
    return {ok => 0, status => 422, code => $error->code, message => 'A person has to confirm this action.'}
        if $error->code eq 'action_needs_confirmation';
    return {
        ok => 0, status => 409, code => $error->code,
        message => 'This action or one of its rows is not what was confirmed. Nothing was changed. Review it again.',
    } if $error->code eq 'action_confirmation_outdated';
    return undef;
}

sub _csrf_token ($controller) {
    return $controller->csrf_token;
}

sub _csrf_valid ($controller) {
    return !$controller->validation->csrf_protect->has_error('csrf_token');
}

sub _safe_return_to ($config, $value) {
    return _safe_return_path($config->path, $value);
}

sub _safe_return_path ($path, $value) {
    my $local = Selecto::Components::Util::local_path($value);
    return $path unless defined $local;
    my $url = Mojo::URL->new($local);
    return $path if $url->path->to_string ne $path;
    return $url->to_string;
}

sub _safe_action_record ($record) {
    return $record unless ref($record) eq 'HASH';
    my %copy = %$record;
    if (exists $copy{url}) {
        my $url = Selecto::Components::Util::local_path($copy{url});
        if (defined $url) { $copy{url} = $url; }
        else { delete $copy{url}; }
    }
    $copy{details} = [map { _safe_action_record($_) } @{$copy{details}}]
        if ref($copy{details}) eq 'ARRAY';
    return \%copy;
}

sub _render_page ($controller, $model) {
    if ($model->{domain} && !$model->{config}->query_params_enabled($model->{domain})) {
        $controller->res->headers->cache_control('no-store');
    }
    my $status = $model->{runtime_error} || !$model->{state} || !$model->{state}->valid ? 422 : 200;
    my $render_started = time;
    my $html = eval { encode('UTF-8', Selecto::Components::Renderer->page($model)) };
    if ($@) {
        $controller->app->log->error("Selecto response failed: $@");
        return $controller->render(text => 'The query response could not be completed.', status => 422);
    }
    my $render_ms = int((time - $render_started) * 1000 + 0.5);
    my $stats = ref($model->{result}) eq 'HASH'
        && ref($model->{result}{debug}) eq 'HASH'
        ? $model->{result}{debug}{stats} : {};
    my @timings = ('selecto_render;dur=' . $render_ms);
    push @timings, 'selecto_model;dur=' . (0 + $stats->{model_ms})
        if defined($stats->{model_ms});
    push @timings, 'selecto_data;dur=' . (0 + $stats->{data_query_ms})
        if defined($stats->{data_query_ms});
    push @timings, 'selecto_count;dur=' . (0 + $stats->{count_query_ms})
        if defined($stats->{count_query_ms});
    $controller->res->headers->header('Server-Timing' => join(', ', @timings));
    return $controller->render(
        data => $html,
        format => 'html',
        status => $status,
    );
}

sub _render_export ($controller, $explorer, $model, $format) {
    if ($model->{runtime_error} || !$model->{state} || !$model->{state}->valid || !$model->{result}) {
        return $controller->render(
            data => encode('UTF-8', Selecto::Components::Renderer->page($model)),
            format => 'html',
            status => 422,
        );
    }
    my $export = $EXPORT_FORMATS{$format};
    my $filename = $model->{config}->id . '-export.' . $export->{extension};
    $controller->res->headers->cache_control('no-store');
    $controller->res->headers->content_disposition(qq{attachment; filename="$filename"});
    $controller->res->headers->content_type($export->{content_type});
    my $data = $explorer->export($model, $format);
    return $controller->render(
        data => $export->{utf8} ? encode('UTF-8', $data) : $data,
        status => 200,
    );
}

sub _render_stream_export ($controller, $export, $format) {
    my $metadata = $EXPORT_FORMATS{$format};
    my $filename = $export->{config}->id . '-export.' . $metadata->{extension};
    $controller->res->headers->cache_control('no-store');
    $controller->res->headers->content_disposition(qq{attachment; filename="$filename"});
    $controller->res->headers->content_type($metadata->{content_type});
    $controller->on(finish => sub {
        eval { $export->{close}->() } if $export->{close};
    });
    $export->{budget}->on_cancel(sub {
        eval { $export->{close}->() } if $export->{close};
        Mojo::IOLoop->remove($controller->tx->connection) if defined($controller->tx->connection);
    });
    $controller->render_later;
    my $write_next;
    my $wrote = 0;
    $write_next = sub {
        return if $export->{budget}->closed;
        my $chunk;
        my $ok = eval { $chunk = $export->{next_chunk}->(); 1 };
        unless ($ok) {
            my $error = $@ || 'streaming export failed';
            $error =~ s/\s+\z//;
            $controller->app->log->error("Selecto streaming export failed: $error");
            eval { $export->{close}->() } if $export->{close};
            unless ($wrote) {
                $controller->res->headers->remove('Content-Disposition');
                return _render_export_preparation_error($controller, $error);
            }
            # End the transport without a successful final chunk: consumers
            # must not accept a budget-limited file as a complete export.
            return Mojo::IOLoop->remove($controller->tx->connection);
        }
        unless (defined $chunk) {
            eval { $export->{close}->() } if $export->{close};
            return $controller->write('');
        }
        $chunk = encode('UTF-8', $chunk) if $metadata->{utf8};
        $wrote = 1;
        return $controller->write($chunk => sub { $write_next->() });
    };
    $write_next->();
    return undef;
}

sub _render_file_export ($controller, $export, $format) {
    my $metadata = $EXPORT_FORMATS{$format};
    my $filename = $export->{config}->id . '-export.' . $metadata->{extension};
    $controller->res->headers->cache_control('no-store');
    $controller->res->headers->content_disposition(qq{attachment; filename="$filename"});
    $controller->res->headers->content_type($metadata->{content_type});
    my $path = $export->{path};
    $export->{budget}->on_cancel(sub {
        eval { $export->{close}->() } if $export->{close};
        Mojo::IOLoop->remove($controller->tx->connection) if defined($controller->tx->connection);
    });
    $controller->on(finish => sub { eval { $export->{close}->() } if $export->{close}; unlink $path if defined($path) && -f $path });
    return $controller->reply->file($path);
}

sub _render_export_preparation_error ($controller, $error) {
    $error //= 'export preparation failed';
    $error =~ s/\s+\z//;
    $controller->app->log->error("Selecto export failed: $error");
    return $controller->render(
        text => "The export could not be prepared. Please review the query and try again.\n",
        status => 422,
    );
}

sub _same_origin ($controller) {
    return Selecto::Components::WebSocketPolicy::same_origin($controller);
}

sub _humanize ($value) { return humanize($value); }

1;

__END__

=encoding utf8

=head1 NAME

Selecto::Components - Browser exploration UI for Selecto domains, as a Mojolicious plugin

=head1 SYNOPSIS

    use Mojolicious::Lite -signatures;
    use Selecto;

    my $domain  = Selecto::Domain->parse($contract, strict => 1);
    my $adapter = Selecto->adapter(postgresql => (dbh => $dbh));

    app->secrets(['a long random secret']);

    plugin 'Selecto::Components' => {
        websocket_enabled => 0,
        explorers => {
            products => {
                title          => 'Products',
                engine_factory => sub ($c, $context = {}) {
                    Selecto::Engine->new(domain => $domain, adapter => $adapter);
                },
                default_fields => [qw(product_name category.category_name unit_price)],
                default_group  => ['category.category_name'],
            },
        },
    };

    app->start;    # then open /explore/products

=head1 DESCRIPTION

Selecto::Components is a L<Mojolicious> plugin that adds a browser UI for
exploring data to your application. It is built on L<Selecto>. The
L<Selecto::Domain> you configure decides which tables, columns, relationships
and operations a user can reach. The browser sends only validated
query-builder state, never SQL, and Selecto compiles every query with bound
parameters.

The plugin registers two kinds of surface:

=over 4

=item Explorers

A query builder with Detail, Aggregate (optionally a two-axis grid) and Graph
views. Users choose columns, filters, groupings, measures, sorting and
pagination, and can drill down from aggregates to rows. Explorers also
provide exports, row-click actions, selected-row actions, a record editor,
saved queries and an optional Query Debug panel.

=item Canned pages

Author-defined views with promoted facet, range and text controls, built from
L<Selecto::CannedPage>. See L<Selecto::Components::CannedPage>.

=back

Pages are rendered on the server. In the default shareable mode the normalized
URL query string is the canonical state. An htmx 4 WebSocket
(C<hx-ws:connect>) is a faster transport for that same state, and ordinary GET
forms (or POST forms in private URL mode) work without JavaScript. The plugin
serves its own CSS, JavaScript, htmx 4.0.0 and Chart.js from the
distribution's share directory.

The README covers installation and integration with complete, runnable
examples. This document is the reference for the plugin's options.

=head1 PLUGIN OPTIONS

    plugin 'Selecto::Components' => {
        explorers => {...},
        pages     => {...},
        route_bridge => {routes => $under_route, prefix => '/reports'},
        origin_check => sub ($c) { ... },
        websocket_inactivity_timeout => 3600,
        websocket_heartbeat_interval => 30,
        websocket_context => sub ($c, $config) { ... },
        websocket_session_options => {ttl => 30, max_bytes => 2_097_152, max_entries => 8},
        lazy_view_controls => 0,
    };

At least one explorer or page is required. Invalid configuration dies when the
plugin is registered.

=over 4

=item explorers

A hash of explorer ID to explorer options (see L</EXPLORER OPTIONS>). IDs must
match C</\A[a-z][a-z0-9_-]*\z/>.

=item pages

A hash of page ID to canned page options (see L</CANNED PAGE OPTIONS>).

=item route_bridge

    route_bridge => {routes => $app->routes->under('/reports')->to(cb => \&auth),
                     prefix => '/reports'}

Registers every route as a child of C<routes>, which is usually an C<under>
route that authenticates the request. C<prefix> must be the bridge's path. It
must be absolute and have no trailing slash, and every explorer and page
C<path> must start with it. Paths keep their full public form in forms,
WebSocket URLs, exports and saved queries.

=item origin_check

A coderef C<($controller)> that returns true when a WebSocket handshake (and
the C<controls> POST) may proceed. The default is
L<Selecto::Components::WebSocketPolicy/same_origin>. It allows requests with no
C<Origin> header, and otherwise requires the same scheme, host and port as
the request.

=item websocket_inactivity_timeout

Seconds before an idle WebSocket closes. Default 3600, range 30 to 86400.
Choose it together with your reverse proxy's idle timeout.

=item websocket_heartbeat_interval

Seconds between protocol-level ping frames that keep idle connections visible
to proxies. Default 30. It is either 0 (disabled) or 15 to 300, and must be
less than C<websocket_inactivity_timeout>.

=item websocket_context, websocket_session_options, lazy_view_controls

Defaults for every explorer. An explorer can override each of them; see
L</EXPLORER OPTIONS>.

=back

=head1 EXPLORER OPTIONS

Each entry under C<explorers> is validated by L<Selecto::Components::Config>.

=head2 Essentials

=over 4

=item engine_factory

Required. A coderef C<($controller, $context)> that returns a L<Selecto::Engine>.
When query options are declared the factory must accept the second argument,
e.g. C<sub ($c, $context = {})>. Without declared options it receives only the
controller. The context contains C<query_options> and a deep copy of C<input>
(see below). It is
called for every request, WebSocket message, export, action and lookup. This
is where the host decides the domain, database handle and trusted scope, for
example with C<< scope => {tenant => $tenant_id} >> on an engine whose domain
names C<source.tenant_field>.

=item path

The public path. Default C</explore/E<lt>idE<gt>>. It must match
C<m{\A/[A-Za-z0-9/_-]*\z}>.

=item title

The page heading. Default: the humanized ID. It can be localized through the
C<domain.title> term.

=back

=head2 Query defaults and limits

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

=item default_timezone, clock

Trusted host options for native reads and the canonical API/Console. An omitted
query zone uses C<default_timezone>, then the connection session zone (UTC on
SQLite). C<clock> is an ISO instant or a controller callback returning one;
its calendar day is computed in the effective zone. Configure the adapter's
C<default_timezone> and C<today> for library callers too. Canonical Explorer
options may override these through C<canonical_explorer.default_timezone> and
C<canonical_explorer.clock>. Successful API envelopes echo C<meta.timezone>.

=item timezone_locked

A true value fixes the zone of the SPA host to C<default_timezone>, or to the
host's own where the Explorer names none. The browser component shows it
read-only, and a query, count, export or row refresh that names another zone is
answered with 422 C<timezone_locked>. The native Explorer takes no zone from a
request. The canonical API still does.

=item default_as_of, as_of_control

An Explorer may set C<default_as_of =E<gt> '2026-03-15'> to seed a new
builder with a read clock. ISO timestamps and the symbolic tokens C<yesterday>, C<end_of_last_week>,
C<end_of_last_month>, C<end_of_last_quarter> and C<end_of_last_year> accepted by L<Selecto::Query/as_of>
are accepted too. Invalid defaults fail configuration validation. The default
applies only to an unconfigured request (without C<q=1>); a configured URL
without C<as_of> uses the real clock, so clearing a default survives saved
queries and permalink round trips.

C<as_of_control> defaults to C<1>. Set it to C<0> to hide the date control;
existing state still carries its clock. This is a presentation option, not
an authorization restriction on query state.

The compact B<As of> date control lives in the builder's Filters panel.
Changing it runs the query; B<Today> clears it and returns to the real clock.
Without JavaScript, edit or empty the date and use B<Run query>. Timestamp
state from URLs is preserved until the date is edited (editing a timestamp's
day requires JavaScript). Applied filters show the effective date. The terms
C<explorer.as_of>, C<explorer.as_of_today> and C<dates.months.01> through
C<dates.months.12> use the existing domain i18n/localizer mechanism.

C<as_of> is optional URL/POST/WebSocket state. It is validated by core, bound
on every Explorer read, and carried through Detail drilldowns, counts,
exports, saved queries, library selections and canonical API handoff. Relative
shortcuts and month-range labels use the effective-zone day. Symbolic URL tokens
remain unchanged in saved state; the runtime resolves them once for the read. An absent clock adds no
URL parameter or SQL setting. Record writes and canonical metadata clocks
continue to use their existing host policy.

=item views, default_view

The enabled result views, from C<detail>, C<aggregate> and C<graph>. The
default is all three, with C<detail> as the default view.

=item default_fields

The initial Detail columns, as domain field paths (or C<action:E<lt>idE<gt>>
action columns). A path outside the domain makes every request fail with a
configuration error. Default: the first six visible fields in label order.

=item default_group

The initial Aggregate and Graph groups. Default: the first visible
non-numeric field.

=item measures

Optional curated measure presets, shown next to the columns the domain
provides:

    measures => [
        {id => 'product_count', label => 'Product count', aggregate => 'count'},
        {id => 'total_price', label => 'Total price', aggregate => 'sum', field => 'unit_price'},
    ],

C<aggregate> is one of C<count count_distinct avg sum min max true_count
false_count true_percentage buckets age_buckets>. Every aggregate except
C<count> needs a C<field>. You do not have to configure measures: every
governed column can be aggregated with the functions its type allows, and a
row count is always available.

=item default_limit, max_limit

The page size (default 25) and the largest page size a user may request
(default 100, and at least C<default_limit>).

=item aggregate_default_limit, aggregate_max_limit

The same for Summary (aggregate) pages: default 250 rows, up to 1000. Their
rows are groups, and a page with more after it is not counted, so a bigger
page shows a whole report at once. Detail keeps C<default_limit> and
C<max_limit>.

=item max_filters

1 to 20, default 20.

=item max_orders

1 to 20, default 10.

=item max_measures

1 to 20, default 10.

=item max_grid_cells

1 to 100, default 50. This bounds the row, column and cell alternatives that
one Aggregate Grid selection may submit.

=item max_grid_result_cells

100 to 100000, default 10000. A larger grid is refused with advice to add
filters or pick lower-cardinality groups. A grid of two groups and one
measure counts rows times columns. A pivot grid (several row groups or
several measures) counts every rendered cell: rows times columns times
measures, with its totals.

=item max_grid_columns

1 to 500, default 50. A pivot grid with more column values is refused with a
message naming this limit and suggesting chosen values or Top N; it is never
cut short. Explicit column groups count chosen values plus Other. An implicit
grid of two groups and one measure keeps its C<max_grid_result_cells> bound.

=item max_action_rows

1 to 1000, default 1000. This is the most rows a selected-row action may
target, unless the action declares its own C<max_rows>.

=item filter_fields

Extra domain paths, typically internal keys, that may be used as filters
without becoming selectable columns.

=item default_row_click_action

The ID of a domain C<detail_actions> entry to enable on the initial view.
Users may pick another one, or none.

=item lazy_view_controls

When true, the inactive view's controls are left out of the first page and
fetched from C<POST E<lt>pathE<gt>/controls> when the user switches view. The
fetch runs no data or count query. It requires the session CSRF token and
passes C<origin_check>. Default false.

=back

=head2 Exports

Every explorer serves C<GET E<lt>pathE<gt>?E<lt>stateE<gt>&format=csv|tsv|json|xlsx>
(C<excel> is an alias for C<xlsx>). An export contains every row the current
query matches, not just the current page. CSV, TSV and JSON are streamed when
the adapter supports streaming. Excel is written to a temporary file first.
Delimited formats neutralize spreadsheet formulas. Exports are not offered in
private URL mode.

=over 4

=item export_authorizer

A coderef C<($controller, $config)>. When it returns false, the export
controls are hidden and export requests get a 403 response. Without an
authorizer, exports are allowed.

=item max_export_rows

A positive integer up to 10000000 (default 10000), or a callback
C<($controller, $config)> returning one, that caps every all-rows export
query. The callback sees C<selecto_components_query_options> in the stash.
The download controls show the resolved cap.

=back

=head2 Presentation

=over 4

=item theme_resolver

A coderef C<($controller, $config)> that returns
C<< {scheme => 'light'|'dark', primary => '#RRGGBB', secondary => '#RRGGBB', on_primary => '#RRGGBB'} >>.
Every key is optional. An empty hash keeps the stylesheet's dark palette.
The values are validated and become CSS custom properties in a same-origin
stylesheet, C</selecto-components/theme.css>, which the page links instead of
an inline C<style> attribute so a strict C<style-src 'self'> policy keeps
them. The plugin serves that route (and C</selecto-api-console/theme.css> for
the API Console and Importer); it echoes only C<#RRGGBB> colours.

=item page_shell_resolver

A coderef C<($controller, $config, $model)> that returns any of:

=over 4

=item * C<head_start_html>: trusted markup placed before the component assets

=item * C<head_html>: trusted markup placed after them, for small overrides

=item * C<body_start_html>: trusted markup placed first inside C<body>

=item * C<body_class> and C<content_class>: space-separated CSS class names,
which are validated

=back

The shell applies only to full pages, not to incremental fragments. Never put
request or user input in these strings.

=item localizer

A coderef C<($key, $default, $context)> that returns the translated string.
C<$key> is a dictionary key under the domain's C<extensions.i18n.namespace>.
C<$context> includes the C<controller> and the semantic path. A return value
that is an error, a reference, an empty string or contains control characters
falls back to C<$default>. See L<Selecto::Components::I18N>.

=item api_console_resolver

A coderef C<($controller, $config, $model)> that returns a same-origin path
to an API Console, or an empty string. It adds an B<API> control that hands
the current Detail query or a representable Aggregate query to the console
in the URL fragment. Aggregate handoffs require the canonical Explorer routes.
Their advertised capabilities gate As of, retarget, summary pivots and partial
subtotal pages; native page offsets and measure ordering are retained, excluding
display-only continued-parent headers. Unsupported states or host budgets have
a disabled button with an explanatory title. See
L<Selecto::Components::APIConsole>.

=item show_sql

Default false. When true, the Query Debug panel shows the generated data and
count SQL B<with bound parameters>, which include tenant IDs and other scope
values. B<Never enable it in production.> The plugin logs a warning at
registration if it is enabled while the application runs in C<production>
mode. With a PostgreSQL adapter the panel also counts the database round trips
the Explorer made, from libpq's protocol trace (see
L<Selecto::Components::RoundTrips>).

=back

=head2 Actions and editing

The domain contract declares these features. The explorer supplies the
host-owned callbacks. See L<Selecto::Components::Actions>,
L<Selecto::Components::RowActions> and L<Selecto::Components::RecordEditor>
for their contracts.

=over 4

=item action_handlers

A hash of action ID to C<sub ($controller, $request)>. An action from the
domain's C<actions> is offered only when it is bulk-enabled and has a
handler. C<$request> contains C<selected_ids>, C<inputs>, C<groups> and
(for conditional forms) C<variant>. The handler returns a hash such as
C<< {ok => 1, message => '...'} >>.

=item action_authorizer

A coderef C<($controller, {phase, action, capability, target})> that returns
C<enabled>, C<disabled> or C<hidden>, or C<< {status, reason} >>. It is
called for preview, display, execute and lookup phases. An action that
declares a C<capability> stays hidden unless an authorizer is configured.

An action's C<can_E<lt>actionE<gt>> prerequisite column and its Yes/No filter
(see L<Selecto::Domain/Action prerequisite columns>) follow the action: when
the authorizer hides the action in the C<preview> phase (without a target),
the Explorer removes them from the request's domain, so they can be neither
shown nor filtered on. A request asks once per action.

=item choice_sources

A hash of source ID to C<sub ($controller, $action, $input)>. The callback
returns C<< [{value, label}, ...] >> for C<select> inputs that name a
C<choice_source>. Choices are resolved again when a submission arrives.

=item lookup_sources

A hash of source ID to C<sub ($controller, $request)>. The callback returns
C<< [{value, label, description}, ...] >> for C<lookup> inputs. C<$request>
holds C<query>, C<limit>, C<action>, C<input> and C<selected_ids>.

=item co_domain_engines, co_domain_scopes

For C<lookup> inputs that name a domain C<co_domains> entry.
C<co_domain_engines> maps a target domain ID to C<sub ($controller)>, which
returns that domain's L<Selecto::Engine>. C<co_domain_scopes> maps a co-domain
ID to C<sub ($controller, $request, $engine)>, which returns a narrowing
predicate (or C<< {predicate, parameters} >>).

=item action_eligibility_resolvers

A hash of action ID to C<sub ($controller, {phase, action, row_ids})>, which
returns C<< {$row_id => 0|1} >>. Use this only for rules that cannot be
expressed as a domain C<eligibility_field>. Phases include C<display>,
C<preview>, C<lookup> and C<execute>; resolvers may run repeatedly within one
request and must be read-only and safe to repeat.

=item action_form_resolvers

A hash of action ID to C<sub ($controller, {action, ids})>, which returns
C<< {fixed_inputs => {$input_id => $value}} >>. It narrows a declared
C<select> input to one existing choice for a single authorized row.

=item record_editor_context

Required to issue or accept an editor form. A trusted coderef
C<($controller, $engine)> returns C<< {actor, policy, source} >>, each a
nonempty scalar identity (at most 512 characters). Use the current principal,
policy version/epoch and physical data-source identity; never take these from
submitted form fields. Forms bind these identities plus explorer ID/path,
session, tenant, domain and issue time. Missing context returns a clear 500
and logs the required C<record_editor_context> setting. Changed context requires
a new form. Current scoped visibility is rechecked before a host save callback;
the host still owns atomic authorization and concurrency within its transaction.

=item record_editor_handler

A coderef C<($controller, {engine, domain, editor, target_id, original, assignments, default_save})>
that replaces the default record-editor save. For example, it can wrap the
save in an audit or a transaction. Call C<< $request->{default_save}->() >>
to perform the governed update. It returns a hash, and
C<< close_dialog => 1 >> closes the dialog.

=item record_editor_max_age

How long, in seconds, a record-editor form stays valid after it is opened
(default 3600, the default lifetime of a Mojolicious session, which carries
the CSRF token the form is bound to; at most 86400). The form's signature
also binds the session, engine tenant, domain, explorer and trusted editor
context, so an authority or source change invalidates the form.

=back

=head2 Saved queries

=over 4

=item saved_query_store

An application object that enables the B<Saved queries> tab. This is only
possible in shareable URL mode. The minimal interface is:

    list($controller, $config)             # [{name, url}, ...]
    save($controller, $config, {name, url})
    delete($controller, $config, {name})

Stores that support several destinations and guarded edits can also
implement the following:

=over 4

=item * C<targets($controller, $config)>: returns C<< [{id, label}, ...] >>
for the destinations the user may write to.

=item * C<save_new($controller, $config, {name, url, target})>: used instead
of C<save>. It must refuse an existing name in that destination.

=item * C<update($controller, $config, {id, name, url, revision})>: must
reauthorize the item and reject a stale revision.

=item * C<list>: may return
C<< {id, name, url, scope, folder, readonly, revision} >> items.

=item * C<delete>: receives C<id> and C<revision>, and should reject a stale
delete.

=back

To reject a request with a message the user sees, die with
C<"SAVED_QUERY_CONFLICT: ...">, C<"SAVED_QUERY_STALE: ..."> (both HTTP 409),
C<"SAVED_QUERY_FORBIDDEN: ..."> or C<"SAVED_QUERY_UNSUPPORTED: ..."> (both
403). Saved URLs are validated, canonicalized and reset to page 1 before they
reach the store. New names are limited to 30 characters. The store owns user,
tenant and sharing policy. Recheck permissions in the write methods, because
destination options in HTML are not an authorization boundary.

=back

=head2 WebSocket sessions

=over 4

=item websocket_context

A coderef C<($controller, $config)> that is called for every WebSocket
message. Return C<undef> to close the socket with code 1008. Otherwise return
a string that identifies the security context, such as tenant, principal and
policy revision. A changed string discards the connection's saved form and
cached results. The default C<websocket_mode =E<gt> 'protected'> requires
this callback. It must resolve current server-side identity and permission;
a copied controller stash or signed cookie alone does not reauthorize.
Use explicit C<websocket_mode =E<gt> 'public'> for public data, or
C<websocket_enabled =E<gt> 0> to disable sockets. Canned pages use the same policy.
See F<docs/explorer-sessions.md> in the distribution.

=item websocket_session_options

    {ttl => 30, max_bytes => 2_097_152, max_entries => 8, catalog_ttl => 300}

These settings bound the per-connection result cache: C<ttl> 0 to 300
seconds (0 disables caching), C<max_bytes> up to 8 MiB, and C<max_entries>
1 to 32. C<catalog_ttl>, 0 to 3600 seconds (0 keeps none), is how long the
socket keeps its field catalogs for later messages, so a run does not rebuild
and relocalize them; they are keyed by the domain's fingerprint and dropped
when the scope changes or the socket closes. See
L<Selecto::Components::ExplorerSession>.

=item websocket_message_cleanup

A coderef C<($controller, $config)> that runs after every WebSocket message,
including failures. Release request-scoped resources, such as leased database
handles, here. If it dies, the socket closes.

=back

=head1 CANNED PAGE OPTIONS

Each entry under C<pages> becomes a L<Selecto::Components::CannedPage> wrapping
a L<Selecto::CannedPage>. These keys belong to the plugin:

=over 4

=item engine_factory

Required. C<($controller)> returns the authorized L<Selecto::Engine>.

=item scope_factory

Optional. C<($controller, $engine)> returns a predicate that stays in every
result and facet query, including drilldowns.

=item path, title

Default C</pages/E<lt>idE<gt>> and the humanized ID.

=item record_link

C<< {field, url_prefix, target, modal_title} >>. This makes a selected detail
field link to a local record URL.

=item column_layout

Fixed detail headings, combined fields, row numbers and nested related
collections. See L<Selecto::Components::CannedPage/column_layout>.

=item websocket_enabled

Default true. Set it to 0 for a GET-only page with no WebSocket route.

=back

Every other key (C<domain>, C<dataset>, C<views>, C<controls>,
C<initial_state>, C<version>) is passed to L<Selecto::CannedPage/new>, which
rejects keys it does not know.

=head1 ROUTES

For an explorer at C<path>, the plugin registers:

    GET  path                                           page, GET fallback, exports
    POST path                                           private URL mode fallback
    WS   path/ws                                        htmx 4 incremental updates
    POST path/controls                                  lazy view controls
    GET  path/count                                     deferred total
    POST path/column-values                             pivot value chooser
    GET  path/actions/:selecto_action_id/form           row-dependent action form
    POST path/actions/:selecto_action_id                run a selected-row action
    GET  path/actions/:selecto_action_id/lookups/:selecto_input_id
    GET  path/records/:selecto_record_id/edit           record editor
    POST path/records/:selecto_record_id/edit
    POST path/saved-queries
    POST path/saved-queries/delete

A canned page registers C<GET path>, C<POST path>, and C<WS path/ws> unless
C<websocket_enabled> is 0. The action, record-editor, saved-query and
C<controls> POSTs require the session's Mojolicious CSRF token, which the
rendered forms carry, so set C<< $app->secrets >>.

=head1 HELPERS

=head2 selecto_components_explorer

    my $explorer = $c->selecto_components_explorer('products');

Returns the L<Selecto::Components::Explorer> registered under that ID, for
example to build dashboard tiles with L<Selecto::Components::Dashboard>. Dies
for an unknown ID.

=head2 selecto_components_page

    my $page = $c->selecto_components_page('product_search');

Returns the L<Selecto::Components::CannedPage> registered under that ID.

=head1 FUNCTIONS

=head2 normalize_export_format

    my $format = Selecto::Components::normalize_export_format('Excel');   # 'xlsx'

Returns C<csv>, C<tsv>, C<json> or C<xlsx> for a supported format name
(case-insensitive, with C<excel> as an alias). Returns an empty string for
anything else.

=head1 URL STATE

In shareable mode the canonical query string holds the complete explorer
state. The main parameters are:

=over 4

=item * C<q=1>, which distinguishes an authored selection from the defaults,
and C<view> (C<detail>, C<aggregate> or C<graph>)

=item * repeated C<field> (in column order) with aligned C<field_alias> and
C<field_format>

=item * repeated C<group> with C<group_alias>, C<group_format>,
C<group_bucket_ranges> and C<group_prefix_length>

=item * repeated C<measure> with C<measure_function>, C<measure_alias>,
bucket and NULL-handling values

=item * aligned C<filter_field>, C<filter_op>, C<filter_value> and
C<filter_value_end>. C<filter_clause> markers group conditions: conditions in
one numbered clause are ANDed, and clauses are ORed.

=item * C<order> and C<direction>, C<limit> and C<page>

=item * C<aggregate_grid>, C<aggregate_grid_colorize>,
C<aggregate_grid_color_scale>, C<pivot_column> (also read as C<grid_column>,
its first name), C<pivot_totals>, repeated C<group_exclude_missing> and
C<row_click_action>

=item * C<grid_cell> and C<grid_axis>, a grid selection handed to the Detail
view: a cell is a JSON array with one value per group, in group order; an
axis is C<{"axis": N, "value": V}> for one group or
C<{"axes": [N, ...], "values": [V, ...]}> for a row of several row groups

=item * for domains with a query library: C<query_library_view>, repeated
C<query_library_segment>, and C<query_library_param_name> /
C<query_library_param_value> pairs

=back

Boolean group values display as Yes and No (missing values stay missing).
A field's C<< display => {true => 'Invoiced', false => 'Not invoiced'} >>
metadata overrides the labels. The existing i18n dictionary exposes them as
C<fields.FIELD.display.true> and C<fields.FIELD.display.false>, including in
C<localization_terms>. Default ordering is No before Yes; C<value_order>
can reverse it. Selection keys, drilldown predicates, result records and
JSON group values stay raw. CSV/TSV and XLSX render labels in group columns
and pivot headings. Detail boolean columns retain their raw values.

Plain fields can be grouped more than once when their format or format
options differ; identical groups are deduplicated. Star dimensions remain
single selections. Group references (C<pivot_column>, C<graph_series_group>,
C<group_exclude_missing> and grouped C<filter_group>) use the plain field name
when it is unambiguous. Shared fields use C<field@format>, for example
C<created_on@year>; same-format option variants append C<:> and a stable
12-character options fingerprint. C<group:N> also selects the Nth group
(one-based), and is serialized as its canonical name. The repeated C<group>
parameters still carry source field names, with aligned format options.
C<filter_group=1> remains supported for a field with one selected group;
qualified references distinguish ANDed drilldown predicates on a shared field.
Grid axes keep their existing zero-based positions.

The server parses every request, whether GET, POST or WebSocket, with the same
validator (L<Selecto::Components::State>). A value outside the domain or the
allowlists makes the state invalid (HTTP 422) rather than being silently
dropped. The server keeps no hidden query-builder state.

=head2 Private URL mode

Set C<< components => {query_params => 0} >> in the domain contract for
domains whose filter values are sensitive. Generated URLs then stay at the
bare path, inbound query strings redirect to it, and permalinks, export links
and saved queries are not offered. Responses are marked
C<Cache-Control: private, no-store>, and the no-JavaScript fallback form uses POST.
State travels only in WebSocket and POST bodies. Hosts should still use TLS
and avoid logging request bodies.

=head1 DOMAIN METADATA USED BY THE UI

Beyond fields and relationships, the UI reads these parts of the canonical
domain contract (see L<Selecto::Domain>):

=over 4

=item C<components>

C<query_params> (see above); C<filter_choices> (named single or multi-select
options for a filter path, including C<conditional> virtual filters);
C<filter_picker_hidden_paths> (paths or dotted prefixes hidden from the
filter picker but still valid in saved URLs); C<picker_visible_id_paths>
(numeric ID columns to show, which pickers otherwise hide).

=item column C<label>, C<unit>, C<behavior>

Picker labels and unit-aware aggregates.

=item column C<link>

    party_name => {type => 'string',
        link => {url_template => '/parties/view?id={{id}}', id_field => 'id'}},

This renders the Detail cell as a link. The ID field is selected as a hidden
column and left out of exports. Templates must be same-application paths
containing C<{{id}}>, and the ID is URL-encoded.

=item column C<< html_format => 'vin_last_six' >>

This bolds the last six characters of a 17-character VIN in HTML results only.

=item C<detail_actions>, C<actions>, C<editors>, C<co_domains>

Row-click actions, selected-row actions, record editors and lookup
co-domains. See L<Selecto::Components::RowActions>,
L<Selecto::Components::Actions> and L<Selecto::Components::RecordEditor>.

=item C<query_library>

Named views, segments (including C<segment_picker_groups> and
C<picker_hidden>), projections, orderings and typed parameters. They appear
in the View and Filters tabs. See L<Selecto::Components::QueryLibrary>.

=item C<joins> with C<< type => 'star_dimension' >>

Groups on the dimension key while displaying its name. Drilldowns use the
key.

=item C<joins> in a join

The columns of a table that is joined through another one are offered too, such
as C<subscription.plan.name>, if every step leads to one row. A nested
C<star_dimension> offers its display field alone.

=item C<extensions.i18n>

The localization namespace and terms. See L<Selecto::Components::I18N>.

=back

Filter operators depend on the field type. Text fields add
C<text_contains>, C<starts_with> and C<ends_with>, plus C<_ci>
(case-insensitive) variants; C<%> and C<_> are matched literally. Date fields
add allowlisted shortcuts such as C<today>, C<this_month>, C<qtd> and
C<last_30_days>, which resolve to bound, half-open ranges. Subtotals and
grand totals need the adapter's C<rollup> capability; on adapters without it
Aggregate views group plainly. On adapters with the C<cube> capability
(PostgreSQL, DuckDB and SQLite) the aggregate grid also shows a Total column,
a Total row and a grand total. These are the database's own aggregates over
each row, column and the whole grid, so an average or a distinct count is
correct there too. Total cells are read-only and are not part of a grid
selection.

The grid shows one group across and the others down. With two groups and one
measure the second group is across. C<pivot_column=E<lt>group fieldE<gt>>, set
by B<Show as columns> in a Group By item's Configure panel, names the group to
put across instead, and then the grid takes any number of row groups and
measures: each column value heads one sub-column per measure, and a Total
column group and Total row hold the row, column and grand totals. Those need
the adapter's C<grouping_sets> capability, or C<cube> when there are two
groups; without it the grid shows no totals. Bucketed columns keep the order
their ranges were given in, dates follow time, and a missing value is last.
Colour is scaled per measure. Selecting a cell, a row header or a column
header filters on the row values and the column value, whichever measure is
clicked. L<Selecto::Components::Explorer/export> of a pivot model flattens the
header to C<< <column value> · <measure label> >>. A measure's series settings
(style, axis, stack group, colour and opacity) appear only in the Graph view;
they stay in the form elsewhere, so they survive a change of view.

B<Show as columns> works in the summary table too (the aggregate view with
the grid off). The other groups stay rows exactly as the summary table shows
them, with its rollup subtotal rows, its order, its pages and its drilldown
controls. Each column value heads one sub-column per measure, and a last
Total group holds each row's totals across every column. C<limit> counts
rows. The rows of a page come from the ordinary summary query of the row
groups; one more grouped query lists the column values over the whole result,
and one for each rollup level on the page fetches that page's cells. So every
page has the same columns, and subtotals and totals never depend on the page.
More column values than C<max_grid_columns>, or more cells on a page than
C<max_grid_result_cells> (rows times columns and Total, times measures), are
refused with a message naming the limit. A value or a column header opens the
Detail view for the row's values and that column's value. It needs at least
one other Group By; alone, the table stays as it is, with a note.
L<Selecto::Components::Explorer/export> of such a model has one column per
column value and measure, headed C<< <column value> · <measure label> >>, and
includes the subtotal and total rows. The streamed web export refuses it, as
it refuses a grid.

B<Month buckets>, a date group format, takes ranges of calendar months ago:
C<12-6, 5-3, 2, 1, 0> groups the months from a year ago to six months ago,
five to three months ago, then two months ago, last month and this month.
Each bucket is labelled by its months (C<Nov 2025 - May 2026>, C<Sep 2026>),
and rows and columns follow the order the ranges were given. C<13+> and
C<-1> are open ends. The months are counted from the database's current
date; the labels from the server's.

B<Show Total columns>, beside B<Show as columns> on the group shown as
columns, is on by default. C<pivot_totals=0> turns the pivot's Total column
group off, in the summary table and in the grid; the parameter is left out
when on. Off, the Total columns are neither rendered, exported nor queried:
the summary's rows query selects no aggregates, and the grid's query drops
the row-total and grand-total grouping sets. The Total row, and the summary's
subtotal rows, stay. C<max_grid_result_cells> counts only what is rendered,
so a pivot refused with its Total columns may fit without them. A grid with no
group shown as columns keeps its Total column.

B<Leave out rows with no value>, in a Group By item's Configure panel
(C<group_exclude_missing=E<lt>group fieldE<gt>>, repeatable), filters out the
rows where that group's field is null, in the summary table, the pivot, the
grid and the graph. It is a filter, so subtotals and totals leave those rows
out as well, and a Total always equals the sum of what is shown. It is listed
under the filters as coming from the group, and goes when the group is
removed or the box is cleared.

A group bucketed by ranges keeps to its ranges without being asked: C<1-10,
11-20> shows nothing of 21 and over, and no C<Other> bucket for missing or
out-of-range values, in any aggregate layout, its totals, or the Detail rows
a drilldown opens. Add a range (C<21+>) to see more. It is listed with the
filters as coming from the group's buckets. Stepped buckets (C<*/10>) cover
every value and leave nothing out unless the box is ticked.

A pivot shows the group shown as columns by name above its values. When that
group is bucketed by ranges, every range is a column, in the order given,
whether or not any row falls in it.

=head1 SECURITY

=over 4

=item * Every field and relationship path must resolve through the configured
domain. View names, operators, aggregate functions, formats, sort directions
and limits come from closed allowlists. Values are bound parameters. Browser
input can never select an adapter or submit SQL.

=item * Tenant and row scope come only from the host: C<engine_factory>,
C<scope_factory>, C<co_domain_engines> and C<co_domain_scopes>. Authorization
comes from the route bridge and the authorizer callbacks.

=item * Actions must be declared by the domain and registered by the host.
Targets are deduplicated and bounded. Inputs and choices are revalidated,
execution is authorized again, and POSTs require the session CSRF token.
Handlers must still check each target against the current tenant.

=item * WebSocket handshakes are subject to C<origin_check>. Frames are capped
at 128 KiB, and invalid envelopes close the socket.

=item * Raw database errors are logged but not rendered. Known
L<Selecto::Error> messages are shown. C<show_sql> discloses bound parameters
and must stay off in production.

=back

A strict Content Security Policy works unchanged:

    default-src 'self'; script-src 'self'; style-src 'self';
    connect-src 'self' ws: wss:; img-src 'self'; base-uri 'none'; frame-ancestors 'none'

The pages render no inline C<style> attribute or C<< <style> >> element: host
theme colours are a same-origin stylesheet, aggregate heat and rollup indents
are classes, and the browser code sets only CSSOM properties.

=head1 OPTIONAL ADD-ONS

Native-template pages live in the separate C<Selecto-Components-Templates>
distribution, L<https://github.com/seeken/selecto-perl-components-templates>.

=head1 SEE ALSO

L<Selecto>, L<Selecto::Domain>, L<Selecto::CannedPage>, L<Mojolicious>,
L<Selecto::Components::Config>, L<Selecto::Components::CannedPage>,
L<Selecto::Components::Actions>, L<Selecto::Components::RowActions>,
L<Selecto::Components::RecordEditor>, L<Selecto::Components::Dashboard>,
L<Selecto::Components::APIConsole>, L<Selecto::Components::Importer>,
L<Selecto::Components::I18N>, L<Selecto::Components::ExplorerSession>,
L<Selecto::Components::WebSocketPolicy>

The vendored browser assets and their licenses are listed in
F<THIRD_PARTY_NOTICES.md>.

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut

=head2 Chosen pivot column values

Repeat C<pivot_column_value> in the desired order alongside C<pivot_column>.
Values are stored keys, including for star dimensions, limited to 100 values
of at most 1000 characters. Every chosen value gets a column even without
matching rows. C<pivot_column_other=1> adds Other, including missing values
unless the group excludes them. Without Other, the selection is a Group By
filter applied before totals and retained in Detail drilldowns. Configure
provides a searchable chooser using the filter catalog and dimension labels.

The chooser offers a star dimension's keys that rows in the engine's scope
use, and a chosen key outside them is headed by the key itself. Name the
association in C<dimension_filter_choices> to offer unused keys as well.

=cut

=head2 Top pivot columns

C<pivot_column_top> accepts 1 through 500. C<pivot_column_top_measure>
selects a measure already in the report and defaults to its first measure.
With no explicit chosen values, columns rank by that measure descending,
then by label and stable key. The global list is resolved before paging.
C<pivot_column_top_order> accepts C<rank> (default, omitted from canonical
URLs) or C<natural>. Selection always ranks by the measure; natural display
then orders those same columns using the group's value order, ranges,
numeric or date order. Missing values keep their rank in rank mode and go
last before Other in natural mode. Ranked table and CSV/XLSX headings show
C<1 · value>, C<2 · value>, and so on; Other is unnumbered. Configure calls
these choices "Largest first" and "Natural order". Explicit chosen values
keep their given order, including any chosen missing value.

Formatted Top N groups resolve their source-key mapping with a bounded
query, subject to the same result and expression limits as other queries.
C<pivot_column_other> and totals behave as for chosen values. Drilldowns
carry the resolved list, including C<pivot_column_value_null> (a zero-based
index identifying a missing-value column), so Detail never reranks its rows.

=cut

=head2 Value order and graph series

Field column metadata C<< value_order => [qw(I A O G D H C)] >> declares
the natural row and column order. Unlisted values follow as text; missing
values come last. Explicit chosen values and Top N in rank mode override this order.
When C<graph_series_group> names the column group, the graph reads the same
C<pivot_column_value>, C<pivot_column_top>, C<pivot_column_top_order>, C<pivot_column_top_measure> and
C<pivot_column_other> state. Empty chosen values remain series; dimension
series use keys so identical display names remain distinct.

=cut
