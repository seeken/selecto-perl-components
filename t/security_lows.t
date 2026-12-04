use 5.034;
use strict;
use warnings;
use Test::More;
use Test::Mojo;
use DBI;
use File::Temp qw(tempdir);
use lib 't/lib';
use TestSelectoComponents;
use Selecto::Components::RecordEditor;

sub csrf { my ($app) = @_; $app->routes->get('/csrf')->to(cb => sub { $_[0]->render(text => $_[0]->csrf_token) }); }

subtest 'findings 5 and 9: SQL and host target admission precede all row data callbacks' => sub {
    my $dbh = DBI->connect('dbi:SQLite:dbname=:memory:', '', '', {RaiseError=>1,PrintError=>0});
    $dbh->do('CREATE TABLE items (id integer primary key, label text, ready integer)');
    $dbh->do(q{INSERT INTO items VALUES (1,'Ready',1),(2,'Not ready',0)});
    my $domain = Selecto::Domain->parse({schema_version=>1,name=>'Items',
        source=>{source_table=>'items',primary_key=>'id',fields=>[qw(id label ready)],
            columns=>{id=>{type=>'integer'},label=>{type=>'string'},ready=>{type=>'boolean',internal=>1}},associations=>{}},
        schemas=>{},joins=>{},actions=>{review=>{label=>'Review',type=>'bulk_action',scope=>'bulk',
            selection=>{mode=>'rows',min_rows=>1,max_rows=>1,eligibility_field=>'ready'},
            inputs=>{kind=>{type=>'select',choice_source=>'kinds'}, owner=>{type=>'lookup',lookup_source=>'owners'}},
            execution=>{kind=>'host',operation=>'review'}}}},strict=>1);
    my ($forms,$choices,$lookups,$executed,$deny,$revoke) = (0,0,0,0,0,0);
    my $app = Mojolicious->new; $app->secrets(['synthetic-low-targets']); csrf($app);
    $app->plugin('Selecto::Components'=>{websocket_enabled=>0,explorers=>{items=>{
        path=>'/items',engine_factory=>sub {Selecto::Engine->new(domain=>$domain,adapter=>Selecto->adapter(sqlite=>(dbh=>$dbh)))},
        action_handlers=>{review=>sub {$executed++;return {ok=>1}}},
        choice_sources=>{kinds=>sub {$choices++;[{value=>'one',label=>'One'}]}},
        lookup_sources=>{owners=>sub {$lookups++;[{value=>'owner',label=>'Owner'}]}},
        action_form_resolvers=>{review=>sub {$forms++;$dbh->do('UPDATE items SET ready=0 WHERE id=1') if $revoke; return {fixed_inputs=>{kind=>'one'}}}},
        action_eligibility_resolvers=>{review=>sub {my($c,$r)=@_;return {map {$_=>!$deny} @{$r->{row_ids}}}}},
    }}});
    my $config = $app->build_controller->selecto_components_explorer('items')->config;
    my $denied = Selecto::Components::Actions->find($config, $domain, undef, 'review', 'preview', {ids=>[2]});
    is $denied->{decision}{status},'disabled','HTTP-neutral caller also refuses SQL-ineligible target without a controller';
    my $t = Test::Mojo->new($app); $t->get_ok('/csrf')->status_is(200); my $token=$t->tx->res->text;
    for my $id (2,999) {
        $t->get_ok("/items/actions/review/form?selected_id=$id")->status_is(403);
        $t->get_ok("/items/actions/review/lookups/owner?selected_id=$id&q=owner")->status_is(404);
        $t->post_ok('/items/actions/review'=>{Accept=>'application/json'}=>form=>{csrf_token=>$token,selected_id=>$id})->status_is(403);
    }
    is_deeply [$forms,$choices,$lookups,$executed],[0,0,0,0],'SQL-ineligible and absent rows resolve no form, choice, lookup or action data';
    $deny=1;
    $t->get_ok('/items/actions/review/form?selected_id=1')->status_is(403);
    $t->get_ok('/items/actions/review/lookups/owner?selected_id=1&q=owner')->status_is(404);
    is_deeply [$forms,$choices,$lookups,$executed],[0,0,0,0],'host ineligibility also precedes every resolver';
    $deny=0;
    $t->get_ok('/items/actions/review/form?selected_id=1')->status_is(200);
    $t->get_ok('/items/actions/review/lookups/owner?selected_id=1&q=owner')->status_is(200)->json_is('/results/0/value'=>'owner');
    $t->post_ok('/items/actions/review'=>{Accept=>'application/json'}=>form=>{csrf_token=>$token,selected_id=>1,action_input_kind=>'one'})->status_is(200);
    is $executed,1,'eligible governed row executes';
    $revoke=1;
    $t->post_ok('/items/actions/review'=>{Accept=>'application/json'}=>form=>{csrf_token=>$token,selected_id=>1,action_input_kind=>'one'})->status_is(403);
    is $executed,1,'eligibility is rechecked after form resolution and before execution';

    $t->get_ok('/items/actions/review/lookups/owner?q=owner')->status_is(404);
    $t->get_ok('/items/actions/review/lookups/owner?selected_id=%00&q=owner')->status_is(422);
};

subtest 'finding 6: private saved-query store and delete never invoke storage' => sub {
    local @TestSelectoComponents::SAVED_QUERY_REQUESTS;
    my $app=TestSelectoComponents::app(); csrf($app); my $t=Test::Mojo->new($app);
    $t->get_ok('/csrf'); my $token=$t->tx->res->text;
    for my $suffix ('','/delete') {
        $t->post_ok('/explore/private-products/saved-queries'.$suffix=>{Accept=>'application/json'}=>form=>{
            csrf_token=>$token,saved_query_name=>'Retained',saved_query_url=>'/explore/private-products?q=1'})->status_is(404);
    }
    is scalar(@TestSelectoComponents::SAVED_QUERY_REQUESTS),0,'neither private operation reaches store';
};

subtest 'finding 4: editor forms bind actor, explorer, policy and source' => sub {
    my ($actor,$policy,$source)=qw(alice policy1 source1); my $calls=0;
    my $app=Mojolicious->new; $app->secrets(['synthetic-editor-context']);
    my %specs;
    for my $id (qw(first second)) {
        $specs{$id}={%{TestSelectoComponents::config()},path=>"/$id",
            record_editor_context=>sub {{actor=>$actor,policy=>$policy,source=>$source}},
            record_editor_handler=>sub {$calls++;{affected_rows=>0}}};
    }
    $app->plugin('Selecto::Components'=>{explorers=>\%specs});
    my $t=Test::Mojo->new($app); my $url='/first/records/101/edit?editor=product_profile';
    $t->get_ok($url)->status_is(200); my $form=$t->tx->res->dom->at('[data-sc-record-editor-form]');
    my %hidden=map {$_->attr('name')=>$_->attr('value')} @{$form->find('input[type="hidden"]')->to_array};
    my %edit=(%hidden,editor_field_product_name=>'Synthetic change',editor_field_unit_price=>'12.5',editor_field_created_on=>'2026-09-15');
    $actor='bob'; $t->post_ok($url=>{Accept=>'application/json'}=>form=>\%edit)->status_is(403); $actor='alice';
    $policy='policy2'; $t->post_ok($url=>{Accept=>'application/json'}=>form=>\%edit)->status_is(403); $policy='policy1';
    $source='source2'; $t->post_ok($url=>{Accept=>'application/json'}=>form=>\%edit)->status_is(403); $source='source1';
    $t->post_ok('/second/records/101/edit?editor=product_profile'=>{Accept=>'application/json'}=>form=>\%edit)->status_is(403);
    is $calls,0,'every context replay refuses before callback';
    $t->post_ok($url=>{Accept=>'application/json'}=>form=>\%edit)->status_is(200);
    is $calls,1,'unchanged context saves';
    $source=''; $t->get_ok($url)->status_is(500)->element_exists_not('[name=record_signature]');
};

subtest 'finding 7: current scoped visibility precedes editor callback' => sub {
    my $app=Mojolicious->new; $app->secrets(['synthetic-editor-visibility']); my $calls=0;
    my $spec=TestSelectoComponents::config(); $spec->{record_editor_handler}=sub {$calls++;{affected_rows=>0}};
    $app->plugin('Selecto::Components'=>{explorers=>{products=>$spec}});
    my $t=Test::Mojo->new($app); my $url='/explore/products/records/101/edit?editor=product_profile';
    $t->get_ok($url)->status_is(200); my $form=$t->tx->res->dom->at('[data-sc-record-editor-form]');
    my %hidden=map {$_->attr('name')=>$_->attr('value')} @{$form->find('input[type="hidden"]')->to_array};
    no warnings 'redefine';
    local *Selecto::Components::RecordEditor::load=sub {undef};
    $t->post_ok($url=>{Accept=>'application/json'}=>form=>{%hidden,
        editor_field_product_name=>'Synthetic change',editor_field_unit_price=>'12.5',editor_field_created_on=>'2026-09-15'})->status_is(403);
    is $calls,0,'revoked visibility never invokes optional handler';
};

done_testing;
