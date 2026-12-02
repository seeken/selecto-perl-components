package Selecto::Components::Spa;

use Mojo::Base -base, -signatures;
use JSON::PP ();
use Digest::SHA qw(hmac_sha256_hex sha256_hex);
use Mojo::Util qw(b64_encode b64_decode secure_compare);
use Storable qw(dclone);
use Scalar::Util qw(blessed);
use Selecto::API::Spa ();
use Selecto::API::Spa::Wire ();
use Selecto::Components::Actions ();
use Selecto::Components::RecordEditor ();
use Selecto::Components::Spa::Pages ();
use Selecto::CoDomain ();

has 'secret';
has pages => sub { [] };
has token_max_age => 3600;
has max_receipts => 1000;
has subject => sub { sub ($context) {
    die "SPA workflows need a trusted actor and tenant\n" unless ref($context) eq 'HASH'
        && defined($context->{actor_id}) && defined($context->{tenant_id})
        && !ref($context->{actor_id}) && !ref($context->{tenant_id});
    return [$context->{actor_id}, $context->{tenant_id}];
} };
my $JSON = JSON::PP->new->canonical->utf8;
my $WIRE = 'Selecto::API::Spa::Wire';

sub new ($class, @args) {
    my $self = $class->SUPER::new(@args);
    die "SPA secret must contain at least 32 bytes\n" unless defined($self->secret) && !ref($self->secret) && length($self->secret) >= 32;
    die "SPA token age must be 60 through 86400 seconds\n" unless $self->token_max_age =~ /\A[0-9]+\z/ && $self->token_max_age >= 60 && $self->token_max_age <= 86400;
    $self->{receipts} = {};
    return $self;
}

sub api ($self, %args) { return Selecto::API::Spa->new(%args, services => $self) }
sub features ($self, $entry) {
    my @features = qw(localization canned_pages);
    my $config = $entry->{spec}{config};
    return \@features unless $config;
    push @features, 'saved_views_v2' if $config->saved_query_store;
    push @features, qw(action_presentation action_lookups) if keys %{$config->action_handlers};
    push @features, 'record_editor' if keys %{$entry->{domain}->editors // {}};
    return \@features;
}
sub _controller ($context) { return ref($context) eq 'HASH' ? $context->{controller} : undef }
sub _config ($self, $entry, $context) {
    my $config = $entry->{spec}{config};
    $WIRE->refuse(501, 'workflow_not_configured', 'Domain workflows are not configured.') unless $config;
    return $config->for_request(_controller($context));
}
sub _subject ($self, $context) { return $JSON->encode($self->subject->($context)) }
sub _token ($self, $purpose, $data, $context) {
    my $payload = b64_encode($JSON->encode({purpose => $purpose, data => $data,
        subject => $self->_subject($context), issued => time}), '');
    return $payload . '.' . hmac_sha256_hex($payload, $self->secret);
}
sub _verify ($self, $token, $purpose, $context) {
    return undef unless defined($token) && !ref($token) && length($token) <= 131072
        && $token =~ /\A([A-Za-z0-9+\/=]+)\.([a-f0-9]{64})\z/;
    my ($payload, $sig) = ($1, $2);
    return undef unless secure_compare($sig, hmac_sha256_hex($payload, $self->secret));
    my $decoded = eval { $JSON->decode(b64_decode($payload)) };
    return undef unless ref($decoded) eq 'HASH' && ($decoded->{purpose} // '') eq $purpose
        && ($decoded->{subject} // '') eq $self->_subject($context)
        && ($decoded->{issued} // 0) <= time + 60 && time - ($decoded->{issued} // 0) <= $self->token_max_age;
    return $decoded->{data};
}

sub descriptors ($self, $spa, $context) {
    return [map { $self->descriptor($spa, $spa->{by_id}{$_->{descriptor}{id}}, $context) } @{$spa->domains}];
}
sub descriptor ($self, $spa, $entry, $context) {
    my $d = $spa->descriptor($entry->{descriptor}{id});
    my $config = $entry->{spec}{config};
    return $d unless $config;
    $config = $self->_config($entry, $context);
    my $controller = _controller($context);
    my $actions = Selecto::Components::Actions->available($config, $entry->{domain}, $controller);
    $d->{actions} = [map { $self->_action_wire($entry, $_) } @$actions];
    $d->{bulkActions} = [grep { $_->{selection}{presentation} eq 'toolbar' && !grep { $_->{type} eq 'lookup' } @{$_->{inputs}} } @{$d->{actions}}];
    $d->{recordEditors} = [map { $self->_editor_wire($entry, $_) } sort keys %{$entry->{domain}->editors // {}}];
    my %allowed_actions = map { ($_->{id} => 1) } @{$d->{actions}};
    $_->{actions} = [grep { $allowed_actions{$_} } @{$_->{actions}}] for @{$d->{recordEditors}};
    my %caps = map { $_ => 1 } @{$d->{capabilities}};
    $caps{saved_views} = 1 if $config->saved_query_store;
    $caps{bulk_actions} = 1 if @$actions;
    $caps{record_editor} = 1 if @{$d->{recordEditors}};
    $d->{capabilities} = [sort keys %caps];
    if ($config->localizer) {
        $d->{name} = $config->localize($entry->{domain}, 'name', $d->{name});
        $_->{label} = $config->localize($entry->{domain}, "fields.$_->{id}.label", $_->{label}) for @{$d->{fields}};
    }
    return $d;
}
sub _id ($entry, $path) {
    my ($f) = grep { $_->{selector} eq $path } values %{$entry->{fields}};
    return $f ? $f->{id} : undef;
}
sub _input_wire ($input) {
    return {id => $input->{id}, label => $input->{label}, type => $input->{type} eq 'integer' || $input->{type} eq 'decimal' ? 'number' : $input->{type} eq 'string' ? 'text' : $input->{type},
        required => $input->{required} ? JSON::PP::true : JSON::PP::false,
        maxLength => $input->{max_length} // 255,
        ($input->{type} eq 'lookup' ? (lookup => {minimumQueryLength => $input->{minimum_query_length} // 2,
            resultLimit => $input->{result_limit} // 20, valueType => $input->{value_type} // 'string'}) : ()) ,
        choices => $input->{options} // [],
        map { exists($input->{$_->[0]}) ? ($_->[1] => $input->{$_->[0]}) : () }
            [minimum_query_length => 'minimumQueryLength'], [result_limit => 'resultLimit'], [value_type => 'valueType']};
}
sub _action_wire ($self, $entry, $action) {
    my $s = $action->{selection};
    my $declared = $entry->{domain}->actions->{$action->{id}}{selection} // {};
    my $row_details = $s->{row_details} // $declared->{row_details} // [];
    my $eligibility = $s->{eligibility_field} // $declared->{eligibility_field};
    return {id => $action->{id}, label => $action->{label}, description => $action->{description},
        destructive => $action->{destructive} ? JSON::PP::true : JSON::PP::false,
        previewRequired => JSON::PP::true, submitLabel => $action->{submit_label},
        inputs => [map { _input_wire($_) } @{$action->{inputs}}],
        selection => {mode => $s->{mode} eq 'groups' ? 'groups' : 'multiple',
            targetField => $WIRE->primary_key($entry), presentation => $s->{presentation},
            minSelected => $s->{min_rows}, maxSelected => $s->{max_rows}, maxGroups => $s->{max_groups} // 6,
            groupInputs => [map { _input_wire($_) } @{$s->{group_inputs} // []}],
            palette => [map { +{id => $_->{id}, label => $_->{label}, color => $_->{color}, symbol => $_->{shape}} } @{$s->{markers} // []}],
            rowDetails => [map { +{%$_, field => _id($entry, $_->{field})} } @$row_details],
            ($eligibility && _id($entry, $eligibility) ? (eligibilityField => _id($entry, $eligibility)) : ())}};
}
sub _editor_wire ($self, $entry, $id) {
    my $editor = Selecto::Components::RecordEditor->find($entry->{domain}, $id);
    my @fields;
    for my $spec (@{$editor->{fields} // []}) {
        my $field_id = _id($entry, $spec->{field});
        $WIRE->refuse(403, 'hidden_field', 'Field is not exposed.') unless $field_id;
        my $f = $entry->{fields}{$field_id};
        my $control = $spec->{control} // ($f->{type} eq 'boolean' ? 'checkbox' : $f->{type} =~ /\A(?:integer|decimal|float)\z/ ? 'number' : $f->{type} eq 'date' ? 'date' : 'text');
        push @fields, {field => $field_id, type => $f->{type}, label => $spec->{label} // $f->{label},
            control => $control, map { ($_ => $spec->{$_} ? JSON::PP::true : JSON::PP::false) } qw(readonly nullable required)};
        $fields[-1]{$_} = dclone($spec->{$_}) for grep { ref($spec->{$_}) } qw(options);
        $fields[-1]{help} = $spec->{help} if defined($spec->{help});
    }
    my @collections;
    for my $c (@{$editor->{collections} // []}) {
        my @fields;
        for my $f (@{$c->{fields}}) {
            my $id = _id($entry, $f->{field});
            $WIRE->refuse(403, 'hidden_field', 'Field is not exposed.') unless $id;
            push @fields, {field => $id, label => $f->{label} // $entry->{fields}{$id}{label}};
        }
        push @collections, {id => $c->{id}, label => $c->{label} // $c->{id}, collectionId => $c->{id},
            fields => \@fields, limit => $c->{limit} // 20};
    }
    return {id => $id, title => $editor->{label} // $id, primaryKey => $WIRE->primary_key($entry),
        fields => \@fields, actions => $editor->{actions} // [], collections => \@collections, submitLabel => $editor->{submit_label} // 'Save changes'};
}

sub request ($self, $spa, $request) {
    my ($method, $path, $body, $context) = @{$request}{qw(method path body context)};
    my $base = $spa->base_path;
    my $params = $request->{params} // {};
    if ($path =~ m{\A\Q$base\E/pages(?:/([^/]+)(/query)?)?\z}) {
        return Selecto::Components::Spa::Pages->request($self, $spa, $request, $1, $2);
    }
    my $domain_id = ref($body) eq 'HASH' ? $body->{domainId} : $params->{domain} // $params->{domainId};
    if ($path =~ m{\A\Q$base\E/saved-views(?:/([^/]+))?\z}) {
        my $id = $1;
        my $entry = $WIRE->entry($spa, $domain_id);
        my $config = $self->_config($entry, $context);
        my $store = $config->saved_query_store;
        $WIRE->refuse(501, 'saved_view_provider_missing', 'Saved-query persistence is not configured.') unless $store;
        my $result = eval { $self->_saved($spa, $entry, $config, $store, $method, $id, $body, $params, $context) };
        return {status => 200, json => $result} if defined $result;
        my $error = $@;
        if (!ref($error) && $error =~ /SAVED_QUERY_(STALE|CONFLICT|FORBIDDEN|INVALID)/) {
            my %errors = (STALE => [409, 'stale_saved_view'], CONFLICT => [409, 'saved_view_conflict'], FORBIDDEN => [403, 'saved_view_read_only'], INVALID => [422, 'invalid_saved_view']);
            $WIRE->refuse(@{$errors{$1}}, 'The saved query could not be changed. Reload and try again.');
        }
        die $error if $error;
        return undef;
    }
    if ($path =~ m{\A\Q$base\E/actions/([^/]+)/(preview|apply|lookups/([^/]+))\z}) {
        my ($id, $phase, $input) = ($1, $2, $3);
        my $entry = $WIRE->entry($spa, $domain_id);
        return {status => 200, json => defined($input)
            ? $self->_lookup($spa, $entry, $id, $input, $params, $context)
            : $self->_action($spa, $entry, $id, $phase, $body, $context)} if ($method eq 'GET' && defined($input)) || ($method eq 'POST' && !defined($input));
    }
    if ($path =~ m{\A\Q$base\E/records/([^/]+)/editor\z} && ($method eq 'GET' || $method eq 'POST')) {
        my $record = $1;
        my $entry = $WIRE->entry($spa, $domain_id);
        return {status => 200, json => $self->_record($spa, $entry, $record, $method, $body // {}, $params, $context)};
    }
    return undef;
}
sub _saved_wire ($row, $domain) {
    my $state = $row->{state};
    return undef unless ref($state) eq 'HASH' && ($state->{domainId} // '') eq $domain;
    return {%$state, id => $row->{id}, name => $row->{name}, revision => sha256_hex($row->{revision}),
        readonly => $row->{readonly} ? JSON::PP::true : JSON::PP::false,
        scope => $row->{scope}, (defined($row->{folder}) ? (folder => $row->{folder}) : ())};
}
sub _saved ($self, $spa, $entry, $config, $store, $method, $id, $body, $params, $context) {
    my $domain = $entry->{descriptor}{id};
    return {schema => 'selecto.spa.saved-view-targets/v1', domainId => $domain, targets => $store->targets($context, $config)}
        if $method eq 'GET' && ($id // '') eq 'targets';
    my $rows = $store->list($context, $config);
    return [grep { defined } map { _saved_wire($_, $domain) } @$rows] if $method eq 'GET' && !defined($id);
    my $payload;
    if ($method eq 'POST' && !defined($id)) {
        $WIRE->refuse(422, 'invalid_saved_view', 'Saved query is invalid.')
            unless ref($body) eq 'HASH' && defined($body->{name}) && !ref($body->{name}) && $body->{name} =~ /\S/
                && length($body->{name}) <= 255 && $body->{name} !~ /[\x00-\x1f]/;
        $payload = {map { exists($body->{$_}) ? ($_ => dclone($body->{$_})) : () } grep { ref($body->{$_}) } qw(state filters)};
        @{$payload}{qw(domainId view)} = @{$body}{qw(domainId view)};
        $spa->query({%$payload, schema => 'selecto.spa.query-request/v1', page => {number => 1, size => 1}}, $context);
        my $operation = $body->{operation} // 'new';
        $WIRE->refuse(422, 'invalid_saved_view', 'Unknown saved-view operation.') unless $operation =~ /\A(?:new|update)\z/;
        if ($operation eq 'new') {
            my $target = $body->{target} // $store->targets($context, $config)->[0]{id};
            my $saved = $store->save_new($context, $config, {name => $body->{name}, state => $payload, target => $target});
            ($id) = $saved->{id};
        } else {
            my ($row) = grep { $_->{id} eq ($body->{id} // '') } @$rows;
            $WIRE->refuse(404, 'saved_view_not_found', 'Saved query not found.') unless $row;
            $WIRE->refuse(409, 'stale_saved_view', 'This saved view changed. Reload it and try again.')
                unless ($body->{revision} // '') eq sha256_hex($row->{revision});
            $id = $row->{id};
            $store->update($context, $config, {id => $id, name => $body->{name}, state => $payload, revision => $row->{revision}});
        }
        my ($row) = grep { $_->{id} eq $id } @{$store->list($context, $config)};
        return _saved_wire($row, $domain);
    }
    if ($method eq 'DELETE' && defined($id)) {
        my ($row) = grep { $_->{id} eq $id } @$rows;
        $WIRE->refuse(404, 'saved_view_not_found', 'Saved query not found.') unless $row;
        $WIRE->refuse(409, 'stale_saved_view', 'This saved view changed. Reload it and try again.') unless ($params->{revision} // '') eq sha256_hex($row->{revision});
        $store->delete($context, $config, {id => $id, revision => $row->{revision}});
        return {ok => JSON::PP::true, id => $id};
    }
    return undef;
}

sub _targets ($self, $spa, $entry, $ids, $context) {
    $WIRE->refuse(422, 'invalid_action_request', 'Select valid rows.') unless ref($ids) eq 'ARRAY' && @$ids && @$ids <= 1000;
    my $pk = $WIRE->primary_key($entry);
    $WIRE->refuse(422, 'invalid_action_request', 'A public primary key is required.') unless $pk;
    my %seen;
    $WIRE->refuse(422, 'invalid_action_request', 'Select valid rows.') if grep { !defined($_) || ref($_) || length("$_") > 200 || $seen{"$_"}++ } @$ids;
    my $engine = $WIRE->engine($entry, $context);
    my $result = Selecto::API::EngineHandler->new(max_limit => 1000, max_filter_values => 1000)->query($engine, {
        select => [$entry->{fields}{$pk}{selector}], filters => [{field => $entry->{fields}{$pk}{selector}, op => 'in', value => $ids}], limit => 1000});
    $WIRE->refuse(403, 'action_not_authorized', 'This action is not available.') unless @{$result->{rows}} == @$ids;
    return $engine;
}
sub _action ($self, $spa, $entry, $id, $phase, $body, $context) {
    $WIRE->refuse(422, 'invalid_action_request', 'Bulk action request is invalid.') unless ref($body) eq 'HASH'
        && ref($body->{selectedIds}) eq 'ARRAY' && (!exists($body->{inputs}) || ref($body->{inputs}) eq 'HASH');
    my $config = $self->_config($entry, $context);
    my $controller = _controller($context);
    my $engine = $self->_targets($spa, $entry, $body->{selectedIds}, $context);
    my $found = Selecto::Components::Actions->find($config, $engine->domain, $controller, $id, $phase eq 'apply' ? 'execute' : 'preview', {ids => $body->{selectedIds}});
    $WIRE->refuse(403, 'action_not_authorized', 'This action is not available.') unless $found && $found->{decision}{status} eq 'enabled';
    my $groups = $body->{groups};
    my %markers = map { ($found->{action}{selection}{markers}[$_]{id} => $_) } 0 .. $#{$found->{action}{selection}{markers} // []};
    my @native_groups = ref($groups) eq 'ARRAY' ? map { ref($_) eq 'HASH' ? +{index => $markers{$_->{markerId} // ''}, selected_ids => $_->{selectedIds}, inputs => $_->{inputs}} : $_ } @$groups : ();
    my $req = Selecto::Components::Actions->request($config, $found->{action}, $body->{selectedIds}, $body->{inputs} // {},
        {group_payload => $JSON->encode(\@native_groups)});
    $WIRE->refuse(422, 'invalid_action_request', 'Bulk action request is invalid.') unless $req->{valid};
    my $eligible = Selecto::Components::Actions->row_eligibility($config, $controller, $found->{action}, $req->{selected_ids}, $phase);
    $WIRE->refuse(403, 'action_not_authorized', 'This action is not available for the selected rows.')
        if defined($eligible) && grep { !$eligible->{"$_"} } @{$req->{selected_ids}};
    my $guard = $entry->{domain}->actions->{$id}{selection}{eligibility_field};
    if (defined($guard)) {
        my $definition = $engine->domain->resolve($guard);
        $WIRE->refuse(403, 'action_not_authorized', 'This action is not available for the selected rows.') unless ($definition->{type} // '') eq 'boolean';
        my $pk = $engine->domain->primary_key;
        my $visible = $engine->all($engine->query->select($pk)->where(Selecto::Expression->all([
            Selecto::Expression->in($pk, $req->{selected_ids}), Selecto::Expression->eq($guard, JSON::PP::true)]))->limit(1000));
        $WIRE->refuse(403, 'action_not_authorized', 'This action is not available for the selected rows.') unless @{$visible->{rows}} == @{$req->{selected_ids}};
    }
    my $binding = {domain => $entry->{descriptor}{id}, fingerprint => $entry->{domain}->fingerprint,
        action => $id, ids => $req->{selected_ids}, inputs => $req->{inputs}, groups => $req->{groups}};
    my $digest = sha256_hex($JSON->encode($binding));
    if ($phase eq 'preview') {
        return {schema => 'selecto.spa.action-preview/v1', actionId => $id, status => 'ready',
            summary => 'Preview ready', selectedCount => scalar @{$req->{selected_ids}},
            inputs => [map { _input_wire($_) } @{$found->{action}{inputs}}], previewToken => $self->_token('action', $binding, $context)};
    }
    my $token = $self->_verify($body->{previewToken}, 'action', $context);
    $WIRE->refuse(409, 'stale_action_preview', 'Preview this action again before applying it.') unless $token && $JSON->encode($token) eq $JSON->encode($binding);
    my $key = $body->{idempotencyKey};
    $WIRE->refuse(422, 'invalid_action_request', 'An idempotency key is required.') unless defined($key) && !ref($key) && length($key) >= 1 && length($key) <= 200;
    my $receipt_key = sha256_hex($JSON->encode([$self->_subject($context), $entry->{descriptor}{id}, $id, $key]));
    my $receipts = $self->{receipts};
    delete $receipts->{$_} for grep { time - $receipts->{$_}{at} > $self->token_max_age } keys %$receipts;
    if (my $receipt = $receipts->{$receipt_key}) {
        $WIRE->refuse(409, 'action_idempotency_conflict', 'This action request conflicts with an earlier request.') unless $receipt->{digest} eq $digest;
        $WIRE->refuse(409, 'action_in_progress', 'This action has already been accepted. Reload before retrying.') unless $receipt->{result};
        return dclone($receipt->{result});
    }
    $WIRE->refuse(503, 'action_capacity', 'Action capacity reached. Retry later.') if keys(%$receipts) >= $self->max_receipts;
    # Existing Components handlers retain their host authorization and native
    # governed write path. The bridge never manufactures a write grant.
    $receipts->{$receipt_key} = {at => time, digest => $digest};
    my $result = $engine->transaction(sub {
        my $done = $config->action_handler($id)->($controller, $req);
        $WIRE->refuse(422, 'action_error', 'The action was not completed.')
            unless ref($done) eq 'HASH' && (!exists($done->{ok}) || $done->{ok});
        return $done;
    });
    my $response = {schema => 'selecto.spa.action-result/v1', actionId => $id, status => 'applied',
        appliedCount => $result->{affected_rows} // scalar(@{$req->{selected_ids}}), message => $result->{message} // 'The action was completed.'};
    $receipts->{$receipt_key} = {at => time, digest => $digest, result => dclone($response)};
    return $response;
}

sub _lookup ($self, $spa, $entry, $action_id, $input_id, $params, $context) {
    my $config = $self->_config($entry, $context);
    my $q = $params->{q} // '';
    $WIRE->refuse(422, 'invalid_lookup_query', 'The lookup query is too long.') if ref($q) || length($q) > 100 || $q =~ /\0/;
    my $ids = $params->{'selectedIds[]'} // [];
    $ids = [$ids] unless ref($ids);
    $self->_targets($spa, $entry, $ids, $context) if @$ids;
    my $found = Selecto::Components::Actions->find($config, $entry->{domain}, _controller($context), $action_id, 'lookup', @$ids ? {ids => $ids} : undef);
    $WIRE->refuse(404, 'lookup_not_available', 'That lookup is not available.') unless $found && $found->{decision}{status} eq 'enabled';
    my ($input) = grep { $_->{id} eq $input_id && $_->{type} eq 'lookup' } (@{$found->{action}{inputs}}, @{$found->{action}{selection}{group_inputs} // []});
    $WIRE->refuse(404, 'lookup_not_available', 'That lookup is not available.') unless $input;
    my $raw = [];
    if (length($q) >= ($input->{minimum_query_length} // 2)) {
        my $lookup = {query => $q, limit => $input->{result_limit} // 20, action => $found->{action}, input => $input, selected_ids => $ids};
        if ($input->{co_domain}) {
            my $definition = Selecto::CoDomain->definition($entry->{domain}, $input->{co_domain});
            my $engine = $config->co_domain_engine($definition->{domain}, _controller($context), $lookup);
            my %args = (source_domain => $entry->{domain}, co_domain => $input->{co_domain}, engine => $engine, query => $q, limit => $lookup->{limit});
            if (my $scope = $config->co_domain_scope($input->{co_domain})) {
                my $s = $scope->(_controller($context), $lookup, $engine);
                if (ref($s) eq 'HASH') { $args{$_} = $s->{$_} for grep { exists($s->{$_}) } qw(predicate parameters) } elsif (defined($s)) { $args{predicate} = $s }
            }
            $raw = Selecto::CoDomain->lookup(%args);
        } else {
            my $source = $config->lookup_source($input->{lookup_source}) or die 'Lookup source is not configured';
            $raw = $source->(_controller($context), $lookup);
        }
    }
    $raw = $raw->{results} if ref($raw) eq 'HASH';
    die 'Invalid lookup results' unless ref($raw) eq 'ARRAY';
    my (@results, %seen);
    for my $r (@$raw) {
        next unless ref($r) eq 'HASH' && defined($r->{value}) && !ref($r->{value}) && defined($r->{label}) && !ref($r->{label})
            && length($r->{value}) <= 200 && length($r->{label}) <= 200 && !$seen{"$r->{value}"}++;
        push @results, {value => "$r->{value}", label => "$r->{label}", defined($r->{description}) && !ref($r->{description}) ? (description => substr($r->{description}, 0, 400)) : ()};
        last if @results >= ($input->{result_limit} // 20);
    }
    return {schema => 'selecto.spa.lookup-results/v1', domainId => $entry->{descriptor}{id}, actionId => $action_id, inputId => $input_id, results => \@results};
}

sub _record ($self, $spa, $entry, $record_id, $method, $body, $params, $context) {
    my $editor_id = $method eq 'GET' ? $params->{editor} : $body->{editorId};
    my $editor = Selecto::Components::RecordEditor->find($entry->{domain}, $editor_id);
    $WIRE->refuse(404, 'record_editor_not_found', 'Record editor not found.') unless $editor;
    my $definition = $self->_editor_wire($entry, $editor_id);
    my $config = $self->_config($entry, $context);
    my %declared_actions = map { ($_ => 1) } @{$definition->{actions}};
    my $actions = [map { $self->_action_wire($entry, $_) } grep { $declared_actions{$_->{id}} }
        @{Selecto::Components::Actions->available($config, $entry->{domain}, _controller($context), 'preview', {ids => [$record_id]})}];
    $definition->{actions} = [map { $_->{id} } @$actions];
    my $engine = $WIRE->engine($entry, $context);
    my $record = Selecto::Components::RecordEditor->load($engine, $editor, $record_id);
    $WIRE->refuse(404, 'record_not_found', 'That record is not available.') unless $record;
    my $binding = {domain => $entry->{descriptor}{id}, fingerprint => $entry->{domain}->fingerprint, editor => $editor_id, record => "$record_id"};
    if ($method eq 'POST') {
        $WIRE->refuse(422, 'invalid_record_save', 'Record save request is invalid.') unless ($body->{schema} // '') eq 'selecto.spa.record-save-request/v1' && ref($body->{values}) eq 'HASH';
        my $token = $self->_verify($body->{originalToken}, 'record', $context);
        $WIRE->refuse(403, 'invalid_original_token', 'The record snapshot is invalid. Reload the row and try again.') unless $token
            && $JSON->encode($token->{binding}) eq $JSON->encode($binding);
        my $original = $token->{original};
        my %allowed = map { $_->{field} => 1 } grep { !$_->{readonly} } @{$definition->{fields}};
        my %values;
        for my $id (keys %{$body->{values}}) {
            $WIRE->refuse(403, 'hidden_field', 'Field is not exposed.') unless $entry->{fields}{$id};
            $WIRE->refuse(422, 'invalid_record_save', 'Field is not editable.') unless $allowed{$id};
            $WIRE->refuse(422, 'invalid_record_values', 'Enter a single value.')
                if ref($body->{values}{$id}) && !JSON::PP::is_bool($body->{values}{$id});
            $values{$entry->{fields}{$id}{selector}} = $body->{values}{$id};
        }
        my %merged = (%$original, %values);
        my $normalized = Selecto::Components::RecordEditor->normalize($engine->domain, $editor, \%merged, $original);
        $WIRE->refuse(422, 'invalid_record_values', 'Correct the record values and try again.') unless $normalized->{valid};
        my $assignments = Selecto::Components::RecordEditor->changed($editor, $original, $normalized->{values});
        my $result = Selecto::Components::RecordEditor->save($engine, $record_id, $original, $assignments);
        my @changed = map { _id($entry, $_) } sort keys %$assignments;
        my $fresh = Selecto::Components::RecordEditor->load($engine, $editor, $record_id);
        my $payload = $fresh ? $self->_record_payload($entry, $editor, $definition, $fresh, $binding, $context) : {values => {}, collections => {}};
        return {%$payload, schema => 'selecto.spa.record-save-result/v1', domainId => $entry->{descriptor}{id}, editorId => $editor_id,
            recordId => "$record_id", status => @changed ? 'updated' : 'unchanged', message => @changed ? 'The record was updated.' : 'No changes were needed.',
            affectedRows => $result->{affected_rows} // 0, authorized => $fresh ? JSON::PP::true : JSON::PP::false,
            changedFields => \@changed, closeDialog => JSON::PP::false};
    }
    return {%{$self->_record_payload($entry, $editor, $definition, $record, $binding, $context)}, schema => 'selecto.spa.record-editor/v1',
        domainId => $entry->{descriptor}{id}, editorId => $editor_id, recordId => "$record_id", editor => $definition, actions => $actions};
}
sub _record_payload ($self, $entry, $editor, $definition, $record, $binding, $context) {
    my %original = map { $_->{field} => $record->{$_->{field}} } grep { !$_->{readonly} } @{$editor->{fields}};
    my %values = map { my $f = $_; $f->{field} => Selecto::API::Spa::_wire($record->{$entry->{fields}{$f->{field}}{selector}}, $f->{type}) } @{$definition->{fields}};
    my %collections;
    for my $collection (@{$definition->{collections}}) {
        $collections{$collection->{id}} = [map { my $row = $_; +{map {
            my $id = $_->{field}; $id => $row->{$entry->{fields}{$id}{selector}}
        } @{$collection->{fields}}} } @{$record->{__selecto_editor_collections}{$collection->{id}} // []}];
    }
    return {values => \%values, collections => \%collections,
        originalToken => $self->_token('record', {binding => $binding, original => \%original}, $context)};
}

# A thin Mojolicious mount. Hosts supply authentication/CSRF and trusted context
# in `context`; the library never derives authority from a request body.
sub mount ($self, $app, $spa, %options) {
    my $context = $options{context} or die 'SPA mount requires a trusted context callback';
    my $base = $spa->base_path;
    my $route = $app->routes->any("$base/*spa_path")->to(cb => sub ($c) {
        my $origin = $c->req->headers->origin;
        if (defined($origin)) {
            my %allowed = map { $_ => 1 } @{$options{cors_origins} // []};
            my $same_origin = $c->req->url->base->to_string;
            $same_origin =~ s{/\z}{};
            $allowed{$same_origin} = 1;
            return $c->render(status => 403, json => {schema => 'selecto.spa.error/v1', error => {code => 'origin_forbidden', message => 'Origin is not permitted.'}}) unless $allowed{$origin};
            $c->res->headers->header('Access-Control-Allow-Origin' => $origin);
            $c->res->headers->header('Vary' => 'Origin');
            $c->res->headers->header('Access-Control-Allow-Credentials' => 'true') if $options{credentials};
        }
        $c->res->headers->cache_control('private, no-store');
        if ($c->req->method eq 'OPTIONS') {
            $c->res->headers->header('Access-Control-Allow-Methods' => 'GET, POST, DELETE, OPTIONS');
            $c->res->headers->header('Access-Control-Allow-Headers' => 'Content-Type, Authorization, X-CSRF-Token, X-Selecto-Locale');
            return $c->render(status => 204, text => '');
        }
        my %params = map { my $name = $_; my $values = $c->every_param($name); ($name => @$values > 1 || $name =~ /\[\]\z/ ? $values : $values->[0]) } @{$c->req->params->names};
        my $response;
        my $ok = eval {
            my $trusted = $context->($c);
            die 'SPA context must be an object' unless ref($trusted) eq 'HASH';
            $response = $spa->request({method => $c->req->method, path => $c->req->url->path->to_string,
                body => $c->req->json, params => \%params, context => {%$trusted, controller => $c}});
            1;
        };
        $response = $WIRE->failure($spa, $@) unless $ok;
        $c->res->headers->header($_ => $response->{headers}{$_}) for keys %{$response->{headers} // {}};
        return exists($response->{body}) ? $c->render(status => $response->{status}, data => $response->{body})
            : $c->render(status => $response->{status}, json => $response->{json});
    });
    return $route;
}
1;
