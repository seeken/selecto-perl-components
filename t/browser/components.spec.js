import {expect, test} from "@playwright/test";
import path from "node:path";
import {fileURLToPath} from "node:url";

// URL interactions run in a real synthetic origin so same-origin guards apply.
test.beforeEach(async ({page}) => {
  await page.route('https://selecto.test/__fixture__', route => route.fulfill({body: ''}));
  await page.goto('https://selecto.test/__fixture__');
});

const bundle = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/selecto-components/selecto-components.js");
const htmxBundle = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/selecto-components/htmx.min.js");
const websocketBundle = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/selecto-components/hx-ws.min.js");
const stylesheet = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/selecto-components/selecto-components.css");
const chartBundle = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../public/selecto-components/chart.umd.min.js");

async function load(page, html) {
  await page.setContent(html);
  await page.addScriptTag({path: bundle});
}

test("segment choice radios keep one choice or Off and update the filter count", async ({page}) => {
  await load(page, `<form data-sc-builder="quote">
    <span data-sc-filter-badge>0</span>
    <fieldset><legend>PDF sent to customer</legend>
      <label><input type="radio" name="query_library_segment_choice_pdf" value="" data-sc-query-library-group-choice checked>Off</label>
      <label><input type="radio" name="query_library_segment_choice_pdf" value="pdf_yes" data-sc-query-library-group-choice>Yes</label>
      <label><input type="radio" name="query_library_segment_choice_pdf" value="pdf_no" data-sc-query-library-group-choice>No</label>
    </fieldset>
  </form>`);
  await page.locator('input[value="pdf_yes"]').check();
  await expect(page.locator("[data-sc-filter-badge]")).toHaveText("1");
  await page.locator('input[value="pdf_no"]').check();
  await expect(page.locator("[data-sc-filter-badge]")).toHaveText("1");
  await expect(page.locator('input[value="pdf_yes"]')).not.toBeChecked();
  await page.locator('input[value=""]').check();
  await expect(page.locator("[data-sc-filter-badge]")).toHaveText("0");
});

test("field and filter searches open matching source groups and restore collapsed state", async ({page}) => {
  await load(page, `<form data-sc-builder="quote">
    <div data-sc-picker-root data-sc-picker-kind="field" data-sc-picker-max="10">
      <input data-sc-picker-filter aria-label="Filter available fields">
      <div data-sc-picker-available>
        <details data-sc-picker-group data-sc-picker-group-key="billto" data-search-label="bill to">
          <summary>Bill To <small>2</small></summary><div data-sc-picker-group-items>
            <button data-sc-picker-available-item data-search="company name string billto.party_name">Company Name</button>
            <button data-sc-picker-available-item data-search="city string billto.city">City</button>
          </div>
        </details>
        <details data-sc-picker-group data-sc-picker-group-key="_actions" data-search-label="actions">
          <summary>Actions <small>1</small></summary><div data-sc-picker-group-items>
            <button data-sc-picker-available-item data-search="send quote action">Send Quote</button>
          </div>
        </details>
      </div><span data-sc-picker-available-count></span><span data-sc-picker-set-count></span>
      <div data-sc-picker-set></div>
    </div>
    <div data-sc-filter-root data-sc-filter-max="10">
      <input data-sc-filter-search aria-label="Filter available filters">
      <div data-sc-filter-available>
        <details data-sc-picker-group data-sc-picker-group-key="billto" data-search-label="bill to">
          <summary>Bill To <small>1</small></summary><div data-sc-picker-group-items>
            <button data-sc-filter-available-item data-search="state string billto.region">State</button>
          </div>
        </details>
      </div><span data-sc-filter-available-count></span><span data-sc-filter-set-count></span>
      <div data-sc-filter-set></div>
    </div>
  </form>`);
  const billTo = page.locator('[data-sc-picker-root] [data-sc-picker-group-key="billto"]');
  const actions = page.locator('[data-sc-picker-root] [data-sc-picker-group-key="_actions"]');
  await expect(billTo).not.toHaveAttribute("open");
  await billTo.locator("summary").click();
  await expect(billTo).toHaveAttribute("open", "");
  await billTo.locator("summary").click();
  await expect(billTo).not.toHaveAttribute("open");
  await page.getByLabel("Filter available fields").fill("bill to");
  await expect(billTo).toHaveAttribute("open", "");
  await expect(billTo.getByText("Company Name")).toBeVisible();
  await expect(actions).toBeHidden();
  await page.getByLabel("Filter available fields").fill("actions");
  await expect(actions).toHaveAttribute("open", "");
  await expect(actions.getByText("Send Quote")).toBeVisible();
  await page.getByLabel("Filter available fields").fill("");
  await expect(actions).not.toHaveAttribute("open");
  await expect(billTo).not.toHaveAttribute("open");
  await page.getByLabel("Filter available filters").fill("state");
  const filterBillTo = page.locator('[data-sc-filter-root] [data-sc-picker-group-key="billto"]');
  await expect(filterBillTo).toHaveAttribute("open", "");
  await expect(filterBillTo.getByText("State")).toBeVisible();
});

test("Available stays beside Set until the picker truly lacks room", async ({page}) => {
  await page.setViewportSize({width: 1400, height: 900});
  await page.setContent(`<section class="sc-surface"><div class="sc-workspace">
    <aside class="sc-builder"><div data-sc-builder-content><form data-sc-builder="quote">
      <fieldset class="sc-picker-fieldset"><legend>Columns</legend>
        <div class="sc-list-picker" data-sc-picker-root data-sc-picker-kind="field" data-sc-picker-max="10">
          <section class="sc-picker-pane sc-picker-available-pane">
            <div class="sc-picker-heading"><span>Available</span>
              <button type="button" class="sc-picker-available-close" data-sc-picker-available-close>Close</button>
              <span data-sc-picker-available-count>1</span></div>
            <input class="sc-picker-filter" data-sc-picker-filter aria-label="Filter available fields">
            <div class="sc-picker-list" data-sc-picker-available>
              <button type="button" class="sc-picker-choice" data-sc-picker-action="add"
                data-sc-picker-available-item data-field="id" data-label="Quote ID" data-type="integer">Quote ID</button>
            </div>
          </section>
          <section class="sc-picker-pane sc-picker-set-pane">
            <div class="sc-picker-heading"><span>Set</span>
              <button type="button" class="sc-picker-available-toggle" data-sc-picker-available-toggle
                aria-expanded="false">Available</button><span data-sc-picker-set-count>0</span></div>
            <div class="sc-picker-list" data-sc-picker-set></div>
          </section>
        </div>
      </fieldset>
      <fieldset class="sc-picker-fieldset"><legend>Filters</legend>
        <div class="sc-list-picker" data-sc-filter-root data-sc-filter-max="10">
          <section class="sc-picker-pane sc-picker-available-pane">
            <div class="sc-picker-heading"><span>Available</span>
              <button type="button" class="sc-picker-available-close" data-sc-picker-available-close>Close</button>
              <span data-sc-filter-available-count>1</span></div>
            <input class="sc-picker-filter" data-sc-filter-search aria-label="Filter available filters">
            <div class="sc-picker-list" data-sc-filter-available><button type="button"
              data-sc-filter-available-item>Quote ID</button></div>
          </section>
          <section class="sc-picker-pane sc-picker-set-pane">
            <div class="sc-picker-heading"><span>Set</span>
              <button type="button" class="sc-picker-available-toggle" data-sc-picker-available-toggle
                aria-expanded="false">Available</button><span data-sc-filter-set-count>0</span></div>
            <div class="sc-picker-list" data-sc-filter-set></div>
          </section>
        </div>
      </fieldset>
    </form></div></aside><section class="sc-results"></section>
  </div></section>`);
  await page.addStyleTag({path: stylesheet});
  await page.addScriptTag({path: bundle});

  const columns = page.locator("[data-sc-picker-root]");
  const filters = page.locator("[data-sc-filter-root]");
  const wideLayout = await columns.evaluate(root => {
    const available = root.querySelector(".sc-picker-available-pane").getBoundingClientRect();
    const set = root.querySelector(".sc-picker-set-pane").getBoundingClientRect();
    return {availableRight: available.right, setLeft: set.left, setWidth: set.width};
  });
  expect(wideLayout.availableRight).toBeLessThan(wideLayout.setLeft);
  expect(wideLayout.setWidth).toBeGreaterThan(350);
  await expect(columns.locator(".sc-picker-available-pane")).toBeVisible();
  await expect(columns.locator("[data-sc-picker-available-toggle]")).toBeHidden();

  await page.setViewportSize({width: 600, height: 900});
  await expect(columns.locator(".sc-picker-available-pane")).toBeHidden();
  await expect(columns.locator("[data-sc-picker-available-toggle]")).toBeVisible();

  await page.setViewportSize({width: 480, height: 900});
  await expect(columns.locator(".sc-picker-available-pane")).toBeHidden();
  await columns.locator("[data-sc-picker-available]").evaluate(list => {
    for (let index = 0; index < 160; index += 1) {
      const choice = document.createElement("button");
      choice.type = "button";
      choice.className = "sc-picker-choice";
      choice.dataset.scPickerAvailableItem = "";
      choice.textContent = `Quote Field ${index}`;
      list.appendChild(choice);
    }
  });
  await columns.locator("[data-sc-picker-available-toggle]").click();
  await expect(columns.locator(".sc-picker-available-pane")).toBeVisible();
  await expect(columns.locator(".sc-picker-available-pane")).toHaveAttribute("popover", "manual");
  await expect(columns.locator(".sc-picker-available-pane")).toHaveAttribute("aria-modal", "true");
  await expect(columns.locator("[data-sc-picker-available-toggle]")).toHaveAttribute("aria-expanded", "true");
  await expect(columns.locator("[data-sc-picker-filter]")).toBeFocused();
  const sheetBounds = await columns.locator(".sc-picker-available-pane").evaluate(node => {
    const bounds = node.getBoundingClientRect();
    return {left: bounds.left, top: bounds.top, width: bounds.width, height: bounds.height};
  });
  expect(sheetBounds.left).toBe(0);
  expect(sheetBounds.top).toBe(0);
  expect(sheetBounds.width).toBe(480);
  expect(sheetBounds.height).toBe(900);
  await expect(page.locator("body")).toHaveCSS("overflow-y", "hidden");
  const availableList = columns.locator("[data-sc-picker-available]");
  const rowSizes = await availableList.evaluate(list => ({
    first: list.querySelector("[data-sc-picker-available-item]").getBoundingClientRect().height,
    scroll: list.scrollHeight,
    viewport: list.clientHeight,
  }));
  expect(rowSizes.first).toBeGreaterThan(25);
  expect(rowSizes.scroll).toBeGreaterThan(rowSizes.viewport);
  await availableList.evaluate(list => { list.scrollTop = list.scrollHeight; });
  await expect(columns.locator("[data-sc-picker-filter]")).toBeInViewport();
  await availableList.locator("[data-sc-picker-available-item]").last().focus();
  await page.keyboard.press("Tab");
  await expect(columns.locator("[data-sc-picker-available-close]")).toBeFocused();
  await columns.locator('[data-sc-picker-available-item][data-field="id"]').click();
  await expect(columns.locator(".sc-picker-available-pane")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(columns.locator(".sc-picker-available-pane")).toBeHidden();
  await expect(columns.locator("[data-sc-picker-available-toggle]")).toBeFocused();

  await filters.locator("[data-sc-picker-available-toggle]").click();
  await expect(filters.locator(".sc-picker-available-pane")).toBeVisible();
  await filters.locator("[data-sc-picker-available-close]").click();
  await expect(filters.locator(".sc-picker-available-pane")).toBeHidden();

  await columns.locator("[data-sc-picker-set]").evaluate(list => {
    for (let index = 0; index < 12; index += 1) {
      const item = document.createElement("article");
      item.className = "sc-picker-set-item";
      item.style.minHeight = "80px";
      item.textContent = `Selected field ${index}`;
      list.appendChild(item);
    }
  });
  const setScroll = await columns.locator("[data-sc-picker-set]").evaluate(list => ({
    overflow: getComputedStyle(list).overflowY,
    maxHeight: getComputedStyle(list).maxHeight,
    scroll: list.scrollHeight,
    viewport: list.clientHeight,
  }));
  expect(setScroll.overflow).toBe("visible");
  expect(setScroll.maxHeight).toBe("none");
  expect(setScroll.scroll).toBe(setScroll.viewport);
  const pageScroll = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  expect(pageScroll).toBeGreaterThan(0);

  await page.setViewportSize({width: 1600, height: 900});
  await expect(columns.locator(".sc-picker-available-pane")).toBeVisible();
  await expect(columns.locator("[data-sc-picker-available-toggle]")).toBeHidden();
});

test("a loaded saved view stays identified while its query is rerun", async ({page}) => {
  await page.route("http://saved.test/**", route => route.fulfill({
    contentType: "text/html",
    body: `<section id="selecto-surface-orders" hx-ws:connect="/explorer/orders/ws" data-sc-query-params="enabled">
      <div class="sc-workspace"><aside class="sc-builder" data-sc-builder-shell="orders">
        <form action="/explorer/orders" method="get" data-sc-builder="orders"
          data-sc-builder-query hx-ws:send>
          <input name="q" value="1"><input name="field" value="city">
          <input name="page" value="1">
          <input type="hidden" name="saved_query_id" value="user:Daily">
          <button type="submit">Run query</button>
        </form>
        <form class="sc-saved-query-form" data-sc-saved-original-url="/explorer/orders?q=1&amp;field=id&amp;page=1"
          data-sc-saved-name="Daily">
          <input name="saved_query_url" value="/explorer/orders?q=1&amp;field=id&amp;page=1">
          <input name="return_to" value="/explorer/orders?q=1&amp;field=id&amp;page=1">
          <p data-sc-saved-edit-status>Editing Daily — unchanged</p>
        </form>
      </aside></div>
    </section>`,
  }));
  await page.goto("http://saved.test/explorer/orders?q=1&saved_query_id=user%3ADaily");
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.querySelector("[data-sc-builder-query]")
    .dispatchEvent(new Event("submit", {bubbles: true, cancelable: true})));
  await expect(page.locator('.sc-saved-query-form input[name="saved_query_url"]'))
    .toHaveValue(/saved_query_id=user%3ADaily/);
  await page.evaluate(() => document.dispatchEvent(new CustomEvent(
    "htmx:ws:after:message:incoming", {detail: {message: {json: async () => ({
      selecto: {url: "/explorer/orders?q=1&field=city&page=1"},
    })}}},
  )));
  await expect(page.locator("[data-sc-saved-edit-status]"))
    .toHaveText("Editing Daily — unsaved changes");
  await expect(page).toHaveURL(/saved_query_id=user%3ADaily/);
});

test("wide detail results remain inside a bounded host layout", async ({page}) => {
  await page.setViewportSize({width: 1400, height: 900});
  await page.setContent(`
    <main data-test-host style="width:1000px;margin:0 20px;overflow:hidden">
      <section class="sc-surface">
        <div class="sc-workspace">
          <aside class="sc-builder"><div data-sc-builder-content>
            <div class="sc-builder-tabs"><button class="sc-builder-tab">View</button></div>
            <form>
              <section class="sc-query-summary">
                <div class="sc-query-summary-heading"><strong>Detail results</strong></div>
                <div class="sc-query-summary-chips">
                  <span>Primary Representative User ID In 25330,25558,26107,25605,26198,26293,25862,25352,25749,25341</span>
                </div>
              </section>
              <section class="sc-query-library"><label>Named view<select><option>North Yard order callbacks</option></select></label></section>
              <fieldset class="sc-result-view-controls">
                <label class="sc-row-click-control"><span>Row click</span><select><option>No row action</option></select></label>
                <fieldset class="sc-picker-fieldset"><legend>Columns</legend><div class="sc-list-picker">
                  <section class="sc-picker-pane">Available</section>
                  <section class="sc-picker-pane sc-picker-set-pane">Set</section>
                </div></fieldset>
              </fieldset>
            </form>
          </div></aside>
          <section class="sc-results">
            <header class="sc-result-meta"><h2>Detail results</h2></header>
            <div class="sc-table-wrap">
              <table style="min-width:1400px"><thead><tr>
                <th>Identifier</th><th>Customer</th><th>Origin</th><th>Destination</th>
                <th>Available pickup</th><th>Due date</th><th>Status</th><th>Notes</th>
              </tr></thead><tbody><tr>
                <td>12345</td><td>Example customer</td><td>Toronto, ON</td><td>Denver, CO</td>
                <td>2026-09-22</td><td>2026-09-24</td><td>Available</td><td>Wide result data</td>
              </tr></tbody></table>
            </div>
          </section>
        </div>
      </section>
    </main>
  `);
  await page.addStyleTag({path: stylesheet});

  const layout = await page.evaluate(() => {
    const bounds = selector => document.querySelector(selector).getBoundingClientRect();
    const host = bounds("[data-test-host]");
    const workspace = bounds(".sc-workspace");
    const builder = bounds(".sc-builder");
    const results = bounds(".sc-results");
    const tableWrap = document.querySelector(".sc-table-wrap");
    const builderContent = document.querySelector("[data-sc-builder-content]");
    const builderForm = document.querySelector(".sc-builder form");
    return {
      hostRight: host.right,
      workspaceRight: workspace.right,
      builderRight: builder.right,
      resultsLeft: results.left,
      resultsRight: results.right,
      tableClientWidth: tableWrap.clientWidth,
      tableScrollWidth: tableWrap.scrollWidth,
      builderContentClientWidth: builderContent.clientWidth,
      builderContentScrollWidth: builderContent.scrollWidth,
      builderFormClientWidth: builderForm.clientWidth,
      builderFormScrollWidth: builderForm.scrollWidth,
    };
  });

  expect(layout.workspaceRight).toBeLessThanOrEqual(layout.hostRight + 1);
  expect(layout.resultsRight).toBeLessThanOrEqual(layout.workspaceRight + 1);
  expect(layout.builderRight).toBeLessThanOrEqual(layout.resultsLeft + 1);
  expect(layout.tableScrollWidth).toBeGreaterThan(layout.tableClientWidth);
  expect(layout.builderContentScrollWidth).toBeLessThanOrEqual(layout.builderContentClientWidth);
  expect(layout.builderFormScrollWidth).toBeLessThanOrEqual(layout.builderFormClientWidth);
});

test("a live Explorer builder sends its complete query over the WebSocket", async ({page}) => {
  await page.route("http://selecto.test/**", route => route.fulfill({
    contentType: "text/html",
    body: `
      <section id="selecto-channel-quotes" hx-ext="ws" hx-ws:connect="/explorer/quote/ws">
        <span data-selecto-connection>Connecting</span>
        <section id="selecto-surface-quotes" data-sc-query-params="enabled">
          <div data-sc-workspace>
            <aside data-sc-builder-shell="quotes" data-sc-builder-collapsed="false">
              <form action="/explorer/quote" method="get" hx-ws:send hx-trigger="submit"
                data-sc-builder="quotes">
                <input name="q" value="1">
                <input name="view" value="detail">
                <input name="field" value="id">
                <input name="query_library_segment" value="active">
                <input name="page" value="1">
                <button type="submit">Run query</button>
              </form>
            </aside>
            <section id="selecto-results-quotes" class="sc-results">Quote rows</section>
          </div>
        </section>
      </section>
    `,
  }));
  await page.addInitScript(() => {
    class FakeWebSocket extends EventTarget {
      static CONNECTING = 0;
      static OPEN = 1;
      static CLOSING = 2;
      static CLOSED = 3;
      constructor(url) {
        super();
        this.url = url;
        this.readyState = FakeWebSocket.CONNECTING;
        window.fakeSelectoSocket = this;
        queueMicrotask(() => {
          this.readyState = FakeWebSocket.OPEN;
          this.dispatchEvent(new Event("open"));
        });
      }
      send(message) {
        window.fakeSelectoMessages ||= [];
        window.fakeSelectoMessages.push(message);
      }
      close() {
        this.readyState = FakeWebSocket.CLOSED;
        this.dispatchEvent(new CloseEvent("close", {code: 1000}));
      }
    }
    window.WebSocket = FakeWebSocket;
  });
  await page.goto("http://selecto.test/explorer/quote");
  await page.addScriptTag({path: htmxBundle});
  await page.addScriptTag({path: websocketBundle});
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => {
    window.htmx.process(document.body);
    document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true}));
  });
  await expect(page.locator("[data-selecto-connection]")).toHaveText("Live");

  await page.locator('button[type="submit"]').click();

  await expect.poll(() => page.evaluate(() => window.fakeSelectoMessages?.length || 0)).toBe(1);
  const payload = await page.evaluate(() => JSON.parse(window.fakeSelectoMessages[0]));
  expect(payload).toMatchObject({
    q: "1",
    view: "detail",
    field: "id",
    query_library_segment: "active",
    render_scope: "results",
  });
});

test("pagination shows the chosen page loading until its WebSocket results arrive", async ({page}) => {
  await page.route("http://selecto.test/**", route => route.fulfill({
    contentType: "text/html",
    body: `<section id="selecto-channel-truck" hx-ext="ws" hx-ws:connect="/explorer/truck/ws">
      <section id="selecto-surface-truck" data-sc-query-params="enabled"><section id="selecto-results-truck">
        <nav class="sc-pagination"><span>Page 1 of 3
          <span data-sc-pagination-status role="status" aria-live="polite" hidden></span></span>
          <form action="/explorer/truck" method="get" hx-ws:send>
            <input name="render_scope" value="results"><input name="q" value="1">
            <button type="submit" name="page" value="2">2</button>
            <button type="submit" name="page" value="3">3</button>
          </form>
        </nav>
      </section></section>
    </section>`,
  }));
  await page.addInitScript(() => {
    class FakeWebSocket extends EventTarget {
      static CONNECTING = 0;
      static OPEN = 1;
      static CLOSING = 2;
      static CLOSED = 3;
      constructor() {
        super();
        this.readyState = FakeWebSocket.CONNECTING;
        window.fakeSelectoSocket = this;
        queueMicrotask(() => {
          this.readyState = FakeWebSocket.OPEN;
          this.dispatchEvent(new Event("open"));
        });
      }
      send(message) { window.fakeSelectoMessage = JSON.parse(message); }
      close() { this.readyState = FakeWebSocket.CLOSED; }
    }
    window.WebSocket = FakeWebSocket;
  });
  await page.goto("http://selecto.test/explorer/truck");
  await page.addStyleTag({path: stylesheet});
  await page.addScriptTag({path: htmxBundle});
  await page.addScriptTag({path: websocketBundle});
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => window.htmx.process(document.body));

  const navigation = page.locator(".sc-pagination");
  await navigation.locator('button[value="2"]').click();
  await expect(navigation).toHaveClass(/is-loading/);
  await expect(navigation.locator("[data-sc-pagination-status]"))
    .toHaveText("Loading page 2…");
  await expect(navigation.locator('button[value="2"]')).toHaveClass(/is-loading/);
  await expect(navigation.locator("form")).toHaveAttribute("aria-busy", "true");
  expect(await navigation.locator('button[value="2"]').evaluate(button =>
    getComputedStyle(button, "::before").content
  )).toBe('""');
  expect(new URL(page.url()).searchParams.get("page")).toBe("2");
  await expect.poll(() => page.evaluate(() => window.fakeSelectoMessage?.page)).toBe("2");

  await page.evaluate(() => {
    const requestId = window.fakeSelectoMessage.selecto_request_id;
    window.fakeSelectoSocket.dispatchEvent(new MessageEvent("message", {data: JSON.stringify({
      content: '<section id="selecto-results-truck">Page 2 results</section>',
      target: "#selecto-results-truck",
      swap: "outerHTML",
      selecto: {request_id: requestId},
    })}));
  });
  await expect(page.locator("#selecto-results-truck")).toHaveText("Page 2 results");
  await expect(page.locator(".sc-pagination")).toHaveCount(0);
});

test("HTTP pagination fallback submits the clicked page and shows loading", async ({page}) => {
  await load(page, `<nav class="sc-pagination"><span>Page 1 of 3
      <span data-sc-pagination-status role="status" aria-live="polite" hidden></span></span>
    <form action="/explorer/truck" method="get" hx-ws:send>
      <input name="q" value="1">
      <button type="submit" name="page" value="2">2</button>
      <button type="submit" name="page" value="3">3</button>
    </form></nav>`);
  await page.evaluate(() => {
    HTMLFormElement.prototype.submit = function () {
      window.selectoHttpFallback = Object.fromEntries(new FormData(this));
    };
  });
  const navigation = page.locator(".sc-pagination");
  await navigation.locator('button[value="3"]').click();
  await expect(navigation.locator("[data-sc-pagination-status]"))
    .toHaveText("Loading page 3…");
  await expect(navigation.locator('button[value="3"]')).toHaveClass(/is-loading/);
  await expect(navigation.locator('button[value="3"]')).toBeDisabled();
  await expect(navigation.locator('button[value="2"]')).not.toHaveAttribute("disabled");
  expect(await page.evaluate(() => window.selectoHttpFallback)).toEqual({q: "1", page: "3"});
});

test("strict style-src needs no inline style for heat, rollup indents or the no-script chart", async ({browser}) => {
  const strict = "default-src 'self'; script-src 'self'; style-src 'self'";
  const html = `<!doctype html><html><head><link rel="stylesheet" href="/selecto-components.css"></head><body>
    <div class="sc-grid-legend-scale"><span class="sc-heat-0"></span><span class="sc-heat-9"></span></div>
    <table class="sc-aggregate-grid"><tbody><tr><td class="sc-grid-cell sc-heat-9">9</td></tr></tbody></table>
    <button class="sc-drilldown-value sc-rollup-level-1">One</button>
    <button class="sc-drilldown-value sc-rollup-level-3">Three</button>
    <div class="sc-chart" data-sc-chart><div class="sc-chart-canvas"><canvas></canvas></div>
      <div class="sc-chart-fallback">Fallback values</div></div></body></html>`;
  for (const javaScriptEnabled of [true, false]) {
    const context = await browser.newContext({javaScriptEnabled});
    const page = await context.newPage();
    const violations = [];
    page.on("console", message => { if (/Content Security Policy/.test(message.text())) violations.push(message.text()); });
    await page.route("http://selecto.test/**", route => route.request().url().endsWith(".css")
      ? route.fulfill({path: stylesheet, contentType: "text/css"})
      : route.fulfill({body: html, contentType: "text/html", headers: {"Content-Security-Policy": strict}}));
    await page.goto("http://selecto.test/explorer");
    await expect(page.locator(".sc-grid-legend-scale > .sc-heat-0"))
      .not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(page.locator("td.sc-heat-9")).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await expect(page.locator(".sc-rollup-level-1")).toHaveCSS("padding-left", "0px");
    await expect(page.locator(".sc-rollup-level-3")).toHaveCSS("padding-left", "32px");
    await expect(page.locator(".sc-chart-canvas")).toHaveCSS("display", javaScriptEnabled ? "block" : "none");
    await expect(page.locator(".sc-chart-fallback")).toHaveCSS("display", javaScriptEnabled ? "none" : "block");
    expect(violations).toEqual([]);
    await context.close();
  }
});

test("a results-only graph swap keeps the no-JavaScript fallback hidden", async ({page}) => {
  await page.route("http://selecto.test/**", route => route.fulfill({
    contentType: "text/html",
    body: `
      <section id="selecto-channel-orders" hx-ext="ws" hx-ws:connect="/explorer/orders/ws">
        <section id="selecto-surface-orders" data-sc-chart-src="/chart.js" data-sc-query-params="enabled">
          <div data-sc-workspace>
            <form action="/explorer/orders" method="get" hx-ws:send hx-trigger="submit"
              data-sc-builder="orders">
              <input name="q" value="1"><input name="view" value="graph">
              <button type="submit">Run query</button>
            </form>
            <section id="selecto-results-orders" class="sc-results">Old results</section>
          </div>
        </section>
      </section>
    `,
  }));
  await page.route("http://selecto.test/chart.js", route => route.fulfill({
    path: chartBundle, contentType: "text/javascript",
  }));
  await page.addInitScript(() => {
    class FakeWebSocket extends EventTarget {
      static CONNECTING = 0;
      static OPEN = 1;
      static CLOSING = 2;
      static CLOSED = 3;
      constructor(url) {
        super();
        this.url = url;
        this.readyState = FakeWebSocket.CONNECTING;
        window.fakeSelectoSocket = this;
        queueMicrotask(() => {
          this.readyState = FakeWebSocket.OPEN;
          this.dispatchEvent(new Event("open"));
        });
      }
      send(message) { window.fakeSelectoMessage = message; }
      close() {
        this.readyState = FakeWebSocket.CLOSED;
        this.dispatchEvent(new CloseEvent("close", {code: 1000}));
      }
    }
    window.WebSocket = FakeWebSocket;
  });
  await page.goto("http://selecto.test/explorer/orders");
  await page.addStyleTag({path: stylesheet});
  await page.addScriptTag({path: htmxBundle});
  await page.addScriptTag({path: websocketBundle});
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => window.htmx.process(document.body));
  await page.locator('button[type="submit"]').click();
  await expect.poll(() => page.evaluate(() => window.fakeSelectoMessage)).toBeTruthy();
  await page.evaluate(() => {
    const content = `<section id="selecto-results-orders" class="sc-results">
      <div data-sc-chart data-chart-type="bar"
        data-chart-data='{"labels":["Jan"],"datasets":[{"label":"Orders","data":[3]}]}'
        aria-busy="true">
        <div class="sc-chart-canvas"><canvas></canvas></div>
        <div class="sc-chart-fallback">Fallback values</div>
      </div></section>`;
    window.fakeSelectoSocket.dispatchEvent(new MessageEvent("message", {
      data: JSON.stringify({content, target: "#selecto-results-orders", swap: "outerHTML"}),
    }));
  });
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  await expect(page.locator("[data-sc-chart]")).not.toHaveClass(/is-fallback/);
  await expect(page.locator("#selecto-results-orders noscript")).toHaveCount(0);
  expect(await page.locator("[data-sc-chart] .sc-chart-fallback").evaluate(
    element => getComputedStyle(element).display
  )).toBe("none");
  expect(await page.evaluate(() => window.Chart.getChart(
    document.querySelector("[data-sc-chart] canvas")
  ) !== undefined)).toBe(true);
});

test("a missing WebSocket connection falls back to the complete HTTP query", async ({page}) => {
  await load(page, `
    <section hx-ws:connect="/explorer/truck/ws">
      <span data-selecto-connection class="is-live">Live</span>
      <form action="/explorer/truck" method="get" hx-ws:send data-sc-builder>
        <input name="q" value="1">
        <input name="field" value="id">
        <input name="selecto_request_id" value="selecto-stale-request">
        <button type="submit">Run query</button>
      </form>
    </section>
  `);
  await page.evaluate(() => {
    HTMLFormElement.prototype.submit = function () {
      window.selectoHttpFallback = {
        action: this.getAttribute("action"),
        values: Array.from(new FormData(this).entries()),
      };
    };
    const form = document.querySelector("[data-sc-builder]");
    form.dispatchEvent(new CustomEvent("htmx:ws:error", {
      bubbles: true,
      detail: {error: "Connection not open"},
    }));
  });

  await expect.poll(() => page.evaluate(() => window.selectoHttpFallback)).not.toBeNull();
  expect(await page.evaluate(() => window.selectoHttpFallback)).toEqual({
    action: "https://selecto.test/explorer/truck",
    values: [["q", "1"], ["field", "id"]],
  });
  await expect(page.locator("[data-selecto-connection]")).toHaveText("Reconnecting");
});

test("a message error does not mark an open WebSocket as reconnecting", async ({page}) => {
  await load(page, `
    <section hx-ws:connect="/explorer/truck/ws">
      <span data-selecto-connection>Connecting</span>
      <form hx-ws:send><button>Run</button></form>
    </section>
  `);
  await page.evaluate(() => {
    const connection = {socket: {readyState: WebSocket.OPEN}};
    const channel = document.querySelector('[hx-ws\\:connect]');
    channel._htmx = {ws: {connection}};
    channel.querySelector("form").dispatchEvent(new CustomEvent("htmx:ws:error", {
      bubbles: true,
      detail: {connection, error: new Error("response swap failed")},
    }));
  });

  await expect(page.locator("[data-selecto-connection]")).toHaveText("Live");
  await expect(page.locator("[data-selecto-connection]")).toHaveClass(/is-live/);
});

test("a closed hosted channel is rebuilt without rerunning its query", async ({page}) => {
  await load(page, `
    <section id="selecto-channel-trucks" hx-ext="ws" hx-ws:connect="/explorer/truck/ws">
      <span data-selecto-connection class="is-live">Live</span>
      <form action="/explorer/truck" method="get" hx-ws:send data-sc-builder>
        <input name="field" value="id">
        <button type="submit">Run query</button>
      </form>
    </section>
  `);
  await page.evaluate(() => {
    window.selectoRecoveryProcessCalls = 0;
    window.selectoUnexpectedSubmits = 0;
    window.htmx = {
      process(channel) {
        window.selectoRecoveryProcessCalls += 1;
        const connection = {socket: {readyState: WebSocket.OPEN}};
        channel._htmx = {ws: {connection}};
        channel.dispatchEvent(new CustomEvent("htmx:ws:after:connection", {
          bubbles: true,
          detail: {connection},
        }));
      },
    };
    document.querySelector("form").addEventListener("submit", () => {
      window.selectoUnexpectedSubmits += 1;
    });
    const channel = document.querySelector("#selecto-channel-trucks");
    const connection = {socket: {readyState: WebSocket.CLOSED}};
    channel._htmx = {ws: {connection}};
    channel.dispatchEvent(new CustomEvent("htmx:ws:close", {
      bubbles: true,
      detail: {connection, code: 1000},
    }));
  });

  await expect.poll(() => page.evaluate(() => window.selectoRecoveryProcessCalls)).toBe(1);
  await expect(page.locator("[data-selecto-connection]")).toHaveText("Live");
  await expect(page.locator('input[name="field"]')).toHaveValue("id");
  expect(await page.evaluate(() => window.selectoUnexpectedSubmits)).toBe(0);
});

test("a policy-rejected WebSocket does not enter a reconnect storm", async ({page}) => {
  await load(page, `
    <section id="selecto-channel-trucks" hx-ext="ws" hx-ws:connect="/explorer/truck/ws">
      <span data-selecto-connection>Live</span>
    </section>
  `);
  await page.evaluate(() => {
    window.selectoRecoveryProcessCalls = 0;
    window.htmx = {process() { window.selectoRecoveryProcessCalls += 1; }};
    const channel = document.querySelector("#selecto-channel-trucks");
    const connection = {socket: {readyState: WebSocket.CLOSED}};
    channel._htmx = {ws: {connection}};
    channel.dispatchEvent(new CustomEvent("htmx:ws:close", {
      bubbles: true,
      detail: {connection, code: 1008},
    }));
  });

  await expect(page.locator("[data-selecto-connection]")).toHaveText("Unavailable");
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => window.selectoRecoveryProcessCalls)).toBe(0);
});

test("a completed query refreshes the API console link outside the results swap", async ({page}) => {
  await load(page, `
    <section id="selecto-surface-orders" data-sc-query-params="enabled">
      <a data-sc-api-console href="/api2/orders/v1/console#request=old">API</a>
      <section id="selecto-results-orders">Rows</section>
    </section>
  `);
  await page.evaluate(() => {
    document.dispatchEvent(new CustomEvent("htmx:ws:after:message:incoming", {
      detail: {message: {json: () => Promise.resolve({
        selecto: {
          url: "/explorer/orders?q=1&query_library_segment=unassigned",
          api_console_control: '<a class="sc-button sc-secondary" data-sc-api-console ' +
            'target="_blank" rel="noopener" ' +
            'href="/api2/orders/v1/console#request=with-segment">API</a>',
        },
      })}},
    }));
  });

  await expect(page.locator("[data-sc-api-console]"))
    .toHaveAttribute("href", "/api2/orders/v1/console#request=with-segment");
  await expect(page.locator("[data-sc-api-console]"))
    .toHaveAttribute("target", "_blank");
});

test("a results-only query refreshes its permalink and exports without changing another Explorer", async ({page}) => {
  await load(page, `
    <section id="selecto-surface-products" data-sc-query-params="enabled">
      <div id="selecto-hero-actions-products" data-sc-hero-actions>
        <a href="/explore/products?view=detail">Permalink</a>
        <a data-sc-export-format="csv" href="/explore/products?view=detail&format=csv">CSV</a>
        <a data-sc-api-console href="/api/products#old">API</a>
      </div>
      <section id="selecto-results-products">Graph rows</section>
    </section>
    <section id="selecto-surface-orders" data-sc-query-params="enabled">
      <div id="selecto-hero-actions-orders" data-sc-hero-actions>
        <a href="/explore/orders?view=detail">Permalink</a>
        <a data-sc-api-console href="/api/orders#old">API</a>
      </div>
    </section>
  `);
  await page.evaluate(() => {
    document.dispatchEvent(new CustomEvent("htmx:ws:after:message:incoming", {
      detail: {message: {json: async () => ({
        target: "#selecto-results-products",
        selecto: {
          url: "/explore/products?view=graph&group=category.category_name&measure=count",
          hero_actions_control: '<div id="selecto-hero-actions-products" data-sc-hero-actions>' +
            '<a href="/explore/products?view=graph&amp;group=category.category_name&amp;measure=count">Permalink</a>' +
            '<a data-sc-export-format="csv" href="/explore/products?view=graph&amp;group=category.category_name&amp;measure=count&amp;format=csv">CSV</a>' +
            '<button data-sc-api-console disabled>API</button></div>',
          // Older metadata must not overwrite another Explorer's API control.
          api_console_control: '<button data-sc-api-console disabled>API</button>',
        },
      })}},
    }));
  });
  const actions = page.locator("#selecto-hero-actions-products");
  await expect(actions.getByRole("link", {name: "Permalink"})).toHaveAttribute("href",
    "/explore/products?view=graph&group=category.category_name&measure=count");
  await expect(actions.getByRole("link", {name: "CSV"})).toHaveAttribute("href",
    "/explore/products?view=graph&group=category.category_name&measure=count&format=csv");
  await expect(actions.getByRole("button", {name: "API"})).toBeDisabled();
  await expect(page.locator("#selecto-hero-actions-orders").getByRole("link", {name: "Permalink"}))
    .toHaveAttribute("href", "/explore/orders?view=detail");
  await expect(page.locator("#selecto-hero-actions-orders [data-sc-api-console]"))
    .toHaveAttribute("href", "/api/orders#old");
  await expect(page.locator("#selecto-results-products")).toHaveText("Graph rows");
});

test("the builder tray collapses and expands in place", async ({page}) => {
  await load(page, `
    <div data-sc-workspace>
      <button data-sc-builder-toggle data-sc-builder-id="orders" aria-expanded="true">
        <span data-sc-builder-chevron>‹</span>
      </button>
      <aside data-sc-builder-shell="orders" data-sc-builder-collapsed="false"></aside>
    </div>
  `);

  const toggle = page.locator("[data-sc-builder-toggle]");
  const tray = page.locator("[data-sc-builder-shell]");
  await toggle.click();
  await expect(tray).toHaveClass(/is-collapsed/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle.locator("[data-sc-builder-chevron]")).toHaveText("›");
  await toggle.click();
  await expect(tray).not.toHaveClass(/is-collapsed/);
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
});

test("columns, measures, and filters can add the same field more than once", async ({page}) => {
  await load(page, `
    <form data-sc-builder>
      <label><input type="radio" name="view" value="detail" checked>Detail</label>
      <label><input type="radio" name="view" value="graph">Graph</label>
      <div data-sc-picker-root data-sc-picker-kind="field" data-sc-picker-max="10">
        <div data-sc-picker-available>
          <button class="sc-picker-choice" type="button" data-sc-picker-action="add" data-sc-picker-available-item
            data-sc-picker-repeatable data-field="created_on" data-label="Created"
            data-type="datetime" data-search="created datetime">Add Created</button>
        </div>
        <span data-sc-picker-available-count></span><span data-sc-picker-set-count></span>
        <div data-sc-picker-set><p class="sc-picker-empty">Choose fields.</p></div>
      </div>
      <div data-sc-filter-root data-sc-filter-max="10">
        <div data-sc-filter-available>
          <button class="sc-picker-choice" type="button" data-sc-filter-action="add" data-sc-filter-available-item
            data-field="created_on" data-label="Created" data-type="datetime"
            data-search="created datetime">Add Created filter</button>
        </div>
        <span data-sc-filter-available-count></span><span data-sc-filter-set-count></span>
        <div data-sc-filter-set><p class="sc-picker-empty">Choose filters.</p></div>
      </div>
      <div data-sc-picker-root data-sc-picker-kind="measure" data-sc-picker-max="10">
        <div data-sc-picker-available>
          <button class="sc-picker-choice" type="button" data-sc-picker-action="add" data-sc-picker-available-item
            data-sc-picker-repeatable data-field="quoted_amount" data-label="Quoted Amount"
            data-type="decimal" data-default-function="sum"
            data-search="customer price decimal">Add Quoted Amount</button>
        </div>
        <span data-sc-picker-available-count></span><span data-sc-picker-set-count></span>
        <div data-sc-picker-set><p class="sc-picker-empty">Choose measures.</p></div>
      </div>
    </form>
  `);
  await page.addStyleTag({path: stylesheet});

  const addColumn = page.locator('[data-sc-picker-kind="field"] [data-sc-picker-action="add"]');
  const unpickedBackground = await addColumn.evaluate((node) => getComputedStyle(node).backgroundColor);
  await addColumn.click();
  await addColumn.click();
  await expect(page.locator('[data-sc-picker-set-item][data-field="created_on"]')).toHaveCount(2);
  await expect(page.locator('[data-sc-picker-set-item][data-field="created_on"] .sc-picker-set-label small').first())
    .toHaveText("created_on - datetime");
  await expect(addColumn).toBeVisible();
  await expect(addColumn).toHaveClass(/sc-is-picked/);
  const columnTone = (await addColumn.getAttribute("class")).match(/sc-pick-tone-\d/)[0];
  await expect(page.locator('[data-sc-picker-set-item][data-field="created_on"]').first())
    .toHaveClass(new RegExp(columnTone));
  await expect(page.locator('[data-sc-picker-set-item][data-field="created_on"]').last())
    .toHaveClass(new RegExp(columnTone));
  await page.mouse.move(0, 0);
  const pickedBackground = await addColumn.evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(pickedBackground).not.toBe(unpickedBackground);
  expect(pickedBackground).toBe(await page.locator('[data-sc-picker-set-item][data-field="created_on"]').first()
    .evaluate((node) => getComputedStyle(node).backgroundColor));

  const addMeasure = page.locator('[data-sc-picker-kind="measure"] [data-sc-picker-action="add"]');
  await addMeasure.click();
  await addMeasure.click();
  await expect(page.locator(
    '[data-sc-picker-kind="measure"] [data-sc-picker-set-item][data-field="quoted_amount"]'
  )).toHaveCount(2);
  await expect(page.locator('[data-sc-picker-kind="measure"] select[name="measure_chart_type"]')).toHaveCount(2);
  await expect(page.locator('[data-sc-picker-kind="measure"] select[name="measure_axis"]')).toHaveCount(2);
  await expect(page.locator('[data-sc-picker-kind="measure"] input[name="measure_stack"]')).toHaveCount(2);
  await expect(page.locator('[data-sc-picker-kind="measure"] input[name="measure_color"]')).toHaveCount(2);
  expect(await page.locator('[data-sc-picker-kind="measure"] select[name="measure_ignore_nulls"]')
    .evaluateAll(selects => selects.map(select => select.value))).toEqual(["auto", "auto"]);
  await expect(page.locator('[data-sc-picker-kind="measure"] select[name="measure_transform"]')).toHaveCount(2);
  expect(await page.locator('[data-sc-picker-kind="measure"] input[name="measure_series_id"]')
    .evaluateAll(inputs => inputs.map(input => input.value))).toEqual(["series_1", "series_2"]);
  await page.locator('[data-sc-picker-kind="measure"] details').first().locator("summary").click();
  const autoColor = page.locator('[data-sc-picker-kind="measure"] [data-sc-measure-color-auto]').first();
  const colorPicker = page.locator('[data-sc-picker-kind="measure"] [data-sc-measure-color-picker]').first();
  await expect(autoColor).toBeChecked();
  await expect(colorPicker).toBeDisabled();
  // Series settings belong to Graph; the same measure can also be used in Detail.
  await expect(autoColor).toBeHidden();
  await page.getByLabel("Graph", {exact: true}).check();
  await expect(autoColor).toBeVisible();
  await autoColor.uncheck();
  await expect(colorPicker).toBeEnabled();
  await colorPicker.fill("#123456");
  await expect(page.locator('[data-sc-picker-kind="measure"] input[name="measure_color"]').first())
    .toHaveValue("#123456");
  const firstTransform = page.locator('[data-sc-picker-kind="measure"] select[name="measure_transform"]').first();
  await firstTransform.selectOption("moving_average");
  await expect(page.locator('[data-sc-picker-kind="measure"] [data-sc-measure-transform-window]').first())
    .toBeVisible();
  const alphaControl = page.locator('[data-sc-picker-kind="measure"] [data-sc-measure-transform-alpha]').first();
  await expect(alphaControl).toBeHidden();
  await firstTransform.selectOption("exponential_moving_average");
  await expect(alphaControl).toBeVisible();
  await expect(page.locator('[data-sc-picker-kind="measure"] [data-sc-measure-transform-window]').first())
    .toBeHidden();
  await expect(alphaControl.locator("input")).toHaveValue("0.5");
  await expect(alphaControl.locator("small")).toHaveText("Higher follows recent values more closely.");
  await alphaControl.locator("input").fill("0.2");
  await firstTransform.selectOption("");
  await expect(alphaControl).toBeHidden();
  await firstTransform.selectOption("exponential_moving_average");
  await expect(alphaControl).toBeVisible();
  await expect(alphaControl.locator("input")).toHaveValue("0.2");
  await page.getByLabel("Detail", {exact: true}).check();
  await expect(autoColor).toBeHidden();
  expect(await page.locator("form").evaluate(form => new FormData(form).getAll("measure_color")))
    .toEqual(["#123456", ""]);
  expect(await page.locator("form").evaluate(form => new FormData(form).getAll("measure_transform_alpha")))
    .toEqual(["0.2", "0.5"]);
  await page.getByLabel("Graph", {exact: true}).check();
  await expect(autoColor).not.toBeChecked();
  await expect(colorPicker).toHaveValue("#123456");
  await expect(addMeasure).toBeVisible();

  const addFilter = page.locator('[data-sc-filter-action="add"]');
  await addFilter.click();
  await addFilter.click();
  await expect(page.locator('[data-sc-filter-set-item][data-field="created_on"]')).toHaveCount(2);
  await expect(page.locator('[data-sc-filter-set-item][data-field="created_on"] .sc-filter-set-heading small').first())
    .toHaveText("created_on - datetime");
  await expect(addFilter).toBeVisible();
  await expect(addFilter).toHaveClass(/sc-is-picked/);
  const filterTone = (await addFilter.getAttribute("class")).match(/sc-pick-tone-\d/)[0];
  await expect(page.locator('[data-sc-filter-set-item][data-field="created_on"]').first())
    .toHaveClass(new RegExp(filterTone));
  await page.mouse.move(0, 0);
  expect(await addFilter.evaluate((node) => getComputedStyle(node).backgroundColor))
    .toBe(await page.locator('[data-sc-filter-set-item][data-field="created_on"]').first()
      .evaluate((node) => getComputedStyle(node).backgroundColor));
  await page.locator('[data-sc-filter-set-item][data-field="created_on"] [data-sc-filter-action="remove"]').first().click();
  await expect(addFilter).toHaveClass(/sc-is-picked/);
  await page.locator('[data-sc-filter-set-item][data-field="created_on"] [data-sc-filter-action="remove"]').click();
  await expect(addFilter).not.toHaveClass(/sc-is-picked/);
});

test("server-rendered set items highlight their available choices on initialization", async ({page}) => {
  await load(page, `<form data-sc-builder>
    <div data-sc-picker-root data-sc-picker-kind="field" data-sc-picker-max="10">
      <div data-sc-picker-available><button class="sc-picker-choice" data-sc-picker-available-item
        data-field="billto.party_name">Company Name</button></div>
      <div data-sc-picker-set><article class="sc-picker-set-item" data-sc-picker-set-item
        data-field="billto.party_name"></article></div>
    </div>
    <div data-sc-filter-root data-sc-filter-max="10">
      <div data-sc-filter-available><button class="sc-picker-choice" data-sc-filter-available-item
        data-field="created_on">Created</button></div>
      <div data-sc-filter-set><article class="sc-filter-set-item" data-sc-filter-set-item
        data-field="created_on"></article></div>
    </div>
  </form>`);
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded")));
  await expect(page.locator("[data-sc-picker-available-item]")).toHaveClass(/sc-is-picked/);
  await expect(page.locator("[data-sc-picker-set-item]")).toHaveClass(/sc-is-picked/);
  await expect(page.locator("[data-sc-filter-available-item]")).toHaveClass(/sc-is-picked/);
  await expect(page.locator("[data-sc-filter-set-item]")).toHaveClass(/sc-is-picked/);
});

test("date-only values remain stable for datetime filters", async ({page}) => {
  await load(page, `
    <article data-sc-filter-set-item data-field="timestamp" data-label="Created"
      data-type="utc_datetime">
      <div class="sc-filter-editor">
        <select name="filter_op">
          <option value="gte" selected>on or after</option>
          <option value="lt">before</option>
        </select>
        <div data-sc-filter-values>
          <input type="date" name="filter_value" value="2024-10-01">
          <input type="hidden" name="filter_value_end" value="">
        </div>
      </div>
    </article>
  `);

  await page.locator('[name="filter_op"]').selectOption("lt");
  await expect(page.locator('[name="filter_value"]')).toHaveAttribute("type", "date");
  await expect(page.locator('[name="filter_value"]')).toHaveValue("2024-10-01");
});

test("new text filters expose literal prefix, contains and suffix operators without losing input", async ({page}) => {
  await load(page, `<form data-sc-builder="quote">
    <div data-sc-filter-root data-sc-filter-max="10">
      <div data-sc-filter-available>
        <button type="button" data-sc-filter-action="add" data-sc-filter-available-item
          data-field="customer_display_name" data-label="Customer Name" data-type="string">Add Name</button>
      </div>
      <span data-sc-filter-available-count></span><span data-sc-filter-set-count></span>
      <div data-sc-filter-set></div>
    </div>
  </form>`);
  await page.locator('[data-sc-filter-action="add"]').click();
  const item = page.locator('[data-sc-filter-set-item]');
  await item.locator('[name="filter_value"]').fill('Acme%_!');
  for (const op of ["starts_with", "starts_with_ci", "text_contains", "text_contains_ci", "ends_with", "ends_with_ci"]) {
    await item.locator('[name="filter_op"]').selectOption(op);
    await expect(item.locator('[name="filter_value"]')).toHaveValue('Acme%_!');
    await expect(item.locator('[name="filter_value"]')).toHaveAttribute('type', 'text');
    await expect(item.locator('[name="filter_op"] option:checked')).toContainText(op.endsWith('_ci') ? 'ignore case' : 'match case');
    await expect(item).not.toHaveClass(/is-draft/);
  }
  await item.locator('[name="filter_promote_index"]').check();
  const submitted = await page.locator('form').evaluate((form) => Object.fromEntries(new FormData(form)));
  expect(submitted.filter_op).toBe('ends_with_ci');
  expect(submitted.filter_value).toBe('Acme%_!');
  expect(submitted.filter_promote_index).toBe('1');
});

test("Yes/No choice filters on booleans offer only boolean operators", async ({page}) => {
  await load(page, `<form data-sc-builder="orders">
    <div data-sc-filter-root data-sc-filter-max="10">
      <div data-sc-filter-available>
        <button type="button" data-sc-filter-action="add" data-sc-filter-available-item
          data-field="consolidate_ready" data-label="Consolidation prerequisites met"
          data-type="boolean" data-sc-filter-choices='[{"value":"true","label":"Yes"},{"value":"false","label":"No"}]'
          data-search="consolidation prerequisites">Add Consolidation prerequisites met</button>
      </div>
      <span data-sc-filter-available-count></span><span data-sc-filter-set-count></span>
      <div data-sc-filter-set></div>
    </div>
  </form>`);
  await page.locator('[data-sc-filter-action="add"]').click();
  const item = page.locator('[data-sc-filter-set-item]');
  const operator = item.locator('[name="filter_op"]');
  await expect(operator).toHaveValue("eq");
  await expect(operator.locator("option")).toHaveText(["equals", "is empty", "is not empty"]);
  const choices = item.locator('[data-sc-filter-choice-select]');
  await expect(choices.locator("option")).toContainText(["Yes", "No"]);
  await choices.selectOption("false");
  await expect(item.locator('[name="filter_value"]')).toHaveValue("false");
});

test("CustomOption filters offer named multi-select choices and retain IDs", async ({page}) => {
  await load(page, `<form data-sc-builder="quote">
    <div data-sc-filter-root data-sc-filter-max="10">
      <div data-sc-filter-available>
        <button type="button" data-sc-filter-action="add" data-sc-filter-available-item
          data-field="billing_option_2.option_item_id" data-label="Billing Class (Quote)"
          data-type="integer" data-sc-filter-choices='[{"value":"191","label":"Corporate"},{"value":"192","label":"Retail"}]'
          data-search="billing class quote">Add Billing Class</button>
      </div>
      <span data-sc-filter-available-count></span><span data-sc-filter-set-count></span>
      <div data-sc-filter-set></div>
    </div>
  </form>`);
  await page.locator('[data-sc-filter-action="add"]').click();
  const item = page.locator('[data-sc-filter-set-item]');
  await expect(item.locator('[name="filter_op"]')).toHaveValue("in");
  const choices = item.locator('[data-sc-filter-choice-select]');
  await expect(choices).toBeVisible();
  await expect(choices.locator("option")).toHaveText(["Corporate", "Retail"]);
  await choices.selectOption(["191", "192"]);
  await expect(item.locator('[name="filter_value"]')).toHaveValue("191,192");
  await expect(item).not.toHaveClass(/is-draft/);
  await item.locator('[name="filter_op"]').selectOption("eq");
  await expect(item.locator('[data-sc-filter-choice-select]')).toBeVisible();
  await expect(item.locator('[name="filter_value"]')).toHaveValue("191");
  await item.locator('[data-sc-filter-choice-select]').selectOption("192");
  await expect(item.locator('[name="filter_value"]')).toHaveValue("192");
});

test("a saved CustomOption filter shows its selected names on initial load", async ({page}) => {
  await load(page, `<form data-sc-builder="quote">
    <article data-sc-filter-set-item data-field="billing_option_2.option_item_id"
      data-label="Billing Class (Quote)" data-type="integer"
      data-sc-filter-choices='[{"value":"191","label":"Corporate"},{"value":"192","label":"Retail"}]'>
      <div class="sc-filter-editor"><select name="filter_op"><option value="in" selected>one of</option></select>
        <div data-sc-filter-values><label>
          <input data-sc-filter-choice-value name="filter_value" value="191,192">
          <select data-sc-filter-choice-select multiple hidden aria-label="Choices for Billing Class (Quote)">
            <option value="191" selected>Corporate</option><option value="192" selected>Retail</option>
          </select>
        </label><input type="hidden" name="filter_value_end" value=""></div>
      </div>
    </article>
  </form>`);
  const select = page.locator('[data-sc-filter-choice-select]');
  await expect(select).toBeVisible();
  await expect(page.locator('[data-sc-filter-choice-value]')).toBeHidden();
  expect(await select.evaluate(element => Array.from(element.selectedOptions).map(option => option.text))).toEqual(
    ["Corporate", "Retail"]
  );
});

test("promoted CustomOption choices update the governed filter without showing IDs", async ({page}) => {
  await load(page, `<form id="selecto-query-quote" data-sc-builder="quote">
    <article data-sc-filter-set-item data-field="billing_option_2.option_item_id"
      data-filter-instance="1" data-label="Billing Class (Quote)" data-type="integer">
      <div class="sc-filter-editor"><select name="filter_op"><option value="in" selected>one of</option></select>
        <div data-sc-filter-values><input name="filter_value" value="191">
          <input type="hidden" name="filter_value_end" value=""></div>
      </div>
    </article>
  </form>
  <section data-sc-promoted-filters><button form="selecto-query-quote">Run query</button>
    <select multiple data-sc-promoted-filter-input="value"
      data-filter-field="billing_option_2.option_item_id" data-filter-instance="1"
      aria-label="Choices for Billing Class (Quote)">
      <option value="191" selected>Corporate</option><option value="192">Retail</option>
    </select>
  </section>`);
  const choices = page.getByLabel("Choices for Billing Class (Quote)");
  await choices.selectOption(["191", "192"]);
  await expect(page.locator('[name="filter_value"]')).toHaveValue("191,192");
  await expect(choices).toHaveText(/Corporate/);
});

test("a newly added Move Type filter can be promoted immediately", async ({page}) => {
  await load(page, `<form data-sc-builder="quote">
    <div data-sc-filter-root data-sc-filter-max="10">
      <div data-sc-filter-available><button type="button" data-sc-filter-action="add"
        data-sc-filter-available-item data-field="billing_option_1.option_item_id"
        data-label="Move Type (Quote)" data-type="integer"
        data-sc-filter-choices='[{"value":"71","label":"Open"},{"value":"72","label":"Enclosed"}]'
        data-search="move type">Add Move Type</button></div>
      <span data-sc-filter-available-count></span><span data-sc-filter-set-count></span>
      <div data-sc-filter-set></div>
    </div>
  </form>`);
  await page.locator('[data-sc-filter-action="add"]').click();
  const item = page.locator('[data-sc-filter-set-item]');
  const promote = item.getByLabel("Promote to View Controller");
  await expect(promote).toBeVisible();
  await expect(promote).toHaveValue("1");
  await promote.check();
  expect(await page.locator("form").evaluate(form =>
    new FormData(form).getAll("filter_promote_index"))).toEqual(["1"]);
});

test("saved ordinary alternatives keep editable filter values", async ({page}) => {
  await load(page, `<form data-sc-builder="quote" data-sc-builder-query>
    <fieldset data-sc-filter-clauses data-sc-filter-clause-mode="ordinary">
      <article data-sc-filter-clause="1"><div class="sc-filter-clause-conditions">
        <section data-sc-filter-condition data-field="billing_class_id"
          data-label="Billing Class ID" data-type="integer">
          <div class="sc-filter-editor">
            <select name="filter_op"><option value="eq" selected>equals</option>
              <option value="in">one of</option><option value="is_null">is empty</option></select>
            <div data-sc-filter-values><input name="filter_value" value="14">
              <input type="hidden" name="filter_value_end" value=""></div>
          </div>
        </section>
      </div></article>
    </fieldset>
  </form>`);
  await page.locator('[name="filter_op"]').selectOption("in");
  await expect(page.locator('[name="filter_value"]')).toHaveValue("14");
  await page.locator('[name="filter_value"]').fill("14,17");
  await expect(page.locator('[name="filter_value"]')).toHaveValue("14,17");
  await expect(page.locator('[data-sc-filter-condition]')).not.toHaveClass(/is-draft/);
});

test("mixed graph series configure independent left and right axes", async ({page}) => {
  await page.setContent(`
    <div data-sc-chart data-chart-type="bar"
      data-chart-data='{"labels":["Jan","Feb"],"axes":{"y":{"side":"left","label":"Count","unit":{"kind":"count"}},"y1":{"side":"right","label":"USD","unit":{"kind":"currency","code":"USD"},"stacked":true}},"datasets":[{"label":"Orders","data":[2,4],"rawData":[2,4],"unit":{"kind":"count"},"type":"bar","scType":"bar","yAxisID":"y"},{"label":"Revenue","data":[10,15],"rawData":[10,20],"unit":{"kind":"currency","code":"USD"},"transforms":["moving_average"],"type":"line","scType":"line","yAxisID":"y1"},{"label":"Haul cost","data":[4,5],"unit":{"kind":"currency","code":"USD"},"type":"bar","scType":"bar","yAxisID":"y1","stack":"expenses"},{"label":"Crew cost","data":[2,3],"unit":{"kind":"currency","code":"USD"},"type":"bar","scType":"bar","yAxisID":"y1","stack":"expenses"}]}'
    ><canvas></canvas>
      <form data-sc-graph-drilldown="1"><button>Drill down</button></form>
    </div>
  `);
  await page.evaluate(() => {
    window.Chart = function (_canvas, config) {
      window.capturedChartConfig = config;
      window.capturedCurrencyTick = config.options.scales.y1.ticks.callback(1234.5);
      window.capturedCurrencyTooltip = config.options.plugins.tooltip.callbacks.label({
        dataset: config.data.datasets[1], parsed: {y: 15}, raw: 15
      });
      this.destroy = function () {};
    };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect.poll(() => page.evaluate(() => Boolean(window.capturedChartConfig))).toBe(true);
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  await expect(page.locator("[data-sc-chart]")).toHaveAttribute("aria-busy", "false");
  const chart = await page.evaluate(() => window.capturedChartConfig);
  expect(chart.data.datasets.map(dataset => [dataset.type, dataset.yAxisID, dataset.stack || ""]))
    .toEqual([
      ["bar", "y", ""], ["line", "y1", ""],
      ["bar", "y1", "expenses"], ["bar", "y1", "expenses"]
    ]);
  expect(chart.options.scales.y.position).toBe("left");
  expect(chart.options.scales.y1.position).toBe("right");
  expect(chart.options.scales.y1.stacked).toBe(true);
  expect(chart.options.scales.x.stacked).toBe(true);
  expect(chart.options.scales.y1.grid.drawOnChartArea).toBe(false);
  // Count axes tick on whole numbers, so small counts never repeat a rounded label.
  expect(chart.options.scales.y.ticks.precision).toBe(0);
  expect(chart.options.scales.y1.ticks.precision).toBeUndefined();
  expect(await page.evaluate(() => window.capturedCurrencyTick)).toContain("1,234.5");
  expect(await page.evaluate(() => window.capturedCurrencyTooltip)).toContain("Revenue:");
  const axisDrilldown = await page.evaluate(() => {
    const form = document.querySelector('[data-sc-graph-drilldown="1"]');
    let submitted = false;
    form.addEventListener("submit", event => {
      event.preventDefault();
      submitted = true;
    });
    const chart = {
      canvas: {style: {}},
      scales: {x: {
        top: 100, bottom: 140, left: 20, right: 220,
        getValueForPixel: () => 1
      }}
    };
    window.capturedChartConfig.options.onHover({x: 120, y: 120}, [], chart);
    const cursor = chart.canvas.style.cursor;
    window.capturedChartConfig.options.onClick({x: 120, y: 120}, [], chart);
    return {submitted, cursor};
  });
  expect(axisDrilldown).toEqual({submitted: true, cursor: "pointer"});
});

test("breakout graph points and axis labels use their mapped drilldowns", async ({page}) => {
  await page.setContent(`
    <div data-sc-chart data-chart-type="line"
      data-chart-data='{"labels":["Jan"],"axisDrilldownIndices":[6],"datasets":[{"label":"Alex","data":[42],"drilldownIndices":[5]}]}'
    ><canvas></canvas>
      <form data-sc-graph-drilldown="5"><button>Representative and month</button></form>
      <form data-sc-graph-drilldown="6"><button>Month only</button></form>
    </div>
  `);
  await page.evaluate(() => {
    window.Chart = function (_canvas, config) {
      window.capturedChartConfig = config;
      this.destroy = function () {};
    };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect.poll(() => page.evaluate(() => Boolean(window.capturedChartConfig))).toBe(true);
  const submitted = await page.evaluate(() => {
    const result = [];
    document.querySelectorAll("form[data-sc-graph-drilldown]").forEach(form => {
      form.addEventListener("submit", event => {
        event.preventDefault();
        result.push(form.dataset.scGraphDrilldown);
      });
    });
    const chart = {
      canvas: {style: {}},
      scales: {x: {
        top: 100, bottom: 140, left: 20, right: 220,
        getValueForPixel: () => 0
      }}
    };
    window.capturedChartConfig.options.onClick(
      {x: 120, y: 80}, [{datasetIndex: 0, index: 0}], chart
    );
    window.capturedChartConfig.options.onClick({x: 120, y: 120}, [], chart);
    return result;
  });
  expect(submitted).toEqual(["5", "6"]);
});

test("a chart initialization failure reveals the fallback without flashing it first", async ({page}) => {
  await page.setContent(`
    <div data-sc-chart data-chart-type="bar" data-chart-data='{"labels":["Jan"],"datasets":[]}'
      aria-busy="true">
      <div class="sc-chart-canvas"><canvas></canvas></div>
      <div class="sc-chart-fallback">Fallback values</div>
    </div>
  `);
  await page.evaluate(() => {
    window.Chart = function () { throw new Error("chart failed"); };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-fallback/);
  await expect(page.locator("[data-sc-chart]")).not.toHaveClass(/is-ready/);
  await expect(page.locator("[data-sc-chart]")).toHaveAttribute("aria-busy", "false");
  await expect(page.locator("[data-sc-chart-error-notice]")).toBeVisible();
  await page.evaluate(() => {
    window.Chart = function () { this.destroy = function () {}; };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.locator("[data-sc-chart-retry]").click();
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  await expect(page.locator("[data-sc-chart-error-notice]")).toBeHidden();
});

test("a transient chart initialization failure retries automatically", async ({page}) => {
  await page.setContent(`
    <div data-sc-chart data-chart-type="bar" data-chart-data='{"labels":["Jan"],"datasets":[]}'
      aria-busy="true">
      <div class="sc-chart-canvas"><canvas></canvas></div>
      <div class="sc-chart-fallback">Fallback values</div>
    </div>
  `);
  await page.evaluate(() => {
    window.chartAttempts = 0;
    window.Chart = function () {
      window.chartAttempts += 1;
      if (window.chartAttempts === 1) throw new Error("layout was not ready");
      this.destroy = function () {};
    };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  expect(await page.evaluate(() => window.chartAttempts)).toBe(2);
});

test("a legacy Chart global does not prevent Chart.js from loading", async ({page}) => {
  await page.setContent(`
    <section data-sc-chart-src>
      <div data-sc-chart data-chart-type="bar" data-chart-data='{"labels":["Jan"],"datasets":[]}'
        aria-busy="true">
        <div class="sc-chart-canvas"><canvas></canvas></div>
        <div class="sc-chart-fallback">Fallback values</div>
      </div>
    </section>
  `);
  const source = [
      "window.Chart=function(){this.destroy=function(){}}",
      "window.Chart.register=function(){}",
      "window.Chart.getChart=function(){return null}",
      "window.Chart.version='loaded-chartjs'"
    ].join(";");
  await page.route("https://selecto.test/synthetic-chart.js", route =>
    route.fulfill({contentType: "application/javascript", body: source}));
  await page.evaluate(() => {
    window.Chart = function LegacyChart() {};
    document.querySelector("[data-sc-chart-src]").dataset.scChartSrc = "/synthetic-chart.js";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  expect(await page.evaluate(() => window.Chart.version)).toBe("loaded-chartjs");
});

test("switching to graph mode keeps a small category limit and removes page selection", async ({page}) => {
  await load(page, `
    <form data-sc-builder>
      <input type="radio" name="view" value="detail" checked>
      <input type="radio" name="view" value="graph">
      <fieldset data-sc-result-view-panel="detail"></fieldset>
      <fieldset data-sc-result-view-panel="summary" hidden disabled></fieldset>
      <fieldset data-sc-graph-options hidden disabled></fieldset>
      <fieldset data-sc-aggregate-options hidden disabled></fieldset>
      <label><span data-sc-limit-label>Rows</span>
        <select name="limit" data-sc-limit>
          <option value="50" selected>50</option><option value="250">250</option><option value="500">500</option>
        </select>
      </label>
      <label data-sc-page-control>Page<input name="page" value="4"></label>
    </form>
  `);
  await page.locator('input[name="view"][value="graph"]').check();
  await expect(page.locator('[data-sc-limit-label]')).toHaveText("Points");
  await expect(page.locator('[data-sc-limit]')).toHaveValue("50");
  await expect(page.locator('[data-sc-limit] option[value="50"]')).toBeEnabled();
  await expect(page.locator('[data-sc-page-control]')).toBeHidden();
  await expect(page.locator('[data-sc-page-control] input')).toBeDisabled();
  await expect(page.locator('[data-sc-page-control] input')).toHaveValue("1");
});

test("switching views keeps the other view's current selections for running and saving", async ({page}) => {
  await load(page, `
    <form data-sc-builder method="get" action="http://selecto.test/explorer/orders">
      <input type="radio" name="view" value="detail" checked>
      <input type="radio" name="view" value="aggregate">
      <fieldset data-sc-result-view-panel="detail">
        <input name="field" value="id"><input name="field_alias" value=""><input name="field_format" value="">
        <input name="field" value="status"><input name="field_alias" value="State"><input name="field_format" value="">
        <select name="order"><option value="id" selected>id</option></select>
        <select name="direction"><option value="desc" selected>desc</option></select>
        <input type="hidden" name="group" value="status"><input type="hidden" name="measure" value="count">
      </fieldset>
      <fieldset data-sc-result-view-panel="summary" hidden disabled>
        <input name="group" value="status"><input name="measure" value="count">
        <input type="hidden" name="field" value="id"><input type="hidden" name="field_alias" value="">
        <input type="hidden" name="field_format" value="">
        <input type="hidden" name="order" value="id"><input type="hidden" name="direction" value="desc">
      </fieldset>
    </form>
  `);
  // Edit the detail columns (as the column picker does), then switch to aggregate and run.
  await page.evaluate(() => {
    const panel = document.querySelector('[data-sc-result-view-panel="detail"]');
    panel.insertAdjacentHTML("afterbegin",
      '<input name="field" value="carrier.party_name"><input name="field_alias" value="Carrier"><input name="field_format" value="">');
  });
  await page.locator('input[name="view"][value="aggregate"]').check();
  // What the form now submits (only the active panel's controls are sent).
  const submitted = new URLSearchParams(await page.evaluate(() =>
    new URLSearchParams(new FormData(document.querySelector("form"))).toString()));
  expect(submitted.getAll("field")).toEqual(["carrier.party_name", "id", "status"]);
  expect(submitted.getAll("field_alias")).toEqual(["Carrier", "", "State"]);
  expect(submitted.getAll("order")).toEqual(["id"]);
  expect(submitted.getAll("group")).toEqual(["status"]);
  expect(submitted.getAll("measure")).toEqual(["count"]);
});

test("a host limit below 250 remains selectable in graph mode", async ({page}) => {
  await load(page, `
    <form data-sc-builder>
      <input type="radio" name="view" value="detail" checked>
      <input type="radio" name="view" value="graph">
      <fieldset data-sc-result-view-panel="detail"></fieldset>
      <fieldset data-sc-result-view-panel="summary" hidden disabled></fieldset>
      <fieldset data-sc-graph-options hidden disabled></fieldset>
      <fieldset data-sc-aggregate-options hidden disabled></fieldset>
      <span data-sc-limit-label>Rows</span>
      <select name="limit" data-sc-limit>
        <option value="10">10</option><option value="25" selected>25</option>
        <option value="50">50</option><option value="100">100</option>
      </select>
      <label data-sc-page-control>Page<input name="page" value="2"></label>
    </form>
  `);
  await page.locator('input[name="view"][value="graph"]').check();
  await expect(page.locator('[data-sc-limit]')).toHaveValue("25");
  await expect(page.locator('[data-sc-limit] option[value="100"]')).not.toBeDisabled();
  expect(await page.locator("form").evaluate(form => new FormData(form).get("limit"))).toBe("25");
});

test("the Rows menu follows each view's page sizes", async ({page}) => {
  await load(page, `
    <form data-sc-builder>
      <input type="radio" name="view" value="detail" checked>
      <input type="radio" name="view" value="aggregate">
      <fieldset data-sc-result-view-panel="detail"></fieldset>
      <fieldset data-sc-result-view-panel="summary" hidden disabled></fieldset>
      <fieldset data-sc-graph-options hidden disabled></fieldset>
      <fieldset data-sc-aggregate-options hidden disabled></fieldset>
      <span data-sc-limit-label>Rows</span>
      <select name="limit" data-sc-limit data-sc-limit-view="detail"
        data-sc-limit-views='{"detail":{"default":25,"max":100},"aggregate":{"default":250,"max":1000},"graph":{"default":100,"max":100}}'>
        <option value="25" selected>25</option><option value="100">100</option>
        <option value="250" hidden disabled>250</option><option value="1000" hidden disabled>1000</option>
      </select>
      <label data-sc-page-control>Page<input name="page" value="1"></label>
    </form>
  `);
  await page.locator('input[name="view"][value="aggregate"]').check();
  await expect(page.locator('[data-sc-limit]')).toHaveValue("250");
  await expect(page.locator('[data-sc-limit] option[value="1000"]')).not.toBeDisabled();
  await page.locator('[data-sc-limit]').selectOption("1000");
  await page.locator('input[name="view"][value="detail"]').check();
  // A size the user chose is kept where it fits; 1000 does not fit Detail.
  await expect(page.locator('[data-sc-limit]')).toHaveValue("100");
  await expect(page.locator('[data-sc-limit] option[value="250"]')).toBeDisabled();
  await page.locator('[data-sc-limit]').selectOption("25");
  await page.locator('input[name="view"][value="aggregate"]').check();
  await expect(page.locator('[data-sc-limit]')).toHaveValue("250");
});

test("drilldown modifiers open a window, a tab, or a dialog, and say which", async ({page, context}) => {
  const opened = [];
  await context.route("https://selecto.test/**", (route) => {
    opened.push(route.request().url());
    route.fulfill({contentType: "text/html", body: "<title>Detail</title><p id=detail>Detail rows</p>"});
  });
  await load(page, `
    <table><tbody><tr><th>
      <form class="sc-drilldown-form" action="https://selecto.test/explorer/orders" method="get">
        <input type="hidden" name="q" value="1"><input type="hidden" name="view" value="detail">
        <input type="hidden" name="filter_field" value="origin"><input type="hidden" name="filter_value" value="MI">
        <button class="sc-drilldown-value sc-rollup-level-1" type="submit">MI</button>
      </form>
    </th></tr></tbody></table>
  `);
  const drill = page.locator("button.sc-drilldown-value");
  await drill.hover();
  await page.keyboard.down("Shift");
  await expect(page.locator("html")).toHaveAttribute("data-sc-drill-open", "window");
  await page.keyboard.down("ControlOrMeta");
  await expect(page.locator("html")).toHaveAttribute("data-sc-drill-open", "dialog");
  await page.keyboard.up("Shift");
  await expect(page.locator("html")).toHaveAttribute("data-sc-drill-open", "tab");
  await page.keyboard.up("ControlOrMeta");
  await expect(page.locator("html")).not.toHaveAttribute("data-sc-drill-open", /./);

  const popup = context.waitForEvent("page");
  await drill.click({modifiers: ["Shift"]});
  const window = await popup;
  await expect(window.locator("#detail")).toHaveText("Detail rows");
  expect(new URL(window.url()).searchParams.get("filter_value")).toBe("MI");
  await window.close();

  const tab = context.waitForEvent("page");
  await drill.click({modifiers: ["ControlOrMeta"]});
  await expect((await tab).locator("#detail")).toHaveText("Detail rows");
  await (await tab).close();

  await drill.click({modifiers: ["ControlOrMeta", "Shift"]});
  const dialog = page.locator("dialog.sc-drilldown-dialog[open]");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("h3")).toHaveText("MI");
  await expect(page.frameLocator("dialog.sc-drilldown-dialog iframe").locator("#detail")).toHaveText("Detail rows");
  expect(page.url()).toBe("https://selecto.test/__fixture__");
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog.sc-drilldown-dialog")).toHaveCount(0);
  expect(opened.every((url) => new URL(url).searchParams.get("filter_value") === "MI")).toBe(true);
});

test("an export uses the columns currently selected in the builder", async ({page}) => {
  await load(page, `
    <section id="selecto-surface-truck" data-sc-query-params="enabled">
      <a data-sc-export-format="tsv" href="/explorer/truck?q=1&format=tsv">TSV</a>
      <form data-sc-builder action="https://selecto.test/explorer/truck">
        <input name="q" value="1"><input name="view" value="detail">
        <input name="field" value="vin"><input name="field" value="lic_no">
        <input name="filter_field" value="status"><input name="filter_op" value="eq">
        <input name="filter_value" value="at">
      </form>
    </section>
  `);

  const href = await page.evaluate(() => {
    const link = document.querySelector("[data-sc-export-format]");
    link.addEventListener("click", (event) => event.preventDefault(), {once: true});
    link.dispatchEvent(new MouseEvent("click", {bubbles: true, cancelable: true}));
    return link.href;
  });
  const url = new URL(href, "http://selecto.test");
  expect(url.pathname).toBe("/explorer/truck");
  expect(url.searchParams.getAll("field")).toEqual(["vin", "lic_no"]);
  expect(url.searchParams.get("filter_field")).toBe("status");
  expect(url.searchParams.get("filter_value")).toBe("at");
  expect(url.searchParams.get("format")).toBe("tsv");
});

test("a back-forward cache restore preserves results and reconnects without a query", async ({page}) => {
  await page.setContent(`
    <section id="selecto-channel-orders" hx-ws:connect="/explore/orders/ws">
      <span data-selecto-connection class="is-live">Live</span>
      <form><input name="query_library_view" value="late-orders"></form>
      <div data-saved-results>Previously loaded rows</div>
      <div data-sc-chart data-chart-type="bar" data-chart-data='{"labels":["Jan"],"datasets":[]}'
        aria-busy="true"><div class="sc-chart-canvas"><canvas></canvas></div>
        <div class="sc-chart-fallback">Fallback</div></div>
    </section>
  `);
  await page.evaluate(() => {
    window.chartConstructions = 0;
    window.chartDestroyCalls = 0;
    window.Chart = function () {
      window.chartConstructions += 1;
      this.destroy = function () { window.chartDestroyCalls += 1; };
    };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);

  const restored = await page.evaluate(() => {
    const originalChannel = document.querySelector("#selecto-channel-orders");
    const originalResults = document.querySelector("[data-saved-results]");
    let processCalls = 0;
    window.htmx = {process() { processCalls += 1; }};
    const event = new Event("pageshow");
    Object.defineProperty(event, "persisted", {value: true});
    window.dispatchEvent(event);
    return {
      channelReplaced: originalChannel !== document.querySelector("#selecto-channel-orders"),
      resultsPreserved: originalResults === document.querySelector("[data-saved-results]"),
      processCalls,
      savedView: document.querySelector('[name="query_library_view"]').value,
      resultsText: document.querySelector("[data-saved-results]").textContent,
    };
  });

  expect(restored).toEqual({
    channelReplaced: true,
    resultsPreserved: true,
    processCalls: 1,
    savedView: "late-orders",
    resultsText: "Previously loaded rows",
  });
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  expect(await page.evaluate(() => ({
    constructions: window.chartConstructions,
    destroys: window.chartDestroyCalls,
  }))).toEqual({constructions: 2, destroys: 1});
  await expect(page.locator("[data-selecto-connection]")).toHaveText("Connecting");
});

test("a toolbar-hosted popstate reloads the exact Explorer history URL", async ({page}) => {
  let documentRequests = 0;
  await page.route("http://selecto.test/**", async route => {
    documentRequests += 1;
    await route.fulfill({contentType: "text/html", body: `
      <body class="sc-host-menu-toolbar">
        <toolbar-menu data-host-menu sidebar-always-open>Tenant navigation</toolbar-menu>
        <section id="selecto-channel-orders" hx-ws:connect="/explorer/orders/ws">
          <section id="selecto-surface-orders" data-sc-query-params="enabled"><div data-graph>Monthly orders</div></section>
        </section>
      </body>
    `});
  });
  const url = "http://selecto.test/explorer/orders?view=graph&page=3&filter_value=2024-10-01";
  await page.goto(url);
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded")));
  await expect(page.locator("body")).toHaveClass(/toolbar-left-menu-open/);

  await page.evaluate(() => {
    window.dispatchEvent(new PopStateEvent("popstate", {state: window.history.state}));
  });

  await expect.poll(() => documentRequests).toBe(2);
  await expect(page).toHaveURL(url);
  await expect(page.locator("[data-host-menu]")).toHaveText("Tenant navigation");
  await expect(page.locator("[data-graph]")).toHaveText("Monthly orders");
});

test("a legacy-menu popstate reloads the complete Explorer document", async ({page}) => {
  let documentRequests = 0;
  await page.route("http://selecto.test/**", async route => {
    documentRequests += 1;
    await route.fulfill({contentType: "text/html", body: `
      <body class="sc-host-menu-dynamic menu_adjusted_left">
        <nav data-host-menu>Legacy tenant navigation</nav>
        <section id="selecto-channel-orders" hx-ws:connect="/explorer/orders/ws">
          <section id="selecto-surface-orders" data-sc-query-params="enabled"><div data-graph>Monthly orders</div></section>
        </section>
      </body>
    `});
  });
  const url = "http://selecto.test/explorer/orders?view=graph&page=2";
  await page.goto(url);
  await page.addScriptTag({path: bundle});

  await page.evaluate(() => {
    window.dispatchEvent(new PopStateEvent("popstate", {state: window.history.state}));
  });

  await expect.poll(() => documentRequests).toBe(2);
  await expect(page).toHaveURL(url);
  await expect(page.locator("[data-host-menu]")).toHaveText("Legacy tenant navigation");
  await expect(page.locator("[data-graph]")).toHaveText("Monthly orders");
});

test("Back restores the previous applied query without rerunning it", async ({page}) => {
  let documentRequests = 0;
  await page.route("http://selecto.test/**", async route => {
    documentRequests += 1;
    await route.fulfill({contentType: "text/html", body: `
      <section id="selecto-channel-orders" hx-ws:connect="/explore/orders/ws">
        <span data-selecto-connection class="is-live">Live</span>
        <section id="selecto-surface-orders" data-sc-query-params="enabled">
          <div data-sc-workspace>
            <form data-sc-grid-selection data-sc-grid-max="10">
              <input type="checkbox" checked data-sc-grid-cell data-sc-grid-row="late" data-sc-grid-column="east">
            </form>
            <section class="sc-results"><div data-grid-results>Saved grid results</div></section>
          </div>
        </section>
      </section>
    `});
  });
  await page.goto("http://selecto.test/explore/orders?query_library_view=test-grid");
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => {
    window.htmx = {process() {}};
    document.dispatchEvent(new Event("DOMContentLoaded"));
    window.dispatchEvent(new Event("pagehide"));
    document.querySelector("#selecto-surface-orders").outerHTML = `
      <section id="selecto-surface-orders" data-sc-query-params="enabled">
        <div data-sc-workspace><section class="sc-results">
          <div data-detail-results>Selected-cell details</div>
        </section></div>
      </section>`;
    document.dispatchEvent(new CustomEvent("htmx:ws:after:message:incoming", {
      detail: {message: {json: () => Promise.resolve({
        selecto: {url: "/explore/orders?view=detail&grid_cell=late-east"}
      })}}
    }));
  });

  await expect.poll(() => page.url()).toContain("view=detail");
  await expect(page.locator("[data-detail-results]")).toHaveText("Selected-cell details");
  await page.goBack();
  await expect(page.locator("[data-grid-results]")).toHaveText("Saved grid results");
  await expect(page.locator("[data-sc-grid-cell]")).toBeChecked();
  expect(page.url()).toContain("query_library_view=test-grid");
  expect(documentRequests).toBe(1);
});

test("Back rebuilds a graph from a clean history snapshot", async ({page}) => {
  let documentRequests = 0;
  await page.route("http://selecto.test/**", async route => {
    documentRequests += 1;
    await route.fulfill({contentType: "text/html", body: `
      <nav data-host-menu>Tenant navigation</nav>
      <section id="selecto-channel-orders" hx-ws:connect="/explorer/orders/ws">
        <span data-selecto-connection class="is-live">Live</span>
        <section id="selecto-surface-orders" data-sc-chart-src="/chart.js" data-sc-query-params="enabled">
          <div data-sc-workspace>
            <form action="/explorer/orders" method="get" data-sc-builder>
              <input name="view" value="graph">
            </form>
            <section class="sc-results">
              <div data-sc-chart data-chart-type="bar"
                data-chart-data='{"labels":["Jan"],"datasets":[]}' aria-busy="true">
                <div class="sc-chart-canvas"><canvas></canvas></div>
                <div class="sc-chart-fallback">Fallback values</div>
                <form action="/explorer/orders" method="get" hx-ws:send
                  data-sc-graph-drilldown="0">
                  <input name="view" value="detail">
                  <input name="filter_value" value="Jan">
                </form>
              </div>
            </section>
          </div>
        </section>
      </section>
    `});
  });
  await page.goto("http://selecto.test/explorer/orders?view=graph");
  await page.evaluate(() => {
    window.chartConstructions = 0;
    window.Chart = function (canvas) {
      window.chartConstructions += 1;
      canvas.width = 900;
      canvas.height = 420;
      canvas.style.width = "900px";
      this.destroy = function () {};
    };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
    window.htmx = {process() {}};
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await page.evaluate(() => document.dispatchEvent(
    new CustomEvent("htmx:ws:after:connection", {bubbles: true})
  ));
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  await page.evaluate(() => {
    const drilldown = document.querySelector('[data-sc-graph-drilldown="0"]');
    drilldown.addEventListener("submit", event => event.preventDefault(), {once: true});
    drilldown.requestSubmit();
    if (!window.history.state.selectoPendingNavigation) {
      throw new Error("graph drilldown did not reserve its history entry during submit");
    }
    if (!window.sessionStorage.getItem(
      "selecto-history:" + window.history.state.selectoSnapshot
    )) {
      throw new Error("graph history snapshot was not persisted for document restoration");
    }
    document.dispatchEvent(new CustomEvent("htmx:before:swap", {
      detail: {target: document.querySelector(".sc-results")}
    }));
    document.querySelector("#selecto-surface-orders").outerHTML = `
      <section id="selecto-surface-orders" data-sc-query-params="enabled"><div data-sc-workspace>
        <section class="sc-results"><div data-detail-results>January orders</div></section>
      </div></section>`;
    document.dispatchEvent(new CustomEvent("htmx:ws:after:message:incoming", {
      detail: {message: {json: () => Promise.resolve({
        selecto: {url: "/explorer/orders?view=detail&filter_value=Jan"}
      })}}
    }));
  });
  await expect.poll(() => page.url()).toContain("view=detail");
  await page.goBack();
  await expect(page.locator("[data-sc-chart]")).toHaveClass(/is-ready/);
  await expect(page.locator("[data-sc-chart]")).not.toHaveClass(/is-fallback/);
  await expect(page.locator("[data-sc-builder]")).toBeVisible();
  await expect(page.locator("[data-host-menu]")).toHaveText("Tenant navigation");
  expect(await page.evaluate(() => window.chartConstructions)).toBe(2);
  expect(documentRequests).toBe(1);
});

test("a reconnecting Explorer keeps drilldown and Back inside browser history", async ({page}) => {
  let documentRequests = 0;
  await page.route("http://selecto.test/**", async route => {
    documentRequests += 1;
    await route.fulfill({contentType: "text/html", body: `
      <nav data-host-menu>Tenant navigation</nav>
      <section id="selecto-channel-orders" hx-ws:connect="/explorer/orders/ws">
        <span data-selecto-connection>Reconnecting</span>
        <section id="selecto-surface-orders" data-sc-query-params="enabled">
          <div data-sc-workspace><section class="sc-results">
            <div data-aggregate-results>Aggregate results</div>
            <form action="/explorer/orders" method="get" hx-ws:send data-drilldown>
              <input name="view" value="detail">
              <input name="filter_value" value="Monday">
              <button>Open</button>
            </form>
          </section></div>
        </section>
      </section>
    `});
  });
  await page.goto("http://selecto.test/explorer/orders?view=aggregate");
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => {
    window.nativeSubmitCalled = false;
    HTMLFormElement.prototype.submit = function () { window.nativeSubmitCalled = true; };
    const form = document.querySelector("[data-drilldown]");
    // This deliberately models the short interval before HTMX has attached
    // its listener to a freshly swapped form. Selecto itself must prevent a
    // full document request while leaving the event available to HTMX.
    form.requestSubmit();
  });
  await expect.poll(() => page.url()).toContain("view=detail");
  expect(await page.evaluate(() => window.nativeSubmitCalled)).toBe(false);
  expect(await page.evaluate(() => window.history.state.selectoPendingNavigation)).toBe(true);
  const pendingRequestId = await page.evaluate(() => window.history.state.selectoRequestId);
  expect(pendingRequestId).toMatch(/^selecto-/);
  expect(page.url()).not.toContain("selecto_request_id");
  expect(await page.evaluate(() => window.sessionStorage.getItem(
    "selecto-history:" + window.history.state.selectoSnapshot
  ))).not.toContain("selecto_request_id");
  await page.goBack();
  await expect(page.locator("[data-aggregate-results]")).toHaveText("Aggregate results");
  await expect(page.locator("[data-host-menu]")).toHaveText("Tenant navigation");
  const staleResponseCancelled = await page.evaluate(async requestId => {
    let waiting;
    const detail = {
      message: {json: () => Promise.resolve({selecto: {request_id: requestId}})},
      cancelled: false,
      waitUntil(promise) { waiting = promise; },
    };
    document.dispatchEvent(new CustomEvent("htmx:ws:before:message:incoming", {detail}));
    await waiting;
    return detail.cancelled;
  }, pendingRequestId);
  expect(staleResponseCancelled).toBe(true);
  await expect(page.locator("[data-aggregate-results]")).toHaveText("Aggregate results");
  await expect(page.locator("[data-host-menu]")).toHaveText("Tenant navigation");
  expect(documentRequests).toBe(1);
});

test("browser Back restores an Explorer history entry inside a legacy host frame", async ({page}) => {
  let explorerDocuments = 0;
  await page.route("http://selecto.test/**", async route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/host") {
      await route.fulfill({contentType: "text/html", body: `
        <frameset cols="180,*">
          <frame name="x1" src="/menu">
          <frame name="x2" src="/explorer/orders?view=aggregate">
        </frameset>
      `});
      return;
    }
    if (url.pathname === "/menu") {
      await route.fulfill({contentType: "text/html", body: `
        <nav data-host-menu>Tenant navigation</nav>
      `});
      return;
    }
    explorerDocuments += 1;
    await route.fulfill({contentType: "text/html", body: `
      <section id="selecto-channel-orders" hx-ws:connect="/explorer/orders/ws">
        <span data-selecto-connection>Connecting</span>
        <section id="selecto-surface-orders" data-sc-query-params="enabled">
          <form action="/explorer/orders" method="get" data-sc-builder>
            <input name="view" value="aggregate">
          </form>
          <section class="sc-results">
            <div data-aggregate-results>Aggregate results</div>
            <form action="/explorer/orders" method="get" hx-ws:send class="sc-drilldown-form">
              <input name="view" value="detail">
              <input name="filter_value" value="at">
              <button>Open</button>
            </form>
          </section>
        </section>
      </section>
    `});
  });
  await page.goto("http://selecto.test/host");
  let frame = page.frames().find(candidate => candidate.url().includes("/explorer/orders"));
  await frame.evaluate(() => { window.htmx = {process() {}}; });
  await frame.addScriptTag({path: bundle});
  await frame.evaluate(() => {
    document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true}));
    document.dispatchEvent(new CustomEvent("htmx:ws:after:connection", {bubbles: true}));
    const form = document.querySelector(".sc-drilldown-form");
    form.addEventListener("submit", event => event.preventDefault(), {once: true});
    form.requestSubmit();
    document.querySelector("#selecto-surface-orders").outerHTML = `
      <section id="selecto-surface-orders" data-sc-query-params="enabled">
        <section class="sc-results"><div data-detail-results>Detail results</div></section>
      </section>`;
    document.dispatchEvent(new CustomEvent("htmx:ws:after:message:incoming", {
      detail: {message: {json: () => Promise.resolve({
        selecto: {url: "/explorer/orders?view=detail&filter_value=at"}
      })}}
    }));
  });
  await expect.poll(() => frame.url()).toContain("view=detail");
  await page.evaluate(() => window.history.back());
  await expect.poll(() => page.frames().some(candidate =>
    candidate.url().includes("/explorer/orders?view=aggregate")
  )).toBe(true);
  frame = page.frames().find(candidate => candidate.url().includes("/explorer/orders"));
  await expect(frame.locator("[data-aggregate-results]")).toHaveText("Aggregate results");
  await expect(page.frame({name: "x1"}).locator("[data-host-menu]")).toHaveText("Tenant navigation");
  expect(explorerDocuments).toBe(1);
});

test("grid cells, axes, hover, and compact submission stay synchronized", async ({page}) => {
  await load(page, `
    <span data-selecto-connection class="is-live"></span>
    <form data-sc-grid-selection data-sc-grid-max="10">
      <table class="sc-aggregate-grid">
        <thead><tr><th></th><th><input type="checkbox" data-sc-grid-column-toggle="c1"></th><th><input type="checkbox" data-sc-grid-column-toggle="c2"></th></tr></thead>
        <tbody>
          <tr><th><input type="checkbox" data-sc-grid-row-toggle="r1" value="row-r1"></th>
            <td data-sc-grid-row="r1" data-sc-grid-column="c1"><input type="checkbox" data-sc-grid-cell data-sc-grid-row="r1" data-sc-grid-column="c1" value='{"row":"r1","column":"c1"}'></td>
            <td data-sc-grid-row="r1" data-sc-grid-column="c2"><input type="checkbox" data-sc-grid-cell data-sc-grid-row="r1" data-sc-grid-column="c2" value='{"row":"r1","column":"c2"}'></td>
          </tr>
          <tr><th><input type="checkbox" data-sc-grid-row-toggle="r2" value="row-r2"></th>
            <td data-sc-grid-row="r2" data-sc-grid-column="c1"><input type="checkbox" data-sc-grid-cell data-sc-grid-row="r2" data-sc-grid-column="c1" value='{"row":"r2","column":"c1"}'></td>
            <td data-sc-grid-row="r2" data-sc-grid-column="c2"><input type="checkbox" data-sc-grid-cell data-sc-grid-row="r2" data-sc-grid-column="c2" value='{"row":"r2","column":"c2"}'></td>
          </tr>
        </tbody>
      </table>
      <span data-sc-grid-selection-count></span><span data-sc-grid-selection-label></span>
      <p data-sc-grid-selection-help></p><button data-sc-grid-apply type="submit">Apply</button>
      <button data-sc-grid-clear type="button">Clear</button>
    </form>
  `);

  await page.locator('td[data-sc-grid-row="r2"][data-sc-grid-column="c2"]').hover();
  await expect(page.locator('[data-sc-grid-row-toggle="r2"]').locator("xpath=ancestor::th")).toHaveClass(/is-grid-axis-hover/);
  await expect(page.locator('[data-sc-grid-column-toggle="c2"]').locator("xpath=ancestor::th")).toHaveClass(/is-grid-axis-hover/);

  await page.locator('[data-sc-grid-row-toggle="r1"]').click();
  await expect(page.locator('[data-sc-grid-row-toggle="r1"]')).toBeChecked();
  await expect(page.locator('[data-sc-grid-row="r1"] [data-sc-grid-cell]:checked')).toHaveCount(2);
  await expect(page.locator("[data-sc-grid-selection-count]")).toHaveText("2");
  await expect(page.locator('[data-sc-grid-column-toggle="c1"]')).toHaveJSProperty("indeterminate", true);

  await page.evaluate(() => {
    const form = document.querySelector("[data-sc-grid-selection]");
    form.addEventListener("submit", () => {
      window.compactGrid = Array.from(form.querySelectorAll("[data-sc-grid-compact-input]"), input => [input.name, input.value]);
    });
    form.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true}));
  });
  expect(await page.evaluate(() => window.compactGrid)).toEqual([["grid_axis", "row-r1"]]);
});

test("row dialog opens and navigates between result rows", async ({page}) => {
  await load(page, `
    <title>Order Explorer</title>
    <section class="sc-results">
      <div tabindex="0" data-sc-row-click data-sc-row-click-type="iframe_modal" data-sc-row-dialog-id="details" data-sc-row-click-url="/one" data-sc-row-click-title="First">First row</div>
      <div tabindex="0" data-sc-row-click data-sc-row-click-type="iframe_modal" data-sc-row-dialog-id="details" data-sc-row-click-url="/two" data-sc-row-click-title="Second">Second row</div>
      <dialog id="details" data-sc-row-dialog>
        <h2 data-sc-row-dialog-title></h2><span data-sc-row-dialog-position></span>
        <button data-sc-row-dialog-nav="previous"></button><button data-sc-row-dialog-nav="next"></button>
        <button data-sc-row-dialog-close>Close</button>
        <a data-sc-row-dialog-open></a><span data-sc-row-dialog-loading></span><iframe data-sc-row-dialog-frame></iframe>
      </dialog>
    </section>
  `);

  await page.locator("[data-sc-row-click]").first().click();
  await expect(page.locator("dialog")).toHaveAttribute("open", "");
  await expect(page.locator("[data-sc-row-dialog-title]")).toHaveText("First");
  await expect(page.locator("[data-sc-row-dialog-position]")).toHaveText("Row 1 of 2 on this page");
  await page.locator('[data-sc-row-dialog-nav="next"]').click();
  await expect(page.locator("[data-sc-row-dialog-title]")).toHaveText("Second");
  await expect(page.locator("[data-sc-row-dialog-frame]")).toHaveAttribute("src", "https://selecto.test/two");
  await page.evaluate(() => { document.title = "Legacy Order 101"; });
  await expect(page).toHaveTitle("Order Explorer");
  await page.evaluate(() => {
    document.title = "Legacy Order 102";
    document.querySelector("[data-sc-row-dialog-close]").click();
  });
  await expect(page).toHaveTitle("Order Explorer");
});

test("record editor saves through the governed endpoint and replaces the result row", async ({page}) => {
  let saved = false;
  let editorGets = 0;
  let releaseReload;
  const reloadGate = new Promise(resolve => { releaseReload = resolve; });
  await page.route("https://selecto.test/**", async route => {
    const request = route.request();
    if (request.url().endsWith("/editor/101") && request.method() === "GET") {
      editorGets += 1;
      if (saved) await reloadGate;
      return route.fulfill({status: 200, contentType: "text/html", body: `
        <form action="https://selecto.test/editor/101" data-sc-record-editor-form>
          <label data-sc-record-editor-field="product_name">Name
            <input name="editor_field_product_name" value="${saved ? "New name" : "Old name"}" required>
            <small data-sc-record-editor-error hidden></small>
          </label>
          <div data-sc-record-editor-result hidden></div>
          <button type="submit" data-sc-record-editor-save disabled>Save changes</button>
        </form>`});
    }
    if (request.url().endsWith("/editor/101") && request.method() === "POST") {
      saved = true;
      return route.fulfill({status: 200, contentType: "application/json", body: JSON.stringify({
        ok: true, row_id: "101", authorized: 1,
        changed_fields: ["product_name"], return_to: "https://selecto.test/results",
        message: "Updated"
      })});
    }
    return route.fulfill({status: 200, contentType: "text/html", body: `
      <table><tbody><tr data-sc-record-id="101" data-sc-row-click
        data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
        data-sc-row-click-url="https://selecto.test/editor/101"><td>New name</td></tr></tbody></table>`});
  });
  await load(page, `
    <section class="sc-results"><table><tbody><tr tabindex="0" data-sc-record-id="101"
      data-sc-row-click data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
      data-sc-row-click-url="https://selecto.test/editor/101" data-sc-row-click-title="Edit product">
      <td>Old name</td></tr></tbody></table>
      <dialog id="editor-dialog" data-sc-row-dialog data-sc-row-dialog-kind="record_editor">
        <h2 data-sc-row-dialog-title></h2><span data-sc-row-dialog-position></span>
        <button data-sc-row-dialog-nav="previous"></button><button data-sc-row-dialog-nav="next"></button>
        <span data-sc-row-dialog-loading hidden></span><div data-sc-row-editor-body></div>
      </dialog>
    </section>`);

  await page.locator("[data-sc-record-id='101']").click();
  await expect(page.locator("[data-sc-record-editor-form]")).toBeVisible();
  await expect(page.locator("[data-sc-record-editor-save]")).toBeDisabled();
  await page.locator('[name="editor_field_product_name"]').fill("New name");
  await expect(page.locator("[data-sc-record-editor-save]")).toBeEnabled();
  await page.locator("[data-sc-record-editor-save]").click();
  await expect(page.locator("[data-sc-record-id='101'] td")).toHaveText("New name");
  await expect.poll(() => editorGets).toBe(2);
  await expect(page.locator("#editor-dialog")).toHaveAttribute("open", "");
  await expect(page.locator('[name="editor_field_product_name"]')).toHaveValue("New name");
  await expect(page.locator("[data-sc-record-editor-result]")).toBeHidden();
  releaseReload();
  await expect(page.locator("#editor-dialog")).toHaveAttribute("open", "");
  await expect(page.locator('[name="editor_field_product_name"]')).toHaveValue("New name");
  await expect(page.locator("[data-sc-record-editor-result]")).toHaveText("Updated");
  await expect(page.locator("[data-sc-record-editor-save]")).toBeDisabled();
});

test("a row that no longer matches keeps its column cells and uses a spanning notice", async ({page}) => {
  await page.route("https://selecto.test/**", async route => {
    const request = route.request();
    if (request.url().endsWith("/editor/303") && request.method() === "GET") {
      return route.fulfill({status: 200, contentType: "text/html", body: `
        <form action="https://selecto.test/editor/303" data-sc-record-editor-form>
          <input name="editor_field_status" value="Open">
          <div data-sc-record-editor-result hidden></div>
          <button type="submit" data-sc-record-editor-save disabled>Save changes</button>
        </form>`});
    }
    if (request.url().endsWith("/editor/303") && request.method() === "POST") {
      return route.fulfill({status: 200, contentType: "application/json", body: JSON.stringify({
        ok: true, row_id: "303", authorized: 1, changed_fields: ["status"],
        return_to: "https://selecto.test/results", message: "Updated"
      })});
    }
    return route.fulfill({status: 200, contentType: "text/html", body: `
      <table><tbody><tr data-sc-record-id="999"><td>Different row</td><td>Open</td></tr></tbody></table>`});
  });
  await load(page, `
    <section class="sc-results"><table><tbody><tr tabindex="0" data-sc-record-id="303"
      data-sc-row-click data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
      data-sc-row-click-url="https://selecto.test/editor/303">
      <td>Order 303</td><td>Open</td></tr></tbody></table>
      <dialog id="editor-dialog" data-sc-row-dialog data-sc-row-dialog-kind="record_editor">
        <span data-sc-row-dialog-position></span><button data-sc-row-dialog-nav="previous"></button>
        <button data-sc-row-dialog-nav="next"></button><span data-sc-row-dialog-loading hidden></span>
        <div data-sc-row-editor-body></div></dialog></section>`);

  await page.locator("[data-sc-record-id='303']").click();
  await page.locator('[name="editor_field_status"]').fill("Closed");
  await page.locator("[data-sc-record-editor-save]").click();
  const row = page.locator("[data-sc-record-id='303']");
  await expect(row.locator("td")).toHaveCount(2);
  await expect(row.locator("td").first()).toHaveText("Order 303");
  await expect(row.locator(".sc-row-retired-badge")).toHaveCount(0);
  const notice = row.locator("xpath=following-sibling::tr[1]");
  await expect(notice).toHaveClass(/sc-row-retired-notice/);
  await expect(notice.locator("td")).toHaveAttribute("colspan", "2");
  await expect(notice.locator(".sc-row-retired-badge"))
    .toHaveText("Updated — no longer matches this result");
  await expect(notice.locator("[data-sc-refresh-results]")).toBeVisible();
});

test("a record that leaves authorization remains as a minimal inert tombstone", async ({page}) => {
  await page.route("https://selecto.test/**", async route => {
    if (route.request().method() === "GET") {
      return route.fulfill({status: 200, contentType: "text/html", body: `
        <form action="https://selecto.test/editor/202" data-sc-record-editor-form>
          <input name="editor_field_product_name" value="Restricted value">
          <div data-sc-record-editor-result hidden></div>
          <button type="submit" data-sc-record-editor-save disabled>Save changes</button>
        </form>`});
    }
    return route.fulfill({status: 200, contentType: "application/json", body: JSON.stringify({
      ok: true, row_id: "202", authorized: 0, changed_fields: ["product_name"],
      return_to: "https://selecto.test/results", message: "Updated"
    })});
  });
  await load(page, `
    <section class="sc-results"><table><tbody><tr tabindex="0" data-sc-record-id="202"
      data-sc-row-click data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
      data-sc-row-click-url="https://selecto.test/editor/202"><td>Restricted value</td><td>Secret</td></tr>
      </tbody></table><dialog id="editor-dialog" data-sc-row-dialog data-sc-row-dialog-kind="record_editor">
        <span data-sc-row-dialog-position></span><button data-sc-row-dialog-nav="previous"></button>
        <button data-sc-row-dialog-nav="next"></button><span data-sc-row-dialog-loading hidden></span>
        <div data-sc-row-editor-body></div></dialog></section>`);

  await page.locator("[data-sc-record-id='202']").click();
  await page.locator('[name="editor_field_product_name"]').fill("Hidden now");
  await page.locator("[data-sc-record-editor-save]").click();
  const row = page.locator("[data-sc-record-id='202']");
  await expect(row).toHaveAttribute("aria-disabled", "true");
  await expect(row).not.toHaveAttribute("data-sc-row-click", "");
  await expect(row).not.toContainText("Secret");
  await expect(row.locator(".sc-row-retired-badge")).toHaveText("Updated — no longer available");
  await expect(row.locator("[data-sc-refresh-results]")).toBeVisible();
});

test("record editor actions open one compact form on demand", async ({page}) => {
  await load(page, `
    <section class="sc-record-editor-actions">
      <header><h4>Operational actions</h4></header>
      <div class="sc-record-editor-action-buttons">
        <button type="button" data-sc-record-editor-action-open="action-note"
          aria-controls="action-note" aria-expanded="false">Add note</button>
        <button type="button" data-sc-record-editor-action-open="action-status"
          aria-controls="action-status" aria-expanded="false">Set status</button>
      </div>
      <div class="sc-record-editor-action-panels">
        <form id="action-note" data-sc-record-editor-action-panel hidden>
          <input name="note"><button type="button" data-sc-record-editor-action-close>Back to actions</button>
        </form>
        <form id="action-status" data-sc-record-editor-action-panel hidden>
          <select name="status"><option>Active</option></select>
          <button type="button" data-sc-record-editor-action-close>Back to actions</button>
        </form>
      </div>
    </section>`);

  await expect(page.locator("[data-sc-record-editor-action-panel]:visible")).toHaveCount(0);
  await page.getByRole("button", {name: "Add note"}).click();
  await expect(page.locator("#action-note")).toBeVisible();
  await expect(page.locator("#action-status")).toBeHidden();
  await expect(page.getByRole("button", {name: "Add note"})).toHaveAttribute("aria-expanded", "true");
  await page.locator("#action-note [data-sc-record-editor-action-close]").click();
  await expect(page.locator("#action-note")).toBeHidden();
  await expect(page.getByRole("button", {name: "Add note"})).toBeFocused();
});

test("record editor actions stay open unless their response requests close", async ({page}) => {
  let actionRuns = 0;
  await page.route("https://selecto.test/**", async route => {
    const request = route.request();
    if (request.url().endsWith("/editor/505")) {
      return route.fulfill({status: 200, contentType: "text/html", body: `
        <div data-sc-record-editor-result hidden></div>
        <form action="https://selecto.test/action/505" data-sc-record-editor-action-form
          data-sc-record-id="505" data-sc-return-to="https://selecto.test/results">
          <input name="action_input_note" value="Checked">
          <button type="submit">Run action</button>
          <div data-sc-action-result hidden></div>
        </form>`});
    }
    if (request.url().endsWith("/action/505") && request.method() === "POST") {
      actionRuns += 1;
      return route.fulfill({status: 200, contentType: "application/json", body: JSON.stringify({
        ok: true, message: "Action complete", close_dialog: actionRuns === 2
      })});
    }
    return route.fulfill({status: 200, contentType: "text/html", body: `
      <table><tbody><tr data-sc-record-id="505" data-sc-row-click
        data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
        data-sc-row-click-url="https://selecto.test/editor/505"><td>Order 505</td></tr></tbody></table>`});
  });
  await load(page, `
    <section class="sc-results"><table><tbody><tr tabindex="0" data-sc-record-id="505"
      data-sc-row-click data-sc-row-click-type="record_editor" data-sc-row-dialog-id="editor-dialog"
      data-sc-row-click-url="https://selecto.test/editor/505"><td>Order 505</td></tr></tbody></table>
      <dialog id="editor-dialog" data-sc-row-dialog data-sc-row-dialog-kind="record_editor">
        <span data-sc-row-dialog-position></span><button data-sc-row-dialog-nav="previous"></button>
        <button data-sc-row-dialog-nav="next"></button><span data-sc-row-dialog-loading hidden></span>
        <div data-sc-row-editor-body></div></dialog></section>`);

  await page.locator("[data-sc-record-id='505']").click();
  await page.getByRole("button", {name: "Run action"}).click();
  await expect(page.locator("#editor-dialog")).toHaveAttribute("open", "");
  await expect(page.locator("[data-sc-record-editor-result]")).toHaveText("Action complete");
  await page.getByRole("button", {name: "Run action"}).click();
  await expect(page.locator("#editor-dialog")).not.toHaveAttribute("open", "");
  expect(actionRuns).toBe(2);
});

test("choosing an autocomplete result writes both label and stable value", async ({page}) => {
  await load(page, `
    <div data-sc-action-lookup>
      <input type="hidden" data-sc-lookup-value>
      <input data-sc-lookup-query aria-controls="carrier-results" aria-expanded="true">
      <div id="carrier-results" data-sc-lookup-results>
        <button type="button" data-sc-lookup-option data-sc-lookup-value="42" data-sc-lookup-label="Acme Carrier"><strong>Acme Carrier</strong></button>
      </div>
    </div>
  `);

  await page.locator("[data-sc-lookup-option]").click();
  await expect(page.locator("[data-sc-lookup-value]")).toHaveValue("42");
  await expect(page.locator("[data-sc-lookup-query]")).toHaveValue("Acme Carrier (42)");
  await expect(page.locator("[data-sc-lookup-results]")).toBeHidden();
});

test("a row action dialog targets only the row whose button opened it", async ({page}) => {
  await load(page, `
    <section class="sc-results">
      <div data-sc-bulk-action data-sc-action-id="assign_equipment"
        data-sc-action-mode="row-dialog" data-sc-action-max-rows="1"
        data-sc-action-submit-label="Assign equipment">
        <dialog id="assign-equipment-dialog" data-sc-action-dialog>
          <form action="/actions/assign-equipment" data-sc-action-form>
            <div data-sc-action-targets></div>
            <input name="action_input_driver_id" required>
            <div data-sc-action-result hidden></div>
            <footer>
              <button type="button" data-sc-action-close>Cancel</button>
              <button type="submit">Assign equipment</button>
            </footer>
          </form>
        </dialog>
      </div>
      <table><tbody>
        <tr><td><button type="button" data-sc-action-open="assign-equipment-dialog"
          data-sc-action-id="assign_equipment" data-sc-row-action-target="101">Assign</button></td></tr>
        <tr><td><button type="button" data-sc-action-open="assign-equipment-dialog"
          data-sc-action-id="assign_equipment" data-sc-row-action-target="202">Assign</button></td></tr>
      </tbody></table>
    </section>
  `);

  await page.locator("[data-sc-row-action-target='202']").click();
  await expect(page.locator("[data-sc-action-dialog]")).toHaveAttribute("open", "");
  await expect(page.locator("[data-sc-action-targets] input[name='selected_id']")).toHaveCount(1);
  await expect(page.locator("[data-sc-action-targets] input[name='selected_id']")).toHaveValue("202");
});

test("an inline row action submits only the row containing its form", async ({page}) => {
  await load(page, `
    <section class="sc-results">
      <div data-sc-bulk-action data-sc-action-id="set_odometer"
        data-sc-action-mode="row-inline" data-sc-action-max-rows="1"
        data-sc-action-submit-label="Record" data-sc-row-id="101">
        <form action="/actions/set-odometer" data-sc-action-form>
          <div data-sc-action-targets></div>
          <input name="action_input_odometer" value="12000" required>
          <div data-sc-action-result hidden></div>
          <button type="submit">Record</button>
        </form>
      </div>
      <div data-sc-bulk-action data-sc-action-id="set_odometer"
        data-sc-action-mode="row-inline" data-sc-action-max-rows="1"
        data-sc-action-submit-label="Record" data-sc-row-id="202">
        <form action="/actions/set-odometer" data-sc-action-form>
          <div data-sc-action-targets></div>
          <input name="action_input_odometer" value="34000" required>
          <div data-sc-action-result hidden></div>
          <button type="submit">Record</button>
        </form>
      </div>
    </section>
  `);
  await page.evaluate(() => {
    window.fetch = async (_url, options) => {
      window.submittedAction = Array.from(options.body.entries());
      return {ok: true, json: async () => ({ok: true, message: "Recorded"})};
    };
  });

  await page.locator("[data-sc-row-id='202'] button[type='submit']").click();
  await expect.poll(() => page.evaluate(() => window.submittedAction)).toContainEqual(["selected_id", "202"]);
  expect(await page.evaluate(() => window.submittedAction)).not.toContainEqual(["selected_id", "101"]);
  await expect(page.locator("[data-sc-row-id='202'] [data-sc-action-result]")).toContainText("Recorded");
});

test("Copy SQL copies the runnable SQL rather than the displayed query", async ({page}) => {
  await load(page, `
    <button type="button" data-sc-debug-copy="parameterized"
      data-sc-debug-copy-source="runnable">Copy SQL</button>
    <pre id="parameterized">SELECT * FROM orders WHERE id = $1</pre>
    <pre id="runnable" hidden>SELECT * FROM orders WHERE id = '42'</pre>
  `);
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {writeText(text) { window.copiedDebugSql = text; return Promise.resolve(); }},
    });
  });

  await page.locator("[data-sc-debug-copy]").click();
  await expect.poll(() => page.evaluate(() => window.copiedDebugSql)).toBe(
    "SELECT * FROM orders WHERE id = '42'"
  );
  await expect(page.locator("[data-sc-debug-copy]")).toHaveText("Copied");
});

test("picker additions increment the enclosing query form edit generation", async ({page}) => {
  await load(page, `<form data-sc-builder data-sc-edit-generation="0">
    <div data-sc-picker-root data-sc-picker-kind="field" data-sc-picker-max="10">
      <div data-sc-picker-available><button type="button" data-sc-picker-action="add" data-sc-picker-available-item
        data-field="id" data-label="ID" data-type="integer" data-search="id">Add ID</button></div>
      <div data-sc-picker-set></div>
    </div>
    <div data-sc-filter-root data-sc-filter-max="10">
      <div data-sc-filter-available><button type="button" data-sc-filter-action="add" data-sc-filter-available-item
        data-field="id" data-label="ID" data-type="integer" data-search="id">Add ID filter</button></div>
      <div data-sc-filter-set></div>
    </div>
  </form>`);
  await page.getByRole("button", {name: "Add ID", exact: true}).click();
  await expect(page.locator("form")).toHaveAttribute("data-sc-edit-generation", "1");
  await page.getByRole("button", {name: "Add ID filter", exact: true}).click();
  await expect(page.locator("form")).toHaveAttribute("data-sc-edit-generation", "2");
});

test("measure alpha stays aligned through Summary and Detail switches", async ({page}) => {
  await load(page, `<form data-sc-builder>
    <input type="radio" name="view" value="graph" checked>
    <input type="radio" name="view" value="detail">
    <fieldset data-sc-result-view-panel="detail" hidden disabled></fieldset>
    <fieldset data-sc-result-view-panel="summary">
      <input name="measure" value="count"><input name="measure_transform" value="moving_average">
      <input name="measure_transform_window" value="7"><input name="measure_transform_alpha" value="0.5">
      <input name="measure" value="count"><input name="measure_transform" value="exponential_moving_average">
      <input name="measure_transform_window" value="3"><input name="measure_transform_alpha" value="0.5">
    </fieldset>
  </form>`);
  await page.locator('[data-sc-result-view-panel="summary"] [name="measure_transform_alpha"]').last().fill("0.2");
  for (const view of ["detail", "graph", "detail"]) {
    await page.locator('input[name="view"][value="' + view + '"]').check();
    expect(await page.locator("form").evaluate(form => ({
      alpha: new FormData(form).getAll("measure_transform_alpha"),
      window: new FormData(form).getAll("measure_transform_window")
    }))).toEqual({alpha: ["0.5", "0.2"], window: ["7", "3"]});
  }
});

test("graph edits survive view switches without duplicate graph form values", async ({page}) => {
  await load(page, `<form data-sc-builder>
    <input type="radio" name="view" value="detail" checked>
    <input type="radio" name="view" value="graph">
    <fieldset data-sc-result-view-panel="detail"></fieldset>
    <fieldset data-sc-result-view-panel="summary" hidden disabled></fieldset>
    <fieldset data-sc-graph-options hidden disabled>
      <select name="chart_type"><option value="bar">Bar</option><option value="line">Line</option></select>
      <select name="graph_palette"><option value="default">Default</option><option value="brand">Brand</option></select>
      <input type="checkbox" name="graph_show_table" value="1">
      <input name="graph_series_group" value="country">
      <div data-sc-category-colors></div>
    </fieldset>
    <div data-sc-inactive-graph-state hidden><input type="hidden" name="graph_palette" value="default"></div>
  </form>`);
  await page.locator('input[name="view"][value="graph"]').check();
  await page.locator('select[name="chart_type"]').selectOption("line");
  await page.locator('select[name="graph_palette"]').selectOption("brand");
  await page.locator('input[name="graph_show_table"][type="checkbox"]').check();
  await page.locator('input[name="view"][value="detail"]').check();
  const detail = await page.locator("form").evaluate(form => Object.fromEntries(new FormData(form)));
  expect(detail).toMatchObject({chart_type: "line", graph_palette: "brand", graph_show_table: "1", graph_series_group: "country"});
  await page.locator('input[name="view"][value="graph"]').check();
  const graph = await page.locator("form").evaluate(form => ({
    palette: new FormData(form).getAll("graph_palette"), chart: new FormData(form).getAll("chart_type")
  }));
  expect(graph).toEqual({palette: ["brand"], chart: ["line"]});
});

test("a filter added in the browser takes promoted edits after a results-only run", async ({page}) => {
  // The builder item has no instance (added in the browser); the run renders
  // only results, whose promoted card carries the server's instance.
  // Match the results-only WebSocket path. A plain form uses the full-page
  // HTTP fallback, which replaces the builder rather than retaining it.
  await load(page, `<div data-sc-workspace hx-ws:connect="/explorer/instance/ws">
    <form id="instance-form" data-sc-builder hx-ws:send>
      <div data-sc-filter-root data-sc-filter-max="10"><div data-sc-filter-set>
        <article data-sc-filter-set-item data-field="act_pu" data-label="Act Pu" data-type="epoch_datetime">
          <input type="hidden" name="filter_field" value="act_pu">
          <div class="sc-filter-editor"><select name="filter_op"><option value="gte" selected>on or after</option></select>
            <div data-sc-filter-values><input type="date" name="filter_value" value="2026-11-01"></div></div>
          <label><input type="checkbox" name="filter_promote_index" value="" checked> Promote</label>
        </article>
      </div></div>
    </form>
    <div id="results"></div>
  </div>`);
  await page.locator("form").evaluate(form => form.dispatchEvent(new Event("submit", {bubbles: true, cancelable: true})));
  await expect(page.locator("[data-sc-filter-set-item]")).toHaveAttribute("data-filter-instance", "1");
  await expect(page.locator('[name="filter_promote_index"]')).toHaveValue("1");
  await expect(page.locator('[name="render_scope"]')).toHaveValue("results");
  await page.locator("#results").evaluate(results => { results.innerHTML = `<div data-sc-promoted-filters>
    <button type="button" form="instance-form">Run</button>
    <article data-sc-promoted-filter data-field="act_pu" data-filter-instance="1"><div data-sc-promoted-filter-values>
      <input type="date" value="2026-11-01" data-sc-promoted-filter-input="value" data-filter-field="act_pu" data-filter-instance="1">
    </div></article></div>`; });
  await page.locator('[data-sc-promoted-filter-input="value"]').fill("2026-11-05");
  await expect(page.locator('[name="filter_value"]')).toHaveValue("2026-11-05");
});

test("exact membership values stay aligned with newly added filters and promoted edits", async ({page}) => {
  await load(page, `<div data-sc-workspace>
    <form id="membership-form" data-sc-builder>
      <div data-sc-filter-root data-sc-filter-max="10">
        <div data-sc-filter-available><button type="button" data-sc-filter-action="add" data-sc-filter-available-item
          data-field="id" data-label="ID" data-type="integer" data-search="id">Add ID filter</button></div>
        <div data-sc-filter-set>
          <article data-sc-filter-set-item data-field="brand" data-label="Brand" data-type="string">
            <input type="hidden" name="filter_field" value="brand">
            <div class="sc-filter-editor"><select name="filter_op"><option value="in">One of</option><option value="eq">Equals</option></select>
              <div data-sc-filter-values><textarea name="filter_values_json">["A,B"]</textarea>
                <input type="hidden" name="filter_value" value=""><input type="hidden" name="filter_value_end" value=""></div>
            </div>
          </article>
        </div>
      </div>
    </form>
    <div data-sc-promoted-filters><button type="button" form="membership-form">Run</button>
      <article data-sc-promoted-filter>
        <select data-sc-promoted-filter-input="op" data-filter-field="brand"><option value="in">One of</option><option value="eq">Equals</option></select>
        <div data-sc-promoted-filter-values><textarea data-sc-promoted-filter-input="values_json" data-filter-field="brand">["A,B"]</textarea></div>
      </article>
    </div>
  </div>`);
  await page.getByRole("button", {name: "Add ID filter", exact: true}).click();
  expect(await page.locator("form").evaluate(form => new FormData(form).getAll("filter_values_json"))).toEqual(['["A,B"]', ""]);
  await page.locator('[data-sc-promoted-filter-input="values_json"]').fill('["C,D", "E"]');
  await expect(page.locator('textarea[name="filter_values_json"]')).toHaveValue('["C,D", "E"]');
  await expect(page.locator('[data-sc-filter-set-item][data-field="brand"]')).not.toHaveClass(/is-draft/);
  await page.locator('[data-sc-promoted-filter-input="op"]').selectOption("eq");
  expect(await page.locator("form").evaluate(form => new FormData(form).getAll("filter_values_json"))).toEqual(["", ""]);
  await expect(page.locator('[data-sc-promoted-filter-values] [data-sc-promoted-filter-input="value"]')).toHaveCount(1);
});


test("graph numeric labels use en-US grouping and percentage scale", async ({page}) => {
  await page.setContent(`<div data-sc-chart data-chart-type="bar"
    data-chart-data='{"labels":["A"],"datasets":[{"label":"Value","data":[1]}]}'><canvas></canvas></div>`);
  await page.evaluate(() => {
    window.Chart = function (_canvas, config) {
      const label = config.options.plugins.tooltip.callbacks.label;
      window.numberLabels = [
        [17526, {kind: "count"}],
        [789.2609221822, {kind: "currency", code: "USD"}],
        [0.1312335958, {kind: "percentage", scale: "fraction"}],
        [13.12335958, {kind: "percentage", scale: "whole"}],
        [442.7363179, {}],
        [8, {kind: "duration", code: "hour"}],
        [.354166, {kind: "duration", code: "day"}, 2],
        [12, {kind: "duration", code: "day"}, 0]
      ].map(([value, unit, displayDecimals]) => label({dataset: {label: "Value", unit, displayDecimals}, parsed: {y: value}, raw: value}));
      this.destroy = function () {};
    };
    window.Chart.register = function () {};
    window.Chart.getChart = function () { return null; };
    window.Chart.version = "test";
  });
  await page.addScriptTag({path: bundle});
  await page.evaluate(() => document.dispatchEvent(new Event("DOMContentLoaded", {bubbles: true})));
  await expect.poll(() => page.evaluate(() => window.numberLabels)).toEqual([
    "Value: 17,526", "Value: $789.26", "Value: 13.1%", "Value: 13.1%", "Value: 442.74",
    "Value: 8.0 hour", "Value: 0.35 day", "Value: 12 day"
  ]);
});

test("a live submit made before the WebSocket opens is sent once it connects", async ({page}) => {
  await load(page, `<section id="selecto-channel-early" hx-ws:connect="/explorer/early/ws">
    <span data-selecto-connection>Connecting</span>
    <form action="/explorer/early" method="get" hx-ws:send data-sc-graph-drilldown="0">
      <input name="view" value="detail">
    </form>
  </section>`);
  await page.evaluate(() => {
    // HTMX is present but has not opened the channel's socket yet.
    window.htmx = {process() {}};
    window.sent = 0;
    document.addEventListener("submit", event => { window.sent += 1; event.preventDefault(); });
    document.querySelector("form").requestSubmit();
  });
  // Held: nothing reaches the page's handlers and the page does not navigate.
  expect(await page.evaluate(() => window.sent)).toBe(0);
  await expect(page).toHaveURL("https://selecto.test/__fixture__");
  await page.evaluate(() => document.dispatchEvent(new CustomEvent("htmx:ws:after:connection", {bubbles: true})));
  await expect.poll(() => page.evaluate(() => window.sent)).toBe(1);
});


test("action result records render host text and safe links in group cards and lists", async ({page}) => {
  await page.route("https://selecto.test/**", route => route.fulfill({
    status: 200, contentType: "application/json", body: JSON.stringify({
      ok: true, message: "Orders consolidated.", records: [
        {id: 42, label: "Order 42", url: "/orders/42", summary: "North Yard group completed",
          marker: {id: "pink", label: "Pink heart", color: "#ff88aa", shape: "heart"},
          details: [{text: "3 orders"}, {text: "North Yard Carrier", url: "/parties/501"},
            {text: "Arc → Bay"}, {text: "Orders 101, 102, 103"}]},
        {id: 43, label: "<script>inert</script>", url: "https://elsewhere.test/orders/43",
          details: [{text: "<img src=x onerror=alert(1)>", url: "javascript:alert(1)"}]},
        {id: "invalid", label: "Invalid record"}
      ]
    })
  }));
  await page.route("https://selecto.test/", route => route.fulfill({contentType: "text/html", body: ""}));
  await page.goto("https://selecto.test/");
  await load(page, `<section class="sc-results"><section data-sc-bulk-action data-sc-action-id="consolidate">
    <input type="checkbox" checked data-sc-row-select data-sc-action-id="consolidate" value="101">
    <article data-sc-group-action-card="pink">Pending group</article>
    <form action="https://selecto.test/actions/consolidate" data-sc-action-form>
      <div data-sc-action-targets></div><div data-sc-action-result hidden></div>
      <button type="submit">Apply</button>
    </form></section></section>`);
  await page.locator("form").evaluate(form => form.requestSubmit());
  const card = page.locator('[data-sc-group-action-card="pink"]');
  await expect(card).toHaveClass(/is-built/);
  const link = card.getByRole("link", {name: "Order 42", exact: true});
  await expect(link).toHaveAttribute("href", "https://selecto.test/orders/42");
  await expect(link).toHaveAttribute("target", "_blank");
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  await expect(card.getByRole("link", {name: "North Yard Carrier"})).toHaveAttribute("href", "https://selecto.test/parties/501");
  const meta = card.locator(".sc-action-built-record-meta");
  await expect(meta.locator(":scope > :not(.sc-action-built-record-separator)"))
    .toHaveText(["3 orders", "North Yard Carrier", "Arc → Bay", "Orders 101, 102, 103"]);
  await expect(meta.locator(".sc-action-built-record-separator")).toHaveCount(3);
  await expect(card.locator(".sc-action-built-record-link")).toHaveText("Order 42");
  await expect(card).toContainText("North Yard group completed");
  const result = page.locator("[data-sc-action-result]");
  await expect(result).toContainText("Orders consolidated.");
  await expect(result.locator("li")).toHaveCount(1);
  await expect(result.locator("li")).toContainText("<script>inert</script>");
  await expect(result.locator("li")).toContainText("<img src=x onerror=alert(1)>");
  await expect(result.locator("li a, script, img")).toHaveCount(0);
  await expect(result).not.toContainText("Invalid record");
});
