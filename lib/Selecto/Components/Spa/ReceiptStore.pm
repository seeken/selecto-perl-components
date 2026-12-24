package Selecto::Components::Spa::ReceiptStore;

use 5.034;
use strict;
use warnings;

use Mojo::Base -base, -signatures;

1;

package Selecto::Components::Spa::ReceiptStore::Memory;

use 5.034;
use strict;
use warnings;

use Mojo::Base -base, -signatures;
use Storable qw(dclone);

has max_receipts => 1000;

sub new ($class, @args) {
    my $self = $class->SUPER::new(@args);
    $self->{receipts} = {};
    return $self;
}

sub _prune ($self, $now = time) {
    my $receipts = $self->{receipts};
    for my $k (keys %$receipts) {
        delete $receipts->{$k} if ($receipts->{$k}{expires_at} // 0) <= $now;
    }
}

sub lookup ($self, $key) {
    $self->_prune;
    my $entry = $self->{receipts}{$key} or return undef;
    return dclone($entry);
}

sub reserve ($self, $key, $digest, $ttl) {
    my $now = time;
    $self->_prune($now);
    if (my $existing = $self->{receipts}{$key}) {
        return { status => 'exists', receipt => dclone($existing) };
    }
    return { status => 'capacity' } if keys(%{$self->{receipts}}) >= $self->max_receipts;
    $self->{receipts}{$key} = {
        at         => $now,
        expires_at => $now + $ttl,
        digest     => $digest,
        result     => undef,
    };
    return { status => 'reserved' };
}

sub complete ($self, $key, $digest, $result, $ttl) {
    my $now = time;
    $self->{receipts}{$key} = {
        at         => $now,
        expires_at => $now + $ttl,
        digest     => $digest,
        result     => dclone($result),
    };
    return 1;
}

sub release ($self, $key) {
    delete $self->{receipts}{$key};
    return 1;
}

1;

package Selecto::Components::Spa::ReceiptStore::Engine;

use 5.034;
use strict;
use warnings;

use Mojo::Base -base, -signatures;
use JSON::PP ();
use Scalar::Util qw(blessed);
use Storable qw(dclone);
use Selecto::Expression ();
use Selecto::Write ();

has 'engine';
has fields => sub {
    +{
        key        => 'receipt_key',
        digest     => 'digest',
        status     => 'status',
        result     => 'result_json',
        expires_at => 'expires_at',
    };
};

my $JSON = JSON::PP->new->canonical->utf8;

sub new ($class, @args) {
    my $self = $class->SUPER::new(@args);
    die "receipt_store engine must be a Selecto::Engine or coderef\n"
        unless ref($self->engine) eq 'CODE'
            || (blessed($self->engine) && $self->engine->isa('Selecto::Engine'));
    my $fields = $self->fields;
    die "receipt_store fields must be a hashref\n" unless ref($fields) eq 'HASH';
    for my $req (qw(key digest status result expires_at)) {
        die "receipt_store fields requires $req\n"
            unless defined($fields->{$req}) && !ref($fields->{$req}) && length($fields->{$req});
    }
    return $self;
}

sub _engine ($self) {
    my $eng = ref($self->engine) eq 'CODE' ? $self->engine->() : $self->engine;
    die "receipt_store engine callback must return a Selecto::Engine\n"
        unless blessed($eng) && $eng->isa('Selecto::Engine');
    return $eng;
}

sub _fetch_row ($self, $eng, $key) {
    my $f = $self->fields;
    my @cols = ($f->{key}, $f->{digest}, $f->{status}, $f->{result}, $f->{expires_at});
    my $q = $eng->query
        ->select(@cols)
        ->where(Selecto::Expression->eq($f->{key}, $key))
        ->limit(1);
    my $res = $eng->all($q);
    return undef unless @{$res->{rows}};
    my %row;
    @row{@cols} = @{$res->{rows}[0]};
    my $decoded_result = defined($row{$f->{result}}) && length($row{$f->{result}})
        ? eval { $JSON->decode($row{$f->{result}}) }
        : undef;
    return {
        key        => $row{$f->{key}},
        digest     => $row{$f->{digest}},
        status     => $row{$f->{status}},
        result     => $decoded_result,
        expires_at => 0 + ($row{$f->{expires_at}} // 0),
        row_rev    => $res->{row_revisions}[0],
    };
}

sub lookup ($self, $key) {
    my $eng = $self->_engine;
    my $row = $self->_fetch_row($eng, $key) or return undef;
    return undef if $row->{expires_at} <= time;
    return $row;
}

sub reserve ($self, $key, $digest, $ttl) {
    my $eng = $self->_engine;
    my $f   = $self->fields;
    my $now = time;

    my $existing = $self->_fetch_row($eng, $key);
    if ($existing) {
        if ($existing->{expires_at} > $now) {
            return { status => 'exists', receipt => $existing };
        }
        # Expired row: delete and re-reserve cleanly
        eval {
            $eng->execute_write(
                Selecto::Write::Command->new(
                    operation => 'delete',
                    relation  => $eng->domain->table,
                    predicate => Selecto::Expression->eq($f->{key}, $key),
                )
            );
        };
    }

    my $inserted = eval {
        $eng->execute_write(
            Selecto::Write::Command->new(
                operation   => 'insert',
                relation    => $eng->domain->table,
                assignments => {
                    $f->{key}        => $key,
                    $f->{digest}     => $digest,
                    $f->{status}     => 'pending',
                    $f->{result}     => '',
                    $f->{expires_at} => $now + $ttl,
                },
            )
        );
        1;
    };
    if (!$inserted) {
        # Unique constraint race with another worker: reload and return existing
        my $raced = $self->_fetch_row($eng, $key);
        return { status => 'exists', receipt => $raced } if $raced;
        die $@;
    }
    return { status => 'reserved' };
}

sub complete ($self, $key, $digest, $result, $ttl) {
    my $eng = $self->_engine;
    my $f   = $self->fields;
    my $now = time;
    $eng->execute_write(
        Selecto::Write::Command->new(
            operation   => 'update',
            relation    => $eng->domain->table,
            assignments => {
                $f->{digest}     => $digest,
                $f->{status}     => ($result->{status} // '') eq 'unknown' ? 'unknown' : 'applied',
                $f->{result}     => $JSON->encode($result),
                $f->{expires_at} => $now + $ttl,
            },
            predicate => Selecto::Expression->eq($f->{key}, $key),
        )
    );
    return 1;
}

sub release ($self, $key) {
    my $eng = $self->_engine;
    my $f   = $self->fields;
    $eng->execute_write(
        Selecto::Write::Command->new(
            operation => 'delete',
            relation  => $eng->domain->table,
            predicate => Selecto::Expression->eq($f->{key}, $key),
        )
    );
    return 1;
}

1;

__END__

=head1 NAME

Selecto::Components::Spa::ReceiptStore - Pluggable action idempotency receipt stores

=head1 SYNOPSIS

    # Default process-local store:
    my $mem = Selecto::Components::Spa::ReceiptStore::Memory->new(max_receipts => 1000);

    # Multi-worker shared store on a host-supplied table via Selecto::Engine (no DDL):
    my $shared = Selecto::Components::Spa::ReceiptStore::Engine->new(
        engine => sub { $receipts_engine },
        fields => {
            key        => 'receipt_key',
            digest     => 'digest',
            status     => 'status',
            result     => 'result_json',
            expires_at => 'expires_at',
        },
    );

    my $service = Selecto::Components::Spa->new(
        secret        => $shared_secret,
        receipt_store => $shared,
    );

=head1 DESCRIPTION

Provides the pluggable idempotency receipt contract (C<reserve>, C<complete>,
C<release>, C<lookup>) used by L<Selecto::Components::Spa> for bulk action
execution. C<complete> also stores the outcome of an action whose C<COMMIT> got no
answer, as C<< {status => 'unknown'} >>; the status column then holds C<unknown>
instead of C<applied>. The C<Engine> implementation operates strictly through a
host-supplied L<Selecto::Engine> and L<Selecto::Domain> and never executes DDL.

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=cut
