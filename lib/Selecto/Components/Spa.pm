package Selecto::Components::Spa;

use 5.034;
use Mojo::Base -base, -signatures;
use JSON::PP ();
use Digest::SHA qw(hmac_sha256_hex sha256_hex);
use Fcntl qw(O_CREAT O_RDWR O_NOFOLLOW LOCK_EX LOCK_NB);
use File::Path qw(make_path);
use File::Spec ();
use Mojo::File qw(path);
use Mojo::Util qw(b64_encode b64_decode secure_compare);
use Storable qw(dclone);
use Scalar::Util qw(blessed);
use Selecto::API::Spa ();
use Selecto::API::Spa::Wire ();
use Selecto::Components::Actions ();
use Selecto::Components::AssetManifest qw(elements_revision);
use Selecto::Components::QueryOptions ();
use Selecto::Components::RecordEditor ();
use Selecto::Components::Spa::Descriptor ();
use Selecto::Components::Spa::Pages ();
use Selecto::Components::Spa::ReceiptStore ();
use Selecto::Components::Spa::UrlState ();
use Selecto::Components::Util qw(html_escape);
use Selecto::Components::WebSocketPolicy ();
use Selecto::Lookup ();
use Selecto::Expression ();
use Mojo::URL ();
use POSIX qw(strftime);

sub secret ($self, @value) {
    if (@value) {
        my $v = $value[0];
        die "SPA secret must contain at least 32 bytes\n" unless defined($v) && !ref($v)
            && utf8::downgrade($v, 1) && length($v) >= 32;
        $self->{secret} = $v;
        return $self;
    }
    return $self->{secret};
}
has pages => sub { [] };
has 'receipt_store';
has 'show_sql_authorizer';
has max_ws_clients => 500;
has secret_source => 'configured';
has require_persistent_secret => 0;
sub token_max_age ($self, @value) {
    if (@value) {
        my $v = $value[0];
        die "SPA token age must be 60 through 86400 seconds\n" unless defined($v) && !ref($v)
            && $v =~ /\A[0-9]{1,5}\z/ && $v >= 60 && $v <= 86400;
        $self->{token_max_age} = $v;
        return $self;
    }
    return exists($self->{token_max_age}) ? $self->{token_max_age} : 3600;
}
sub max_receipts ($self, @value) {
    if (@value) {
        my $v = $value[0];
        die "SPA receipt capacity must be a positive bounded integer\n" unless defined($v) && !ref($v) && $v =~ /\A[1-9][0-9]{0,8}\z/;
        $self->{max_receipts} = $v;
        return $self;
    }
    return exists($self->{max_receipts}) ? $self->{max_receipts} : 1000;
}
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
    $self->secret($self->secret);
    $self->token_max_age($self->token_max_age);
    $self->max_receipts($self->max_receipts);
    die "SPA require_persistent_secret refuses a random secret\n"
        if $self->require_persistent_secret && ($self->secret_source // '') eq 'random';
    if (defined(my $store = $self->receipt_store)) {
        die "SPA receipt_store must be an object with reserve, complete, release and lookup\n"
            unless blessed($store) && !grep { !$store->can($_) } qw(reserve complete release lookup);
    } else {
        $self->receipt_store(Selecto::Components::Spa::ReceiptStore::Memory->new(max_receipts => $self->max_receipts));
    }
    $self->{receipts} = $self->receipt_store->isa('Selecto::Components::Spa::ReceiptStore::Memory')
        ? $self->receipt_store->{receipts} : {};
    return $self;
}

sub api ($self, %args) {
    my $domains = $args{domains};
    if (ref($domains) eq 'ARRAY') {
        my @configs = grep { blessed($_) && $_->isa('Selecto::Components::Config') }
            map { ref($_) eq 'HASH' ? $_->{config} : () } @$domains;
        if (@configs) {
            my $derived = Selecto::Components::Spa::Descriptor->limits_for_configs(\@configs);
            my $explicit = ref($args{limits}) eq 'HASH' ? $args{limits} : {};
            $args{limits} = { %$derived, %$explicit };
        }
    }
    return Selecto::API::Spa->new(%args, services => $self);
}

sub features ($self, $entry) {
    my @features = qw(localization canned_pages);
    my $config = $entry->{spec}{config};
    return \@features unless $config;
    push @features, 'saved_views_v2' if $config->saved_query_store;
    push @features, qw(action_presentation action_lookups) if keys %{$config->action_handlers};
    push @features, 'record_editor' if keys %{$entry->{domain}->editors // {}};
    push @features, 'query_options' if @{$config->query_options // []};
    push @features, 'defer_count' if $config->defer_count;
    push @features, 'live_updates' if $self->{_ws_path};
    return \@features;
}

sub show_sql_allowed ($self, $spa, $entry, $context) {
    my $config = $entry->{spec}{config};
    my $controller = _controller($context);
    my $domain_id = $entry->{descriptor}{id} // $entry->{id};
    if (ref($context) eq 'HASH' && ref($context->{_spa_show_sql}) eq 'CODE') {
        return $context->{_spa_show_sql}->($controller, $domain_id, $config) ? 1 : 0;
    }
    if (ref($entry->{spec}{show_sql_authorizer}) eq 'CODE') {
        return $entry->{spec}{show_sql_authorizer}->($controller, $domain_id, $config) ? 1 : 0;
    }
    if (ref($self->show_sql_authorizer) eq 'CODE') {
        return $self->show_sql_authorizer->($controller, $domain_id, $config) ? 1 : 0;
    }
    return 1 if blessed($config) && $config->can('show_sql') && $config->show_sql;
    return $entry->{spec}{show_sql} ? 1 : 0;
}

sub notify_invalidation ($self, $domain_id, %meta) {
    my $clients = $self->{ws_clients} or return 0;
    my $payload = $JSON->encode({
        type     => 'invalidate',
        domainId => $domain_id,
        (keys %meta ? (%meta) : ()),
    });
    my $sent = 0;
    for my $id (keys %$clients) {
        my $client = $clients->{$id};
        next if defined($client->{domain_id}) && defined($domain_id) && $client->{domain_id} ne $domain_id;
        if (!defined($client->{domain_id}) && defined($domain_id) && ref($client->{authorize}) eq 'CODE') {
            next unless eval { $client->{authorize}->($client->{controller}, $domain_id, 'read') };
        }
        my $ok = eval { $client->{controller}->send($payload); 1 };
        if ($ok) {
            ++$sent;
        } else {
            delete $clients->{$id};
        }
    }
    return $sent;
}

sub resolve_domain ($self, $spa, $entry, $context) {
    my $config = $entry->{spec}{config};
    die "Dynamic domain $entry->{id} needs resolve, engine, or config\n"
        unless blessed($config) && $config->isa('Selecto::Components::Config');
    my $controller = _controller($context);
    my $req = $config->for_request($controller);
    my $raw_opts = ref($context) eq 'HASH' && ref($context->{_query_options_input}) eq 'HASH'
        ? $context->{_query_options_input} : {};
    my $engine = $req->engine($controller, $raw_opts);
    return { domain => $engine->domain, engine => $engine };
}

sub build_descriptor ($self, $spa, $entry, $domain, $context) {
    my $config = $entry->{spec}{config};
    die "Cannot generate descriptor without a Selecto::Components::Config\n"
        unless blessed($config) && $config->isa('Selecto::Components::Config');
    return Selecto::Components::Spa::Descriptor->build(
        $config, $domain, _controller($context), id => $entry->{id},
    );
}

sub prepare_query_context ($self, $spa, $raw_entry, $body, $context) {
    return $context unless ref($raw_entry) eq 'HASH';
    my $config = $raw_entry->{spec}{config};
    return $context unless blessed($config) && $config->isa('Selecto::Components::Config');
    _hold_timezone($spa, $config, $body);
    my $declared = $config->query_options // [];
    my $raw_opts = ref($body) eq 'HASH' && ref($body->{state}) eq 'HASH' && exists($body->{state}{queryOptions})
        ? $body->{state}{queryOptions} : undef;
    if (defined $raw_opts) {
        $WIRE->refuse(422, 'invalid_query', 'Query options must be an object.') unless ref($raw_opts) eq 'HASH';
        my %known = map { $_->{name} => 1 } @$declared;
        my @unknown = sort grep { !$known{$_} } keys %$raw_opts;
        $WIRE->refuse(422, 'invalid_query', "Unknown query option: $unknown[0].") if @unknown;
    }
    return $context unless @$declared;
    return $self->_apply_query_options($config, $raw_opts // {}, $context);
}

# timezone_locked: a query, count, export or row refresh may name the locked zone
# or none. Without a default_timezone the zone is the host's, which a request
# cannot name.
sub _hold_timezone ($spa, $config, $body) {
    return unless $config->timezone_locked && ref($body) eq 'HASH' && ref($body->{presentation}) eq 'HASH';
    my $asked = $body->{presentation}{timezone};
    return if !defined($asked) || ref($asked);
    my $zone = $config->default_timezone // $spa->default_timezone;
    return if defined($zone) && $asked eq $zone;
    $WIRE->refuse(422, 'timezone_locked', 'The time zone of this explorer is fixed' . (defined($zone) ? " to $zone." : '.'),
        defined($zone) ? {timezone => $zone} : ());
}

sub prepare_descriptor_context ($self, $spa, $raw_entry, $params, $context) {
    return $context unless ref($raw_entry) eq 'HASH';
    my $config = $raw_entry->{spec}{config};
    return $context unless blessed($config) && $config->isa('Selecto::Components::Config');
    my $declared = $config->query_options // [];
    return $context unless @$declared;
    my %raw;
    for my $opt (@$declared) {
        my $name = $opt->{name};
        $raw{$name} = $params->{$name} if ref($params) eq 'HASH' && exists($params->{$name});
    }
    return $self->_apply_query_options($config, \%raw, $context);
}

sub _apply_query_options ($self, $config, $raw, $context) {
    my $controller = _controller($context);
    my $parsed = Selecto::Components::QueryOptions->parse($config, $raw, $controller);
    $WIRE->refuse(422, 'invalid_query', join(' ', @{$parsed->{errors}}))
        if @{$parsed->{errors}};
    if ($controller && $controller->can('stash')) {
        $controller->stash(
            selecto_components_query_options => {%{$parsed->{values}}},
            selecto_components_query_input   => {%$raw},
        );
    }
    my %ctx = ref($context) eq 'HASH' ? %$context : ();
    $ctx{query_options}        = {%{$parsed->{values}}};
    $ctx{_query_options_input} = {%$raw};
    return \%ctx;
}

sub results_note ($self, $spa, $entry, $body, $result, $context) {
    my $config = $entry->{spec}{config};
    return undef unless blessed($config) && $config->isa('Selecto::Components::Config');
    my $resolver = $config->results_note_resolver or return undef;
    my $controller = _controller($context);
    my $req = $config->for_request($controller);
    my $model = {
        config        => $req,
        domain        => $entry->{domain},
        query_options => ref($context) eq 'HASH' ? ($context->{query_options} // {}) : {},
        state         => $body->{state},
        result        => $result,
    };
    return $resolver->($controller, $req, $model);
}

sub export_policy ($self, $spa, $entry, $context) {
    my $config = $entry->{spec}{config};
    return {} unless blessed($config) && $config->isa('Selecto::Components::Config');
    my $controller = _controller($context);
    my $req = $config->for_request($controller);
    my $allowed = $req->export_allowed($controller);
    my $rows = $entry->{spec}{max_export_rows} // $req->export_row_limit($controller);
    my $bytes = $entry->{spec}{max_export_bytes} // $req->max_export_bytes;
    my $seconds = $entry->{spec}{max_export_seconds} // $req->max_export_seconds;
    return {
        allowed            => $allowed ? 1 : 0,
        max_export_rows    => $rows,
        max_export_bytes   => $bytes,
        max_export_seconds => $seconds,
    };
}

sub acquire_export_lease ($self, $spa, $entry, $context) {
    my $spec = $entry->{spec} // {};
    my $config = $spec->{config};
    my $max_global = $spec->{max_concurrent_exports}
        // (blessed($config) && $config->can('max_concurrent_exports') ? $config->max_concurrent_exports : undef);
    my $max_actor = $spec->{max_actor_exports}
        // (blessed($config) && $config->can('max_actor_exports') ? $config->max_actor_exports : undef);
    return undef unless defined($max_global) || defined($max_actor);
    $max_global //= 4;
    $max_actor  //= 2;
    my $dir = $spec->{export_lock_dir}
        // (blessed($config) && $config->can('export_lock_dir') ? $config->export_lock_dir
            : File::Spec->catdir(File::Spec->tmpdir, 'selecto-export-' . $<));
    make_path($dir, { mode => 0700 }) unless -e $dir;
    $WIRE->refuse(500, 'export_lock_error', 'Export lock directory is invalid.')
        if -l $dir || !-d $dir || (stat($dir))[4] != $< || ((stat($dir))[2] & 0077);
    my $controller = _controller($context);
    my $actor_cb = $spec->{export_actor}
        // (blessed($config) && $config->can('export_actor') ? $config->export_actor : undef);
    my $actor = $actor_cb ? $actor_cb->($controller, $config)
        : (ref($context) eq 'HASH' && defined($context->{actor_id}) ? "$context->{actor_id}" : 'shared');
    $actor = 'shared' if !defined($actor) || ref($actor) || length($actor) > 512;
    my $bucket = hex(substr(sha256_hex($actor), 0, 2));
    my @locks;
    for my $pool (['global', $max_global], ["actor-$bucket", $max_actor]) {
        my $locked;
        for my $index (1 .. $pool->[1]) {
            my $file = File::Spec->catfile($dir, "$pool->[0]-$index.lock");
            sysopen(my $fh, $file, O_CREAT | O_RDWR | O_NOFOLLOW, 0600)
                or do { close $_ for @locks; $WIRE->refuse(500, 'export_lock_error', 'Cannot open export lease.') };
            if (flock($fh, LOCK_EX | LOCK_NB)) {
                push @locks, $fh;
                $locked = 1;
                last;
            }
            close $fh;
        }
        unless ($locked) {
            close $_ for @locks;
            $WIRE->refuse(429, 'export_concurrency_exceeded', 'Too many exports are running. Retry shortly.');
        }
    }
    return bless { locks => \@locks }, 'Selecto::Components::Spa::ExportLease';
}

{
    package Selecto::Components::Spa::ExportLease;
    sub release ($self) {
        close $_ for @{$self->{locks} // []};
        $self->{locks} = [];
    }
    sub DESTROY ($self) { local $@; eval { $self->release } }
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

sub descriptors ($self, $spa, $context, $domain_ids = undef) {
    my $ids = $domain_ids // $spa->domain_ids;
    return [map {
        my $entry = $spa->resolve_entry($_, $context);
        $self->descriptor($spa, $entry, $context);
    } @$ids];
}

sub descriptor ($self, @args) {
    if (blessed($args[0]) && $args[0]->isa('Selecto::Components::Config')) {
        my ($config, $domain, $controller, %opts) = @args;
        return Selecto::Components::Spa::Descriptor->build($config, $domain, $controller, %opts);
    }
    my ($spa, $entry, $context) = @args;
    my $d = dclone($entry->{descriptor});
    my $config = $entry->{spec}{config};
    return $d unless $config;
    $config = $self->_config($entry, $context);
    my $controller = _controller($context);
    if ($controller && $controller->can('stash') && ref($context) eq 'HASH' && ref($context->{query_options}) eq 'HASH') {
        $controller->stash(selecto_components_query_options => {%{$context->{query_options}}});
    }
    my $actions = Selecto::Components::Actions->available($config, $entry->{domain}, $controller);
    $d->{actions} = [map { $self->_action_wire($entry, $_) } @$actions];
    $d->{bulkActions} = [grep { $_->{selection}{presentation} eq 'toolbar' && !grep { $_->{type} eq 'lookup' } @{$_->{inputs}} } @{$d->{actions}}];
    $d->{recordEditors} = [map { $self->_editor_wire($entry, $_, $config, $controller, $spa) } sort keys %{$entry->{domain}->editors // {}}];
    my %allowed_actions = map { ($_->{id} => 1) } @{$d->{actions}};
    $_->{actions} = [grep { $allowed_actions{$_} } @{$_->{actions}}] for @{$d->{recordEditors}};
    my $has_column_lookup = 0;
    my $selector = sub ($f) {
        return ($entry->{fields}{$f->{id}} // {})->{selector} // ($f->{id} =~ s/\Asource\.//r);
    };
    my $open = sub ($f) {
        return $f->{filterable} && !(ref($f->{choices}) eq 'ARRAY' && @{$f->{choices}});
    };
    my $lookups = $config->column_lookup_specs($controller, $entry->{domain},
        [map { $selector->($_) } grep { $open->($_) } @{$d->{fields} // []}],
        mode => 'filter', engine => $entry->{engine});
    for my $f (@{$d->{fields} // []}) {
        my $sel = $selector->($f);
        if ($open->($f)) {
            my $lk = $lookups->{$sel};
            if (ref($lk) eq 'HASH') {
                $f->{lookup} = {
                    url                => $spa->base_path . '/lookups/columns/' . $sel . '?mode=filter',
                    search             => $lk->{search} ? JSON::PP::true : JSON::PP::false,
                    minimumQueryLength => $lk->{minimum_query_length} // 1,
                    resultLimit        => $lk->{result_limit} // 20,
                    valueType          => $lk->{value_type} // 'string',
                    (defined($lk->{domain}) ? (domain => $lk->{domain}) : ()),
                    (ref($lk->{needs}) eq 'ARRAY' && @{$lk->{needs}} ? (needs => [@{$lk->{needs}}]) : ()),
                };
                $has_column_lookup = 1;
            } else {
                delete $f->{lookup};
            }
        } else {
            delete $f->{lookup};
        }
    }
    if (!$has_column_lookup) {
        for my $ed (@{$d->{recordEditors} // []}) {
            if (grep { ref($_->{lookup}) eq 'HASH' } @{$ed->{fields} // []}) {
                $has_column_lookup = 1;
                last;
            }
        }
    }
    if ($has_column_lookup) {
        push @{$d->{protocolFeatures}}, 'column_lookups'
            unless grep { $_ eq 'column_lookups' } @{$d->{protocolFeatures} // []};
    }
    my %caps = map { $_ => 1 } @{$d->{capabilities}};
    $caps{saved_views} = 1 if $config->saved_query_store;
    $caps{bulk_actions} = 1 if @$actions;
    $caps{record_editor} = 1 if @{$d->{recordEditors}};
    if ($config->export_authorizer) {
        if ($config->export_allowed($controller)) {
            $caps{export} = 1;
        } else {
            delete $caps{export};
            delete $d->{exportFormats};
        }
    }
    if ($self->show_sql_allowed($spa, $entry, $context)) {
        $caps{debug_sql} = 1;
    } else {
        delete $caps{debug_sql};
    }
    $d->{capabilities} = [sort keys %caps];
    if ($self->{_ws_path}) {
        $d->{artifacts}{websocket} = $self->{_ws_path};
        push @{$d->{protocolFeatures}}, 'live_updates'
            unless grep { $_ eq 'live_updates' } @{$d->{protocolFeatures} // []};
    }
    if ($caps{export} && !$d->{exportFormats}) {
        $d->{exportFormats} = [qw(csv tsv json), eval { require Excel::Writer::XLSX; 1 } ? 'xlsx' : ()];
    }
    if (@{$config->query_options // []}) {
        my $offered = Selecto::Components::Spa::Descriptor::_build_query_options($config, $controller);
        if (@$offered) {
            $d->{queryOptions} = $offered;
        } else {
            delete $d->{queryOptions};
        }
    }
    if ($config->localizer) {
        $d->{name} = $config->localize($entry->{domain}, 'domain.title', $d->{name});
        for my $f (@{$d->{fields} // []}) {
            my $sel = ($entry->{fields}{$f->{id}} // {})->{selector} // ($f->{id} =~ s/\Asource\.//r);
            $f->{label} = $config->localize($entry->{domain}, "fields.$sel.label", $f->{label});
        }
    }
    if ($controller) {
        my $api_console = eval { $config->api_console_url } // '';
        $d->{artifacts}{apiConsole} = $api_console if length $api_console;
        my $links = eval { $config->header_links } // [];
        $d->{metadata}{headerLinks} = $links if @$links;
    }
    return $d;
}
sub _id ($entry, $path) { return $WIRE->field_id($entry, $path) }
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
    my $declared_form = $entry->{domain}->actions->{$action->{id}}{form} // {};
    my $row_details = $s->{row_details} // $declared_form->{row_details} // [];
    my $eligibility = $s->{eligibility_field} // $declared_form->{offer_if};
    return {id => $action->{id}, label => $action->{label}, description => $action->{description},
        destructive => $action->{destructive} ? JSON::PP::true : JSON::PP::false,
        previewRequired => JSON::PP::true, submitLabel => $action->{submit_label},
        inputs => [map { _input_wire($_) } @{$action->{inputs}}],
        selection => {mode => $s->{mode} eq 'groups' ? 'groups' : 'multiple',
            targetField => $WIRE->primary_key($entry), presentation => $s->{presentation},
            minSelected => $s->{min_rows}, maxSelected => $s->{max_rows}, maxGroups => $s->{max_groups} // 6,
            groupInputs => [map { _input_wire($_) } @{$s->{group_inputs} // []}],
            palette => [map { +{id => $_->{id}, label => $_->{label}, color => $_->{color}, symbol => $_->{shape}} } @{$s->{markers} // []}],
            rowDetails => [map { +{%$_, field => _id($entry, $_->{field})} } grep { defined(_id($entry, $_->{field})) } @$row_details],
            ($eligibility && _id($entry, $eligibility) ? (eligibilityField => _id($entry, $eligibility)) : ())}};
}
sub _editor_wire ($self, $entry, $id, $config = undef, $controller = undef, $spa = undef) {
    my $editor = Selecto::Components::RecordEditor->find($entry->{domain}, $id);
    my @fields;
    for my $spec (@{$editor->{fields} // []}) {
        my $field_id = _id($entry, $spec->{field});
        $WIRE->refuse(403, 'hidden_field', 'Field is not exposed.') unless $field_id;
        my $f = $entry->{fields}{$field_id};
        my $choices = Selecto::Components::RecordEditor->field_choices($entry->{domain}, $spec);
        my $lookup = ($config && !$spec->{readonly}
            && !(ref($choices) eq 'ARRAY' && @$choices)
            && (!defined($spec->{control}) || $spec->{control} eq 'lookup'))
            ? $config->column_lookup_spec($controller, $entry->{domain}, $spec->{field}, mode => 'editor', engine => $entry->{engine})
            : undef;
        my $control = $spec->{control}
            // (ref($choices) eq 'ARRAY' && @$choices
                ? 'select'
                : ref($lookup) eq 'HASH'
                    ? 'lookup'
                    : $f->{type} eq 'boolean' ? 'checkbox'
                    : $f->{type} =~ /\A(?:integer|decimal|float)\z/ ? 'number'
                    : $f->{type} eq 'date' ? 'date' : 'text');
        push @fields, {field => $field_id, type => $f->{type}, label => $spec->{label} // $f->{label},
            control => $control, map { ($_ => $spec->{$_} ? JSON::PP::true : JSON::PP::false) } qw(readonly nullable required)};
        $fields[-1]{options} = dclone($choices) if ref($choices) eq 'ARRAY' && @$choices;
        if ($control eq 'lookup' && ref($lookup) eq 'HASH') {
            $fields[-1]{lookup} = {
                url                => ($spa ? $spa->base_path : '') . '/lookups/columns/' . $spec->{field} . '?mode=editor',
                search             => $lookup->{search} ? JSON::PP::true : JSON::PP::false,
                minimumQueryLength => $lookup->{minimum_query_length} // 1,
                resultLimit        => $lookup->{result_limit} // 20,
                valueType          => $lookup->{value_type} // 'string',
                (defined($lookup->{domain}) ? (domain => $lookup->{domain}) : ()),
                (ref($lookup->{needs}) eq 'ARRAY' && @{$lookup->{needs}} ? (needs => [@{$lookup->{needs}}]) : ()),
            };
        }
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
        $WIRE->authorize($spa, $context, $domain_id, $method eq 'GET' ? 'read' : 'saved_view_write');
        my $entry = $WIRE->entry($spa, $domain_id, $context);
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
        $WIRE->authorize($spa, $context, $domain_id, 'action');
        my $raw_entry = $spa->{by_id}{$domain_id // ''};
        if ($raw_entry && ref($body) eq 'HASH' && exists($body->{queryOptions})) {
            $context = $self->prepare_query_context($spa, $raw_entry, { state => { queryOptions => $body->{queryOptions} } }, $context);
        } elsif ($raw_entry && $method eq 'GET') {
            $context = $self->prepare_descriptor_context($spa, $raw_entry, $params, $context);
        }
        my $entry = $WIRE->entry($spa, $domain_id, $context);
        return {status => 200, json => defined($input)
            ? $self->_lookup($spa, $entry, $id, $input, $params, $context)
            : $self->_action($spa, $entry, $id, $phase, $body, $context)} if ($method eq 'GET' && defined($input)) || ($method eq 'POST' && !defined($input));
    }
    if ($path =~ m{\A\Q$base\E/lookups/columns/([A-Za-z_][A-Za-z0-9_.]*)\z} && $method eq 'GET') {
        my $column = $1;
        my $mode = ($params->{mode} // 'filter') eq 'editor' ? 'editor' : 'filter';
        $WIRE->authorize($spa, $context, $domain_id, $mode eq 'editor' ? 'record_edit' : 'read');
        my $raw_entry = $spa->{by_id}{$domain_id // ''};
        if ($raw_entry) {
            $context = $self->prepare_descriptor_context($spa, $raw_entry, $params, $context);
        }
        my $entry = $WIRE->entry($spa, $domain_id, $context);
        return {status => 200, json => $self->_column_lookup($spa, $entry, $column, $mode, $params, $context)};
    }
    if ($path =~ m{\A\Q$base\E/records/([^/]+)/editor\z} && ($method eq 'GET' || $method eq 'POST')) {
        my $record = $1;
        $WIRE->authorize($spa, $context, $domain_id, 'record_edit');
        my $entry = $WIRE->entry($spa, $domain_id, $context);
        return {status => 200, json => $self->_record($spa, $entry, $record, $method, $body // {}, $params, $context)};
    }
    return undef;
}
sub _saved_revision ($row) { return sha256_hex($JSON->encode([$row->{id}, $row->{revision}])) }
sub _saved_wire ($row, $domain, $config = undef, $domain_obj = undef, $controller = undef) {
    my $state = $row->{state};
    my $readonly = $row->{readonly} ? 1 : 0;
    if (ref($state) ne 'HASH' && defined($row->{url}) && !ref($row->{url}) && length($row->{url})
        && $config && $domain_obj) {
        $state = eval {
            Selecto::Components::Spa::UrlState->native_to_spa(
                $config, $domain_obj, $row->{url},
                domain_id  => $domain,
                controller => $controller,
            );
        };
        return undef unless ref($state) eq 'HASH';
        # Native URL sources are presented read-only to the SPA component;
        # writes remain in each source's own format.
        $readonly = 1;
    }
    return undef unless ref($state) eq 'HASH' && ($state->{domainId} // '') eq $domain;
    return {%$state, id => $row->{id}, name => $row->{name}, revision => _saved_revision($row),
        readonly => $readonly ? JSON::PP::true : JSON::PP::false,
        scope => $row->{scope}, (defined($row->{updatedAt} // $row->{updated_at}) ? (updatedAt => $row->{updatedAt} // $row->{updated_at}) : ()), (defined($row->{folder}) ? (folder => $row->{folder}) : ())};
}
sub _saved ($self, $spa, $entry, $config, $store, $method, $id, $body, $params, $context) {
    my $domain = $entry->{descriptor}{id};
    my $controller = _controller($context);
    if ($method eq 'GET' && ($id // '') eq 'targets') {
        my $targets = $store->targets($context, $config);
        if ($store->isa('Selecto::Components::SavedQueryStore::Domains')) {
            my %spa_sources = map { $_->{name} => 1 }
                grep { ($_->{format} // '') eq 'spa' } @{$store->sources};
            $targets = [grep {
                my ($src) = split /\./, $_->{id}, 2;
                $spa_sources{$src};
            } @$targets];
        }
        return {schema => 'selecto.spa.saved-view-targets/v1', domainId => $domain, targets => $targets};
    }
    my $rows = $store->list($context, $config);
    return [grep { defined } map { _saved_wire($_, $domain, $config, $entry->{domain}, $controller) } @$rows] if $method eq 'GET' && !defined($id);
    my $payload;
    if ($method eq 'POST' && !defined($id)) {
        $WIRE->refuse(422, 'invalid_saved_view', 'Saved query is invalid.')
            unless ref($body) eq 'HASH' && defined($body->{name}) && !ref($body->{name}) && $body->{name} =~ /\S/
                && length($body->{name}) <= 255 && $body->{name} !~ /[\x00-\x1f]/;
        $payload = {map { exists($body->{$_}) ? ($_ => dclone($body->{$_})) : () } grep { ref($body->{$_}) } qw(state filters)};
        @{$payload}{qw(domainId view)} = @{$body}{qw(domainId view)};
        $spa->query({%$payload, schema => 'selecto.spa.query-request/v1', page => {number => 1, size => 1}}, $context);
        my $operation = $body->{operation} // 'upsert';
        $WIRE->refuse(422, 'invalid_saved_view', 'Unknown saved-view operation.') unless !exists($body->{operation}) || !ref($operation) && $operation =~ /\A(?:new|update)\z/;
        if ($operation eq 'upsert') {
            my $target = $body->{target} // $store->targets($context, $config)->[0]{id};
            my ($existing) = grep { _saved_wire($_, $domain) && !$_->{readonly} && $_->{name} eq $body->{name}
                && ($_->{target} // ($_->{id} =~ s/\..*//r)) eq $target } @$rows;
            if ($existing) {
                $operation = 'update';
                $body = {%$body, id => $existing->{id}, revision => _saved_revision($existing)};
            } else { $operation = 'new' }
        }
        if ($operation eq 'new') {
            my $target = $body->{target} // $store->targets($context, $config)->[0]{id};
            my $saved = $store->save_new($context, $config, {name => $body->{name}, state => $payload, target => $target});
            ($id) = $saved->{id};
        } else {
            my ($row) = grep { $_->{id} eq ($body->{id} // '') } @$rows;
            $WIRE->refuse(404, 'saved_view_not_found', 'Saved query not found.') unless $row && _saved_wire($row, $domain);
            $WIRE->refuse(409, 'stale_saved_view', 'This saved view changed. Reload it and try again.')
                unless ($body->{revision} // '') eq _saved_revision($row);
            $id = $row->{id};
            $store->update($context, $config, {id => $id, name => $body->{name}, state => $payload, revision => $row->{revision}});
        }
        my ($row) = grep { $_->{id} eq $id } @{$store->list($context, $config)};
        return _saved_wire($row, $domain);
    }
    if ($method eq 'DELETE' && defined($id)) {
        my ($row) = grep { $_->{id} eq $id } @$rows;
        $WIRE->refuse(404, 'saved_view_not_found', 'Saved query not found.') unless $row && _saved_wire($row, $domain);
        $WIRE->refuse(409, 'stale_saved_view', 'This saved view changed. Reload it and try again.') if defined($params->{revision}) && length($params->{revision}) && $params->{revision} ne _saved_revision($row);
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
    my $result = Selecto::API::EngineHandler->new(max_limit => 1000, max_filter_values => 1000, _host_fields => 1)->query($engine, {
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
    my $found = Selecto::Components::Actions->find($config, $engine->domain, $controller, $id, $phase eq 'apply' ? 'execute' : 'preview', {ids => $body->{selectedIds}}, $engine);
    $WIRE->refuse(403, 'action_not_authorized', 'This action is not available.') unless $found && $found->{decision}{status} eq 'enabled';
    my $groups = $body->{groups};
    my %markers = map { ($found->{action}{selection}{markers}[$_]{id} => $_) } 0 .. $#{$found->{action}{selection}{markers} // []};
    my @native_groups = ref($groups) eq 'ARRAY' ? map { ref($_) eq 'HASH' ? +{index => $markers{$_->{markerId} // ''}, selected_ids => $_->{selectedIds}, inputs => $_->{inputs}} : $_ } @$groups : ();
    my $req = Selecto::Components::Actions->request($config, $found->{action}, $body->{selectedIds}, $body->{inputs} // {},
        {group_payload => $JSON->encode(\@native_groups)});
    $WIRE->refuse(422, 'invalid_action_request', 'Bulk action request is invalid.') unless $req->{valid};
    # Discovery authorized the rows alone. Decide again on the whole request.
    my $decision = Selecto::Components::Actions->authorize($config, $controller, $found->{action},
        $phase eq 'apply' ? 'execute' : 'preview',
        {ids => $req->{selected_ids}, inputs => $req->{inputs}, groups => $req->{groups}});
    $WIRE->refuse(403, 'action_not_authorized', 'This action is not available.') unless $decision->{status} eq 'enabled';
    my $admitted = eval { Selecto::Components::Actions->admit_target(
        $config, $controller, $found->{action}, $req->{selected_ids}, $phase, $engine); 1 };
    unless ($admitted) {
        my $error = $@;
        $WIRE->refuse(403, 'action_not_authorized', 'This action is not available for the selected rows.')
            if Selecto::Components::Actions->target_refused($error);
        $controller->app->log->error("Selecto action target admission failed: $error");
        $WIRE->refuse(500, 'action_admission_failed', 'The action could not be prepared.');
    }
    my $binding = {domain => $entry->{descriptor}{id}, fingerprint => $entry->{domain}->fingerprint,
        action => $id, ids => $req->{selected_ids}, inputs => $req->{inputs}, groups => $req->{groups}};
    my $digest = sha256_hex($JSON->encode($binding));
    if ($phase eq 'preview') {
        return {schema => 'selecto.spa.action-preview/v1', actionId => $id, status => 'ready',
            summary => 'Preview ready', selectedCount => scalar @{$req->{selected_ids}},
            expiresAt => strftime('%Y-%m-%dT%H:%M:%SZ', gmtime(time + $self->token_max_age)),
            inputs => [map { _input_wire($_) } @{$found->{action}{inputs}}], previewToken => $self->_token('action', $binding, $context)};
    }
    my $token = $self->_verify($body->{previewToken}, 'action', $context);
    $WIRE->refuse(409, 'stale_action_preview', 'Preview this action again before applying it.') unless $token && $JSON->encode($token) eq $JSON->encode($binding);
    my $key = $body->{idempotencyKey};
    $WIRE->refuse(422, 'invalid_action_request', 'An idempotency key is required.') unless defined($key) && !ref($key) && length($key) >= 1 && length($key) <= 200;
    my $receipt_key = sha256_hex($JSON->encode([$self->_subject($context), $entry->{descriptor}{id}, $id, $key]));
    my $store = $self->receipt_store;
    my $reservation = $store->reserve($receipt_key, $digest, $self->token_max_age);
    if ($reservation->{status} eq 'exists') {
        my $receipt = $reservation->{receipt};
        $WIRE->refuse(409, 'action_idempotency_conflict', 'This action request conflicts with an earlier request.') unless ($receipt->{digest} // '') eq $digest;
        $WIRE->refuse(409, 'action_in_progress', 'This action has already been accepted. Reload before retrying.') unless $receipt->{result};
        Selecto::Error->throw('transaction_outcome_unknown', 'the outcome of this action is unknown')
            if ($receipt->{result}{status} // '') eq 'unknown';
        return dclone($receipt->{result});
    }
    $WIRE->refuse(503, 'action_capacity', 'Action capacity reached. Retry later.') if $reservation->{status} eq 'capacity';
    # Existing Components handlers retain their host authorization and native
    # governed write path. The bridge never manufactures a write grant.
    my $result = eval { $engine->transaction(sub {
        my $done = $config->action_handler($id)->($controller, $req);
        $WIRE->refuse(422, 'action_error', 'The action was not completed.')
            unless ref($done) eq 'HASH' && (!exists($done->{ok}) || $done->{ok});
        return $done;
    }) };
    if (my $error = $@) {
        # A write that may have been saved keeps its key: the same request gets the
        # same answer and never runs the action again. If the store cannot take the
        # outcome, the reservation stays and a repeat is refused as in progress.
        if (blessed($error) && $error->isa('Selecto::Error') && $error->code eq 'transaction_outcome_unknown') {
            eval { $store->complete($receipt_key, $digest, {status => 'unknown'}, $self->token_max_age) };
        } else {
            eval { $store->release($receipt_key) };
        }
        die $error;
    }
    my $response = {schema => 'selecto.spa.action-result/v1', actionId => $id, status => 'applied',
        receipt => {idempotencyKey => $key, appliedAt => strftime('%Y-%m-%dT%H:%M:%SZ', gmtime)},
        appliedCount => $result->{affected_rows} // scalar(@{$req->{selected_ids}}), message => $result->{message} // 'The action was completed.'};
    $store->complete($receipt_key, $digest, dclone($response), $self->token_max_age);
    return $response;
}

sub _lookup ($self, $spa, $entry, $action_id, $input_id, $params, $context) {
    my $config = $self->_config($entry, $context);
    my $q = $params->{q} // '';
    $WIRE->refuse(422, 'invalid_lookup_query', 'The lookup query is too long.') if ref($q) || length($q) > 100 || $q =~ /\0/;
    my $ids = $params->{'selectedIds[]'} // [];
    $ids = [$ids] unless ref($ids);
    $WIRE->refuse(422, 'invalid_lookup_query', 'Select valid rows.') unless ref($ids) eq 'ARRAY';
    my $engine = $WIRE->engine($entry, $context);
    $engine = $self->_targets($spa, $entry, $ids, $context) if @$ids;
    my $found = Selecto::Components::Actions->find($config, $entry->{domain}, _controller($context), $action_id, 'lookup', {ids => $ids}, $engine);
    $WIRE->refuse(404, 'lookup_not_available', 'That lookup is not available.') unless $found && $found->{decision}{status} eq 'enabled';
    my ($input) = grep { $_->{id} eq $input_id && $_->{type} eq 'lookup' } (@{$found->{action}{inputs}}, @{$found->{action}{selection}{group_inputs} // []});
    $WIRE->refuse(404, 'lookup_not_available', 'That lookup is not available.') unless $input;
    my $raw = [];
    if (length($q) >= ($input->{minimum_query_length} // 2)) {
        my $lookup = {query => $q, limit => $input->{result_limit} // 20, action => $found->{action}, input => $input, selected_ids => $ids};
        if ($input->{refers_to}) {
            my $for = $input->{group_input}
                ? { action => $action_id, group_input => $input_id }
                : { action => $action_id, input => $input_id };
            my $callers = $config->resolve_lookup_callers(_controller($context), $entry->{domain});
            my @caps = @{ ref($callers->{capabilities}) eq 'ARRAY' ? $callers->{capabilities} : [] };
            push @caps, $found->{action}{capability}
                if defined($found->{action}{capability})
                    && !grep { defined($_) && "$_" eq "$found->{action}{capability}" } @caps;
            my $res = eval {
                Selecto::Lookup->execute($engine, {
                    format         => 'selecto.lookup',
                    format_version => 1,
                    for            => $for,
                    search         => $q,
                    limit          => 0 + $lookup->{limit},
                }, %$callers, (@caps ? (capabilities => \@caps) : ()));
            };
            if (my $err = $@) {
                if (blessed($err) && $err->isa('Selecto::Error')) {
                    my $status = ref($err->details) eq 'HASH' ? ($err->details->{http_status} // $err->details->{status}) : undef;
                    $WIRE->refuse(0 + $status, $err->code, $err->message)
                        if defined($status) && $status =~ /\A(?:400|403|404|409|422)\z/;
                }
                die $err;
            }
            require Selecto::Components::Controller::Lookups;
            $raw = Selecto::Components::Controller::Lookups::_format_v3_lookup($res);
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

sub _column_lookup ($self, $spa, $entry, $column, $mode, $params, $context) {
    my $config = $self->_config($entry, $context);
    my $q = $params->{q} // '';
    $WIRE->refuse(422, 'invalid_lookup_query', 'The lookup query is too long.')
        if ref($q) || length($q) > 100 || $q =~ /\0/;
    $q =~ s/\A\s+|\s+\z//g;
    my $limit = $params->{limit};
    if (defined($limit) && !ref($limit) && length($limit)) {
        $WIRE->refuse(422, 'invalid_lookup_query', 'Invalid lookup limit.')
            unless $limit =~ /\A[1-9]\d?\z/ && $limit <= 50;
        $limit = 0 + $limit;
    } else {
        $limit = 20;
    }
    my $engine = $WIRE->engine($entry, $context);
    my $callers = $config->resolve_lookup_callers(_controller($context), $entry->{domain});
    my $res = eval {
        Selecto::Lookup->execute($engine, {
            format         => 'selecto.lookup',
            format_version => 1,
            for            => { column => $column },
            limit          => $limit,
            (length($q) ? (search => $q) : ()),
        }, %$callers, for_filter => ($mode eq 'filter' ? 1 : 0));
    };
    if (my $err = $@) {
        if (blessed($err) && $err->isa('Selecto::Error')) {
            my $status = ref($err->details) eq 'HASH' ? ($err->details->{http_status} // $err->details->{status}) : undef;
            $WIRE->refuse(0 + $status, $err->code, $err->message)
                if defined($status) && $status =~ /\A(?:400|403|404|409|422)\z/;
        }
        die $err;
    }
    require Selecto::Components::Controller::Lookups;
    my $raw = Selecto::Components::Controller::Lookups::_format_v3_lookup($res);
    my (@results, %seen);
    for my $r (@$raw) {
        next unless ref($r) eq 'HASH' && defined($r->{value}) && !ref($r->{value}) && defined($r->{label}) && !ref($r->{label})
            && length($r->{value}) <= 200 && length($r->{label}) <= 200 && !$seen{"$r->{value}"}++;
        push @results, {
            value => "$r->{value}",
            label => "$r->{label}",
            (defined($r->{description}) && !ref($r->{description}) ? (description => substr($r->{description}, 0, 400)) : ()),
            (ref($r->{show}) eq 'HASH' ? (show => $r->{show}) : ()),
        };
        last if @results >= $limit;
    }
    return {
        schema   => 'selecto.spa.lookup-results/v1',
        domainId => $entry->{descriptor}{id},
        column   => $column,
        mode     => $mode,
        columns  => $res->{columns} // [],
        hasMore  => $res->{has_more} ? JSON::PP::true : JSON::PP::false,
        results  => \@results,
    };
}

sub _record ($self, $spa, $entry, $record_id, $method, $body, $params, $context) {
    my $editor_id = $method eq 'GET' ? $params->{editor} : $body->{editorId};
    my $editor = Selecto::Components::RecordEditor->find($entry->{domain}, $editor_id);
    $WIRE->refuse(404, 'record_editor_not_found', 'Record editor not found.') unless $editor;
    my $config = $self->_config($entry, $context);
    my $engine = $WIRE->engine($entry, $context);
    my $definition = $self->_editor_wire({%$entry, engine => $engine}, $editor_id, $config, _controller($context), $spa);
    my $record = Selecto::Components::RecordEditor->load($engine, $editor, $record_id);
    $WIRE->refuse(404, 'record_not_found', 'That record is not available.') unless $record;
    my %declared_actions = map { ($_ => 1) } @{$definition->{actions}};
    my $actions = [map { $self->_action_wire($entry, $_) } grep { $declared_actions{$_->{id}} }
        @{Selecto::Components::Actions->available($config, $entry->{domain}, _controller($context), 'preview', {ids => [$record_id]})}];
    $definition->{actions} = [map { $_->{id} } @$actions];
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
        my $default_save = sub {
            return Selecto::Components::RecordEditor->save(
                $engine, $record_id, $original, $assignments,
                choice_membership_resolver => $config->choice_membership_resolver,
            );
        };
        my $handler = $config->record_editor_handler;
        my $result = eval { $handler ? $handler->(_controller($context), {
            engine => $engine, domain => $engine->domain, editor => $editor, target_id => $record_id,
            original => {%$original}, assignments => {%$assignments}, default_save => $default_save,
        }) : $default_save->() };
        if (my $error = $@) {
            # A refusal that the wire has no answer for would be a fault (500).
            my $code = Selecto::Components::RecordEditor->refusal($error);
            $WIRE->refuse(422, $code, 'This change is not allowed. The record was not changed.')
                if $code && $WIRE->failure($self, $error)->{status} == 500;
            die $error;
        }
        die "record editor handler returned an invalid result\n" unless ref($result) eq 'HASH';
        my @changed = map { _id($entry, $_) } sort keys %$assignments;
        my $fresh = eval { Selecto::Components::RecordEditor->load($engine, $editor, $record_id) };
        my $payload = $fresh ? $self->_record_payload($entry, $editor, $definition, $fresh, $binding, $context) : {values => {}, collections => {}};
        return {%$payload, schema => 'selecto.spa.record-save-result/v1', domainId => $entry->{descriptor}{id}, editorId => $editor_id,
            recordId => "$record_id", status => @changed ? 'updated' : 'unchanged', message => @changed ? 'The record was updated.' : 'No changes were needed.',
            affectedRows => $result->{affected_rows} // 0, authorized => $fresh ? JSON::PP::true : JSON::PP::false,
            changedFields => \@changed, closeDialog => $result->{close_dialog} ? JSON::PP::true : JSON::PP::false};
    }
    return {%{$self->_record_payload($entry, $editor, $definition, $record, $binding, $context)}, schema => 'selecto.spa.record-editor/v1',
        domainId => $entry->{descriptor}{id}, editorId => $editor_id, recordId => "$record_id", editor => $definition, actions => $actions};
}
sub _record_payload ($self, $entry, $editor, $definition, $record, $binding, $context) {
    my %original = map { $_->{field} => $record->{$_->{field}} } grep { !$_->{readonly} } @{$editor->{fields}};
    my %values = map { my $f = $_; $f->{field} => Selecto::API::Spa->wire_value($record->{$entry->{fields}{$f->{field}}{selector}}, $f->{type}) } @{$definition->{fields}};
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
    my $authorize = $options{authorize};
    die "SPA mount authorize must be a coderef\n"
        if defined($authorize) && ref($authorize) ne 'CODE';
    my $show_sql = $options{show_sql};
    die "SPA mount show_sql must be a coderef\n"
        if defined($show_sql) && ref($show_sql) ne 'CODE';
    my $csrf = $options{csrf};
    die "SPA mount csrf must be 'mojolicious'\n"
        if defined($csrf) && (ref($csrf) || $csrf ne 'mojolicious');
    my $origins = $options{cors_origins} // [];
    die "SPA CORS origins must be an array\n" unless ref($origins) eq 'ARRAY';
    my %allowed;
    for my $origin (@$origins) {
        die "SPA CORS requires explicit HTTP origins\n" unless defined($origin) && !ref($origin)
            && $origin =~ m{\Ahttps?://(?:\[[0-9a-fA-F:]+\]|[a-zA-Z0-9.-]+)(?::[0-9]{1,5})?\z};
        my $url = Mojo::URL->new($origin);
        die "SPA CORS requires explicit HTTP origins\n" unless $url->host && !$url->userinfo
            && $url->host !~ /[*,]/ && ($url->port // ($url->scheme eq 'https' ? 443 : 80)) >= 1 && ($url->port // ($url->scheme eq 'https' ? 443 : 80)) <= 65535;
        $allowed{$origin} = 1;
    }
    my $base = $spa->base_path;
    if ($options{websocket}) {
        my $origin_check = $options{origin_check} // \&Selecto::Components::WebSocketPolicy::same_origin;
        die "SPA mount origin_check must be a coderef\n" unless ref($origin_check) eq 'CODE';
        $self->{_ws_path} = "$base/ws";
        $self->{ws_clients} //= {};
        $app->routes->websocket("$base/ws")->to(cb => sub ($c) {
            return $c->render(status => 403, text => 'Origin is not permitted.')
                unless $origin_check->($c);
            my $trusted = eval { $context->($c) };
            return $c->render(status => 403, text => 'Unauthorized.')
                unless ref($trusted) eq 'HASH';
            my $domain_id = $c->param('domain');
            $domain_id = undef if defined($domain_id) && $domain_id eq '';
            if (defined($domain_id) && $authorize && !$authorize->($c, $domain_id, 'read')) {
                return $c->render(status => 403, text => 'Forbidden.');
            }
            if (keys(%{$self->{ws_clients}}) >= $self->max_ws_clients) {
                return $c->render(status => 503, text => 'WebSocket capacity reached.');
            }
            $c->inactivity_timeout($options{websocket_inactivity_timeout} // 3600);
            my $id = "$c";
            $self->{ws_clients}{$id} = {
                controller => $c,
                domain_id  => $domain_id,
                context    => $trusted,
                authorize  => $authorize,
            };
            $c->on(finish => sub { delete $self->{ws_clients}{$id} });
        });
    }
    my $route = $app->routes->any("$base/*spa_path")->to(cb => sub ($c) {
        $c->res->headers->cache_control('private, no-store');
        my $origin = $c->req->headers->origin;
        if (defined($origin)) {
            my %allowed = %allowed;
            my $same_origin = $c->req->url->base->to_string;
            $same_origin =~ s{/\z}{};
            $allowed{$same_origin} = 1;
            return $c->render(status => 403, json => {schema => 'selecto.spa.error/v1', error => {code => 'origin_forbidden', message => 'Origin is not permitted.', issues => []}}) unless $allowed{$origin};
            $c->res->headers->header('Access-Control-Allow-Origin' => $origin);
            $c->res->headers->header('Vary' => 'Origin');
            $c->res->headers->header('Access-Control-Allow-Credentials' => 'true') if $options{credentials};
        }
        if ($c->req->method eq 'OPTIONS') {
            $c->res->headers->header('Access-Control-Allow-Methods' => 'GET, POST, DELETE, OPTIONS');
            $c->res->headers->header('Access-Control-Allow-Headers' => 'Content-Type, Authorization, X-CSRF-Token, X-Selecto-Locale');
            return $c->render(status => 204, text => '');
        }
        if ($csrf && $c->req->method ne 'GET' && $c->req->method ne 'HEAD') {
            my $token = $c->req->headers->header('X-CSRF-Token') // '';
            my $validation = $c->validation;
            $validation->input({ csrf_token => $token });
            if ($validation->csrf_protect->has_error('csrf_token')) {
                return $c->render(status => 403, json => {
                    schema => 'selecto.spa.error/v1',
                    error  => { code => 'csrf_invalid', message => 'Invalid CSRF token.', issues => [] },
                });
            }
        }
        my %params = map { my $name = $_; my $values = $c->every_param($name); ($name => @$values > 1 || $name =~ /\[\]\z/ ? $values : $values->[0]) } @{$c->req->params->names};
        my $response;
        my $ok = eval {
            if ($c->req->method eq 'POST') {
                my $type = $c->req->headers->content_type // '';
                $WIRE->refuse(415, 'request_refused', 'Send application/json.')
                    unless $type =~ m{\Aapplication/json(?:\s*;[^\r\n]*)?\z}i;
                my $decoded = eval { $JSON->decode($c->req->body) };
                $WIRE->refuse(400, 'invalid_json', 'Send a valid JSON object.') if $@ || ref($decoded) ne 'HASH';
            }
            my $trusted = $context->($c);
            die 'SPA context must be an object' unless ref($trusted) eq 'HASH';
            $response = $spa->request({method => $c->req->method, path => $c->req->url->path->to_string,
                body => $c->req->json, params => \%params, context => {
                    %$trusted,
                    controller => $c,
                    ($authorize ? (_spa_authorize => $authorize) : ()),
                    ($show_sql  ? (_spa_show_sql  => $show_sql)  : ()),
                }});
            1;
        };
        $response = $WIRE->failure($spa, $@) unless $ok;
        $c->res->headers->header($_ => $response->{headers}{$_}) for keys %{$response->{headers} // {}};
        return exists($response->{body}) ? $c->render(status => $response->{status}, data => $response->{body})
            : $c->render(status => $response->{status}, json => $response->{json});
    });

    return $route;
}

sub install_assets ($class_or_self, $app, %options) {
    die "install_assets requires a Mojolicious application\n"
        unless $app && $app->can('static');
    my $module_lib = path(__FILE__)->to_abs->dirname->dirname->dirname;
    my @candidates = (
        $module_lib->dirname->child('public'),
        $module_lib->child('auto', 'share', 'dist', 'Selecto-Components', 'public'),
    );
    my ($public_path) = grep { -f $_->child('selecto-elements', 'selecto-elements.js') } @candidates;
    die "Selecto Elements packaged browser assets were not found\n" unless $public_path;

    my $bundle_file = $public_path->child('selecto-elements', 'selecto-elements.js');
    my $rev = elements_revision();

    if (defined($options{prefix}) && "$options{prefix}" ne '') {
        my $prefix = _asset_prefix($options{prefix});
        my $manifest_file = $public_path->child('selecto-elements', 'manifest.json');
        my $bundle_path   = "$prefix/selecto-elements/selecto-elements.js";
        my $manifest_path = "$prefix/selecto-elements/manifest.json";
        unless ($app->routes->lookup("selecto_elements_bundle_$prefix")) {
            $app->routes->get($bundle_path => sub ($c) {
                return _serve_elements_bundle($c, $bundle_file, $rev);
            })->name("selecto_elements_bundle_$prefix");
            $app->routes->get($manifest_path => sub ($c) {
                $c->res->headers->content_type('application/json; charset=utf-8');
                return $c->reply->file($manifest_file->to_string);
            })->name("selecto_elements_manifest_$prefix");
        }
        return "$prefix/selecto-elements";
    }

    my $resolved = $public_path->to_string;
    unshift @{$app->static->paths}, $resolved
        unless grep { $_ eq $resolved } @{$app->static->paths};
    if ($app->can('hook') && !$app->{_selecto_elements_gzip_hook}) {
        $app->{_selecto_elements_gzip_hook} = 1;
        $app->hook(before_dispatch => sub ($c) {
            my $method = $c->req->method // '';
            return unless $method eq 'GET' || $method eq 'HEAD';
            return unless $c->req->url->path->to_string eq '/selecto-elements/selecto-elements.js';
            _serve_elements_bundle($c, $bundle_file, $rev);
        });
    }
    return $resolved;
}

sub _accepts_gzip ($header) {
    return 0 unless defined($header) && length($header);
    my $gzip_q;
    for my $part (split /,/, $header) {
        $part =~ s/\A\s+|\s+\z//g;
        next unless length $part;
        my ($coding, @params) = split /\s*;\s*/, $part;
        next unless defined($coding) && lc($coding) eq 'gzip';
        my $q = 1;
        for my $param (@params) {
            if ($param =~ /\Aq\s*=\s*(.*)\z/i) {
                my $raw_q = $1;
                $q = ($raw_q =~ /\A(?:0(?:\.[0-9]{1,3})?|1(?:\.0{1,3})?)\z/) ? (0 + $raw_q) : 0;
                last;
            }
        }
        $gzip_q = $q if !defined($gzip_q) || $q > $gzip_q;
    }
    return defined($gzip_q) && $gzip_q > 0 ? 1 : 0;
}

sub _serve_elements_bundle ($c, $bundle_file, $rev) {
    my $headers = $c->res->headers;
    $headers->content_type('application/javascript; charset=utf-8');
    my $vary = $headers->vary;
    if (!defined($vary) || $vary eq '') {
        $headers->vary('Accept-Encoding');
    } elsif (!grep { lc($_) eq 'accept-encoding' } map { s/\A\s+|\s+\z//gr } split /,/, $vary) {
        $headers->vary("$vary, Accept-Encoding");
    }
    if (($c->param('v') // '') eq $rev) {
        $headers->cache_control('public, max-age=31536000, immutable');
    }
    my $js_path = $bundle_file->to_string;
    my $gz_path = "$js_path.gz";
    my $js_mtime = (stat($js_path))[9];
    my $gz_mtime = -f $gz_path ? (stat($gz_path))[9] : undef;
    if (_accepts_gzip($c->req->headers->accept_encoding)
        && defined($gz_mtime) && defined($js_mtime) && $gz_mtime >= $js_mtime) {
        $headers->content_encoding('gzip');
        return $c->reply->file($gz_path);
    }
    return $c->reply->file($js_path);
}

sub native_url ($class_or_self, $config, $domain, $spa_state, %options) {
    return Selecto::Components::Spa::UrlState->spa_to_native($config, $domain, $spa_state, %options);
}

sub elements_script_url ($class_or_self, %options) {
    my $prefix = defined($options{prefix}) && "$options{prefix}" ne ''
        ? _asset_prefix($options{prefix})
        : '';
    return "$prefix/selecto-elements/selecto-elements.js?v=" . elements_revision();
}

sub elements_script_tag ($class_or_self, %options) {
    my $url = $class_or_self->elements_script_url(%options);
    my $nonce = defined($options{nonce}) && "$options{nonce}" ne ''
        ? ' nonce="' . html_escape(_scalar_option($options{nonce}, 'nonce')) . '"'
        : '';
    return '<script type="module" src="' . html_escape($url) . '"' . $nonce . '></script>';
}

sub explorer_tag ($class_or_self, %options) {
    my @attrs = _common_element_attrs(\%options);
    push @attrs, [domain => _scalar_option($options{domain}, 'domain')]
        if defined $options{domain} && "$options{domain}" ne '';
    push @attrs, ['page-size' => _positive_int($options{page_size}, 'page_size')]
        if defined $options{page_size};
    if (defined $options{url_state}) {
        my $state = _scalar_option($options{url_state}, 'url_state');
        die "url_state must be shareable, private, or disabled\n"
            unless $state =~ /\A(?:shareable|private|disabled)\z/;
        push @attrs, ['url-state' => $state];
    }
    if (defined $options{initial_state}) {
        my $json = ref($options{initial_state})
            ? JSON::PP->new->canonical->encode($options{initial_state})
            : _scalar_option($options{initial_state}, 'initial_state');
        push @attrs, ['initial-state' => $json];
    }
    if (ref($options{header_links}) eq 'ARRAY' && @{$options{header_links}}) {
        my $links = Selecto::Components::Config::header_link_list($options{header_links}, 'header_links');
        push @attrs, ['header-links' => JSON::PP->new->canonical->encode($links)] if @$links;
    }
    if (defined($options{api_console_url}) && "$options{api_console_url}" ne '') {
        my $url = _element_url($options{api_console_url}, 'api_console_url');
        push @attrs, ['api-console-url' => $url];
    }
    return _render_element('selecto-explorer', \@attrs);
}

sub dashboard_tag ($class_or_self, %options) {
    my $domain = _scalar_option($options{domain}, 'domain');
    die "domain is required for dashboard_tag\n" unless length $domain;
    my @attrs = (_common_element_attrs(\%options), [domain => $domain]);
    if (defined $options{saved_view_ids}) {
        my $ids = ref($options{saved_view_ids}) eq 'ARRAY'
            ? join(',', map { _scalar_option($_, 'saved_view_ids') } @{$options{saved_view_ids}})
            : _scalar_option($options{saved_view_ids}, 'saved_view_ids');
        push @attrs, ['saved-view-ids' => $ids] if length $ids;
    }
    push @attrs, ['row-limit' => _positive_int($options{row_limit}, 'row_limit')]
        if defined $options{row_limit};
    push @attrs, ['graph-limit' => _positive_int($options{graph_limit}, 'graph_limit')]
        if defined $options{graph_limit};
    return _render_element('selecto-dashboard', \@attrs);
}

sub canned_page_tag ($class_or_self, %options) {
    my $page_id = _scalar_option($options{page_id}, 'page_id');
    die "page_id is required for canned_page_tag\n" unless length $page_id;
    my @attrs = (_common_element_attrs(\%options), ['page-id' => $page_id]);
    return _render_element('selecto-canned-page', \@attrs);
}

sub elements_page ($class_or_self, %options) {
    my $config     = delete $options{config};
    my $controller = delete $options{controller};
    my $domain_obj = delete $options{domain_object};
    my $native_url = delete $options{native_url};

    if (defined $config) {
        die "config must be a Selecto::Components::Config\n"
            unless blessed($config) && $config->isa('Selecto::Components::Config');
        my $req = $config->{_request_config} ? $config : $config->for_request($controller);
        $options{domain}  //= $req->id;
        $options{heading} //= $req->title;
        $options{title}   //= $req->title;
        $options{page_size} //= $req->default_limit;
        if (!defined($options{csrf_token}) && $controller && blessed($controller) && $controller->can('helpers')) {
            my $tok = eval { $controller->csrf_token };
            $options{csrf_token} = $tok if defined($tok) && !ref($tok) && length($tok);
        }
        if (!defined($options{theme})) {
            my $resolved_theme = $req->_resolved_theme;
            $options{theme} = $resolved_theme if ref($resolved_theme) eq 'HASH' && keys %$resolved_theme;
        }
        if (!defined($options{page_shell})) {
            my $resolved_shell = $req->page_shell;
            $options{page_shell} = $resolved_shell if ref($resolved_shell) eq 'HASH' && keys %$resolved_shell;
        }
        if (!defined($options{header_links})) {
            my $links = $req->header_links;
            $options{header_links} = $links if ref($links) eq 'ARRAY' && @$links;
        }
        if (!defined($options{api_console_url})) {
            my $console = $req->api_console_url;
            $options{api_console_url} = $console if defined($console) && length($console);
        }
        if (!defined($native_url) && $controller && $controller->can('req')
            && Selecto::Components::Spa::UrlState->has_native_params($controller->req->url->query)) {
            $native_url = $controller->req->url->query;
        }
        if (defined($native_url) && !defined($options{initial_state})) {
            my $dom = $domain_obj;
            if (!$dom && $controller) {
                $dom = $req->engine($controller)->domain;
            }
            if ($dom) {
                $options{initial_state} = Selecto::Components::Spa::UrlState->native_to_spa(
                    $req, $dom, $native_url,
                    domain_id  => $options{domain},
                    controller => $controller,
                );
            }
        }
    }

    my $element = defined $options{element}
        ? _scalar_option($options{element}, 'element')
        : 'explorer';
    my %tag_methods = (
        explorer      => 'explorer_tag',
        dashboard     => 'dashboard_tag',
        'canned-page' => 'canned_page_tag',
        canned_page   => 'canned_page_tag',
    );
    my $method = $tag_methods{$element}
        or die "element must be explorer, dashboard, or canned-page\n";
    my $title = defined $options{title}
        ? _scalar_option($options{title}, 'title')
        : ($options{heading} // 'Selecto');
    my $shell = _elements_page_shell($options{page_shell});
    my $csrf_meta = defined($options{csrf_token}) && "$options{csrf_token}" ne ''
        ? '<meta name="csrf-token" content="' . html_escape(_scalar_option($options{csrf_token}, 'csrf_token')) . '">'
        : '';
    my $script = $class_or_self->elements_script_tag(
        (defined $options{prefix} ? (prefix => $options{prefix}) : ()),
        (defined $options{nonce}  ? (nonce  => $options{nonce})  : ()),
    );
    my %element_opts = %options;
    delete @element_opts{qw(element title csrf_token page_shell prefix nonce)};
    my $tag = $class_or_self->$method(%element_opts);
    my $body_attr = defined($shell->{body_class}) && length($shell->{body_class})
        ? ' class="' . html_escape($shell->{body_class}) . '"'
        : '';
    my $main_open = defined($shell->{content_class}) && length($shell->{content_class})
        ? '<main class="' . html_escape($shell->{content_class}) . '">'
        : '<main>';
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">' .
        '<meta name="viewport" content="width=device-width,initial-scale=1">' .
        '<title>' . html_escape($title) . '</title>' .
        $csrf_meta .
        ($shell->{head_start_html} // '') .
        $script .
        ($shell->{head_html} // '') .
        '</head><body' . $body_attr . '>' .
        ($shell->{body_start_html} // '') .
        $main_open . $tag .
        '<noscript><p>Selecto requires JavaScript.</p></noscript>' .
        '</main></body></html>';
}

sub _render_element ($tag, $attrs) {
    my $rendered = join '', map {
        ' ' . $_->[0] . '="' . html_escape($_->[1]) . '"'
    } @$attrs;
    return "<$tag$rendered></$tag>";
}

sub _common_element_attrs ($options) {
    my @attrs;
    my $base_url = defined($options->{base_url}) ? $options->{base_url} : $options->{base_path};
    push @attrs, ['base-url' => _element_url($base_url, 'base_url')] if defined $base_url;
    if (defined $options->{mode}) {
        my $mode = _scalar_option($options->{mode}, 'mode');
        die "mode must be spa, canonical, or auto\n" unless $mode =~ /\A(?:spa|canonical|auto)\z/;
        push @attrs, [mode => $mode];
    }
    push @attrs, ['canonical-base-url' => _element_url($options->{canonical_base_url}, 'canonical_base_url')]
        if defined $options->{canonical_base_url};
    push @attrs, ['catalog-path' => _element_url($options->{catalog_path}, 'catalog_path')]
        if defined $options->{catalog_path};
    if (defined $options->{credentials}) {
        my $cred = _scalar_option($options->{credentials}, 'credentials');
        die "credentials must be same-origin, include, or omit\n"
            unless $cred =~ /\A(?:same-origin|include|omit)\z/;
        push @attrs, [credentials => $cred];
    }
    if (defined $options->{theme}) {
        if (ref($options->{theme}) eq 'HASH') {
            push @attrs, [theme => _encode_theme_json($options->{theme})];
        } else {
            my $scheme = _scalar_option($options->{theme}, 'theme');
            die "theme must be light, dark, or a hashref\n" unless $scheme =~ /\A(?:light|dark)\z/;
            push @attrs, [theme => $scheme];
        }
    }
    for my $pair ([primary => 'primary'], [secondary => 'secondary'], [on_primary => 'on-primary']) {
        next unless defined $options->{$pair->[0]};
        push @attrs, [$pair->[1] => _hex_color($options->{$pair->[0]}, $pair->[0])];
    }
    push @attrs, [heading => _scalar_option($options->{heading}, 'heading')]
        if defined $options->{heading} && "$options->{heading}" ne '';
    push @attrs, [locale => _scalar_option($options->{locale}, 'locale')]
        if defined $options->{locale} && "$options->{locale}" ne '';
    if (defined $options->{id} && "$options->{id}" ne '') {
        my $id = _scalar_option($options->{id}, 'id');
        die "id must be a valid HTML id\n" unless $id =~ /\A[A-Za-z0-9_:-]+\z/;
        push @attrs, [id => $id];
    }
    if (defined $options->{class} && "$options->{class}" ne '') {
        my $cls = _scalar_option($options->{class}, 'class');
        die "class must contain CSS class names\n"
            unless $cls =~ /\A[A-Za-z0-9_-]+(?:\s+[A-Za-z0-9_-]+)*\z/;
        push @attrs, [class => $cls];
    }
    return @attrs;
}

sub _encode_theme_json ($theme) {
    my %out;
    if (defined $theme->{scheme}) {
        my $scheme = _scalar_option($theme->{scheme}, 'theme scheme');
        die "theme scheme must be light or dark\n" unless $scheme =~ /\A(?:light|dark)\z/;
        $out{scheme} = $scheme;
    }
    for my $pair ([primary => 'primary'], [secondary => 'secondary'], [on_primary => 'onPrimary'], [onPrimary => 'onPrimary']) {
        next unless defined $theme->{$pair->[0]};
        $out{$pair->[1]} = _hex_color($theme->{$pair->[0]}, "theme $pair->[0]");
    }
    return JSON::PP->new->canonical->encode(\%out);
}

sub _hex_color ($value, $label) {
    my $color = _scalar_option($value, $label);
    die "$label must be a hexadecimal color\n" unless $color =~ /\A#[0-9A-Fa-f]{6}\z/;
    return uc $color;
}

sub _positive_int ($value, $label) {
    my $v = _scalar_option($value, $label);
    die "$label must be a positive integer\n" unless $v =~ /\A[1-9][0-9]{0,7}\z/;
    return $v;
}

sub _scalar_option ($value, $label) {
    die "$label must be a scalar string\n"
        if !defined($value) || ref($value) || "$value" =~ /[\x00-\x1f]/;
    return "$value";
}

sub _asset_prefix ($value) {
    my $path = _scalar_option($value, 'prefix');
    $path =~ s{/+\z}{};
    return '' if $path eq '';
    die "prefix must be an absolute URL path\n"
        unless $path =~ m{\A/[A-Za-z0-9._~!\$&'()*+,;=:@%/-]+\z}
            && index($path, '//') < 0
            && !grep { $_ eq '.' || $_ eq '..' } split m{/}, $path;
    return $path;
}

sub _element_url ($value, $label) {
    my $url = _scalar_option($value, $label);
    $url =~ s{/+\z}{} unless $url eq '/';
    if ($url =~ m{\Ahttps?://}) {
        my $parsed = Mojo::URL->new($url);
        die "$label must be a valid HTTP(S) URL or absolute path\n"
            unless $parsed->host && !$parsed->userinfo;
        return $url;
    }
    die "$label must be a valid HTTP(S) URL or absolute path\n"
        unless $url =~ m{\A/[A-Za-z0-9._~!\$&'()*+,;=:@%/-]*\z}
            && index($url, '//') < 0
            && !grep { $_ eq '.' || $_ eq '..' } split m{/}, $url;
    return $url;
}

sub _elements_page_shell ($value) {
    return {} unless defined $value;
    die "page_shell must be an object\n" unless ref($value) eq 'HASH';
    my %known = map { $_ => 1 } qw(
        head_start_html head_html body_start_html body_class content_class
    );
    die "unknown page_shell setting\n" if grep { !$known{$_} } keys %$value;
    my %shell;
    for my $key (qw(head_start_html head_html body_start_html)) {
        next unless defined $value->{$key};
        die "page_shell $key must be a scalar\n" if ref($value->{$key});
        $shell{$key} = "$value->{$key}";
    }
    for my $key (qw(body_class content_class)) {
        next unless defined $value->{$key};
        die "page_shell $key must contain CSS class names\n"
            if ref($value->{$key})
                || "$value->{$key}" !~ /\A[A-Za-z0-9_-]+(?:\s+[A-Za-z0-9_-]+)*\z/;
        $shell{$key} = "$value->{$key}";
    }
    return \%shell;
}
1;

=head1 NAME

Selecto::Components::Spa - Mojolicious bridge for the Selecto SPA protocol

=head1 SYNOPSIS

    my $service = Selecto::Components::Spa->new(secret => $random_bytes);
    my $spa = $service->api(domains => \@domains);
    $service->mount($app, $spa, context => sub { $trusted_context });

    # Serve the packaged Web Components bundle (/selecto-elements/selecto-elements.js)
    Selecto::Components::Spa->install_assets($app);

    # In a Mojolicious template or route:
    my $script = Selecto::Components::Spa->elements_script_tag;
    my $widget = Selecto::Components::Spa->explorer_tag(
        base_url => '/api/selecto',
        domain   => 'orders',
        heading  => 'Orders Explorer',
    );

=head1 DESCRIPTION

Provides native saved views, actions, lookups, canned pages and record editors,
plus the packaged Selecto Web Components bundle (C<< <selecto-explorer> >>,
C<< <selecto-dashboard> >>, and C<< <selecto-canned-page> >>) served from
C</selecto-elements/selecto-elements.js>. Hosts own authentication, trusted
actor and tenant context, and write grants. The record editor honors the Config
record_editor_handler contract, including its default_save callback and
close_dialog response.

C<secret> is a byte string of at least 32 bytes. C<token_max_age> is 60 through
86400 seconds. C<max_receipts> is a positive bounded integer. Constructors and
setters validate these settings. C<cors_origins> contains exact HTTP(S) origins,
without paths, userinfo or wildcard values; POST bodies must be JSON objects.

=head1 PACKAGED WEB COMPONENTS

This distribution ships the self-contained C<selecto-elements.js> ES module
bundle under C<public/selecto-elements/> so Mojolicious hosts can embed the
Vue-powered Explorer, Dashboard, and Canned Page Web Components with zero
Node.js or bundler tooling.

=over 4

=item C<< install_assets($app) >>

Adds the packaged C<public/> directory to C<< $app->static->paths >>
idempotently so C</selecto-elements/selecto-elements.js> is served directly by
Mojolicious, negotiating the pre-compressed C<selecto-elements.js.gz> sidecar
with C<Content-Encoding: gzip> and C<Vary: Accept-Encoding> when the client
accepts gzip (both at the root and with an explicit C<prefix>).

=item C<< elements_script_url(%options) >> / C<< elements_script_tag(%options) >>

Returns the cache-busted script URL (C</selecto-elements/selecto-elements.js?v=...>)
or C<< <script type="module" ...></script> >> tag. Supports optional C<prefix>
and CSP C<nonce>.

=item C<< explorer_tag(%options) >> / C<< dashboard_tag(%options) >> / C<< canned_page_tag(%options) >>

Returns safely HTML-escaped C<< <selecto-explorer> >>, C<< <selecto-dashboard> >>,
or C<< <selecto-canned-page> >> markup. The browser bundle automatically reads
C<< <meta name="csrf-token" content="..."> >> and forwards it as
C<X-CSRF-Token>.

=item C<< elements_page(%options) >>

Returns a complete standalone HTML5 document hosting one of the custom elements
with optional C<csrf_token>, C<title>, C<page_shell>, C<prefix>, and C<nonce>.

=back

=head1 DEPLOYMENT

Idempotency receipts are bounded, expiring and local to this service instance.
Successful transactions retain their result, and a transaction whose C<COMMIT>
got no answer retains that outcome: a repeat gets C<transaction_outcome_unknown>
again and does not run the action. Other failures release the key. This is a single-process host
contract: multi-worker deployments require a shared durable coordinator before
exposing action apply. Tokens alone do not provide cross-worker idempotency.

C<protocolFeatures> describes implemented protocol increments, as in the Go and
Elixir references. Per-domain capabilities, actions, editors and other metadata
control which operations and controls are available.

=cut
