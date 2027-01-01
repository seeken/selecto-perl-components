use 5.034;
use strict;
use warnings;
use utf8;
use Test::More;
use Test::Mojo;
use DBI ();
use Mojo::URL ();
use Mojolicious;
use Time::Local qw(timegm);
use Selecto;
use Selecto::Components;

my $table = 'selecto_components_epoch_buckets_' . $$;

my %connect = (
    sqlite => sub {
        return undef unless eval { require DBD::SQLite; 1 };
        return DBI->connect('dbi:SQLite:dbname=:memory:', undef, undef, {RaiseError => 1, PrintError => 0, AutoCommit => 1});
    },
    postgresql => sub {
        my $url = $ENV{SELECTO_PERL_TEST_POSTGRES_URL};
        return undef unless defined($url) && length($url) && eval { require DBD::Pg; 1 };
        my $parsed = Mojo::URL->new($url);
        return DBI->connect(
            'dbi:Pg:dbname=' . substr($parsed->path, 1) . ';host=' . ($parsed->host // 'localhost')
                . ';port=' . ($parsed->port // 5432),
            $parsed->username, $parsed->password,
            {RaiseError => 1, PrintError => 0, AutoCommit => 1},
        );
    },
);

my @cleanup;
END { eval { $_->do("DROP TABLE IF EXISTS $table") } for @cleanup }

sub text_of {
    my $text = $_[0]->all_text;
    $text =~ s/\s+/ /g;
    $text =~ s/\A | \z//g;
    return $text;
}

sub utc_to_epoch {
    my ($iso) = @_;
    my ($y, $m, $d, $H, $M, $S) = $iso =~ /\A(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})Z\z/
        or die "bad iso: $iso";
    return timegm($S, $M, $H, $d, $m - 1, $y);
}

# Use dates relative to UTC today so Explorer's default read clock puts every
# row in deterministic buckets on both SQLite and PostgreSQL.
my @gm = gmtime(time);
my ($cy, $cm, $cd) = ($gm[5] + 1900, $gm[4] + 1, $gm[3]);
my $today_mid = timegm(0, 0, 12, $cd, $cm - 1, $cy);
sub iso_from_epoch {
    my @t = gmtime($_[0]);
    return sprintf('%04d-%02d-%02dT%02d:%02d:%02dZ', $t[5] + 1900, $t[4] + 1, $t[3], $t[2], $t[1], $t[0]);
}
sub day_epoch { return $today_mid - ($_[0] * 86400); }
sub month_mid_epoch {
    my ($ago) = @_;
    my $idx = $cy * 12 + ($cm - 1) - $ago;
    return timegm(0, 0, 12, 15, $idx % 12, int($idx / 12));
}

my @seed_instants = (
    [1, 'MI', day_epoch(0),          10],  # today / 0 days / 0 months
    [2, 'MI', day_epoch(1),          20],  # yesterday / 1 day
    [3, 'OH', month_mid_epoch(1),    30],  # 1 month ago
    [4, 'OH', month_mid_epoch(2),    40],  # 2 months ago
    [5, 'MI', month_mid_epoch(5),    50],  # 5 months ago
    [6, 'OH', month_mid_epoch(18),   60],  # 18 months ago (outside 0..3 / 0..90d)
    [7, 'MI', undef,                 70],  # NULL
);

# On the first day of a month, yesterday was one month ago too.
my @months_1_to_3 = (($cd == 1 ? 2 : ()), 3, 4);

for my $backend (qw(sqlite postgresql)) {
    my $dbh = $connect{$backend}->() or next;
    subtest $backend => sub {
        if ($backend eq 'postgresql') {
            $dbh->do(q{SET TIME ZONE 'UTC'});
            $dbh->do("CREATE TABLE $table (id integer primary key, origin varchar(4), placed_at bigint, shipped_at timestamptz, due_on date, amount integer)");
            push @cleanup, $dbh;
        } else {
            $dbh->do("CREATE TABLE $table (id integer primary key, origin varchar(4), placed_at integer, shipped_at text, due_on text, amount integer)");
        }
        for my $r (@seed_instants) {
            my ($id, $origin, $ep, $amt) = @$r;
            my $iso  = defined($ep) ? iso_from_epoch($ep) : undef;
            my $date = defined($iso) ? substr($iso, 0, 10) : undef;
            $dbh->do("INSERT INTO $table VALUES (?, ?, ?, ?, ?, ?)", undef, $id, $origin, $ep, $iso, $date, $amt);
        }

        my $domain = Selecto::Domain->new(
            name   => 'Orders',
            table  => $table,
            rows   => 'shared',
            fields => {
                id         => 'integer',
                origin     => 'string',
                placed_at  => 'epoch_datetime',
                shipped_at => 'utc_datetime',
                due_on     => 'date',
                amount     => 'integer',
            },
        );
        my $adapter = Selecto->adapter($backend => (dbh => $dbh));
        my $app = Mojolicious->new;
        $app->secrets(['epoch-buckets-test']);
        $app->log->level('fatal');
        $app->plugin('Selecto::Components' => {
            websocket_mode => 'public',
            explorers      => {
                orders => {
                    path           => '/orders',
                    title          => 'Orders',
                    default_fields => [qw(id origin placed_at shipped_at)],
                    engine_factory => sub { Selecto::Engine->new(domain => $domain, adapter => $adapter) },
                    measures       => [
                        {id => 'orders', label => 'Count', aggregate => 'count'},
                        {id => 'amount', label => 'Amount', aggregate => 'sum', field => 'amount'},
                    ],
                },
            },
        });
        my $t = Test::Mojo->new($app);
        my @base = (q => 1, view => 'aggregate', field => 'id', group_alias => '', measure => 'orders', limit => 25, page => 1);

        my @cases = (
            [month_buckets  => '0, 1-3, 4+'],
            [year_buckets   => ($cy - 1) . ', ' . $cy],
            [age_buckets    => '0-7, 8-45, 46-200'],
            [custom_buckets => 'today, yesterday, 2-60'],
        );

        for my $case (@cases) {
            my ($format, $ranges) = @$case;
            $t->get_ok('/orders' => form => {@base, group => 'placed_at', group_format => $format, group_bucket_ranges => $ranges})
                ->status_is(200);
            my $epoch_rows = [map { join '|', map { text_of($_) } @{$_->children} } @{$t->tx->res->dom->find('.sc-results tbody tr')}];

            $t->get_ok('/orders' => form => {@base, group => 'shipped_at', group_format => $format, group_bucket_ranges => $ranges})
                ->status_is(200);
            my $utc_rows = [map { join '|', map { text_of($_) } @{$_->children} } @{$t->tx->res->dom->find('.sc-results tbody tr')}];

            ok scalar(@$epoch_rows) >= 2, "$backend $format: epoch_datetime returned grouped rows";
            is_deeply $epoch_rows, $utc_rows, "$backend $format: epoch_datetime matches utc_datetime labels, counts, and order";
        }

        # Pivot grid order + drilldown for epoch_datetime month_buckets
        $t->get_ok('/orders' => form => {
            @base,
            group               => [qw(origin placed_at)],
            group_alias         => ['', ''],
            group_format        => ['', 'month_buckets'],
            group_bucket_ranges => ['', '6-4, 3-1, 0'],
            pivot_column        => 'placed_at',
        })->status_is(200);
        my $ep_dom = $t->tx->res->dom;
        my $ep_headers = [map { text_of($_) } @{$ep_dom->find('.sc-pivot-table thead tr:nth-child(2) > th')}];
        my $ep_grid    = [map { join '|', map { text_of($_) } @{$_->children} } @{$ep_dom->find('.sc-pivot-table tbody tr')}];

        $t->get_ok('/orders' => form => {
            @base,
            group               => [qw(origin shipped_at)],
            group_alias         => ['', ''],
            group_format        => ['', 'month_buckets'],
            group_bucket_ranges => ['', '6-4, 3-1, 0'],
            pivot_column        => 'shipped_at',
        })->status_is(200);
        my $utc_dom = $t->tx->res->dom;
        my $utc_headers = [map { text_of($_) } @{$utc_dom->find('.sc-pivot-table thead tr:nth-child(2) > th')}];
        my $utc_grid    = [map { join '|', map { text_of($_) } @{$_->children} } @{$utc_dom->find('.sc-pivot-table tbody tr')}];

        is_deeply $ep_headers, $utc_headers, "$backend pivot grid: bucket header order matches utc_datetime";
        is_deeply $ep_grid,    $utc_grid,    "$backend pivot grid: bucket cells match utc_datetime";

        # Drill down from a bucket column in the epoch_datetime pivot grid
        my %drill;
        push @{$drill{$_->attr('name')}}, $_->attr('value')
            for @{$ep_dom->find('form.sc-pivot-drill-form input[type="hidden"]')};
        my $middle_label = $ep_headers->[1];
        $t->get_ok('/orders' => form => {%drill, grid_axis => qq({"axis":1,"value":"$middle_label"})})->status_is(200);
        my @drilled = sort { $a <=> $b } map { text_of($_) } @{$t->tx->res->dom->find('.sc-results tbody tr td:first-child')};
        ok scalar(@drilled) >= 2, "$backend pivot drilldown on epoch_datetime bucket returns matching orders";
        is_deeply \@drilled, \@months_1_to_3, "$backend pivot drilldown returns exact orders in 3-1 months bucket";

        # Also verify aggregate row drilldown form works for epoch_datetime
        $t->get_ok('/orders' => form => {@base, group => 'placed_at', group_format => 'month_buckets', group_bucket_ranges => '6-4, 3-1, 0'})
            ->status_is(200);
        my @drill_forms = @{$t->tx->res->dom->find('form.sc-drilldown-form')};
        ok scalar(@drill_forms) >= 2, "$backend aggregate bucket rows have drilldown forms";
        my %row_drill;
        push @{$row_drill{$_->attr('name')}}, $_->attr('value')
            for @{$drill_forms[1]->find('input[type="hidden"]')};
        $t->get_ok('/orders' => form => \%row_drill)->status_is(200);
        my @row_drilled = sort { $a <=> $b } map { text_of($_) } @{$t->tx->res->dom->find('.sc-results tbody tr td:first-child')};
        is_deeply \@row_drilled, \@months_1_to_3, "$backend aggregate row drilldown returns exact orders";
    };
}

done_testing;
