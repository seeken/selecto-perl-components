package Selecto::Components::ReceiveBudget;
use Mojo::Base -base, -signatures;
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
                grep { $path eq $_ || index($path, "$_/") == 0 } keys %$paths;
            return unless @policies;
            my ($bytes, $occurrences) = (131072, 1000);
            for my $limits (@policies) {
                $bytes = $limits->get('max_state_bytes') if $limits->get('max_state_bytes') < $bytes;
                $occurrences = $limits->get('max_generated_parameters')
                    if $limits->get('max_generated_parameters') < $occurrences;
            }
            $body->auto_upgrade(0); # Component POSTs accept no multipart uploads.
            my $type = lc($weak->headers->content_type // '');
            my $form = $type =~ m{\Aapplication/x-www-form-urlencoded(?:;|\z)};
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
            $reject->(415) unless $form || $json;
            $reject->(413) if defined($length) && $length > $bytes;
            my $query = $weak->url->query->to_string;
            my $query_count = length($query) ? 1 + ($query =~ tr/&/&/) : 0;
            $reject->(413) if length($query) > $bytes || $query_count > $occurrences;
            my ($size, $count, $started) = (length($query), $query_count, 0);
            my @readers = @{$body->subscribers('read')};
            $body->unsubscribe('read');
            $body->on(read => sub ($body, $chunk) {
                return unless $weak && !$weak->{selecto_receive_error};
                $size += length($chunk);
                if ($form && length($chunk)) {
                    $count++ unless $started++;
                    $count += ($chunk =~ tr/&/&/);
                }
                if ($size > $bytes || $count > $occurrences) { $reject->(413); return; }
                $body->$_($chunk) for @readers;
            });
        });
    });
    $app->hook(before_routes => sub ($c) {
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
