use 5.034;
use strict;
use warnings;

use Test::More;
use Scalar::Util qw(blessed refaddr);
use lib 't/lib';
use TestSelectoComponents;
use Selecto::Components::Config ();
use Selecto::Components::Contract ();
use Selecto::Components::I18N ();
use Selecto::Components::State ();
use Selecto::Domain ();
use Selecto::Domain::Loaded ();
use Selecto::Engine ();

# Explorer reads contract metadata once per field and per label. Those reads
# must share the sealed loaded contract, not copy the whole domain each time.

sub library_base {
    my ($count, $i18n) = @_;
    my @generated = map { sprintf 'note_%03d', $_ } 1 .. $count;
    return {
        schema_version => 1,
        name => 'Library',
        source => {
            source_table => 'books', primary_key => 'id',
            fields => [qw(id title shelf_id author_id), @generated],
            columns => {
                id => {type => 'integer'},
                title => {type => 'string', label => 'Title'},
                shelf_id => {type => 'integer'},
                author_id => {type => 'integer'},
                map { ($_ => {type => 'string', label => "Note $_"}) } @generated,
            },
            associations => {},
        },
        schemas => {
            shelves => {source_table => 'shelves', primary_key => 'id',
                fields => [qw(id shelf_name)],
                columns => {id => {type => 'integer'}, shelf_name => {type => 'string'}},
                associations => {}},
            authors => {source_table => 'authors', primary_key => 'id',
                fields => [qw(id author_name)],
                columns => {id => {type => 'integer'}, author_name => {type => 'string'}},
                associations => {}},
        },
        joins => {},
        (defined($i18n) ? (extensions => {i18n => $i18n}) : ()),
    };
}

my %I18N = (namespace => 'library.books',
    terms => {'domain.title' => {default => 'Library catalogue'},
        'fields.title.label' => {default => 'Book title'}});

# An overlay adds the associations; the composed domain is a different domain.
sub library_domain {
    my ($count) = @_;
    my $base = Selecto::Domain->parse(library_base($count, \%I18N), strict => 1);
    my $overlay = {
        source => {associations => {
            shelf => {queryable => 'shelves', owner_key => 'shelf_id', related_key => 'id'},
            author => {queryable => 'authors', owner_key => 'author_id', related_key => 'id'},
        }},
        joins => {shelf => {type => 'left'}, author => {type => 'left'}},
        extensions => {i18n => {namespace => 'library.composed',
            terms => {'domain.title' => {default => 'Composed catalogue'}}}},
    };
    return ($base, scalar Selecto::Domain->compose($base, $overlay));
}

my $spec = TestSelectoComponents::config();
delete @{$spec}{qw(default_group default_row_click_action)};
sub library_config {
    my ($domain) = @_;
    return Selecto::Components::Config->new(%$spec, id => 'library', path => '/explore/library',
        engine_factory => sub {
            Selecto::Engine->new(domain => $domain, adapter => TestSelectoComponents::Adapter->new(
                dbh => bless({}, 'TestSelectoComponents::DBH')));
        },
        title => 'Library', default_fields => [qw(title)],
        measures => [{id => 'count', label => 'Book count', aggregate => 'count'}],
        localizer => sub { $_[1] });
}

# Count whole-contract copies: every public Selecto::Domain::contract call.
my $contract_calls = 0;
{
    no warnings 'redefine';
    my $contract = \&Selecto::Domain::contract;
    *Selecto::Domain::contract = sub { ++$contract_calls; goto &$contract };
}
sub copies_during {
    my ($work) = @_;
    my $before = $contract_calls;
    $work->();
    return $contract_calls - $before;
}

my %copies;
for my $count (50, 400) {
    my (undef, $domain) = library_domain($count);
    is(scalar(keys %{$domain->fields}), $count + 4, "the library has $count generated fields");
    ok($domain->associations->{shelf} && $domain->associations->{author}, 'the overlay adds its associations');
    my $catalog_copies = copies_during(sub { library_config($domain)->field_catalog($domain) });
    my $state_copies = copies_during(sub {
        Selecto::Components::State->from_input(library_config($domain), $domain, {q => 1, view => 'detail'});
    });
    my $terms_copies = copies_during(sub { Selecto::Components::I18N->terms($domain) });
    $copies{$count} = [$catalog_copies, $state_copies, $terms_copies];
}
for my $index (0 .. 2) {
    my $label = (qw(field_catalog State->from_input I18N->terms))[$index];
    is($copies{400}[$index], $copies{50}[$index],
        "$label takes the same number of whole-domain copies at 400 fields as at 50");
    is($copies{400}[$index], 0, "$label copies no whole contract");
}

# Labels still resolve, from each domain's own metadata.
my ($base, $composed) = library_domain(5);
is(Selecto::Components::I18N->term($base, 'domain.title', 'Library')->{default},
    'Library catalogue', 'the base domain reads its own i18n terms');
is(Selecto::Components::I18N->term($composed, 'domain.title', 'Library')->{default},
    'Composed catalogue', 'the overlay-composed domain reads its own i18n terms');
is(Selecto::Components::I18N->term($composed, 'domain.title', 'Library')->{key},
    'library.composed.domain.title', 'the composed domain keeps its own namespace');
is(Selecto::Components::I18N->term($base, 'domain.title', 'Library')->{key},
    'library.books.domain.title', 'the base domain keeps its namespace after composition');
my %labels = map { ($_->{path} => $_->{label}) } @{library_config($composed)->field_catalog($composed)};
is($labels{note_001}, 'Note note_001', 'catalog labels come from the source columns');
is($labels{title}, 'Book title', 'an i18n default still overrides the column label');
is($labels{'shelf.shelf_name'}, 'Shelf - Shelf Name', 'overlay associations are catalogued');

# A malformed i18n extension raises the same errors as before.
for my $case (
    [{namespace => 'Bad Namespace', terms => {}}, qr/\ASelecto i18n namespace must be a lowercase dotted identifier/],
    [{namespace => 'library.books', terms => []}, qr/\ASelecto i18n terms must be an object/],
) {
    my ($i18n, $error) = @$case;
    my $domain = Selecto::Domain->parse(library_base(2, $i18n), strict => 1);
    ok(!eval { Selecto::Components::I18N->term($domain, 'domain.title', 'Library'); 1 }, 'a malformed i18n extension refuses');
    like($@, $error, 'with the same message');
}

# The shared view is read-only; public copies stay detached and editable.
my $view = Selecto::Components::Contract::view($composed);
is(refaddr($view), refaddr(Selecto::Components::Contract::view($composed)), 'the view is shared, not copied');
ok(!eval { $view->{extensions}{i18n}{namespace} = 'changed'; 1 }, 'editing the view refuses');
ok(blessed($@) && $@->code eq 'immutable_domain', 'with immutable_domain');
my $copy = $composed->contract;
$copy->{extensions}{i18n}{namespace} = 'changed';
is(Selecto::Components::I18N->term($composed, 'domain.title', 'Library')->{key},
    'library.composed.domain.title', 'editing a public contract copy never reaches the loaded domain');
is($composed->contract->{extensions}{i18n}{namespace}, 'library.composed', 'a second public copy is unaffected');

done_testing;
