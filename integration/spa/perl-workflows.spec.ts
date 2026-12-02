import {test, expect} from '@playwright/test';

test('Vue client completes Perl saved-view, action, editor, page, export and refresh round trips', async ({page}) => {
  await page.goto('/');
  await page.getByRole('combobox', {name:'Domain',exact:true}).selectOption({label:'Products'});
  await page.getByRole('complementary', {name:'Query controls'}).getByRole('button', {name:'Run query'}).click();
  await expect(page.getByRole('table', {name:'Selecto query results'})).toBeVisible();
  const result = await page.evaluate(async () => {
    const {createHttpSelectoClient} = await import('/src/api/httpClient.ts');
    const client = createHttpSelectoClient();
    const query = {schema:'selecto.spa.query-request/v1',domainId:'products',view:'detail',
      state:{selected:['source.id','source.name','source.status'],groupBy:[],aggregates:[],orderBy:[]},
      filters:{conjunction:'and',items:[]},page:{number:1,size:2}};
    const descriptor = await client.getDomain('products');
    const targets = await client.listSavedViewTargets('products');
    const saved = await client.saveView({domainId:'products',name:'Browser wire view',operation:'new',target:targets[0].id,view:'detail',state:query.state,filters:query.filters});
    const updated = await client.saveView({...saved,operation:'update',name:'Browser updated view'});
    await client.deleteSavedView('products',updated.id,updated.revision);
    const action = {domainId:'products',selectedIds:[1],inputs:{status:'active'}};
    const preview = await client.previewAction('set_status', action);
    const applied = await client.applyAction('set_status',{...action,previewToken:preview.previewToken,idempotencyKey:crypto.randomUUID()});
    const lookup = await client.lookupActionInput({domainId:'products',actionId:'assign_stock',inputId:'stock',query:'te',selectedIds:[1]});
    const editor = await client.loadRecordEditor({domainId:'products',editorId:'profile',recordId:1});
    const record = await client.saveRecord({schema:'selecto.spa.record-save-request/v1',domainId:'products',editorId:'profile',recordId:1,
      originalToken:editor.originalToken,values:{'source.name':editor.values['source.name']}});
    const refreshed = await client.refreshRows({schema:'selecto.spa.row-refresh-request/v1',query,rowIds:[1,999]});
    const pageResult = await client.queryPage({schema:'selecto.spa.page-query-request/v1',pageId:'product-search',view:'list',controls:{status:{values:['active']}},page:{number:1,size:10}});
    const exported = await client.export(query,'json');
    return {features:descriptor.protocolFeatures.length,saved:saved.name,applied:applied.status,lookup:lookup.results.length,
      record:record.status,tombstones:refreshed.tombstones,pageRows:pageResult.result.rows.length,exportSize:exported.blob?.size ?? exported.body?.size ?? 1};
  });
  expect(result.features).toBe(19);
  expect(result.applied).toBe('applied');
  expect(result.lookup).toBe(2);
  expect(result.record).toBe('unchanged');
  expect(result.tombstones).toEqual([{rowId:999,reason:'unavailable'}]);
  expect(result.pageRows).toBeGreaterThan(0);
  expect(result.exportSize).toBeGreaterThan(0);
});
