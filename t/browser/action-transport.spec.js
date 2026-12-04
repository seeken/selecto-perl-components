import {test, expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import net from 'node:net';
import {testPerl} from './test-perl.js';
let server, base;
test.beforeAll(async () => {
  const listener = net.createServer();
  await new Promise(resolve => listener.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${listener.address().port}`;
  await new Promise(resolve => listener.close(resolve));
  server = spawn('script/with-local-sibling', [testPerl(process.cwd()), 't/browser/fixtures/action-transport.pl', 'daemon', '-l', base], {cwd: process.cwd(), stdio: 'pipe'});
  let output = '';
  server.stdout.on('data', data => output += data);
  server.stderr.on('data', data => output += data);
  await expect.poll(async () => {
    if (server.exitCode !== null) throw new Error(output);
    try { return (await fetch(base + '/calls')).status; } catch (_) { return 0; }
  }).toBe(200);
});
test.afterAll(async () => {
  if (server && server.exitCode === null) {
    const stopped = once(server, 'exit'); server.kill('SIGTERM'); await stopped;
  }
});
const explorer = '/items?q=1&field=id&field=label&field=action%3Areview&row_click_action=edit_item';
async function calls(page) { return (await page.request.get(base + '/calls')).json(); }
async function submit(page, form, route) {
  const response = page.waitForResponse(r => r.request().method() === 'POST' && new URL(r.url()).pathname === route);
  await form.evaluate(f => f.requestSubmit());
  const received = await response;
  expect(received.request().headers()['content-type']).toMatch(/^multipart\/form-data; boundary=/);
  expect(received.status()).toBe(200);
  expect((await received.json()).ok).toBeTruthy();
}
async function editor(page) {
  await page.goto(base + explorer);
  await page.locator('[data-sc-row-click-url]').first().click();
  await expect(page.locator('[data-sc-record-editor-form]')).toBeVisible();
}
test('unmocked bulk FormData reaches the SQLite app action handler', async ({page}) => {
  await page.goto(base + explorer);
  const before = await calls(page);
  await page.locator('[data-sc-row-select][value="1"]').check();
  await submit(page, page.locator('form[data-sc-action-form]').first(), '/items/actions/review');
  expect((await calls(page)).actions).toBe(before.actions + 1);
});
test('unmocked editor FormData reaches the SQLite save handler', async ({page}) => {
  await editor(page);
  const before = await calls(page);
  await page.locator('[name="editor_field_label"]').fill('Saved synthetic item');
  await submit(page, page.locator('[data-sc-record-editor-form]'), '/items/records/1/edit');
  expect((await calls(page)).saves).toBe(before.saves + 1);
  await page.goto(base + '/items/records/1/edit?editor=item');
  await expect(page.locator('[name=editor_field_label]')).toHaveValue('Saved synthetic item');
});
test('unmocked editor action FormData reaches the SQLite action handler', async ({page}) => {
  await editor(page);
  const before = await calls(page);
  await page.locator('[data-sc-record-editor-action-open]').click();
  await submit(page, page.locator('[data-sc-record-editor-action-form]'), '/items/actions/review');
  expect((await calls(page)).actions).toBe(before.actions + 1);
});
for (const kind of ['anchor', 'host']) {
  test(`${kind} Back retains checked rows and unsubmitted edits without reloading`, async ({page}) => {
    await page.goto(base + explorer);
    await page.locator('[data-sc-row-select][value="1"]').check();
    await page.evaluate(kind => {
      window.hostMarker = 'kept';
      const input = document.createElement('input'); input.id = 'host-edit'; input.value = 'unsubmitted'; document.body.append(input);
      if (kind === 'host') history.pushState({hostTab: 'notes'}, '', location.href);
      else location.hash = 'notes';
    }, kind);
    const before = await calls(page);
    await page.goBack();
    await expect(page.locator('[data-sc-row-select][value="1"]')).toBeChecked();
    expect(await page.evaluate(() => window.hostMarker)).toBe('kept');
    await expect(page.locator('#host-edit')).toHaveValue('unsubmitted');
    expect((await calls(page)).gets).toBe(before.gets);
  });
}
test('document Back re-queries no-store results and preserves browser-restored selection', async ({page}) => {
  const response = await page.goto(base + explorer);
  expect(response.headers()['cache-control']).toContain('no-store');
  await page.locator('[data-sc-row-select][value="1"]').check();
  await page.locator('[data-sc-row-click-url]').first().click();
  await page.locator('[name="editor_field_label"]').fill('Unsubmitted editor edit');
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pagehide', {persisted: false})));
  await expect(page.locator('[name="editor_field_label"]')).toHaveValue('Unsubmitted editor edit');
  const before = await calls(page);
  await page.goto(base + '/other');
  await page.goBack();
  await expect(page.locator('[data-sc-row-select][value="1"]')).toBeChecked();
  expect((await calls(page)).gets).toBeGreaterThan(before.gets);
});
