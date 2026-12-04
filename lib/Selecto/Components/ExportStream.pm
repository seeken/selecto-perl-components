package Selecto::Components::ExportStream;
use Mojo::Base -base, -signatures;
use Selecto::BoundedQuery ();
use Selecto::CollectionValues ();
use Selecto::Write::Session ();
use Selecto::DBContext ();

# Guard every selected cell in SQL before the driver can buffer a batch.
# Only certified bounded adapters are admitted; never fall back to engine->stream.
sub new ($class, $engine, $query, $config) {
    # Preserve the engine streaming boundary's database role/tenant admission
    # when sending the already guarded statement directly to the adapter.
    my $adapter = $engine->adapter;
    my $context = Selecto::DBContext->validate($adapter, $adapter->{_selecto_db_context});
    my $tenant = $engine->scope->{tenant} // ($engine->{tenant_context} // {})->{tenant_id};
    Selecto::DBContext->bind_tenant($adapter, $context, $tenant);
    local $adapter->{_selecto_db_context} = $context;
    local $adapter->{_selecto_db_tenant} = $tenant;
    my $prepared = Selecto::BoundedQuery->prepare($engine, $query, limits => $config->limits,
        collection_json_budget => $config->max_export_bytes);
    my $limits = $prepared->{limits};
    my $statement = $prepared->{statement};
    my $columns = $statement->columns;
    my $width = scalar @$columns;
    die "Export has no columns\n" unless $width;
    my $batch_bytes = $limits->get('max_response_bytes');
    $batch_bytes = $config->max_export_bytes if $config->max_export_bytes < $batch_bytes;
    my $cell_bytes = $limits->get('max_result_cell_bytes');
    my $row_cell_bytes = int($batch_bytes / $width);
    $cell_bytes = $row_cell_bytes if $row_cell_bytes < $cell_bytes;
    die "Export transfer budget is too small\n" unless $cell_bytes > 0;
    # Include an allowance for each DBI scalar and the sentinel when sizing a batch.
    my $fetch = int(($batch_bytes + 128 * ($width + 1)) / (($cell_bytes + 128) * $width + 128));
    $fetch = 1 if $fetch < 1;
    $fetch = 100 if $fetch > 100;
    my $guarded = $adapter->bounded_result_statement($statement,
        max_cell_bytes => $cell_bytes, max_rows => $config->export_row_limit + 1);
    my $stream = Selecto::Write::Session->attempt($engine, sub {
        $engine->assert_domain_identity;
        $adapter->stream_query($guarded, bounded => 1, fetch_size => $fetch,
            ($adapter->supports('canonical_values') ? (canonical_values => 1) : ()));
    });
    return bless {engine => $engine, stream => $stream, columns => [@$columns],
        statement => $statement, collections => $prepared->{collections},
        admission => Selecto::BoundedQuery->result_budget($limits)}, $class;
}
sub columns ($self) { $self->{columns} }
sub next ($self) {
    return Selecto::Write::Session->attempt($self->{engine}, sub {
        my $row = $self->{stream}->next or return undef;
        die "Export transfer limit exceeded\n"
            unless ref($row) eq 'ARRAY' && @$row == @{$self->{columns}} + 1 && !pop(@$row);
        Selecto::BoundedQuery->admit_row($self->{admission}, $row, $self->{collections});
        Selecto::CollectionValues->decode_rows($self->{statement}, [$row],
            Selecto::CollectionValues->mode($self->{engine}->adapter,
                ($self->{engine}->adapter->supports('canonical_values') ? (canonical_values => 1) : ())));
        return $row;
    });
}
sub close ($self) { my $stream = delete $self->{stream}; $stream->close if $stream; }
sub DESTROY ($self) { local $@; eval { $self->close }; }
1;

__END__

=head1 NAME

Selecto::Components::ExportStream - SQL-guarded bounded export transfer

=head1 DESCRIPTION

Internal component transport implementation. See L<Selecto::Components> for
the public host configuration and resource policy.

=cut
