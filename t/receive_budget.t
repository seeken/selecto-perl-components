use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use lib 't/lib';
use TestSelectoComponents;
use Selecto::Limits;

subtest 'finding 12: receive admission bounds fixed-length and chunked bodies before form parsing' => sub {
    my $app = Mojolicious->new; $app->secrets(['receive-budget-synthetic']);
    my $spec = TestSelectoComponents::config();
    $spec->{limits}=Selecto::Limits->new(max_state_bytes=>32,max_generated_parameters=>3);
    my $factories=0; my $factory=$spec->{engine_factory};
    $spec->{engine_factory}=sub {$factories++;$factory->(@_)};
    $app->plugin('Selecto::Components'=>{explorers=>{products=>$spec}});
    for my $path ('/explore/products','/explore/products/actions/edit_one_product','/explore%2Fproducts') {
        for my $chunked (0,1) {
            my $tx=$app->build_tx; my $req=$tx->req;
            my $headers="POST $path HTTP/1.1\r\nHost: synthetic.test\r\nContent-Type: application/x-www-form-urlencoded\r\n";
            $headers.=$chunked ? "Transfer-Encoding: chunked\r\n\r\n" : "Content-Length: 33\r\n\r\n";
            $req->parse($headers);
            for my $chunk ('x='.('a'x14), 'b'x16, 'c') {
                $req->parse($chunked ? sprintf('%x',length($chunk))."\r\n$chunk\r\n" : $chunk);
            }
            $req->parse("0\r\n\r\n") if $chunked;
            is $req->{selecto_receive_error},413,"$path rejects excess bytes with ".($chunked?'chunked':'fixed-length').' framing';
            ok $req->content->asset->size <= 32,'oversized chunk never reaches the body asset';
            ok !exists($req->{body_params}),'no form parser cache created';
        }
    }
    my $tx=$app->build_tx; my $req=$tx->req;
    $req->parse("POST /explore/products HTTP/1.1\r\nHost: synthetic.test\r\nContent-Type: application/x-www-form-urlencoded\r\nTransfer-Encoding: chunked\r\n\r\n");
    for my $part ('a=1','&a=2','&a=3','&a=4') { $req->parse(sprintf('%x',length($part))."\r\n$part\r\n"); }
    is $req->{selecto_receive_error},413,'repeated parameter occurrences are counted across chunks';
    is $req->content->asset->slurp,'a=1&a=2&a=3','over-budget occurrence refused before buffering or parsing';
    is $factories,0,'receive refusal precedes engine factories';
    my $t=Test::Mojo->new($app);
    $t->post_ok('/explore/products'=>{'Content-Type'=>'application/x-www-form-urlencoded'}=>'a='.('x'x31))->status_is(413);
    is $factories,0,'ordinary HTTP refusal also precedes route processing';
    $t->post_ok('/explore/products'=>{'Content-Type'=>'text/plain'}=>'not a form')->status_is(415);
};

subtest 'finding 12: canned POSTs share early byte and occurrence admission' => sub {
    my $domain=TestSelectoComponents::private_domain(); my $calls=0;
    my $engine=Selecto::Engine->new(domain=>$domain,adapter=>TestSelectoComponents::Adapter->new(dbh=>bless({},'TestSelectoComponents::DBH')));
    my $app=Mojolicious->new; $app->secrets(['canned-receive-synthetic']);
    $app->plugin('Selecto::Components'=>{websocket_enabled=>0,pages=>{private=>{
        domain=>$domain,path=>'/private',engine_factory=>sub {$calls++;$engine},
        limits=>Selecto::Limits->new(max_state_bytes=>32,max_generated_parameters=>3),
        dataset=>{query=>$engine->query,entity_key=>['id']},
        views=>[{id=>'list',kind=>'detail',query=>$engine->query->select('id','product_name')}],
    }}});
    my $t=Test::Mojo->new($app);
    $t->post_ok('/private'=>{'Content-Type'=>'application/x-www-form-urlencoded'}=>'a=1&a=2&a=3&a=4')->status_is(413);
    $t->post_ok('/private'=>{'Content-Type'=>'application/x-www-form-urlencoded'}=>'x='.('a'x31))->status_is(413);
    is $calls,0,'private canned receive rejection runs before its engine factory';
};
subtest 'multipart counts raw bytes and parts before parsing across arbitrary chunks' => sub {
    my $app = Mojolicious->new; $app->secrets(['multipart-budget-synthetic']);
    my $spec = TestSelectoComponents::config();
    $spec->{limits} = Selecto::Limits->new(max_state_bytes => 1024, max_generated_parameters => 3);
    $app->plugin('Selecto::Components' => {explorers => {products => $spec}});
    for my $chunked (0, 1) {
        my $body = join('', map { "--test\r\nContent-Disposition: form-data; name=\"a\"\r\n\r\n$_\r\n" } 1..4) . "--test--\r\n";
        my $req = $app->build_tx->req;
        my $framing = $chunked ? "Transfer-Encoding: chunked" : 'Content-Length: ' . length($body);
        $req->parse("POST /explore/products HTTP/1.1\r\nHost: synthetic.test\r\nContent-Type: multipart/form-data; boundary=test\r\n$framing\r\n\r\n");
        # Every delimiter and header is split, including its CRLF.
        for my $byte (split //, $body) { $req->parse($chunked ? "1\r\n$byte\r\n" : $byte); }
        $req->parse("0\r\n\r\n") if $chunked;
        is $req->{selecto_receive_error}, 413, 'four repeated multipart fields exceed three occurrences';
        cmp_ok scalar(@{$req->content->parts}), '<=', 3, 'over-budget part was not allocated';
    }
    my $invalid = $app->build_tx->req;
    $invalid->parse("POST /explore/products HTTP/1.1\r\nHost: synthetic.test\r\nContent-Type: multipart/form-data\r\nContent-Length: 2000\r\n\r\n");
    $invalid->parse('x' x 2000);
    ok $invalid->{selecto_receive_error}, 'missing boundary is refused';
    is $invalid->content->asset->size, 0, 'already rejected multipart does not buffer any body bytes';
    my $t = Test::Mojo->new($app);
    $t->post_ok('/explore/products' => {'Content-Type' => 'multipart/form-data'} => form => {a => 'x' x 1024})->status_is(413);
    $t->post_ok('/explore/products?a=1&a=2&a=3' => {'Content-Type' => 'multipart/form-data'} => form => {a => 4})->status_is(413);
    $t->post_ok('/explore/products' => {'Content-Type' => 'multipart/form-data'} => form => {file => {content => 'fixture', filename => 'synthetic.txt'}})->status_is(415);
    $t->post_ok('/explore/products' => {'Content-Type' => 'multipart/form-data'} => form => {nested => {content => 'fixture', 'Content-Type' => 'multipart/mixed; boundary=inner'}})->status_is(415);
};
subtest 'multipart filename parameters are refused using the disposition grammar' => sub {
    my $app = Mojolicious->new; $app->secrets(['filename-parameter-synthetic']);
    my $spec = TestSelectoComponents::config();
    my $factories = 0; my $factory = $spec->{engine_factory};
    $spec->{engine_factory} = sub { $factories++; $factory->(@_) };
    $app->plugin('Selecto::Components' => {explorers => {products => $spec}});
    my $t = Test::Mojo->new($app);
    my @parameters = (
        '; filename="x.txt"', ' filename="x.txt"',
        '; filename=x.txt', ' filename=x.txt',
        '; FILENAME = "x.txt"', ' FILENAME = x.txt',
        '; filename=""', ' filename=""',
        "; filename*=UTF-8''x.txt", " filename*=UTF-8''x.txt",
        '; filename*="x.txt"', ' filename*="x.txt"',
        '; note="semicolon; filename=inside" filename="real.txt"',
    );
    for my $parameter (@parameters) {
        my $body = "--test\r\nContent-Disposition: form-data; name=\"selected_id\"$parameter\r\n\r\nfile bytes\r\n--test--\r\n";
        $t->post_ok('/explore/products' => {'Content-Type' => 'multipart/form-data; boundary=test'} => $body)
            ->status_is(415, "file parameter $parameter refused before routing");
        # Also split the header, parameter name and value across chunk boundaries.
        my $req = $app->build_tx->req;
        $req->parse("POST /explore/products HTTP/1.1\r\nHost: synthetic.test\r\nContent-Type: multipart/form-data; boundary=test\r\nTransfer-Encoding: chunked\r\n\r\n");
        for my $byte (split //, $body) { $req->parse("1\r\n$byte\r\n"); }
        $req->parse("0\r\n\r\n");
        is $req->{selecto_receive_error}, 415, 'chunked filename parameter refused';
    }
    # The upload classifier recognizes a raw filename inside this malformed
    # quoted value, even though the header parameter parser does not.
    my $malformed = '--test' . "\r\n" .
        'Content-Disposition: form-data; name="selected_id"; note="prefix filename="x.txt""' .
        "\r\n\r\nfile bytes\r\n--test--\r\n";
    $t->post_ok('/explore/products' => {'Content-Type' => 'multipart/form-data; boundary=test'} => $malformed)
        ->status_is(415, 'framework-classified upload with malformed parameters is also refused');
    is $factories, 0, 'no file spelling reaches the engine factory';
    for my $disposition ('form-data; name="filename=ordinary-field"',
            'form-data; name="a"; note="filename=x.txt; filename*=ordinary-value"') {
        my $body = "--test\r\nContent-Disposition: $disposition\r\n\r\nordinary field\r\n--test--\r\n";
        my $req = $app->build_tx->req;
        $req->parse("POST /explore/products HTTP/1.1\r\nHost: synthetic.test\r\nContent-Type: multipart/form-data; boundary=test\r\nContent-Length: " . length($body) . "\r\n\r\n$body");
        ok !$req->{selecto_receive_error}, 'filename text inside a quoted value is not a parameter';
        is scalar(@{$req->uploads}), 0, 'ordinary field is not an upload';
    }
};
done_testing;
