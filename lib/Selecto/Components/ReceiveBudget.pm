package Selecto::Components::ReceiveBudget;
use Mojo::Base -base, -signatures;
use Mojo::Util qw(split_header);
use Scalar::Util qw(weaken);

# Install at transaction construction, before body parsing or route callbacks.
# Each body chunk is counted before it is handed to the asset/parser.
sub install ($class, $app, $paths) {
    $app->hook(after_build_tx => sub ($tx, $app) {
        my $req = $tx->req;
        my $content = $req->content;
        my $weak = $req; weaken($weak);
        $content->on(body => sub ($body) {
            return unless $weak && $weak->method eq 'POST';
            my $path = $weak->url->path->to_route;
            my @policies = map { $paths->{$_} }
                grep { $path eq $_ || ($paths->{$_}{explorer} && $path =~
                    m{\A\Q$_\E/(?:column-values|controls|saved-queries(?:/delete)?|actions/[^/]+|records/[^/]+/edit)\z}) } keys %$paths;
            return unless @policies;
            my ($bytes, $occurrences) = (131072, undef);
            for my $policy (@policies) {
                my $limits = $policy->{limits};
                my $cap = $limits->get('max_generated_parameters');
                $cap = 1000 if $cap > 1000;
                $cap += $policy->{max_action_rows} if $path =~ m{/actions/[^/]+\z};
                $bytes = $limits->get('max_state_bytes')
                    if !defined($bytes) || $limits->get('max_state_bytes') < $bytes;
                $occurrences = $cap if !defined($occurrences) || $cap < $occurrences;
            }
            my $type = lc($weak->headers->content_type // '');
            my $form = $type =~ m{\Aapplication/x-www-form-urlencoded(?:;|\z)};
            my $multipart = $type =~ m{\Amultipart/form-data(?:;|\z)};
            my $json = $type =~ m{\Aapplication/json(?:;|\z)};
            my $reject = sub ($status) {
                return unless $weak;
                $weak->{selecto_receive_error} = $status;
                $weak->error({code => $status, message => 'Selecto request receive budget exceeded'});
            };
            if (my $encoding = $weak->headers->content_encoding) {
                if (lc($encoding) ne 'identity') { $body->auto_decompress(0); $reject->(415); }
            }
            my $length = $weak->headers->content_length;
            $reject->(415) unless $form || $json || $multipart;
            # Only genuine form multipart may upgrade. Bound raw bytes and part
            # delimiters before the parser allocates or parses any of those parts.
            my $boundary = $multipart ? $body->boundary : undef;
            $reject->(415) if $multipart && (!defined($boundary) || !length($boundary) || length($boundary) > 70);
            $reject->(413) if defined($length) && $length > $bytes;
            my $query = $weak->url->query->to_string;
            my $query_count = length($query) ? 1 + ($query =~ tr/&/&/) : 0;
            $reject->(413) if length($query) > $bytes || $query_count > $occurrences;
            my ($size, $count, $started) = (length($query), $query_count, 0);
            my $upgrade = $multipart && !$weak->{selecto_receive_error};
            $weak->{selecto_receive_multipart} = 1 if $upgrade;
            $body->auto_upgrade($upgrade ? 1 : 0);
            my $tail = '';
            my $guard = sub ($content) {
                my @readers = @{$content->subscribers('read')};
                $content->unsubscribe('read');
                $content->on(read => sub ($content, $chunk) {
                    return unless $weak && !$weak->{selecto_receive_error};
                    $size += length($chunk);
                    if ($form && length($chunk)) {
                        $count++ unless $started++;
                        $count += ($chunk =~ tr/&/&/);
                    }
                    if ($multipart && defined $boundary) {
                        my $scan = $tail . $chunk;
                        # Count even delimiters in a malformed preamble: this is
                        # conservative and agrees with the multipart parser.
                        my $delimiter = "--$boundary\r\n";
                        my $offset = 0;
                        while ((my $at = index($scan, $delimiter, $offset)) >= 0) {
                            $count++; $offset = $at + length($delimiter);
                        }
                        $tail = substr($scan, $offset);
                        $tail = substr($tail, -(length($delimiter) - 1))
                            if length($tail) >= length($delimiter);
                    }
                    if ($size > $bytes || $count > $occurrences) { $reject->(413); return; }
                    $content->$_($chunk) for @readers;
                });
            };
            if ($upgrade) {
                $body->on(upgrade => sub ($single, $multi) {
                    $guard->($multi);
                    $multi->on(part => sub ($multi, $part) {
                        $part->auto_upgrade(0); # Nested multipart is never a form parameter.
                        $part->on(body => sub ($part) {
                            $reject->(415) if defined($part->headers->content_type)
                                && $part->headers->content_type =~ m{\Amultipart/}i;
                            # Use the framework's parameter parser so whitespace separators,
                            # quoted values and extended filenames follow the same
                            # header grammar as other multipart metadata.
                            for my $parameters (@{split_header($part->headers->content_disposition // '')}) {
                                for (my $i = 0; $i < @$parameters; $i += 2) {
                                    my $name = lc $parameters->[$i];
                                    $reject->(415) if $name eq 'filename' || $name eq 'filename*';
                                }
                            }
                        });
                    });
                });
            } else { $guard->($body); }
        });
    });
    $app->hook(before_routes => sub ($c) {
        # The upload classifier also accepts malformed disposition values that
        # are not parameters. Refuse anything it classified as a file, too.
        $c->req->{selecto_receive_error} = 415
            if $c->req->{selecto_receive_multipart} && !$c->req->{selecto_receive_error}
                && @{$c->req->uploads};
        if (my $status = $c->req->{selecto_receive_error}) {
            $c->res->headers->cache_control('no-store');
            $c->render(status => $status, text => 'Request exceeds the Selecto receive policy.');
        }
    });
}
1;

__END__

=head1 NAME

Selecto::Components::ReceiveBudget - early finite request-body admission

=head1 DESCRIPTION

Internal component transport implementation. See L<Selecto::Components> for
the public host configuration and resource policy.

=cut
