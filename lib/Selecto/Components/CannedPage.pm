package Selecto::Components::CannedPage;

use utf8;
use Mojo::Base -base, -signatures;
use Mojo::Util qw(xml_escape);
use Mojo::JSON qw(encode_json from_json to_json);
use Encode qw(encode);
use Scalar::Util qw(blessed);
use Selecto::CannedPage ();
use Selecto::Error ();
use Selecto::Expression ();
use Selecto::Limits ();
use Selecto::Components::ResponseBudget ();
use Selecto::Components::Renderer ();
use Selecto::Components::Renderer::Results ();
use Selecto::Components::AssetManifest qw(asset_revision);
use Selecto::Components::Config ();
use Selecto::Components::ThemeStylesheet ();
use Selecto::Components::Util qw(humanize);

# theme (optional): {scheme => 'light'|'dark', primary, secondary, on_primary} as #RRGGBB,
# the same shape as Selecto::Components::Config's theme resolver returns. Without it the
# page uses the stylesheet's own (dark) palette.
has [qw(page engine_factory scope_factory path title record_link websocket_enabled websocket_context column_layout theme)];

has query_options => sub { [] };
has websocket_mode => 'protected';
has limits => sub { Selecto::Limits->new };

sub new ($class, @args) {
    my $self = $class->SUPER::new(@args);
    Selecto::Components::QueryOptions->validate($self);
    die "canned page limits must be a Selecto::Limits\n" unless blessed($self->limits) && $self->limits->isa('Selecto::Limits');
    die "canned page must be a Selecto::CannedPage\n"
        unless blessed($self->page) && $self->page->isa('Selecto::CannedPage');
    die "canned page needs an engine_factory\n" unless ref($self->engine_factory) eq 'CODE';
    die "canned page scope_factory must be a coderef\n"
        if defined($self->scope_factory) && ref($self->scope_factory) ne 'CODE';
    die "canned page path is invalid\n"
        unless defined($self->path) && $self->path =~ m{\A/(?!/)[A-Za-z0-9/_-]+\z};
    die "websocket_mode must be protected or public\n"
        unless $self->websocket_mode =~ /\A(?:protected|public)\z/;
    die "websocket_context must be a coderef\n"
        if defined($self->websocket_context) && ref($self->websocket_context) ne 'CODE';
    die "protected canned WebSockets require websocket_context (or websocket_enabled => 0)\n"
        if $self->websocket_enabled && $self->websocket_mode eq 'protected' && !$self->websocket_context;
    if (defined(my $theme = $self->theme)) {
        die "canned page theme must be an object\n" unless ref($theme) eq 'HASH';
        die "canned page theme scheme must be light or dark\n"
            if defined($theme->{scheme})
                && (ref($theme->{scheme}) || $theme->{scheme} !~ /\A(?:light|dark)\z/);
        for my $key (qw(primary secondary on_primary)) {
            die "canned page theme $key must be a hexadecimal color\n"
                if defined($theme->{$key})
                    && (ref($theme->{$key}) || $theme->{$key} !~ /\A#[0-9A-Fa-f]{6}\z/);
        }
    }
    if (my $link = $self->record_link) {
        die "canned page record_link must contain a selected field and local URL prefix\n"
            unless ref($link) eq 'HASH'
                && !(grep { $_ ne 'field' && $_ ne 'url_prefix' && $_ ne 'target'
                    && $_ ne 'modal_title' } keys %$link)
                && defined($link->{field}) && !ref($link->{field})
                && $link->{field} =~ /\A[A-Za-z][A-Za-z0-9_.]*\z/
                && defined($link->{url_prefix}) && !ref($link->{url_prefix})
                && $link->{url_prefix} =~ m{\A/(?!/)[A-Za-z0-9/_-]+(?:\.[A-Za-z0-9]+)?(?:\?[A-Za-z0-9_=&%-]*)?\z}
                && (!defined($link->{target}) || $link->{target} =~ /\A_(?:self|parent|top)\z/)
                && (!defined($link->{modal_title}) || (!ref($link->{modal_title})
                    && length($link->{modal_title}) && !defined($link->{target})));
        for my $view (@{$self->page->views}) {
            next unless $view->{kind} eq 'detail';
            die "canned page record_link field must be selected by every detail view\n"
                unless grep { $_->kind eq 'field' && $_->arguments->[0] eq $link->{field} }
                    @{$view->{query}->selections};
        }
    }
    $self->_validate_column_layout if $self->column_layout;
    return $self;
}

# A layout column's kind follows from the keys it has.
sub _column_kind ($column) {
    return '' unless ref($column) eq 'HASH';
    return 'row_number' if $column->{row_number};
    if (defined $column->{url_prefix}) {
        return defined($column->{collection}) ? 'collection_link' : 'link';
    }
    if (defined $column->{collection}) {
        return ref($column->{fields}) eq 'ARRAY' ? 'nested' : 'collection_values';
    }
    return 'combined' if ref($column->{fields}) eq 'ARRAY';
    return defined($column->{field}) ? 'field' : '';
}

# Formatted fields and collections are selected under their column's alias.
sub _layout_alias ($position) { return "layout_$position" }

sub _formatted ($path, $format, $timezone) {
    return Selecto::Expression->datetime_format($path, $format,
        (defined($timezone) ? (timezone => $timezone) : ()));
}

sub layout_selections ($class, $layout, %options) {
    die "canned page column_layout must be a nonempty array\n"
        unless ref($layout) eq 'ARRAY' && @$layout;
    my (@selections, %seen);
    my $field = sub ($path) {
        push @selections, $path if defined($path) && !$seen{$path}++;
    };
    for my $position (0 .. $#$layout) {
        my $column = $layout->[$position];
        my $kind = _column_kind($column);
        if ($kind eq 'field' && defined $column->{format}) {
            push @selections, _formatted($column->{field}, $column->{format},
                $options{timezone})->as(_layout_alias($position));
        } elsif ($kind eq 'field' || $kind eq 'link' || $kind eq 'collection_link') {
            $field->($column->{field});
        } elsif ($kind eq 'combined') {
            $field->($_) for @{$column->{fields}};
        }
        next unless $kind =~ /\A(?:nested|collection_values|collection_link)\z/;
        my @children = $kind eq 'nested'
            ? map {
                !defined($_->{format}) ? $_->{field}
                    : {key => $_->{field}, expression => _formatted(
                        "$column->{collection}.$_->{field}", $_->{format},
                        $options{timezone})}
            } grep { ref($_) eq 'HASH' } @{$column->{fields}}
            : $kind eq 'collection_values' ? ($column->{field})
            # Only whether the collection is empty matters.
            : ('id');
        if ($kind eq 'nested') {
            $field->($_->{link}{parent_field}) for grep {
                ref($_) eq 'HASH' && ref($_->{link}) eq 'HASH'
            } @{$column->{fields}};
        }
        my %options = map { exists($column->{$_}) ? ($_ => $column->{$_}) : () }
            qw(filters order_by limit);
        push @selections, Selecto::Expression->related_collection(
            $column->{collection}, \@children, %options,
        )->as(_layout_alias($position));
    }
    return @selections;
}

sub _validate_column_layout ($self) {
    my $layout = $self->column_layout;
    die "canned page column_layout must be a nonempty array\n"
        unless ref($layout) eq 'ARRAY' && @$layout;
    if (my $link = $self->record_link) {
        die "canned page column_layout must display the record link field\n"
            unless grep { _column_kind($_) eq 'field' && !defined($_->{format})
                && $_->{field} eq $link->{field} } @$layout;
    }
    for my $view (grep { $_->{kind} eq 'detail' } @{$self->page->views}) {
        my %fields = map { $_->arguments->[0] => 1 }
            grep { $_->kind eq 'field' } @{$view->{query}->selections};
        my %collections = map {
            my ($association, $children) = @{$_->arguments};
            $_->alias_name => {association => $association,
                fields => {map { (ref($_) ? $_->{key} : $_) => 1 } @$children}}
        }
            grep { $_->kind eq 'related_collection' } @{$view->{query}->selections};
        my %formatted = map {
            my ($operand, $format) = @{$_->arguments};
            $_->alias_name => {field => $operand->arguments->[0], format => $format}
        }
            grep { $_->kind eq 'datetime_format' && defined($_->alias_name) }
                @{$view->{query}->selections};
        for my $position (0 .. $#$layout) {
            my $column = $layout->[$position];
            die "canned page column_layout entries must be objects\n"
                unless ref($column) eq 'HASH';
            die "canned page column_layout kind is inferred from its keys; remove kind\n"
                if exists $column->{kind};
            my $kind = _column_kind($column);
            die "canned page column_layout entry needs a field, fields, collection or row_number\n"
                unless length $kind;
            die "canned page column_layout label is invalid\n"
                unless defined($column->{label}) && !ref($column->{label})
                    && length($column->{label});
            my $collection = $collections{_layout_alias($position)};
            undef $collection unless $collection && defined($column->{collection})
                && $collection->{association} eq $column->{collection};
            die "canned page column_layout format applies to a field or nested field\n"
                if defined($column->{format}) && $kind ne 'field';
            if ($kind eq 'field' && defined $column->{format}) {
                my $selected = $formatted{_layout_alias($position)};
                die "canned page column_layout formatted field is not selected\n"
                    unless $selected && $selected->{field} eq $column->{field}
                        && $selected->{format} eq $column->{format};
            } elsif ($kind eq 'field') {
                die "canned page column_layout field is not selected\n"
                    unless $fields{$column->{field} // ''};
            } elsif ($kind eq 'link' || $kind eq 'collection_link') {
                die "canned page link must use a selected field, local URL, and text\n"
                    unless $fields{$column->{field} // ''}
                        && ($kind ne 'collection_link' || $collection)
                        && defined($column->{url_prefix}) && !ref($column->{url_prefix})
                        && $column->{url_prefix} =~ m{\A/(?!/)[A-Za-z0-9_/-]*/\z}
                        && defined($column->{text}) && !ref($column->{text})
                        && length($column->{text})
                        && (!defined($column->{target})
                            || $column->{target} =~ /\A_(?:self|parent|top)\z/);
            } elsif ($kind eq 'combined') {
                die "canned page column_layout fields are not selected\n"
                    unless @{$column->{fields}}
                        && !grep { !defined($_) || ref($_) || !$fields{$_} } @{$column->{fields}};
                die "canned page column_layout separator is invalid\n"
                    if defined($column->{separator}) && ref($column->{separator});
            } elsif ($kind eq 'nested' || $kind eq 'collection_values') {
                die "canned page column_layout collection is not selected\n"
                    unless $collection;
                my $available = $collection->{fields};
                if ($kind eq 'nested') {
                    die "canned page column_layout nested fields are invalid\n"
                        unless ref($column->{fields}) eq 'ARRAY' && @{$column->{fields}}
                            && !grep { ref($_) ne 'HASH'
                                || !$available->{$_->{field} // ''}
                                || !defined($_->{label}) || ref($_->{label}) } @{$column->{fields}};
                    for my $nested_field (@{$column->{fields}}) {
                        next unless exists $nested_field->{link};
                        my $link = $nested_field->{link};
                        die "canned page nested link must use a local URL prefix\n"
                            unless ref($link) eq 'HASH'
                                && !grep({ $_ ne 'url_prefix' && $_ ne 'text'
                                    && $_ ne 'parent_field' } keys %$link)
                                && defined($link->{url_prefix})
                                && !ref($link->{url_prefix})
                                && $link->{url_prefix} =~ m{\A/(?!/)[A-Za-z0-9_/-]*/\z}
                                && (!exists($link->{text})
                                    || (defined($link->{text}) && !ref($link->{text})
                                        && length($link->{text})))
                                && (!exists($link->{parent_field})
                                    || (defined($link->{parent_field})
                                        && !ref($link->{parent_field})
                                        && $fields{$link->{parent_field}}));
                    }
                } else {
                    die "canned page column_layout collection field is not selected\n"
                        unless $available->{$column->{field} // ''};
                }
            }
        }
    }
}

sub for_request ($self, $controller) {
    my $copy = bless {%$self}, ref($self);
    $copy->{_request_config} = 1;
    $copy->{_localization_controller} = $controller;
    delete $copy->{_query_options_context};
    return $copy;
}

sub handle ($self, $controller) {
    $self = $self->for_request($controller);
    my $domain = $self->page->domain;
    my $public = ($domain->components->{query_params} // 1) ? 1 : 0;
    $controller->res->headers->cache_control('private, no-store');
    $controller->res->headers->vary('Cookie, Authorization');
    if (!$public && $controller->req->method eq 'GET'
        && length($controller->req->url->query->to_string)) {
        return $controller->redirect_to($self->path);
    }
    my ($result, $error, $html);
    eval {
        my $context = Selecto::Components::QueryOptions->context($self, $controller);
        my $engine = Selecto::Components::QueryOptions->call_factory($self->engine_factory, $controller, $context, scalar @{$self->query_options});
        my $scope = $self->scope_factory
            ? $self->scope_factory->($controller, $engine) : undef;
        my $limits = $engine->can('limits') ? $self->limits->intersect($engine->limits) : $self->limits;
        $result = $self->page->run($engine, $self->_input($controller), $scope, {limits => $limits, max_rows => 1000});
        $html = Selecto::Components::ResponseBudget->render($limits, sub { $self->_html($result, $public) });
        1;
    } or $error = $@ || 'Canned page execution failed';
    if ($error) {
        $controller->app->log->error("Selecto canned page failed: $error");
        my $invalid = blessed($error) && $error->can('code')
            && $error->code eq 'invalid_canned_page';
        return $controller->render(
            text => $invalid ? 'Invalid page selection' : 'Page data is unavailable',
            status => $invalid ? 422 : 500,
        );
    }
    return $controller->render(data => encode('UTF-8', $html),
        format => 'html', status => 200);
}

sub handle_websocket ($self, $controller) {
    $controller->on(message => sub ($socket, $message) {
        local $socket->stash->{selecto_components_query_options};
        local $socket->stash->{selecto_components_query_input};
        my $request = $self->for_request($socket);
        return $socket->finish(1009 => 'WebSocket message is too large')
            if !defined($message) || length($message) > 131_072;
        my $payload = eval { from_json($message) };
        return $socket->finish(1003 => 'Expected a JSON form')
            unless ref($payload) eq 'HASH';
        my $request_id = $payload->{selecto_request_id};
        return $socket->finish(1003 => 'Invalid request id')
            unless defined($request_id) && !ref($request_id)
                && "$request_id" =~ /\A[0-9]{1,12}\z/;
        my $scope_key = eval { $request->websocket_context
            ? $request->websocket_context->($socket, $request)
            : $request->websocket_mode eq 'public' ? 'public' : undef };
        return $socket->finish(1008 => 'Page access is no longer allowed')
            if $@ || !defined($scope_key) || ref($scope_key);
        my ($result, $response);
        my $ok = eval {
            my $context = Selecto::Components::QueryOptions->context($request, $socket, $payload);
            my $engine = Selecto::Components::QueryOptions->call_factory($request->engine_factory, $socket, $context, scalar @{$request->query_options});
            my $scope = $request->scope_factory
                ? $request->scope_factory->($socket, $engine) : undef;
            my $limits = $engine->can('limits') ? $request->limits->intersect($engine->limits) : $request->limits;
            $result = $request->page->run($engine, $request->_input($socket, $payload), $scope, {limits => $limits, max_rows => 1000});
            my $public = ($request->page->domain->components->{query_params} // 1) ? 1 : 0;
            my $content = Selecto::Components::ResponseBudget->render($limits, sub { $request->_surface($result, $public) });
            $response = Selecto::Components::ResponseBudget->json({content => $content,
                target => '#selecto-page-' . $request->page->id, swap => 'outerHTML',
                selecto => {request_id => "$request_id"}}, $limits);
            1;
        };
        unless ($ok) {
            $socket->app->log->error("Selecto canned page WebSocket failed: $@");
            my $invalid = blessed($@) && $@->can('code')
                && $@->code eq 'invalid_canned_page';
            my $code = $invalid ? 1003 : 1011;
            my $reason = $invalid ? 'Invalid page selection'
                : 'Page request could not be completed';
            return $socket->finish($code => $reason);
        }
        return $socket->send({text => $response});
    });
}

sub _input ($self, $controller, $payload = undef) {
    my $get = sub ($name) {
        return defined($payload) ? $payload->{$name} : $controller->param($name);
    };
    my $submitted = defined($get->('submitted'));
    return {} unless $submitted;
    my (%filters, %facet_search);
    for my $control (@{$self->page->controls}) {
        my $id = $control->{id};
        if ($control->{kind} eq 'facet') {
            my $values = defined($payload) ? $payload->{"f_$id"}
                : $controller->every_param("f_$id");
            $filters{$id} = !defined($values) ? []
                : ref($values) eq 'ARRAY' ? [@$values] : [$values];
            if ($control->{values}{searchable}) {
                $facet_search{$id} = $get->("facet_search_$id") // '';
            }
        } elsif ($control->{kind} eq 'range') {
            my %range;
            for my $bound (qw(min max)) {
                my $value = $get->("f_${id}_$bound");
                $range{$bound} = $value if defined($value) && length($value);
            }
            $filters{$id} = \%range;
        } else {
            $filters{$id} = $get->("f_$id") // '';
        }
    }
    my $drilldown;
    my $clicked = defined($get->('drilldown_select'));
    my $drilldown_json = $clicked ? $get->('drilldown_select') : $get->('drilldown');
    if (!$get->('clear_drilldown') && defined($drilldown_json)
        && length($drilldown_json)) {
        $drilldown = eval { from_json($drilldown_json) };
        Selecto::Error->throw('invalid_canned_page', 'invalid drilldown')
            unless ref($drilldown) eq 'HASH';
    }
    my ($detail) = grep { $_->{kind} eq 'detail' } @{$self->page->views};
    return {
        view => $clicked && $detail ? $detail->{id} : $get->('view'),
        page => $clicked ? 1 : $get->('page') // 1,
        limit => $get->('limit') // 25,
        filters => \%filters,
        facet_search => \%facet_search,
        (defined($drilldown) ? (drilldown => $drilldown) : ()),
    };
}

sub _html ($self, $result, $public) {
    my $title = _escape($self->title // $self->page->id);
    my $theme = $self->theme // {};
    return Selecto::Components::Renderer->page_document(
        title => $title, channel_id => 'selecto-page-channel-' . $self->page->id,
        (defined($theme->{scheme})
            ? (scheme_attribute => ' data-sc-color-scheme="' . $theme->{scheme} . '"') : ()),
        theme_stylesheet => Selecto::Components::ThemeStylesheet->href('explorer', $theme),
        (($self->websocket_enabled // 1) ? (ws_path => $self->path . '/ws') : ()),
        surface => $self->_surface($result, $public),
        include_explorer_script => 0,
        extra_head_html => '<link rel="stylesheet" href="/selecto-components/canned-page.css?v=' .
            asset_revision() . '">' .
            '<script defer src="/selecto-components/canned-page.js?v=' .
            asset_revision() . '"></script>',
    );
}

sub _surface ($self, $result, $public) {
    my $state = $result->{state};
    my $title = _escape($self->title // $self->page->id);
    my $path = _escape($self->path);
    my $id = _escape($self->page->id);
    my $method = $public ? 'get' : 'post';
    my $ws_send = ($self->websocket_enabled // 1) ? ' hx-ws:send' : '';
    my $privacy = $public ? 'enabled' : 'disabled';
    my $html = qq{<section id="selecto-page-$id" class="sc-surface selecto-canned-page" data-sc-query-params="$privacy">};
    $html .= qq{<header class="sc-hero"><div class="sc-hero-heading"><h1>$title</h1></div>};
    $html .= $public ? qq{<div class="sc-hero-actions"><a class="sc-button sc-secondary" href="$path">Reset</a></div>}
        : '<div class="sc-hero-actions"><span class="sc-private-mode">Private URL mode</span></div>';
    my $controls = $self->page->controls;
    # A single view with no controls leaves the reader nothing to choose.
    my $choices = @{$self->query_options} || @$controls || @{$self->page->views} > 1 || $state->{drilldown};
    $html .= '</header><div class="sc-workspace' .
        ($choices ? '' : ' selecto-canned-no-controls') . '">';
    $html .= $self->_controls($result, $method, $ws_send) if $choices;
    $html .= '<section class="sc-results selecto-canned-results" aria-label="Search results">';
    my $total = $result->{total} // 0;
    my $total_pages = int(($total + $state->{limit} - 1) / $state->{limit}) || 1;
    my $row_label = $total == 1 ? 'row matched' : 'rows matched';
    my $page_label = $total_pages == 1 ? 'page' : 'pages';
    my $query_time = defined($result->{elapsed_ms})
        ? ' · <strong>' . _escape($result->{elapsed_ms}) . ' ms</strong> query time' : '';
    $html .= '<div class="sc-result-meta"><div><h2>' .
        _escape(Selecto::Components::Renderer::Results->heading_for_view($result->{view}{kind})) .
        '</h2></div><div><strong>' . _escape($total) . '</strong> ' . $row_label .
        ' · <strong>' . _escape($total_pages) . '</strong> ' . $page_label .
        $query_time . '</div></div>';
    $html .= $self->_pagination($state, $total_pages, $public, 'top');
    $html .= qq{<form method="$method" action="$path"$ws_send>} . $self->_hidden_state($state);
    $html .= $self->_table($result);
    $html .= '</form>';
    $html .= $self->_pagination($state, $total_pages, $public, 'bottom');
    return $html . '</section></div></section>';
}

sub _controls ($self, $result, $method, $ws_send) {
    my $state = $result->{state};
    my $path = _escape($self->path);
    my $html = qq{<aside class="sc-builder selecto-canned-controls"><form method="$method" action="$path"$ws_send><input type="hidden" name="submitted" value="1">};
    $html .= '<input type="hidden" name="limit" value="' . _escape($state->{limit}) . '">';
    if ($state->{drilldown}) {
        $html .= '<input type="hidden" name="drilldown" value="'
            . _escape(to_json($state->{drilldown})) . '">';
        $html .= '<p class="sc-note">Showing matching detail rows from ' . _escape($state->{drilldown}{view})
            . '.</p><button class="sc-button sc-secondary" type="submit" name="clear_drilldown" value="1">Clear drilldown</button>';
    }
    $html .= Selecto::Components::Renderer::Builder->query_options_control({config => $self});
    $html .= '<p class="sc-eyebrow">Views and filters</p>';
    $html .= '<label for="selecto-page-view">View</label><select id="selecto-page-view" name="view">';
    for my $view (@{$self->page->views}) {
        my $selected = $view->{id} eq $state->{view} ? ' selected' : '';
        $html .= '<option value="' . _escape($view->{id}) . '"' . $selected . '>'
            . _escape($view->{label} // $view->{id}) . '</option>';
    }
    $html .= '</select>';
    for my $control (@{$self->page->controls}) {
        my $id = $control->{id};
        my $name = _escape("f_$id");
        my $label = _escape($control->{label} // $id);
        my $value = $state->{filters}{$id};
        if ($control->{kind} eq 'facet') {
            $html .= '<fieldset><legend>' . $label . '</legend>';
            if ($control->{values}{searchable}) {
                $html .= '<label>Find ' . $label . ' options <input type="search" name="'
                    . _escape("facet_search_$id") . '" value="'
                    . _escape($state->{facet_search}{$id} // '') . '"></label>';
            }
            my %selected = map { $_ => 1 } @{$value // []};
            for my $option (@{$result->{facets}{$id}{options}}) {
                my $raw = defined($option->{value}) ? "$option->{value}" : '';
                my $checked = $selected{$raw} ? ' checked' : '';
                my $caption = defined($option->{label}) ? $option->{label} : '(missing)';
                $html .= '<label><input type="checkbox" name="' . $name
                    . '" value="' . _escape($raw) . '"' . $checked . '>'
                    . _escape($caption) . ' <span>(' . _escape($option->{count})
                    . ')</span></label> ';
            }
            $html .= '<p>More values are available.</p>' if $result->{facets}{$id}{truncated};
            $html .= '</fieldset>';
        } elsif ($control->{kind} eq 'range') {
            $html .= '<fieldset><legend>' . $label . '</legend>';
            for my $bound (qw(min max)) {
                $html .= '<label>' . ucfirst($bound) . ' <input type="number" name="'
                    . _escape("f_${id}_$bound") . '" value="'
                    . _escape($value->{$bound} // '') . '"></label> ';
            }
            $html .= '</fieldset>';
        } elsif ($control->{multiple}) {
            $html .= '<label>' . $label . ' <textarea name="' . $name
                . '" rows="4" spellcheck="false">' . _escape($value // '')
                . '</textarea></label>';
        } else {
            $html .= '<label>' . $label . ' <input type="search" name="' . $name
                . '" value="' . _escape($value // '') . '"></label>';
        }
    }
    my $submit = @{$self->page->controls} ? 'Apply filters' : 'Show view';
    $html .= '<div class="selecto-canned-actions"><button class="sc-button sc-primary" type="submit" name="page" value="1">' . $submit . '</button> ';
    $html .= '<a class="sc-button sc-secondary" href="' . $path . '">Reset</a></div>';
    return $html . '</form></aside>';
}

sub _pagination ($self, $state, $total_pages, $public, $position) {
    my $method = $public ? 'get' : 'post';
    my $ws_send = ($self->websocket_enabled // 1) ? ' hx-ws:send' : '';
    my $controls = $total_pages > 1
        ? '<form method="' . $method . '" action="' . _escape($self->path) . '"' .
            $ws_send . '>' . $self->_hidden_state($state) .
            Selecto::Components::Renderer::Results->pagination_buttons(
                $state->{page}, $total_pages) . '</form>'
        : '<span></span>';
    return '<nav class="sc-pagination sc-pagination-' . _escape($position) .
        '" data-sc-pagination-position="' . _escape($position) .
        '" aria-label="Results pages, ' . _escape($position) . '"><span>Page ' .
        _escape($state->{page}) . ' of ' . _escape($total_pages) .
        '<span class="sc-pagination-status" data-sc-pagination-status role="status" ' .
        'aria-live="polite" hidden></span></span>' . $controls . '</nav>';
}

sub _hidden_state ($self, $state) {
    my $options = Selecto::Components::Renderer::Builder->query_options_hidden({config => $self});
    my $html = $options . '<input type="hidden" name="submitted" value="1"><input type="hidden" name="view" value="' .
        _escape($state->{view}) . '"><input type="hidden" name="limit" value="' .
        _escape($state->{limit}) . '">';
    for my $control (@{$self->page->controls}) {
        my $value = $state->{filters}{$control->{id}};
        my $name = 'f_' . $control->{id};
        if ($control->{kind} eq 'facet') {
            $html .= '<input type="hidden" name="' . _escape($name) . '" value="' . _escape($_) . '">'
                for @{$value // []};
            $html .= '<input type="hidden" name="facet_search_' . _escape($control->{id}) .
                '" value="' . _escape($state->{facet_search}{$control->{id}} // '') . '">'
                if $control->{values}{searchable};
        } elsif ($control->{kind} eq 'range') {
            for my $bound (qw(min max)) {
                $html .= '<input type="hidden" name="' . _escape("${name}_$bound") .
                    '" value="' . _escape($value->{$bound}) . '">'
                    if defined($value->{$bound});
            }
        } else {
            $html .= '<input type="hidden" name="' . _escape($name) . '" value="' .
                _escape($value // '') . '">';
        }
    }
    $html .= '<input type="hidden" name="drilldown" value="' . _escape(to_json($state->{drilldown})) . '">'
        if $state->{drilldown};
    return $html;
}

sub _table ($self, $result) {
    my ($view) = grep { $_->{id} eq $result->{state}{view} } @{$self->page->views};
    my $label_config = Selecto::Components::Config->new(
        id => $self->page->id, title => $self->title // $self->page->id,
        path => $self->path, engine_factory => $self->engine_factory,
    );
    my $field_labels = $label_config->field_map($self->page->domain);
    my $selections = $view->{query}->selections;
    my @columns = map {
        my $selection = $selections->[$_];
        my $path = $selection && $selection->kind eq 'field'
            ? $selection->arguments->[0] : undef;
        my $label = defined($path) && $field_labels->{$path}
            ? $field_labels->{$path}{label}
            : humanize($selection && $selection->alias_name
                ? $selection->alias_name : $result->{columns}[$_]);
        my $nested = $selection && $selection->kind eq 'related_collection';
        my ($association, $fields) = $nested ? @{$selection->arguments} : ();
        +{key => "column_$_", field => $path, label => $label,
            alias => $selection && $selection->alias_name,
            ($nested ? (collection => $selection->alias_name) : ()),
            ($nested ? (nested => 1, association => $association,
                nested_fields => [map {
                    my $name = ref($_) ? $_->{key} : $_;
                    +{field => $name, label => humanize($name)}
                } @$fields]) : ()),
            measure => $view->{kind} eq 'aggregate' && $_ >= @{$view->{query}->groups} ? 1 : 0}
    } 0 .. $#{$result->{columns}};
    my @records = map {
        my %record;
        @record{map { "column_$_" } 0 .. $#{$_}} = @{$_};
        \%record;
    } @{$result->{rows}};
    for my $record (@records) {
        for my $column (grep { $_->{nested} } @columns) {
            my $value = $record->{$column->{key}};
            my $valid_collection = ref($value) eq 'ARRAY'
                && !(grep { ref($_) ne 'HASH' } @$value);
            $record->{$column->{key}} = $valid_collection ? $value : [];
        }
    }
    if ($self->column_layout && $view->{kind} eq 'detail') {
        my ($columns, $records) = $self->_layout_table(\@columns, \@records,
            $result->{state});
        @columns = @$columns;
        @records = @$records;
    }
    my $table = {columns => \@columns, records => \@records,
        detail => $view->{kind} eq 'detail' ? 1 : 0};
    if ($view->{kind} eq 'aggregate') {
        my $group_count = @{$view->{query}->groups};
        $table->{extra_column} = {label => 'Details', cell => sub ($record, $index) {
            my @values = map { $record->{"column_$_"} } 0 .. $group_count - 1;
            return '<button class="sc-button sc-secondary" type="submit" name="drilldown_select" value="' .
                _escape(to_json({view => $result->{state}{view}, values => \@values})) .
                '">Show matching items</button>';
        }};
    } elsif (my $link = $self->record_link) {
        my ($column) = grep { ($_->{field} // '') eq $link->{field} } @columns;
        $column->{link} = {
            url_template => $link->{url_prefix} . '{{id}}',
            target => $link->{target}, numeric_id => 1,
            (defined($link->{modal_title})
                ? (modal_title => $link->{modal_title}) : ()),
        };
        $column->{link_key} = $column->{key};
    }
    return Selecto::Components::Renderer::Results->_table($table, {bulk_actions => []});
}

sub _layout_table ($self, $source_columns, $source_records, $state) {
    my %field = map { defined($_->{field}) ? ($_->{field} => $_) : () }
        @$source_columns;
    my %aliased = map { defined($_->{alias}) ? ($_->{alias} => $_) : () }
        @$source_columns;
    my (@columns, @records);
    for my $index (0 .. $#$source_records) {
        my $source = $source_records->[$index];
        my %record;
        for my $position (0 .. $#{$self->column_layout}) {
            my $spec = $self->column_layout->[$position];
            my $key = "display_$position";
            my $kind = _column_kind($spec);
            my $selected = $aliased{_layout_alias($position)};
            if ($kind eq 'row_number') {
                $record{$key} = ($state->{page} - 1) * $state->{limit} + $index + 1;
                push @columns, {key => $key, label => $spec->{label}}
                    if $index == 0;
            } elsif ($kind eq 'field') {
                my $column = defined($spec->{format}) ? $selected : $field{$spec->{field}};
                $record{$key} = $source->{$column->{key}};
                push @columns, {%$column, key => $key, label => $spec->{label}}
                    if $index == 0;
            } elsif ($kind eq 'link' || $kind eq 'collection_link') {
                my $column = $field{$spec->{field}};
                my $enabled = $kind eq 'link'
                    || @{$source->{$selected->{key}} // []};
                $record{$key} = $enabled ? $spec->{text} : '';
                $record{$key . '_id'} = $enabled
                    ? $source->{$column->{key}} : undef;
                push @columns, {key => $key, label => $spec->{label},
                    link => {url_template => $spec->{url_prefix} . '{{id}}',
                        numeric_id => 1, target => $spec->{target} // '_top'},
                    link_key => $key . '_id'} if $index == 0;
            } elsif ($kind eq 'combined') {
                $record{$key} = join($spec->{separator} // ' ',
                    grep { defined($_) && !ref($_) && length("$_") }
                    map { $source->{$field{$_}{key}} } @{$spec->{fields}});
                push @columns, {key => $key, label => $spec->{label}}
                    if $index == 0;
            } else {
                my $items = $source->{$selected->{key}} // [];
                if ($kind eq 'nested') {
                    my @parent_fields = map { $_->{link}{parent_field} }
                        grep { ref($_->{link}) eq 'HASH'
                            && defined($_->{link}{parent_field}) } @{$spec->{fields}};
                    $record{$key} = @parent_fields
                        ? [map {
                            my %item = %$_;
                            $item{'__selecto_parent_' . $_} =
                                $source->{$field{$_}{key}} for @parent_fields;
                            \%item;
                        } @$items]
                        : $items;
                    push @columns, {key => $key, label => $spec->{label},
                        nested => 1, nested_fields => $spec->{fields}}
                        if $index == 0;
                } else {
                    $record{$key} = join(', ', grep { defined($_) && !ref($_) && length("$_") }
                        map { ref($_) eq 'HASH' ? $_->{$spec->{field}} : undef } @$items);
                    push @columns, {key => $key, label => $spec->{label}}
                        if $index == 0;
                }
            }
        }
        push @records, \%record;
    }
    if (!@$source_records) {
        # Even an empty result retains the authored table headers.
        for my $position (0 .. $#{$self->column_layout}) {
            my $spec = $self->column_layout->[$position];
            my $kind = _column_kind($spec);
            my $column = $kind ne 'field' ? {}
                : defined($spec->{format}) ? $aliased{_layout_alias($position)}
                : $field{$spec->{field}};
            push @columns, {%$column, key => "display_$position",
                label => $spec->{label},
                ($kind eq 'nested'
                    ? (nested => 1, nested_fields => $spec->{fields}) : ())};
        }
    }
    return (\@columns, \@records);
}

sub _escape ($value) { Selecto::Components::ResponseBudget->escape($value); xml_escape(defined($value) ? "$value" : '') }

1;

__END__

=encoding utf8

=head1 NAME

Selecto::Components::CannedPage - Render and serve a Selecto::CannedPage as a search page

=head1 SYNOPSIS

    # Usually through the plugin:
    plugin 'Selecto::Components' => {
        pages => {
            product_search => {
                path => '/products', title => 'Product Search',
                domain => $domain,
                engine_factory => sub ($c, $context = {}) { $engine },
                scope_factory  => sub ($c, $engine) { $visible_predicate },
                dataset  => {query => Selecto::Query->new, entity_key => ['id']},
                views    => [...],
                controls => [...],
                record_link => {field => 'id', url_prefix => '/products/view?id='},
            },
        },
    };

    # Or directly, for example to mount it on your own route:
    my $component = Selecto::Components::CannedPage->new(
        page           => Selecto::CannedPage->new(id => 'rows', domain => $domain, ...),
        path           => '/rows',
        title          => 'Rows',
        engine_factory => sub ($c, $context = {}) { $engine },
        theme          => {scheme => 'light', primary => '#0B5FFF'},
    );
    $r->get('/rows')->to(cb => sub ($c) { $component->handle($c) });

=head1 DESCRIPTION

A canned page shows views and controls that the page author chose. Users can
switch views, use facet, range and text controls, page through results and
drill down from an aggregate row to its detail rows. They cannot edit fields,
joins, groups or measures, and there is no export. Query planning, facet
counts and validation belong to L<Selecto::CannedPage>. This class renders it
with the Explorer's page shell, table renderer and stylesheet, and runs it
over HTTP and WebSocket.

With query parameters enabled (the default), form state lives in the URL and
accepted WebSocket updates refresh the shareable URL. When the domain sets
C<< components => {query_params => 0} >>, the form posts instead, GET query
strings redirect to the bare path, and responses are
C<Cache-Control: private, no-store>.
Every path works without JavaScript.

C<query_options> accepts the same host-declared choices as
L<Selecto::Components::Config>. They are validated and stashed before each
HTTP or WebSocket engine factory call, and the factory receives the same
deep-copy input context. A factory for a page declaring query options must
accept a second argument, e.g. C<sub ($c, $context = {})>. With no declared
options it receives only the controller. Controls and pagination forms carry
the choices.

=head1 ATTRIBUTES

These are the arguments to C<new>. Through the plugin, the page's
L<Selecto::CannedPage> is built from the remaining keys of the page
definition, and C<path> and C<title> get defaults.

=head2 page

Required. A L<Selecto::CannedPage>.

=head2 engine_factory

Required. Returns the L<Selecto::Engine> authorized for the request. With
C<query_options> it receives C<($controller, $context)>; otherwise it receives
C<($controller)>. Use C<sub ($c, $context = {})> to support either form.

=head2 scope_factory

Optional. C<($controller, $engine)> returns a L<Selecto::Expression> that is
applied to every result and facet query, including drilldowns. Use it for
request-specific row scope.

=head2 path, title

The page URL, which must be a local absolute path, and its heading.

=head2 record_link

    record_link => {field => 'id', url_prefix => '/products/view?id=',
                    target => '_top'}             # or modal_title => 'Product'

This makes the selected detail C<field> link to C<url_prefix> followed by the
row's value. Every detail view must select that field. C<target> may be
C<_self>, C<_parent> or C<_top>, for pages shown inside a frame.
C<modal_title> (which cannot be combined with C<target>) opens the link in the
shared dialog instead.

=head2 column_layout

An array of column specs that replaces the default detail columns. Each spec
needs a C<label>; what it shows follows from its other keys:

=over 4

=item C<< {field => $path, format => 'us_date'} >>

A field. C<format> (optional) is a L<Selecto::DateFormat> name, applied in
SQL; a nested table's fields take it too.

=item C<< {fields => [...], separator => ', '} >>

Several fields in one cell, separated by C<separator> (default a space).
Empty values are left out.

=item C<< {field => $path, text => 'Open', url_prefix => '/things/'} >>

A link to C<url_prefix> followed by the field value. With a C<collection>,
the link is shown only when that collection is not empty.

=item C<< {collection => $association, fields => [{field, label, link}]} >>

A to-many association shown as a nested table. The parent row stays one
result row.

=item C<< {collection => $association, field => $child} >>

A to-many association's C<field> values as a comma-separated list.

=item C<< {row_number => 1} >>

A row number that counts across pages.

=back

Collection columns also take the C<filters>, C<order_by> and C<limit> options
of L<Selecto::Expression/related_collection>. When a C<record_link> is set,
the layout must display its field. Build each detail view's query from the
layout with L</layout_selections>.

=head2 websocket_enabled

Default true through the plugin. Set it false for ordinary form navigation
with no WebSocket route.

=head2 theme

    theme => {scheme => 'light', primary => '#C04040', secondary => '#571414',
              on_primary => '#FFFFFF'}

This sets the page's colour scheme and brand colours, in the same shape a
L<Selecto::Components/theme_resolver> returns. The colours are linked as the
plugin's same-origin C</selecto-components/theme.css>, not an inline style. Without it, the page uses the
stylesheet's dark palette. The plugin's C<pages> configuration does not pass
C<theme> through; construct the component directly to use it.

=head1 METHODS

=head2 new

Validates the attributes above and dies with a one-line message on any
error.

=head2 layout_selections

    my $query = $engine->query->select(
        Selecto::Components::CannedPage->layout_selections($column_layout,
            timezone => 'America/New_York'));

Returns the selections a C<column_layout> displays: its fields, one
C<datetime_format> per formatted field, and one C<related_collection> per
collection column. C<timezone> (optional) is the IANA zone formatted dates
are shown in; filters still compare the stored values. A layout with a
collection or format must be shown by a query built this way.

=head2 handle

    $component->handle($controller);

Serves one GET or POST request. It renders the complete page, or a 422
response for invalid selections. Execution errors are logged and rendered as
a generic 500 response.

=head2 handle_websocket

    $component->handle_websocket($controller);

Attaches the message handler for C<E<lt>pathE<gt>/ws>. Each JSON message is
a form submission with a numeric C<selecto_request_id>, and the reply
replaces the page surface. The plugin applies the origin check and inactivity
timeout before calling this.

=head1 SEE ALSO

L<Selecto::Components>, L<Selecto::CannedPage>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
