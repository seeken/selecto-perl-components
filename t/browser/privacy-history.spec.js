import {expect, test} from '@playwright/test';
import path from 'node:path';
const explorer = path.resolve('public/selecto-components/selecto-components.js');
const canned = path.resolve('public/selecto-components/canned-page.js');

for (const event of ['popstate', 'pageshow', 'selecto:context-changed']) {
  test(`findings 3 and 8: shareable ${event} ignores even versioned stored rows`, async ({page}) => {
    let actor = 'Alice', requests = 0;
    await page.route('http://privacy.test/**', route => {
      requests++;
      return route.fulfill({contentType:'text/html',body:`<section id="selecto-surface-public" data-sc-query-params="enabled"><p>${actor}</p></section>`});
    });
    await page.goto('http://privacy.test/explore?field=label');
    await page.addScriptTag({path:explorer});
    await page.evaluate(() => document.dispatchEvent(new Event('DOMContentLoaded')));
    expect(await page.evaluate(() => Object.keys(sessionStorage).filter(k=>k.startsWith('selecto-history:')))).toEqual([]);
    actor = 'Bob';
    await page.evaluate(name => {
      sessionStorage.setItem('selecto-history:alice', '<section id="selecto-surface-public" data-sc-query-params="enabled" data-sc-history-version="2"><p>Alice secret</p></section>');
      window.dispatchEvent(name === 'pageshow' ? new PageTransitionEvent(name,{persisted:true}) : new PopStateEvent(name,{state:{selectoSnapshot:'alice'}}));
      if (document.body.textContent.includes('Alice')) throw new Error('stale rows still visible');
    }, event);
    await expect(page.locator('p')).toHaveText('Bob');
    expect(requests).toBe(2);
    expect(page.url()).toContain('?field=label');
  });
  test(`finding 2: private canned ${event} clears filters, results and dialogs before reload`, async ({page}) => {
    let actor = 'Alice', requests = 0;
    await page.route('http://privacy.test/**', route => {
      requests++;
      return route.fulfill({contentType:'text/html',body:`<section id="selecto-page-private" class="selecto-canned-page" data-sc-query-params="disabled"><input value="${actor} filter"><p>${actor}</p></section><dialog class="sc-canned-record-dialog">Private dialog</dialog>`});
    });
    await page.goto('http://privacy.test/private');
    await page.addScriptTag({path:canned});
    actor='Bob';
    await page.evaluate(name => {
      window.dispatchEvent(new PageTransitionEvent('pagehide',{persisted:true}));
      if (document.querySelector('input') || document.body.textContent.includes('Alice') || document.querySelector('dialog')) throw new Error('private content retained');
      window.dispatchEvent(name==='pageshow' ? new PageTransitionEvent(name,{persisted:true}) : new Event(name));
    }, event);
    await expect(page.locator('p')).toHaveText('Bob');
    expect(requests).toBe(2);
    expect(page.url()).toBe('http://privacy.test/private');
  });
}
