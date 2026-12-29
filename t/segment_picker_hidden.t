use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use DBI      ();
use JSON::PP ();
use Mojolicious;
use Selecto;
use Selecto::Components;
use Selecto::Components::Spa::Descriptor;

my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', undef, undef, {RaiseError => 1, PrintError => 0, AutoCommit => 1});
$dbh->do('CREATE TABLE orders (id INTEGER PRIMARY KEY, status TEXT, late INTEGER, option_1 TEXT, option_2 TEXT, option_3 TEXT)');
$dbh->do(q{INSERT INTO orders VALUES (1, 'open', 0, 'A', 'B', NULL), (2, 'open', 1, 'A', 'B', 'C'), (3, 'closed', 0, NULL, 'B', NULL)});

my $domain = Selecto::Domain->parse({
    schema_version => 3,
    name           => 'Orders',
    source         => {
        source_table => 'orders',
        rows         => 'shared',
        primary_key  => 'id',
        columns      => {
            id       => { type => 'integer' },
            status   => { type => 'string' },
            late     => { type => 'boolean' },
            option_1 => { type => 'string' },
            option_2 => { type => 'string' },
            option_3 => { type => 'string' },
        },
    },
    query_library => {
        segments => {
            open => {
                label   => 'Open orders',
                filters => [['eq', 'status', 'open']],
            },
            late => {
                label   => 'Late orders',
                filters => [['eq', 'late', JSON::PP::true]],
            },
            option_1_unset => {
                label         => 'Option 1 unassigned',
                filters       => [['is_null', 'option_1']],
                picker_hidden => JSON::PP::true,
            },
            option_2_unset => {
                label         => 'Option 2 unassigned',
                filters       => [['is_null', 'option_2']],
                picker_hidden => JSON::PP::true,
            },
            option_3_unset => {
                label         => 'Option 3 unassigned',
                filters       => [['is_null', 'option_3']],
                picker_hidden => JSON::PP::true,
            },
        },
        segment_picker_groups => {
            hidden_only_group => {
                label   => 'Hidden options',
                choices => [
                    { segment => 'option_1_unset', label => 'Opt 1 unset' },
                    { segment => 'option_2_unset', label => 'Opt 2 unset' },
                ],
            },
        },
        projections => {
            basic => { fields => ['id', 'status'] },
        },
        views => {
            missing_opt3 => {
                label         => 'Missing Option 3',
                segments      => ['option_3_unset'],
                projection    => 'basic',
                picker_hidden => JSON::PP::true,
            },
        },
    },
});

my $adapter = Selecto->adapter(sqlite => (dbh => $dbh));
my $app = Mojolicious->new;
$app->secrets(['picker-hidden-segments-test']);
$app->log->level('fatal');
$app->plugin('Selecto::Components' => {
    websocket_mode => 'public',
    explorers      => {
        orders => {
            path           => '/orders',
            title          => 'Orders',
            default_fields => [qw(id status)],
            engine_factory => sub { Selecto::Engine->new(domain => $domain, adapter => $adapter) },
        },
    },
});

my $t = Test::Mojo->new($app);

# 1. Default picker offers only open and late; hidden segments and hidden-only picker group are omitted
$t->get_ok('/orders')->status_is(200);
my @offered = sort map { $_->attr('value') } @{$t->tx->res->dom->find('input[name="query_library_segment"]')};
is_deeply \@offered, ['late', 'open'], 'segment picker offers open and late only';
is $t->tx->res->dom->find('input[name="query_library_segment_choice_hidden_only_group"]')->size, 0,
    'segment picker group whose choices are all picker_hidden is omitted';

# 2. URL naming option_3_unset applies it and shows it checked with its label so user can remove it
$t->get_ok('/orders' => form => {
    q => 1, view => 'detail', field => [qw(id status)],
    query_library_segment => 'option_3_unset',
})->status_is(200);
my $dom = $t->tx->res->dom;
my @ids = sort map {
    my $txt = $_->all_text; $txt =~ s/\s+//g; $txt
} @{$dom->find('.sc-results tbody tr td:first-child')};
is_deeply \@ids, ['1', '3'], 'URL naming picker_hidden segment option_3_unset applies it';
my $checked = $dom->at('input[name="query_library_segment"][value="option_3_unset"][checked]');
ok $checked, 'applied picker_hidden segment appears checked in controls so user can remove it';
like $checked->parent->all_text, qr/Option 3 unassigned/, 'applied picker_hidden segment shows its label';
ok !$dom->at('input[name="query_library_segment"][value="option_1_unset"]'),
    'unapplied picker_hidden segments remain hidden';

# 3. View referencing option_3_unset still applies it cleanly
$t->get_ok('/orders' => form => {
    q => 1, view => 'detail', field => [qw(id status)],
    query_library_view => 'missing_opt3',
})->status_is(200);
my @view_ids = sort map {
    my $txt = $_->all_text; $txt =~ s/\s+//g; $txt
} @{$t->tx->res->dom->find('.sc-results tbody tr td:first-child')};
is_deeply \@view_ids, ['1', '3'], 'named view referencing picker_hidden segment applies it';

# 4. SPA descriptor marks pickerHidden and omits hidden-only picker groups
my $cfg = Selecto::Components::Config->new(
    id             => 'orders',
    path           => '/orders',
    title          => 'Orders',
    default_fields => [qw(id status)],
    engine_factory => sub { Selecto::Engine->new(domain => $domain, adapter => $adapter) },
);
my $desc = Selecto::Components::Spa::Descriptor->build($cfg, $domain, 'orders');
my %seg_by_id = map { $_->{id} => $_ } @{$desc->{queryLibrary}{segments}};
ok !$seg_by_id{open}{pickerHidden},          'SPA descriptor: open is not pickerHidden';
ok $seg_by_id{option_3_unset}{pickerHidden}, 'SPA descriptor: option_3_unset has pickerHidden=true';
is scalar(@{$desc->{queryLibrary}{pickerGroups} // []}), 0,
    'SPA descriptor omits picker groups whose choices are all picker_hidden';

done_testing;
