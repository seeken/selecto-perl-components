use 5.034;
use strict;
use warnings;
use Test::More;
use DBI;
use File::Temp qw(tempdir);
use lib 't/lib';
use TestSelectoComponents;
use Selecto::Components::ExportStream;

subtest 'finding 11: wide cells are suppressed in SQL before driver transfer in every export format' => sub {
    my $dbh=DBI->connect('dbi:SQLite:dbname=:memory:','','',{RaiseError=>1,PrintError=>0});
    $dbh->do('CREATE TABLE exports (id integer primary key, label text)');
    $dbh->do('INSERT INTO exports VALUES (1,?)',undef,'x'x1000);
    my $domain=Selecto::Domain->new(name=>'Exports',table=>'exports',rows=>'shared',fields=>{id=>'integer',label=>'string'});
    my $adapter=Selecto->adapter(sqlite=>(dbh=>$dbh));
    my $engine=Selecto::Engine->new(domain=>$domain,adapter=>$adapter);
    my $dir=tempdir(CLEANUP=>1);
    my $cfg=Selecto::Components::Config->new(id=>'exports',title=>'Exports',path=>'/exports',engine_factory=>sub {$engine},
        max_export_bytes=>128,export_lock_dir=>$dir,max_export_temp_bytes=>1_000_000);
    my $explorer=Selecto::Components::Explorer->new(config=>$cfg);
    my $request=TestSelectoComponents::Controller->new(params=>{q=>1,field=>'label'});
    for my $format (qw(csv tsv json xlsx)) {
        my $ok=eval {
            if ($format eq 'xlsx') { $explorer->xlsx_file_export($request) }
            else { my $export=$explorer->stream_export($request,$format);
                my $read=eval { while(defined($export->{next_chunk}->())) {} 1 }; my $error=$@;
                $export->{close}->(); die $error unless $read;
            }
            1;
        };
        ok !$ok,"$format refuses wide-cell export";
        like "$@",qr/transfer limit/,"$format sees a server-side sentinel instead of a wide value";
    }
    $dbh->do('UPDATE exports SET label = ?',undef,'Safe');
    my $export=$explorer->stream_export($request,'csv'); my $out='';
    while(defined(my $chunk=$export->{next_chunk}->())) {$out.=$chunk} $export->{close}->();
    like $out,qr/Safe/,'admitted export remains usable and previous refusals release resources';
};

subtest 'finding 11: driver batch and width admission precede streaming' => sub {
    my $spec=TestSelectoComponents::config();
    my $cfg=Selecto::Components::Config->new(%$spec,id=>'products',max_export_bytes=>100,
        export_lock_dir=>tempdir(CLEANUP=>1));
    my $engine=$cfg->engine(undef); my ($guard,$fetch,$transfers);
    no warnings 'redefine';
    my $bounded=\&TestSelectoComponents::Adapter::bounded_result_statement;
    my $stream=\&TestSelectoComponents::Adapter::stream_query;
    local *TestSelectoComponents::Adapter::bounded_result_statement=sub {
        my ($self,$stmt,%opts)=@_; $guard=\%opts; $bounded->(@_);
    };
    local *TestSelectoComponents::Adapter::stream_query=sub {
        my ($self,$stmt,%opts)=@_; $fetch=$opts{fetch_size};$transfers++;
        ok $stmt->{_test_bounded},'guarded statement reaches driver'; $stream->(@_);
    };
    my $export=Selecto::Components::ExportStream->new($engine,$engine->query->select('id','product_name'),$cfg);
    is $guard->{max_cell_bytes},50,'per-cell bound accounts for selected width before transfer';
    is $fetch,1,'batch size accounts for bounded row width before driver buffering';
    $export->close;
    {
        local $engine->adapter->{db_context} = 'required';
        ok !eval {Selecto::Components::ExportStream->new($engine,$engine->query->select('id'),$cfg);1},'required database context is not bypassed by guarded adapter transfer';
        like "$@",qr/database context is required/,'missing database context refusal is explicit';
        is $transfers,1,'context refusal occurs before streaming';
    }
    {
        local *TestSelectoComponents::Adapter::bounded_stream_supported=sub {0};
        ok !eval {Selecto::Components::ExportStream->new($engine,$engine->query->select('id'),$cfg);1},'uncertified adapter refused';
        is $transfers,1,'no fallback transfer after capability refusal';
    }
};
done_testing;
