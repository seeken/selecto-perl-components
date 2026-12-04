package Selecto::Components::Util;

use 5.034;
use strict;
use warnings;
use Exporter 'import';
use Mojo::JSON qw(decode_json from_json);
use Mojo::Util qw(xml_escape);
use Mojo::URL ();
use Scalar::Util qw(blessed);
use Selecto::Components::ResponseBudget ();

our @EXPORT_OK = qw(decode_driver_json humanize html_escape trim local_path);

# Browser destinations must be root-relative paths, never URL authorities.
sub local_path {
    my ($value) = @_;
    $value = "$value" if blessed($value) && $value->isa('Mojo::URL');
    return undef unless defined($value) && !ref($value)
        && $value =~ m{\A/(?!/)} && $value !~ /[\x00-\x20\x7f\\]/;
    my $url = Mojo::URL->new("$value");
    return undef if $url->is_abs || defined($url->host) || defined($url->userinfo);
    return $url->to_string;
}

# Database drivers return JSON text as characters (DBD::Pg on a UTF-8
# database, DBD::SQLite with sqlite_unicode) or as UTF-8 bytes.
sub decode_driver_json {
    my ($text) = @_;
    return utf8::is_utf8($text) ? from_json($text) : decode_json($text);
}

sub html_escape {
    my ($value) = @_;
    Selecto::Components::ResponseBudget->escape($value);
    return xml_escape(defined($value) ? "$value" : '');
}

sub humanize {
    my ($value) = @_;
    my $text = defined($value) ? "$value" : '';
    $text =~ s/[._-]+/ /g;
    $text =~ s/\b([a-z])/uc($1)/eg;
    return $text;
}

sub trim {
    my ($value) = @_;
    $value = defined($value) && !ref($value) ? "$value" : '';
    $value =~ s/\A\s+|\s+\z//g;
    return $value;
}

1;

__END__

=head1 NAME

Selecto::Components::Util - Small string helpers shared by Selecto::Components modules

=head1 DESCRIPTION

This module is an internal part of L<Selecto::Components>. Its interface may
change without notice; use the plugin and its documented host modules
instead.

It exports C<decode_driver_json>, C<html_escape>, C<humanize>, C<trim> and
C<local_path> on
request. C<decode_driver_json> parses JSON text from a database driver,
whether the driver returned characters or UTF-8 bytes. C<local_path> returns
a root-relative local URL or C<undef> for an unsafe destination.

=head1 SEE ALSO

L<Selecto::Components>

=head1 AUTHOR

Chris Rohlfs <seeken@gmail.com>

=head1 COPYRIGHT AND LICENSE

This software is Copyright (c) 2026 by Chris Rohlfs.

This is free software, licensed under:

  The Artistic License 2.0 (GPL Compatible)

=cut
