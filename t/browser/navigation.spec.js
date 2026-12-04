import {test, expect} from '@playwright/test';
import path from 'node:path';

const bundle = path.resolve('public/selecto-components/selecto-components.js');
const canned = path.resolve('public/selecto-components/canned-page.js');
const origin = 'http://selecto.test';
const unsafe = [
  'javascript:window.__navigationMarker=1;void(0)',
  'data:text/html,synthetic',
  'https://elsewhere.test/results',
  '//elsewhere.test/results',
  '//selecto.test/results',
  '/\\elsewhere.test/results',
  '\\elsewhere.test/results',
  ' /results',
  '/res\nults',
  'blob:http://selecto.test/synthetic',
];
const shell = `<section data-selecto-url="/results" class="sc-results"><table><tbody>
  <tr tabindex="0" data-sc-record-id="505" data-sc-row-click
    data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
    data-sc-row-click-url="/editor/505"><td>Synthetic row 505</td></tr>
  </tbody></table><dialog id="editor-dialog" data-sc-row-dialog data-sc-row-dialog-kind="record_editor">
  <span data-sc-row-dialog-position></span><span data-sc-row-dialog-loading hidden></span>
  <div data-sc-row-editor-body></div></dialog></section>`;

async function editorFixture(page, target, mode, editor = false) {
  let refreshes = 0;
  const requests = [];
  const fetchTargets = [];
  await page.exposeFunction("__recordFetch", value => fetchTargets.push(value));
  await page.route('**/*', route => {
    const request = route.request();
    requests.push({url: request.url(), method: request.method()});
    const url = new URL(request.url());
    if (url.origin !== origin) return route.abort();
    if (url.pathname === '/editor/505') return route.fulfill({contentType: 'text/html', body: editor
      ? `<form action="/action/505" data-sc-record-editor-form><input name="editor_field_name" value="old">
          <button type="submit">Save changes</button><div data-sc-record-editor-result hidden></div></form>`
      : `<form action="/action/505" data-sc-record-editor-action-form data-sc-record-id="505" data-sc-return-to="/results">
          <button type="submit">Run action</button><div data-sc-action-result hidden></div></form>`});
    if (url.pathname === '/action/505') return route.fulfill({json: {
      ok: 1, authorized: 1, row_id: '505', return_to: target,
      changed_fields: mode === 'ordered' ? ['name'] : [], close_dialog: true,
    }});
    if (request.headers()['x-requested-with'] === 'XMLHttpRequest') {
      refreshes++;
      if (mode === 'failure') return route.fulfill({status: 503, body: 'Synthetic failure'});
    }
    return route.fulfill({contentType: 'text/html', body: shell});
  });
  await page.goto(origin + '/results?order=name');
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => {
    window.__navigationMarker = 0;
    window.__fetchTargets = [];
    const fetch = window.fetch;
    window.fetch = (url, options) => {
      window.__fetchTargets.push(String(url));
      window.__recordFetch(String(url));
      return fetch(url, options);
    };
  });
  await page.locator('[data-sc-record-id="505"]').click();
  if (editor) await page.locator('input[name="editor_field_name"]').fill('new');
  await page.getByRole('button', {name: editor ? 'Save changes' : 'Run action', exact: true}).click();
  return {requests, fetchTargets, refreshes: () => refreshes};
}

for (const target of [...unsafe, '/different?order=name', origin + '/different?order=name', '/results/../different']) {
  for (const mode of ['refresh', 'failure', 'ordered']) {
    test(`callback target ${JSON.stringify(target)} is refused during ${mode}`, async ({page}) => {
      const state = await editorFixture(page, target, mode);
      if (mode === 'refresh') await expect(page.locator('dialog')).not.toBeVisible();
      else {
        await expect.poll(() => state.requests.filter(request => request.method === 'GET' && request.url === origin + '/results?order=name').length).toBe(mode === 'failure' ? 3 : 2);
        await page.waitForLoadState();
      }
      expect(page.url()).toBe(origin + '/results?order=name');
      expect(state.requests.every(request => new URL(request.url).origin === origin)).toBe(true);
      expect(state.requests.some(request => request.method === 'GET' && request.url.includes('/action/'))).toBe(false);
      if (mode === 'refresh') {
        expect(await page.evaluate(() => window.__navigationMarker)).toBe(0);
        expect(await page.evaluate(() => window.__fetchTargets)).toEqual([
          origin + '/editor/505', origin + '/action/505', origin + '/results?order=name',
        ]);
      }
      expect(state.fetchTargets.every(value => value.startsWith(origin + '/'))).toBe(true);
      expect(state.refreshes()).toBe(mode === 'ordered' ? 0 : 1);
    });
  }
}

for (const target of ['/results?order=name&page=2#row', origin + '/results?order=name&page=2#row']) {
  for (const mode of ['refresh', 'failure', 'ordered']) {
    test(`valid local callback ${target} works during ${mode}`, async ({page}) => {
      const state = await editorFixture(page, target, mode);
      if (mode === 'refresh') {
        await expect(page.locator('dialog')).not.toBeVisible();
        expect(await page.evaluate(() => window.__fetchTargets.at(-1))).toBe(origin + '/results?order=name&page=2#row');
      } else await expect(page).toHaveURL(origin + '/results?order=name&page=2#row');
      expect(state.fetchTargets.every(value => value.startsWith(origin + '/'))).toBe(true);
      expect(state.refreshes()).toBe(mode === 'ordered' ? 0 : 1);
    });
  }
}

test('editor save response independently refuses an executable return URL', async ({page}) => {
  await editorFixture(page, unsafe[0], 'refresh', true);
  await expect(page.locator('dialog')).not.toBeVisible();
  expect(await page.evaluate(() => window.__navigationMarker)).toBe(0);
  expect(await page.evaluate(() => window.__fetchTargets.at(-1))).toBe(origin + '/results?order=name');
});

test('server URL attributes cannot fetch, load a frame or script, navigate, or open a popup', async ({page}) => {
  await page.route('**/*', route => route.fulfill({body: ''}));
  await page.goto(origin + '/results');
  await page.addScriptTag({path: bundle});
  const popups = [];
  page.on('popup', popup => popups.push(popup));
  await page.evaluate(values => {
    window.__fetchTargets = [];
    window.fetch = url => { window.__fetchTargets.push(String(url)); return Promise.reject(new Error('unexpected request')); };
    window.__navigationMarker = 0;
    for (const value of values) {
      const root = document.createElement('section');
      root.innerHTML = `<div class="sc-results"><table><tbody><tr data-sc-row-click data-sc-row-dialog-id="bad-dialog"><td>Row</td></tr></tbody></table>
        <dialog id="bad-dialog" data-sc-row-dialog><iframe data-sc-row-dialog-frame></iframe><a data-sc-row-dialog-open>Open</a></dialog></div>
        <span data-sc-deferred-count></span><div data-sc-chart-src><div data-sc-chart data-chart-type="bar" data-chart-data='{"labels":[],"datasets":[]}'><canvas></canvas></div></div>`;
      document.body.replaceChildren(root);
      root.querySelector('[data-sc-deferred-count]').dataset.scDeferredCount = value;
      root.querySelector('[data-sc-chart-src]').dataset.scChartSrc = value.startsWith('https://') ? 'http://elsewhere.test/chart.js' : value;
      const row = root.querySelector('tr');
      row.dataset.scRowClickUrl = value;
      for (const target of value.startsWith('https://') ? [] : ['_self', '_blank', '_parent', '_top']) {
        row.dataset.scRowClickType = 'external_link';
        row.dataset.scRowClickTarget = target;
        row.click();
      }
      for (const type of value.startsWith('https://') ? ['record_editor'] : ['iframe_modal', 'record_editor']) {
        row.dataset.scRowClickType = type;
        root.querySelector('dialog').dataset.scRowDialogKind = type;
        row.click();
      }
      document.dispatchEvent(new Event('htmx:after:swap'));
      if (root.querySelector('iframe').hasAttribute('src')) throw new Error('unsafe frame target');
      if (root.querySelector('a').hasAttribute('href')) throw new Error('unsafe full-page target');
    }
  }, unsafe);
  expect(await page.evaluate(() => window.__fetchTargets)).toEqual([]);
  await expect(page.locator('script[src]')).toHaveCount(0);
  expect(await page.evaluate(() => window.__navigationMarker)).toBe(0);
  expect(popups).toHaveLength(0);
  expect(page.url()).toBe(origin + '/results');
});

test('canned modal links refuse unsafe targets before iframe or ordinary navigation', async ({page}) => {
  await page.route('**/*', route => route.fulfill({contentType: 'text/html', body: '<section class="selecto-canned-page"><a data-sc-canned-modal-link>Open</a></section>'}));
  await page.goto(origin + '/results');
  await page.addScriptTag({path: canned});
  for (const value of unsafe) {
    await page.locator('a').evaluate((link, target) => { link.setAttribute('href', target); link.click(); }, value);
    await expect(page.locator('iframe')).toHaveCount(0);
  }
  expect(page.url()).toBe(origin + '/results');
  expect(await page.evaluate(() => window.__navigationMarker)).toBeUndefined();
});

test('action result record and detail links refuse every unsafe URL spelling', async ({page}) => {
  await page.route('**/*', route => route.fulfill({contentType: 'text/html', body: ''}));
  await page.goto(origin + '/results');
  await page.setContent(`<section class="sc-results"><section data-sc-bulk-action data-sc-action-id="review">
    <input type="checkbox" checked data-sc-row-select data-sc-action-id="review" value="505">
    <form action="/actions/review" data-sc-action-form><div data-sc-action-targets></div>
      <div data-sc-action-result hidden></div><button type="submit">Apply</button>
    </form></section></section>`);
  await page.evaluate(values => {
    window.fetch = async () => ({ok: true, json: async () => ({ok: true, records: [
      ...values.map((url, index) => ({id: index + 1, label: 'Unsafe', url, details: [{text: 'Unsafe detail', url}]})),
      {id: 100, label: 'Local', url: '/orders/100?q=1#row', details: [{text: 'Local detail', url: '/parties/2'}]},
    ]})});
  }, unsafe);
  await page.addScriptTag({path: bundle});
  await page.locator('form').evaluate(form => form.requestSubmit());
  await expect(page.locator('[data-sc-action-result] a')).toHaveCount(2);
  await expect(page.getByRole('link', {name: 'Local', exact: true})).toHaveAttribute('href', origin + '/orders/100?q=1#row');
  await expect(page.getByRole('link', {name: 'Local detail'})).toHaveAttribute('href', origin + '/parties/2');
  await expect(page.locator('[data-sc-action-result] strong')).toHaveCount(unsafe.length);
});

for (const target of ['https://carrier.example/track/17', 'http://carrier.example/track/17', 'orders/17']) {
  test(`host-declared row link and iframe work: ${target}`, async ({page}) => {
    await page.route('**/*', route => route.fulfill({contentType: 'text/html', body: ''}));
    await page.goto(origin + '/results');
    await page.setContent(`<base href="https://hostile.example/"><section class="sc-results">
      <div data-sc-row-click data-sc-row-click-type="external_link" data-sc-row-click-target="_blank">Open</div>
      <dialog id="preview" data-sc-row-dialog data-sc-row-dialog-kind="iframe_modal">
        <a data-sc-row-dialog-open target="_blank"></a><iframe data-sc-row-dialog-frame></iframe></dialog></section>`);
    await page.evaluate(value => {
      document.querySelector('[data-sc-row-click]').dataset.scRowClickUrl = value;
      window.__opens = [];
      window.open = (...args) => window.__opens.push(args);
    }, target);
    await page.addScriptTag({path: bundle});
    await page.locator('[data-sc-row-click]').click();
    const resolved = new URL(target, origin + '/results').href;
    expect(await page.evaluate(() => window.__opens)).toEqual([[resolved, '_blank', 'noopener,noreferrer']]);
    await page.locator('[data-sc-row-click]').evaluate(row => {
      row.dataset.scRowClickType = 'iframe_modal'; row.dataset.scRowDialogId = 'preview'; row.click();
    });
    await expect(page.locator('iframe')).toHaveAttribute('src', resolved);
    await expect(page.locator('a')).toHaveAttribute('href', resolved);
    await expect(page.locator('a')).toHaveAttribute('rel', 'noopener noreferrer');
  });
}

const hostUnsafe = [...unsafe.filter(value => !value.startsWith('https://')),
  'vbscript:msgbox(1)', 'file:///tmp/x', 'https:elsewhere.test/x', 'https:///elsewhere.test/x',
  'https://user:pass@elsewhere.test/x', 'https://elsewhere.test:99999/x',
  'https://elsewhere.test/%xx', 'https://@elsewhere.test/x', 'https://[:::]/x', '/.//elsewhere.test/x', '/..//elsewhere.test/x'];
test('host-declared row actions refuse unsafe and malformed URLs', async ({page}) => {
  await page.route('**/*', route => route.fulfill({contentType: 'text/html', body: ''}));
  await page.goto(origin + '/results');
  await page.setContent(`<section class="sc-results"><div data-sc-row-click data-sc-row-click-target="_blank"></div>
    <dialog id="preview" data-sc-row-dialog data-sc-row-dialog-kind="iframe_modal">
      <a data-sc-row-dialog-open></a><iframe data-sc-row-dialog-frame></iframe></dialog></section>`);
  await page.evaluate(() => { window.__opens = []; window.open = (...args) => window.__opens.push(args); });
  await page.addScriptTag({path: bundle});
  await page.evaluate(values => {
    const row = document.querySelector('[data-sc-row-click]');
    for (const value of values) {
      row.dataset.scRowClickUrl = value;
      for (const type of ['external_link', 'iframe_modal']) {
        row.dataset.scRowClickType = type; row.dataset.scRowDialogId = 'preview'; row.click();
      }
    }
  }, hostUnsafe);
  expect(await page.evaluate(() => window.__opens)).toEqual([]);
  await expect(page.locator('iframe')).not.toHaveAttribute('src', /./);
  await expect(page.locator('a')).not.toHaveAttribute('href', /./);
});

for (const target of ['/chart.js', origin + '/chart.js', 'https://cdn.example/chart.js',
  'http://cdn.example/chart.js', ...hostUnsafe]) {
  test(`chart source policy: ${JSON.stringify(target)}`, async ({page}) => {
    await page.route('**/*', route => route.fulfill(route.request().url().endsWith('.js')
      ? {contentType: 'application/javascript', body: `window.Chart=function(){this.destroy=function(){}};
          window.Chart.register=function(){}; window.Chart.getChart=function(){return null}; window.Chart.version='fixture';`}
      : {contentType: 'text/html', body: ''}));
    await page.goto(origin + '/results');
    await page.setContent(`<section data-sc-chart-src><div data-sc-chart data-chart-type="bar" data-chart-data='{"labels":[],"datasets":[]}'><canvas></canvas></div></section>`);
    await page.evaluate(value => { document.querySelector('section').dataset.scChartSrc = value; }, target);
    await page.addScriptTag({path: bundle});
    await page.evaluate(() => window.SelectoComponents.mount(document.body));
    const allowed = ['/chart.js', origin + '/chart.js', 'https://cdn.example/chart.js'].includes(target);
    if (allowed) await expect(page.locator('[data-sc-chart]')).toHaveClass(/is-ready/);
    else await expect(page.locator('[data-sc-chart]')).toHaveAttribute('data-sc-chart-error', /./);
    await expect(page.locator('script[src]')).toHaveCount(allowed ? 1 : 0);
    if (allowed) await expect(page.locator('script[src]')).toHaveAttribute('src', new URL(target, origin).href);
  });
}
