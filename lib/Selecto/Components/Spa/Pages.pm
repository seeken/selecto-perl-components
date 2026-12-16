package Selecto::Components::Spa::Pages;

use 5.034;
use Mojo::Base -base, -signatures;
use JSON::PP ();
use Mojo::Util qw(url_escape);
use Selecto::API::Spa::Wire ();
my $WIRE = 'Selecto::API::Spa::Wire';
sub _id ($entry, $field) { return $WIRE->field_id($entry, $field) }
sub _view ($view) { return {id => $view->{id}, label => $view->{label} // $view->{id}, kind => $view->{kind}} }

sub descriptor ($class, $entry, $spec) {
    my $page = $spec->{page};
    my @controls = map {
        my $c = $_;
        my $field = _id($entry, $c->{field});
        $WIRE->refuse(403, 'hidden_field', 'Field is not exposed.') unless $field;
        +{id => $c->{id}, label => $c->{label} // $c->{id}, kind => $c->{kind} eq 'text' ? 'search' : $c->{kind},
            field => $field, type => $entry->{fields}{$field}{type}, inputType => $c->{kind} eq 'range' ? 'number' : 'text',
            $c->{kind} eq 'facet' ? (limit => $c->{values}{limit} // 30,
                searchable => $c->{values}{searchable} ? JSON::PP::true : JSON::PP::false,
                $c->{values}{options} ? (choices => $c->{values}{options}) : ()) : ()}
    } @{$page->controls};
    my $views = $page->views;
    my ($detail) = grep { $_->{kind} eq 'detail' } @$views;
    return {schema => 'selecto.spa.page-descriptor/v1', id => $spec->{id} // $page->id, domainId => $entry->{descriptor}{id},
        title => $spec->{title} // $page->id, views => [map { _view($_) } @$views],
        defaultView => $page->normalize_state({})->{view}, detailView => $detail ? $detail->{id} : $views->[0]{id},
        pageSize => $spec->{page_size} // 25, maxPageSize => $spec->{max_page_size} // 100, controls => \@controls,
        $spec->{record_link} ? (recordLink => $spec->{record_link}) : (),
        $spec->{column_layout} ? (columnLayout => $spec->{column_layout}) : ()};
}
sub request ($class, $service, $spa, $request, $id, $query_suffix) {
    my $method = $request->{method};
    my $context = $request->{context};
    if (!defined($id) && $method eq 'GET') {
        my @visible = grep {
            !(ref($context) eq 'HASH' && ref($context->{_spa_authorize}) eq 'CODE')
                || $context->{_spa_authorize}->($context->{controller}, $_->{domain_id}, 'page')
        } @{$service->pages};
        return {status => 200, json => {schema => 'selecto.spa.page-list/v1', pages => [map {
            my $spec = $_;
            my $entry = $WIRE->entry($spa, $spec->{domain_id}, $context);
            my $d = $class->descriptor($entry, $spec);
            +{map { $_ => $d->{$_} } qw(id domainId title)}
        } @visible]}};
    }
    my ($spec) = grep { ($_->{id} // $_->{page}->id) eq ($id // '') } @{$service->pages};
    if (!$spec) {
        $WIRE->authorize($spa, $context, $id, 'page');
        $WIRE->refuse(404, 'page_not_found', 'Page not found.');
    }
    $WIRE->authorize($spa, $context, $spec->{domain_id}, 'page');
    my $entry = $WIRE->entry($spa, $spec->{domain_id}, $context);
    my $descriptor = $class->descriptor($entry, $spec);
    return {status => 200, json => $descriptor} if $method eq 'GET' && !$query_suffix;
    return undef unless $method eq 'POST' && $query_suffix;
    my $body = $request->{body};
    $WIRE->refuse(422, 'invalid_page_query', 'Page query request is invalid.')
        unless ref($body) eq 'HASH' && ($body->{schema} // '') eq 'selecto.spa.page-query-request/v1'
            && ($body->{pageId} // '') eq $id && (!exists($body->{controls}) || ref($body->{controls}) eq 'HASH');
    my $raw = $body->{controls} // {};
    my %known = map { $_->{id} => $_ } @{$spec->{page}->controls};
    $WIRE->refuse(422, 'invalid_page_query', 'Unknown page control.') if grep { !$known{$_} } keys %$raw;
    my (%filters, %search, %controls);
    for my $control (@{$spec->{page}->controls}) {
        my $key = $control->{id};
        my $v = $raw->{$key} // {};
        $WIRE->refuse(422, 'invalid_page_query', 'Invalid control value.') unless ref($v) eq 'HASH';
        $WIRE->refuse(422, 'invalid_page_query', 'Invalid control value.')
            if grep { exists($v->{$_}) && ref($v->{$_}) } qw(search min max value);
        $WIRE->refuse(422, 'invalid_page_query', 'Invalid facet values.')
            if exists($v->{values}) && (ref($v->{values}) ne 'ARRAY' || grep { !defined($_) || ref($_) } @{$v->{values}});
        if ($control->{kind} eq 'facet') {
            $filters{$key} = $v->{values} // [];
            $search{$key} = $v->{search} if $control->{values}{searchable} && defined($v->{search});
            $controls{$key} = {values => $filters{$key}, search => $v->{search} // ''};
        } elsif ($control->{kind} eq 'range') {
            $filters{$key} = {map { exists($v->{$_}) && defined($v->{$_}) && $v->{$_} ne '' ? ($_ => $v->{$_}) : () } qw(min max)};
            $controls{$key} = $filters{$key};
        } else {
            $filters{$key} = $v->{value} // '';
            $controls{$key} = {value => $filters{$key}};
        }
    }
    my $page = $body->{page} // {number => 1, size => $descriptor->{pageSize}};
    $WIRE->refuse(422, 'invalid_page_query', 'Invalid page.') unless ref($page) eq 'HASH'
        && defined($page->{number}) && !ref($page->{number}) && $page->{number} =~ /\A[1-9][0-9]*\z/
        && defined($page->{size}) && !ref($page->{size}) && $page->{size} =~ /\A[1-9][0-9]*\z/
        && $page->{size} <= $descriptor->{maxPageSize} && ($page->{number} - 1) * $page->{size} <= 100_000;
    my %state = (view => $body->{view} // $descriptor->{defaultView}, filters => \%filters, facet_search => \%search, page => $page->{number}, limit => $page->{size});
    if (defined(my $drilldown = $body->{drilldown})) {
        $WIRE->refuse(422, 'invalid_page_query', 'Invalid drilldown.') unless ref($drilldown) eq 'HASH' && ref($drilldown->{constraints}) eq 'ARRAY';
        my ($source) = grep { $_->{id} eq ($drilldown->{view} // '') && $_->{kind} eq 'aggregate' } @{$spec->{page}->views};
        $WIRE->refuse(422, 'invalid_page_query', 'Invalid drilldown.') unless $source;
        my $groups = $source->{query}->groups;
        $WIRE->refuse(422, 'invalid_page_query', 'Invalid drilldown.') unless @$groups == @{$drilldown->{constraints}};
        my @values;
        for my $i (0 .. $#$groups) {
            my $c = $drilldown->{constraints}[$i];
            $WIRE->refuse(422, 'invalid_page_query', 'Invalid drilldown.') unless ref($c) eq 'HASH'
                && ($c->{field} // '') eq (_id($entry, $groups->[$i]->arguments->[0]) // '')
                && ($c->{operator} // '') =~ /\A(?:equals|is_null)\z/;
            push @values, $c->{operator} eq 'is_null' ? undef : $c->{value};
        }
        $state{drilldown} = {view => $source->{id}, values => \@values};
    }
    my $engine = $WIRE->engine($entry, $context);
    my $result = $spec->{page}->run($engine, \%state);
    my @columns;
    my ($authored_view) = grep { $_->{id} eq $result->{state}{view} } @{$spec->{page}->views};
    my $selections = $authored_view->{query}->selections;
    for my $i (0 .. $#{$result->{columns}}) {
        my $name = $result->{columns}[$i];
        my $expression = $selections->[$i];
        my $id = $expression && $expression->kind eq 'field' ? _id($entry, $expression->arguments->[0]) : $name;
        $WIRE->refuse(403, 'hidden_field', 'Field is not exposed.') unless defined($id);
        my $f = $entry->{fields}{$id};
        my $is_field_expr = $expression && $expression->kind eq 'field';
        push @columns, {
            id    => $id,
            label => $f ? $f->{label} : $name,
            type  => $f ? $f->{type} : 'integer',
            ($is_field_expr && $f && defined($f->{format}) ? (format => $f->{format}) : ()),
        };
    }
    if (my $link = $spec->{record_link}) {
        $WIRE->refuse(422, 'invalid_page', 'Invalid record link.') unless ref($link) eq 'HASH'
            && $entry->{fields}{$link->{field}} && $entry->{fields}{$link->{idField}}
            && defined($link->{urlTemplate}) && $link->{urlTemplate} =~ m{\A/(?!/)};
        for my $column (@columns) {
            $column->{link} = {targetField => $link->{idField}, urlTemplate => $link->{urlTemplate},
                defined($link->{modalTitle}) ? (modalTitle => $link->{modalTitle}) : ()} if $column->{id} eq $link->{field};
        }
    }
    my @rows = map { my $r = $_; +{map { $columns[$_]{id} => Selecto::API::Spa->wire_value($r->[$_], $columns[$_]{type}) } 0 .. $#columns} } @{$result->{rows}};
    my %facets;
    for my $key (keys %{$result->{facets}}) {
        my %selected = map { ("$_" => 1) } @{$filters{$key}};
        $facets{$key} = {options => [map { +{%$_, count => 0 + $_->{count}, selected => $selected{"$_->{value}"} ? JSON::PP::true : JSON::PP::false} } @{$result->{facets}{$key}{options}}],
            truncated => $result->{facets}{$key}{truncated} ? JSON::PP::true : JSON::PP::false};
    }
    my $response = {schema => 'selecto.spa.query-response/v1', columns => \@columns, rows => \@rows,
        page => {%$page, totalRows => 0 + $result->{total}}};
    my $layout = $class->layout($spec->{column_layout}, \@rows, $page);
    return {status => 200, json => {schema => 'selecto.spa.page-query-response/v1', pageId => $id,
        view => _view($authored_view), detailView => $descriptor->{detailView},
        state => {view => $result->{state}{view}, controls => \%controls, page => $page, drilldown => $body->{drilldown}},
        facets => \%facets, result => $response, $layout ? (layout => $layout) : ()}};
}
sub layout ($class, $columns, $rows, $page) {
    return undef unless ref($columns) eq 'ARRAY';
    my @out;
    for my $i (0 .. $#$rows) {
        my $r = $rows->[$i];
        my %cells;
        for my $c (@$columns) {
            my $kind = $c->{kind};
            $cells{$c->{id}} = ($page->{number} - 1) * $page->{size} + $i + 1 if $kind eq 'row_number';
            $cells{$c->{id}} = $r->{$c->{field}} if $kind eq 'field';
            $cells{$c->{id}} = join($c->{separator} // ' ', map { $r->{$_} // '' } @{$c->{fields}}) if $kind eq 'join';
            if ($kind eq 'link') {
                my $url = $c->{urlTemplate};
                $WIRE->refuse(422, 'invalid_page', 'Unsafe page link.') unless defined($url) && $url =~ m{\A/(?!/)};
                my $v = $r->{$c->{field}} // '';
                $url =~ s/\{\{id\}\}/url_escape("$v")/ge;
                $cells{$c->{id}} = {href => $url, text => $c->{text} // "$v"};
            }
        }
        push @out, \%cells;
    }
    return {columns => $columns, rows => \@out};
}
1;

=head1 NAME

Selecto::Components::Spa::Pages - internal SPA canned-page bridge

=head1 DESCRIPTION

Used by L<Selecto::Components::Spa> to validate controls and translate native
L<Selecto::CannedPage> results, preserving aggregate wire types and visibility.

=cut
