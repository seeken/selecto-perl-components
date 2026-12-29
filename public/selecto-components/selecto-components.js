(function () {
  "use strict";

  // Source: shared.js
  var activeBuilderTabs = Object.create(null);
  var collapsedBuilderTrays = Object.create(null);
  var connectionStatus = "Connecting";
  var chartInstances = new WeakMap();
  var chartRetryTimers = new WeakMap();
  var selectoPerformance = null;
  var selectoSwapStarted = 0;
  var selectoRequestCounter = 0;
  var activeSelectoRequestId = null;
  var selectoWebSocketRecoveryTimer = null;
  var dateFormats = [
    ["day", "Day"], ["day_hour", "Day + Hour"], ["week", "Week"],
    ["month", "Month"], ["quarter", "Quarter"], ["year", "Year"],
    ["month_of_year", "Month of Year"], ["day_of_month", "Day of Month"],
    ["day_of_week", "Day of Week"], ["hour", "Hour of Day"]
  ];

  // Requests made by an action dialog carry the page's effective host options.
  function appendQueryOptions(params, form) {
    if (!form) return;
    form.querySelectorAll("[data-sc-query-option-value]").forEach(function (input) {
      params.set(input.name, input.value);
    });
  }

  function normalizeQueryOptions(params, form) {
    form.querySelectorAll("[data-sc-query-option]").forEach(function (control) {
      var values = params.getAll(control.name);
      if (!values.length) return;
      params.delete(control.name);
      var value = values[values.length - 1];
      if (value !== control.dataset.scQueryOptionDefault) params.set(control.name, value);
    });
  }
  // Validate raw spelling before URL parsing normalizes slashes or controls.
  // Resolve against the document URL, never a host-provided <base> element.
  function localSelectoUrl(value) {
    if (typeof value !== "string" || !value || /[\x00-\x20\x7f\\]/.test(value)
        || value.startsWith("//")) return "";
    try {
      var url = new URL(value, window.location.href);
      if (!/^https?:$/.test(url.protocol) || url.origin !== window.location.origin
          || url.username || url.password || url.pathname.startsWith("//")) return "";
      return url.href;
    } catch (_error) { return ""; }
  }

  // Only trusted host-declared row templates and chart configuration use this
  // broader policy. Callback navigation and request endpoints stay local-only.
  function hostSelectoUrl(value) {
    if (typeof value !== "string" || !value || /[\x00-\x20\x7f\\]/.test(value)
        || value.startsWith("//") || /%(?![0-9a-f]{2})/i.test(value)) return "";
    if (/^[^/?#]*:/.test(value) && !/^https?:\/\/[^/?#]+(?:[/?#]|$)/i.test(value)) return "";
    var authority = /^https?:\/\/([^/?#]+)/i.exec(value);
    if (authority && authority[1].includes("@")) return "";
    try {
      var url = new URL(value, window.location.href);
      if (!/^https?:$/.test(url.protocol) || url.username || url.password
          || url.pathname.startsWith("//")) return "";
      return url.href;
    } catch (_error) { return ""; }
  }

  function rowActionUrl(row) {
    if (!row) return "";
    var type = row.dataset.scRowClickType;
    return type === "external_link" || type === "iframe_modal"
      ? hostSelectoUrl(row.dataset.scRowClickUrl) : localSelectoUrl(row.dataset.scRowClickUrl);
  }

  function chartScriptUrl(value) {
    var target = hostSelectoUrl(value);
    if (!target) return "";
    var url = new URL(target);
    return url.origin === window.location.origin || url.protocol === "https:" ? target : "";
  }

  // Source: shell.js
  function activateBuilderTab(root, name, remember) {
    if (!root) return;
    var key = root.dataset.scBuilderShell;
    var available = Array.from(root.querySelectorAll("[data-sc-builder-tab]"));
    if (!available.some(function (tab) { return tab.dataset.scBuilderTab === name; })) {
      name = "view";
    }
    if (remember !== false) activeBuilderTabs[key] = name;
    available.forEach(function (tab) {
      var selected = tab.dataset.scBuilderTab === name;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
    });
    root.querySelectorAll("[data-sc-builder-panel]").forEach(function (panel) {
      panel.hidden = panel.dataset.scBuilderPanel !== name;
    });
    var query = root.querySelector("[data-sc-builder-query]");
    if (query) query.hidden = name === "saved";
  }

  function restoreBuilderTabs() {
    document.querySelectorAll("[data-sc-builder-shell]").forEach(function (root) {
      activateBuilderTab(root, activeBuilderTabs[root.dataset.scBuilderShell] || "view", false);
    });
  }

  function builderTrayForToggle(toggle) {
    var key = toggle && toggle.dataset.scBuilderId;
    return Array.from(document.querySelectorAll("[data-sc-builder-shell]")).find(function (root) {
      return root.dataset.scBuilderShell === key;
    });
  }

  function builderToggleForTray(root) {
    var key = root && root.dataset.scBuilderShell;
    return Array.from(document.querySelectorAll("[data-sc-builder-toggle]")).find(function (button) {
      return button.dataset.scBuilderId === key;
    });
  }

  function setBuilderTrayCollapsed(root, collapsed, remember) {
    if (!root) return;
    var key = root.dataset.scBuilderShell;
    if (remember !== false) collapsedBuilderTrays[key] = !!collapsed;
    root.classList.toggle("is-collapsed", !!collapsed);
    root.dataset.scBuilderCollapsed = collapsed ? "true" : "false";
    var workspace = root.closest("[data-sc-workspace]");
    if (workspace) workspace.classList.toggle("is-builder-collapsed", !!collapsed);
    var button = builderToggleForTray(root);
    if (button) {
      button.setAttribute("aria-expanded", collapsed ? "false" : "true");
      button.setAttribute("aria-label", collapsed ? "Expand view menu" : "Collapse view menu");
      var chevron = button.querySelector("[data-sc-builder-chevron]");
      if (chevron) chevron.textContent = collapsed ? "›" : "‹";
    }
  }

  function restoreBuilderTrays() {
    document.querySelectorAll("[data-sc-builder-shell]").forEach(function (root) {
      var key = root.dataset.scBuilderShell;
      var collapsed = Object.prototype.hasOwnProperty.call(collapsedBuilderTrays, key)
        ? collapsedBuilderTrays[key]
        : root.dataset.scBuilderCollapsed === "true";
      setBuilderTrayCollapsed(root, collapsed, false);
    });
  }

  function renderConnectionStatus() {
    // HTMX can report a message/swap error while the underlying transport is
    // still healthy, and a very fast connection can open before this bundle's
    // lifecycle listeners are installed. Prefer the socket's current state so
    // the badge describes connectivity instead of the last event observed.
    var liveSocket = Array.from(document.querySelectorAll('[hx-ws\\:connect]')).some(function (channel) {
      var connection = channel._htmx && channel._htmx.ws && channel._htmx.ws.connection;
      return connection && connection.socket
        && connection.socket.readyState === WebSocket.OPEN;
    });
    if (liveSocket) connectionStatus = "Live";
    document.querySelectorAll("[data-selecto-connection]").forEach(function (node) {
      node.textContent = connectionStatus;
      node.classList.toggle("is-live", connectionStatus === "Live");
    });
  }

  function markBuilderDirty(root) {
    if (!root) return;
    if (!root.matches("[data-sc-builder]")) root = root.closest("[data-sc-builder]");
    if (!root) return;
    root.dataset.scEditGeneration = String(Number(root.dataset.scEditGeneration || "0") + 1);
    root.classList.add("is-dirty");
    var pending = root.querySelector("[data-sc-builder-pending]");
    if (pending) pending.textContent = "Pending changes";
  }

  function showWorkspaceResultsLoading(workspace) {
    var results = workspace && workspace.querySelector(".sc-results");
    if (!results) return;
    destroyChartsWithin(results);
    results.setAttribute("aria-busy", "true");

    var loading = document.createElement("div");
    loading.className = "sc-results-loading";
    loading.dataset.scResultsLoading = "true";
    loading.setAttribute("role", "status");

    var spinner = document.createElement("span");
    spinner.className = "sc-results-spinner";
    spinner.setAttribute("aria-hidden", "true");
    var message = document.createElement("strong");
    message.textContent = "Running query…";
    var detail = document.createElement("span");
    detail.textContent = "Loading the new result set";
    loading.append(spinner, message, detail);
    results.replaceChildren(loading);
  }

  function showResultsLoading(form) {
    showWorkspaceResultsLoading(form && form.closest("[data-sc-workspace]"));
  }

  // Each result-view panel (detail; summary = aggregate/graph) carries hidden
  // copies of the other panel's selections, because only the active panel is
  // submitted. The copies come from the last server render, so refresh them
  // from the other panel's live controls before switching or submitting;
  // otherwise edits made in one view are lost when the query runs or is saved
  // from the other.
  var VIEW_PANEL_NAMES = {
    detail: ["field", "field_alias", "field_format", "row_click_action", "order", "direction"],
    summary: ["group", "group_alias", "group_format", "group_bucket_ranges", "group_prefix_length",
      "group_exclude_articles", "measure", "measure_alias", "measure_function", "measure_bucket_ranges",
      "measure_ignore_nulls", "measure_series_id", "measure_chart_type", "measure_axis", "measure_stack",
      "measure_color", "measure_fill_opacity", "measure_transform", "measure_transform_window", "measure_transform_alpha"]
  };

  function viewPanelValues(panel, names) {
    var values = [];
    Array.from(panel.querySelectorAll("input[name], select[name], textarea[name]")).forEach(function (control) {
      if (names.indexOf(control.name) < 0) return;
      if ((control.type === "checkbox" || control.type === "radio") && !control.checked) return;
      if (control.tagName === "SELECT" && control.multiple) {
        Array.from(control.selectedOptions).forEach(function (option) { values.push([control.name, option.value]); });
        return;
      }
      values.push([control.name, control.value]);
    });
    return values;
  }

  function syncViewPanelCopies(root) {
    if (!root) return;
    var panels = {};
    root.querySelectorAll("[data-sc-result-view-panel]").forEach(function (panel) {
      panels[panel.dataset.scResultViewPanel] = panel;
    });
    ["detail", "summary"].forEach(function (owner) {
      var source = panels[owner];
      var target = panels[owner === "detail" ? "summary" : "detail"];
      if (!source || !target) return;
      var names = VIEW_PANEL_NAMES[owner];
      var copies = Array.from(target.querySelectorAll('input[type="hidden"][name]')).filter(function (input) {
        return names.indexOf(input.name) >= 0;
      });
      // A panel that was never shown has no live controls of its own; keep its copies.
      var values = viewPanelValues(source, names);
      if (!values.length && copies.length) return;
      var anchor = copies.length ? copies[0] : null;
      var fragment = document.createDocumentFragment();
      values.forEach(function (pair) {
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = pair[0];
        input.value = pair[1];
        input.setAttribute("data-sc-view-copy", owner);
        fragment.appendChild(input);
      });
      if (anchor) anchor.before(fragment); else target.appendChild(fragment);
      copies.forEach(function (input) { input.remove(); });
    });
  }

  function syncGraphStateCopies(root, graphActive) {
    var graph = root.querySelector("[data-sc-graph-options]");
    if (!graph) return;
    var copies = root.querySelector("[data-sc-inactive-graph-state]");
    if (graphActive) {
      if (copies) copies.querySelectorAll("input").forEach(function (input) { input.disabled = true; });
      return;
    }
    if (!copies) {
      copies = document.createElement("div");
      copies.setAttribute("data-sc-inactive-graph-state", "");
      copies.hidden = true;
      root.appendChild(copies);
    }
    var values = viewPanelValues(graph, ["chart_type", "graph_show_table", "graph_series_group",
      "graph_palette", "graph_category_field", "graph_category_value", "graph_category_format", "graph_category_color"]);
    var fragment = document.createDocumentFragment();
    values.forEach(function (pair) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = pair[0];
      input.value = pair[1];
      fragment.appendChild(input);
    });
    copies.replaceChildren(fragment);
  }

  window.addEventListener("submit", function (event) {
    var form = event.target;
    if (form && form.hasAttribute("data-sc-controls-loading")) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    if (form && form.querySelector && form.querySelector("[data-sc-result-view-panel]")) {
      syncViewPanelCopies(form);
      var selectedView = form.querySelector('input[name="view"]:checked');
      syncGraphStateCopies(form, selectedView && selectedView.value === "graph");
    }
  }, true);

  var viewControlsRequests = new WeakMap();

  function viewControlsBody(root) {
    var body = new URLSearchParams(new FormData(root));
    body.set("csrf_token", root.dataset.scControlsCsrf || "");
    return body;
  }

  function controlsStatus(root, message) {
    var status = root.querySelector("[data-sc-controls-status]");
    if (!status) return;
    status.textContent = message;
    status.hidden = !message;
  }

  function cancelViewControls(root) {
    var pending = viewControlsRequests.get(root);
    if (pending) {
      window.clearTimeout(pending.timer);
      pending.abort.abort();
    }
    viewControlsRequests.delete(root);
    root.removeAttribute("data-sc-controls-loading");
    root.removeAttribute("aria-busy");
  }

  function loadViewControls(root, panel, view) {
    var controlsUrl = localSelectoUrl(root.dataset.scControlsUrl);
    if (!controlsUrl) return;
    cancelViewControls(root);
    var request = {abort: new AbortController()};
    request.timer = window.setTimeout(function () {
      request.timedOut = true;
      request.abort.abort();
    }, 30000);
    viewControlsRequests.set(root, request);
    var body = viewControlsBody(root);
    root.setAttribute("data-sc-controls-loading", "");
    root.setAttribute("aria-busy", "true");
    controlsStatus(root, "Loading view controls…");
    fetch(controlsUrl, {
      method: "POST", credentials: "same-origin", signal: request.abort.signal,
      headers: {Accept: "application/json"}, body: body
    }).then(async function (response) {
      var data = await response.json();
      if (!response.ok || typeof data.html !== "string") {
        throw new Error(data.error || "View controls could not be loaded.");
      }
      if (viewControlsRequests.get(root) !== request) return;
      if (!root.isConnected) { cancelViewControls(root); return; }
      // Editing filters/columns during the request must not restore an older
      // draft. Fetch again using the current successful form controls.
      if (viewControlsBody(root).toString() !== body.toString()) {
        loadViewControls(root, panel, view);
        return;
      }
      var template = document.createElement("template");
      template.innerHTML = data.html;
      panel.replaceChildren(template.content);
      panel.removeAttribute("data-sc-view-lazy");
      cancelViewControls(root);
      controlsStatus(root, "");
      stageResultView(root, view);
    }).catch(function (error) {
      if (viewControlsRequests.get(root) !== request) return;
      if (!root.isConnected) { cancelViewControls(root); return; }
      cancelViewControls(root);
      // Keep the existing controls and all their edits usable on failure.
      root.querySelectorAll('input[name="view"]').forEach(function (radio) {
        radio.checked = radio.value === root.dataset.scControlsView;
      });
      controlsStatus(root, (request.timedOut ? "View controls took too long to load."
        : error.message || "View controls could not be loaded.") +
        " Select the view again to retry.");
    });
  }

  function stageResultView(root, view) {
    if (!root) return;
    syncViewPanelCopies(root);
    var mode = view === "detail" ? "detail" : "summary";
    var target = root.querySelector('[data-sc-result-view-panel="' + mode + '"]');
    if (target && target.hasAttribute("data-sc-view-lazy") && root.dataset.scControlsUrl) {
      loadViewControls(root, target, view);
      return;
    }
    cancelViewControls(root);
    controlsStatus(root, "");
    root.dataset.scControlsView = view;
    root.querySelectorAll("[data-sc-result-view-panel]").forEach(function (panel) {
      var active = panel.dataset.scResultViewPanel === mode;
      panel.hidden = !active;
      panel.disabled = !active;
    });
    root.querySelectorAll("[data-sc-graph-options]").forEach(function (panel) {
      var graphActive = view === "graph";
      panel.hidden = !graphActive;
      panel.disabled = !graphActive;
    });
    root.querySelectorAll("[data-sc-aggregate-options]").forEach(function (panel) {
      var aggregateActive = view === "aggregate";
      panel.hidden = !aggregateActive;
      panel.disabled = !aggregateActive;
    });
    var graphActive = view === "graph";
    root.querySelectorAll("[data-sc-measure-graph]").forEach(function (node) {
      node.hidden = !graphActive;
    });
    root.querySelectorAll("[data-sc-group-grid-column]").forEach(function (node) {
      node.hidden = view !== "aggregate";
    });
    syncPivotTotals(root, view);
    syncGraphStateCopies(root, graphActive);
    var limitLabel = root.querySelector("[data-sc-limit-label]");
    if (limitLabel) limitLabel.textContent = graphActive ? "Points" : "Rows";
    var pageControl = root.querySelector("[data-sc-page-control]");
    if (pageControl) {
      pageControl.hidden = graphActive;
      var pageInput = pageControl.querySelector('input[name="page"]');
      if (pageInput) {
        pageInput.disabled = graphActive;
        if (graphActive) pageInput.value = "1";
      }
    }
    var limit = root.querySelector("[data-sc-limit]");
    if (limit) {
      // Each view has its own page sizes (data-sc-limit-views): Summary
      // pages are bigger than Detail ones. A size left at the last view's
      // default follows the view; explicit small graph limits are retained.
      var options = Array.from(limit.options);
      var maximum = options.reduce(function (value, option) {
        return Math.max(value, Number(option.value) || 0);
      }, 0);
      var views = {};
      try { views = JSON.parse(limit.getAttribute("data-sc-limit-views") || "{}") || {}; } catch (error) { views = {}; }
      var sizes = views[view] || {default: maximum, max: maximum};
      var previous = views[limit.getAttribute("data-sc-limit-view")];
      var allowed = function (option) {
        var value = Number(option.value);
        return value > 0 && value <= sizes.max;
      };
      options.forEach(function (option) {
        option.hidden = !allowed(option);
        option.disabled = !allowed(option);
      });
      var current = Number(limit.value);
      var selected = options.find(function (option) { return option.value === limit.value; });
      var fits = options.filter(allowed);
      var byDefault = fits.find(function (option) { return Number(option.value) === sizes.default; });
      // A size the user chose is kept where it fits, or brought to the
      // largest this view allows.
      var next = (previous && current === previous.default) || !selected ? byDefault
        : current > sizes.max ? fits[fits.length - 1]
        : null;
      if (next) limit.value = next.value;
      limit.setAttribute("data-sc-limit-view", view);
    }
    root.querySelectorAll("[data-sc-picker-root]").forEach(refreshColumnPicker);
    root.querySelectorAll("[data-sc-filter-root]").forEach(refreshFilterPicker);
  }

  function restoreResultViews() {
    document.querySelectorAll("[data-sc-builder]").forEach(function (root) {
      var selected = root.querySelector('input[name="view"]:checked');
      if (selected) stageResultView(root, selected.value);
      else {
        root.querySelectorAll("[data-sc-picker-root]").forEach(refreshColumnPicker);
        root.querySelectorAll("[data-sc-filter-root]").forEach(refreshFilterPicker);
      }
    });
  }

  // Source: charts.js
  function chartJsType(type) {
    if (type === "area") return "line";
    if (type === "horizontal_bar" || type === "stacked_bar") return "bar";
    return type;
  }

  function chartLibraryAvailable() {
    return typeof window.Chart === "function"
      && typeof window.Chart.register === "function"
      && typeof window.Chart.getChart === "function"
      && typeof window.Chart.version === "string";
  }

  function clearChartRetry(root) {
    var timer = root && chartRetryTimers.get(root);
    if (timer) window.clearTimeout(timer);
    if (root) chartRetryTimers.delete(root);
  }

  function setChartLoading(root) {
    if (!root) return;
    root.classList.remove("is-ready", "is-fallback");
    root.setAttribute("aria-busy", "true");
    root.removeAttribute("data-sc-chart-error");
    var notice = root.querySelector("[data-sc-chart-error-notice]");
    if (notice) notice.hidden = true;
  }

  function prepareChartsForSnapshot(node) {
    if (!node || !node.querySelectorAll) return;
    var roots = Array.from(node.querySelectorAll("[data-sc-chart]"));
    if (node.matches && node.matches("[data-sc-chart]")) roots.unshift(node);
    roots.forEach(function (root) {
      root.classList.remove("is-ready", "is-fallback");
      root.setAttribute("aria-busy", "true");
      root.removeAttribute("data-sc-chart-error");
      var notice = root.querySelector("[data-sc-chart-error-notice]");
      if (notice) notice.remove();
      var canvas = root.querySelector("canvas");
      if (canvas) {
        canvas.removeAttribute("width");
        canvas.removeAttribute("height");
        canvas.removeAttribute("style");
      }
    });
  }

  function scheduleChartInitialization(root, attempt) {
    if (!root || !root.isConnected || chartInstances.has(root)) return;
    clearChartRetry(root);
    var timer = window.setTimeout(function () {
      chartRetryTimers.delete(root);
      if (root.isConnected && !chartInstances.has(root)) initializeChart(root, attempt);
    }, attempt ? 75 * attempt : 0);
    chartRetryTimers.set(root, timer);
  }

  function chartColorWithAlpha(color, alpha) {
    var match = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(color || "");
    if (!match) return color;
    return "rgba(" + parseInt(match[1], 16) + "," + parseInt(match[2], 16) + "," +
      parseInt(match[3], 16) + "," + alpha + ")";
  }

  function formatChartValue(value, unit, decimals) {
    if (value === null || typeof value === "undefined") return "—";
    unit = unit || {};
    if (unit.kind === "currency" && unit.code) {
      try {
        return new Intl.NumberFormat("en-US", {
          style: "currency", currency: unit.code, minimumFractionDigits: 2, maximumFractionDigits: 2
        }).format(value);
      } catch (_error) {}
    }
    if (unit.kind === "percentage") {
      var percent = Number(value) * (unit.scale === "fraction" ? 100 : 1);
      return percent.toLocaleString("en-US", {minimumFractionDigits: 1, maximumFractionDigits: 1}) + "%";
    }
    if (unit.kind === "duration") {
      var places = Number.isInteger(decimals) && decimals >= 0 && decimals <= 15 ? decimals : 1;
      var duration = Number(value).toLocaleString("en-US", {minimumFractionDigits: places, maximumFractionDigits: places});
      return unit.code ? duration + " " + unit.code : duration;
    }
    if (unit.kind === "count") return Number(value).toLocaleString("en-US", {maximumFractionDigits: 0});
    var formatted = Number(value).toLocaleString("en-US", {maximumFractionDigits: 2});
    return unit.code ? formatted + " " + unit.code : formatted;
  }

  function submitGraphDrilldown(root, index) {
    if (!Number.isInteger(index) || index < 0) return false;
    var form = root.querySelector('[data-sc-graph-drilldown="' + index + '"]');
    if (!form) return false;
    var action = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!action) return false;
    form.action = action;
    if (typeof form.requestSubmit === "function") form.requestSubmit();
    else form.submit();
    return true;
  }

  function horizontalAxisDrilldownIndex(event, chart, type, data) {
    if (type === "horizontal_bar" || type === "scatter" || type === "pie" || type === "doughnut") {
      return null;
    }
    var scale = chart && chart.scales && chart.scales.x;
    if (!scale || !event || typeof scale.getValueForPixel !== "function") return null;
    if (event.y < scale.top || event.y > scale.bottom || event.x < scale.left || event.x > scale.right) {
      return null;
    }
    var value = Number(scale.getValueForPixel(event.x));
    var index = Math.round(value);
    return Number.isFinite(value) && index >= 0 && index < ((data && data.labels) || []).length
      ? index : null;
  }

  function chartOptions(root, type, data) {
    var horizontal = type === "horizontal_bar";
    var styles = window.getComputedStyle(root);
    var ink = styles.getPropertyValue("--sc-ink").trim() || "#dce6e8";
    var muted = styles.getPropertyValue("--sc-muted").trim() || "#9fb0b3";
    var border = styles.getPropertyValue("--sc-border").trim() || "#9fb0b3";
    var options = {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {mode: "nearest", intersect: true},
      plugins: {
        legend: {labels: {color: ink, usePointStyle: true}},
        tooltip: {callbacks: {title: function (items) {
          if (!items.length) return "";
          var raw = items[0].raw;
          return raw && raw.label ? raw.label : items[0].label;
        }, label: function (context) {
          var dataset = context.dataset || {};
          var valueAxis = horizontal ? "x" : "y";
          var value = context.parsed && typeof context.parsed[valueAxis] !== "undefined"
            ? context.parsed[valueAxis] : context.raw;
          return (dataset.label ? dataset.label + ": " : "") + formatChartValue(value, dataset.unit, dataset.displayDecimals);
        }, afterLabel: function (context) {
          var dataset = context.dataset || {};
          if (!dataset.transforms || !dataset.transforms.length || !dataset.rawData) return "";
          var rawValue = dataset.rawData[context.dataIndex];
          return rawValue === null || typeof rawValue === "undefined" ? "Raw: —" : "Raw: " + rawValue;
        }}}
      },
      onClick: function (event, elements, chart) {
        if (elements.length) {
          var element = elements[0];
          var dataset = data.datasets && data.datasets[element.datasetIndex] || {};
          var drilldownIndex = dataset.drilldownIndices
            ? dataset.drilldownIndices[element.index] : element.index;
          if (drilldownIndex !== null && typeof drilldownIndex !== "undefined"
              && submitGraphDrilldown(root, Number(drilldownIndex))) return;
        }
        var index = horizontalAxisDrilldownIndex(event, chart, type, data);
        if (index !== null) {
          var axisIndex = data.axisDrilldownIndices
            ? data.axisDrilldownIndices[index] : index;
          if (axisIndex !== null && typeof axisIndex !== "undefined") {
            submitGraphDrilldown(root, Number(axisIndex));
          }
        }
      },
      onHover: function (event, elements, chart) {
        if (!chart || !chart.canvas) return;
        var index = horizontalAxisDrilldownIndex(event, chart, type, data);
        chart.canvas.style.cursor = elements.length || index !== null ? "pointer" : "default";
      }
    };
    if (type !== "pie" && type !== "doughnut") {
      var axis = {
        ticks: {color: muted},
        grid: {color: chartColorWithAlpha(border, 0.45)},
        border: {color: border}
      };
      var categoryAxis = horizontal ? "y" : "x";
      options.scales = {};
      options.scales[categoryAxis] = Object.assign({}, axis, {
        ticks: Object.assign({}, axis.ticks, horizontal ? {
          autoSkip: false,
          callback: function (value) {
            var label = String(this.getLabelForValue(value));
            return label.length > 36 ? label.slice(0, 35) + "…" : label;
          }
        } : {minRotation: 30, maxRotation: 60})
      });
      var axes = data && data.axes ? data.axes : {y: {side: "left"}};
      Object.keys(axes).forEach(function (axisId) {
        var definition = axes[axisId] || {};
        if (horizontal) axisId = definition.side === "right" ? "x2" : "x";
        options.scales[axisId] = Object.assign({}, axis, {
          axis: horizontal ? "x" : "y",
          beginAtZero: true,
          position: horizontal ? (definition.side === "right" ? "top" : "bottom")
            : (definition.side === "right" ? "right" : "left"),
          title: {display: Boolean(definition.label), text: definition.label || "", color: ink}
        });
        options.scales[axisId].stacked = Boolean(definition.stacked);
        options.scales[axisId].ticks = Object.assign({}, axis.ticks, {
          callback: function (value) { return formatChartValue(value, definition.unit, definition.displayDecimals); }
        });
        // Counts are whole numbers: fractional ticks would round to duplicate labels.
        if (definition.unit && definition.unit.kind === "count") {
          options.scales[axisId].ticks.precision = 0;
        }
        if (definition.side === "right") {
          options.scales[axisId].grid = Object.assign({}, axis.grid, {drawOnChartArea: false});
        }
      });
      if (Object.keys(axes).some(function (axisId) { return Boolean(axes[axisId].stacked); })) {
        options.scales[categoryAxis].stacked = true;
      }
    }
    if (type === "horizontal_bar") options.indexAxis = "y";
    if (type === "stacked_bar") {
      options.scales.x.stacked = true;
      options.scales.y.stacked = true;
    }
    return options;
  }

  function sizeHorizontalChart(root, canvas, count) {
    var viewport = root.querySelector(".sc-chart-canvas");
    if (!viewport) return;
    var plot = viewport.querySelector("[data-sc-chart-plot]");
    if (!plot) {
      plot = document.createElement("div");
      plot.dataset.scChartPlot = "";
      plot.style.position = "relative";
      viewport.appendChild(plot);
      plot.appendChild(canvas);
    }
    // Chart.js sizes to its immediate parent. Cap the viewport, not the
    // plotting surface, so even a scrolled chart keeps a tick for every bar.
    var minimum = parseFloat(window.getComputedStyle(viewport).minHeight) || 320;
    var current = parseFloat(window.getComputedStyle(viewport).height) || 420;
    var height = Math.max(minimum, current, count * 22 + 100);
    viewport.style.height = Math.min(height, 900) + "px";
    viewport.style.overflowY = "auto";
    plot.style.height = height + "px";
  }

  function initializeChart(root, attempt) {
    attempt = Number(attempt) || 0;
    if (!root || chartInstances.has(root)) return;
    if (!chartLibraryAvailable()) {
      showChartFallback(root, new Error("Chart.js is unavailable"));
      return;
    }
    var canvas = root.querySelector("canvas");
    if (!canvas) {
      showChartFallback(root);
      return;
    }
    var type = root.dataset.chartType || "bar";
    var data;
    try {
      data = JSON.parse(root.dataset.chartData || "{}");
    } catch (error) {
      showChartFallback(root, error);
      return;
    }
    var styles = window.getComputedStyle(root);
    var brand = styles.getPropertyValue("--sc-brand").trim();
    (data.datasets || []).forEach(function (dataset, index) {
      if (brand && index === 0 && dataset.colorAuto !== 0
          && type !== "pie" && type !== "doughnut") {
        dataset.borderColor = brand;
        dataset.backgroundColor = brand;
      }
      var seriesType = dataset.scType || type;
      if (type === "horizontal_bar") {
        var definition = (data.axes || {})[dataset.yAxisID || "y"] || {};
        dataset.xAxisID = definition.side === "right" || dataset.yAxisID === "y1" ? "x2" : "x";
        dataset.yAxisID = "y";
      }
      if (seriesType === "line" || seriesType === "area") dataset.tension = 0.28;
      if (seriesType === "area") {
        dataset.fill = "origin";
        dataset.backgroundColor = chartColorWithAlpha(
          dataset.borderColor,
          typeof dataset.fillOpacity === "number" ? dataset.fillOpacity : 0.22
        );
      }
      if (type === "scatter") {
        dataset.pointRadius = 5;
        dataset.pointHoverRadius = 7;
        dataset.showLine = false;
      }
    });
    if (type === "horizontal_bar") sizeHorizontalChart(root, canvas, (data.labels || []).length);
    try {
      if (typeof window.Chart.getChart === "function") {
        var stale = window.Chart.getChart(canvas);
        if (stale && typeof stale.destroy === "function") stale.destroy();
      }
      var chart = new window.Chart(canvas, {
        type: chartJsType(type),
        data: data,
        options: chartOptions(root, type, data)
      });
      chartInstances.set(root, chart);
      root.classList.remove("is-fallback");
      root.classList.add("is-ready");
      root.setAttribute("aria-busy", "false");
      root.removeAttribute("data-sc-chart-error");
    } catch (error) {
      if (attempt < 2) {
        setChartLoading(root);
        scheduleChartInitialization(root, attempt + 1);
        return;
      }
      showChartFallback(root, error);
    }
  }

  function showChartFallback(root, error) {
    if (!root) return;
    clearChartRetry(root);
    root.classList.remove("is-ready");
    root.classList.add("is-fallback");
    root.setAttribute("aria-busy", "false");
    var message = error && error.message ? String(error.message) : "Chart initialization failed";
    root.dataset.scChartError = message.slice(0, 240);
    var fallback = root.querySelector(".sc-chart-fallback");
    if (fallback) {
      var notice = fallback.querySelector("[data-sc-chart-error-notice]");
      var text;
      if (!notice) {
        notice = document.createElement("p");
        notice.className = "sc-chart-error";
        notice.dataset.scChartErrorNotice = "";
        text = document.createElement("span");
        text.dataset.scChartErrorMessage = "";
        var retry = document.createElement("button");
        retry.type = "button";
        retry.className = "sc-button sc-secondary";
        retry.dataset.scChartRetry = "";
        retry.textContent = "Retry chart";
        retry.addEventListener("click", function () { retryChart(root); });
        notice.append(text, retry);
        fallback.prepend(notice);
      }
      text = text || notice.querySelector("[data-sc-chart-error-message]");
      if (text) text.textContent = "The interactive chart could not be displayed: " + message;
      notice.hidden = false;
    }
    if (window.console && typeof window.console.warn === "function") {
      window.console.warn("Selecto chart initialization failed", error || message);
    }
  }

  function retryChart(root) {
    if (!root) return;
    clearChartRetry(root);
    var chart = chartInstances.get(root);
    if (chart && typeof chart.destroy === "function") chart.destroy();
    chartInstances.delete(root);
    setChartLoading(root);
    if (chartLibraryAvailable()) {
      scheduleChartInitialization(root, 0);
      return;
    }
    chartLoadPromise = null;
    loadChartLibrary(root).then(function () {
      scheduleChartInitialization(root, 0);
    }).catch(function (error) {
      showChartFallback(root, error);
    });
  }

  function loadChartsForRoots(roots, attempt) {
    roots = roots.filter(function (root) { return root.isConnected; });
    if (!roots.length) return;
    if (chartLibraryAvailable()) {
      roots.forEach(function (root) { scheduleChartInitialization(root, 0); });
      return;
    }
    loadChartLibrary(roots[0]).then(function () {
      roots.filter(function (root) { return root.isConnected; }).forEach(function (root) {
        scheduleChartInitialization(root, 0);
      });
    }).catch(function (error) {
      if (attempt < 2) {
        chartLoadPromise = null;
        window.setTimeout(function () { loadChartsForRoots(roots, attempt + 1); }, 100 * (attempt + 1));
        return;
      }
      roots.filter(function (root) { return root.isConnected; }).forEach(function (root) {
        showChartFallback(root, error);
      });
    });
  }

  function restoreCharts(refreshExisting) {
    var roots = Array.from(document.querySelectorAll("[data-sc-chart]"));
    if (!roots.length) return;
    var pending = [];
    roots.forEach(function (root) {
      var chart = chartInstances.get(root);
      if (!chart) {
        setChartLoading(root);
        pending.push(root);
        return;
      }
      if (!refreshExisting) return;
      // Browser history can restore the DOM and our WeakMap while discarding
      // or corrupting the canvas backing store. Chart.js may accept resize()
      // and update() in that state yet leave only the HTML fallback visible.
      // Reconstructing from the governed data is deterministic and avoids
      // carrying a stale canvas across bfcache/frame restoration.
      try {
        if (typeof chart.destroy === "function") chart.destroy();
      } catch (_error) {}
      chartInstances.delete(root);
      setChartLoading(root);
      pending.push(root);
    });
    loadChartsForRoots(pending, 0);
  }

  function destroyChartsWithin(node) {
    if (!node || !node.querySelectorAll) return;
    var roots = Array.from(node.querySelectorAll("[data-sc-chart]"));
    if (node.matches && node.matches("[data-sc-chart]")) roots.unshift(node);
    roots.forEach(function (root) {
      clearChartRetry(root);
      var chart = chartInstances.get(root);
      if (chart) chart.destroy();
      chartInstances.delete(root);
    });
  }

  function copyDebugSql(button) {
    var target = document.getElementById(
      button.dataset.scDebugCopySource || button.dataset.scDebugCopy || ""
    );
    if (!target) return;
    var text = target.textContent || "";
    var copied = function () {
      var original = button.dataset.scOriginalLabel || button.textContent;
      button.dataset.scOriginalLabel = original;
      button.textContent = "Copied";
      window.setTimeout(function () { button.textContent = original; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(copied).catch(function () {});
      return;
    }
    var fallback = document.createElement("textarea");
    fallback.value = text;
    fallback.setAttribute("readonly", "");
    fallback.style.position = "fixed";
    fallback.style.opacity = "0";
    document.body.appendChild(fallback);
    fallback.select();
    try { if (document.execCommand("copy")) copied(); } catch (_error) {}
    fallback.remove();
  }
  var chartLoadPromise;

  function loadChartLibrary(root) {
    if (chartLibraryAvailable()) return Promise.resolve();
    if (chartLoadPromise) return chartLoadPromise;
    var surface = root && root.closest("[data-sc-chart-src]");
    var source = chartScriptUrl(surface && surface.dataset.scChartSrc);
    if (!source) return Promise.reject(new Error("Chart library URL is unavailable"));
    chartLoadPromise = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = source;
      script.async = true;
      script.onload = function () {
        if (chartLibraryAvailable()) {
          resolve();
          return;
        }
        chartLoadPromise = null;
        reject(new Error("Chart library loaded without providing Chart.js"));
      };
      script.onerror = function () {
        chartLoadPromise = null;
        reject(new Error("Chart library could not be loaded"));
      };
      document.head.appendChild(script);
    });
    return chartLoadPromise;
  }

  // Source: row-dialog.js
  function rowClickIsInteractive(target) {
    return !!target.closest(
      "a,button,input,select,textarea,label,summary,[role=button],[contenteditable=true]"
    );
  }

  function openResultRow(row) {
    var url = rowActionUrl(row);
    if (!url) return;
    if (row.dataset.scRowClickType === "iframe_modal"
        || row.dataset.scRowClickType === "record_editor") {
      openRowDialog(row);
      return;
    }
    var target = row.dataset.scRowClickTarget || "_self";
    if (target === "_blank") {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    if (target === "_parent") {
      window.parent.location.assign(url);
      return;
    }
    if (target === "_top") {
      window.top.location.assign(url);
      return;
    }
    window.location.assign(url);
  }

  function rowDialogRows(dialog) {
    if (!dialog) return [];
    var root = dialog.closest(".sc-results") || document;
    var kind = dialog.dataset.scRowDialogKind || "iframe_modal";
    return Array.from(root.querySelectorAll("[data-sc-row-click-type]")).filter(
      function (row) {
        return row.dataset.scRowClickType === kind
          && row.dataset.scRowDialogId === dialog.id
          && row.dataset.scRowRetired !== "1";
      }
    );
  }

  function replaceEditorBody(body, html) {
    if (!body) return;
    var parsed = new DOMParser().parseFromString(String(html || ""), "text/html");
    var nodes = Array.from(parsed.body.childNodes).map(function (node) {
      return document.importNode(node, true);
    });
    body.replaceChildren.apply(body, nodes);
  }

  function recordEditorSignature(form) {
    var values = [];
    new FormData(form).forEach(function (value, name) {
      if (name.indexOf("editor_field_") === 0) values.push([name, String(value)]);
    });
    values.sort(function (left, right) {
      return left[0] === right[0] ? left[1].localeCompare(right[1]) : left[0].localeCompare(right[0]);
    });
    return JSON.stringify(values);
  }

  function updateRecordEditorDirty(form) {
    if (!form) return false;
    var dirty = recordEditorSignature(form) !== (form.dataset.scInitialValues || "[]");
    form.dataset.scRecordEditorDirty = dirty ? "1" : "0";
    var save = form.querySelector("[data-sc-record-editor-save]");
    if (save) save.disabled = !dirty;
    return dirty;
  }

  function initializeRecordEditor(form) {
    if (!form) return;
    form.dataset.scInitialValues = recordEditorSignature(form);
    updateRecordEditorDirty(form);
  }

  function recordEditorIsDirty(dialog) {
    var form = dialog && dialog.querySelector("[data-sc-record-editor-form]");
    return form ? updateRecordEditorDirty(form) : false;
  }

  function confirmEditorDiscard(dialog) {
    return !recordEditorIsDirty(dialog)
      || window.confirm("Discard the unsaved changes to this record?");
  }

  function preserveRowDialogHostTitle(dialog) {
    if (!dialog || !dialog.querySelector("[data-sc-row-dialog-frame]")) return;
    if (!Object.prototype.hasOwnProperty.call(dialog, "_scHostDocumentTitle")) {
      dialog._scHostDocumentTitle = document.title;
      if (typeof MutationObserver === "function" && document.head) {
        dialog._scHostTitleObserver = new MutationObserver(function () {
          restoreRowDialogHostTitle(dialog, false);
        });
        dialog._scHostTitleObserver.observe(document.head, {
          childList: true,
          characterData: true,
          subtree: true
        });
      }
    }
  }

  function restoreRowDialogHostTitle(dialog, release) {
    if (!dialog || !Object.prototype.hasOwnProperty.call(dialog, "_scHostDocumentTitle")) return;
    if (release && dialog._scHostTitleObserver) {
      dialog._scHostTitleObserver.disconnect();
      delete dialog._scHostTitleObserver;
    }
    if (document.title !== dialog._scHostDocumentTitle) {
      document.title = dialog._scHostDocumentTitle;
    }
    if (release) delete dialog._scHostDocumentTitle;
  }

  function loadRecordEditor(dialog, url, notice) {
    url = localSelectoUrl(url);
    if (!url) return Promise.resolve();
    var body = dialog.querySelector("[data-sc-row-editor-body]");
    var loading = dialog.querySelector("[data-sc-row-dialog-loading]");
    if (!body) return Promise.resolve();
    if (dialog._scEditorAbort) dialog._scEditorAbort.abort();
    var abort = typeof AbortController === "function" ? new AbortController() : null;
    dialog._scEditorAbort = abort;
    if (!notice) body.replaceChildren();
    body.setAttribute("aria-busy", "true");
    if (loading) loading.hidden = !!notice;
    return window.fetch(url, {
      credentials: "same-origin",
      headers: {"X-Requested-With": "XMLHttpRequest"},
      signal: abort ? abort.signal : undefined
    }).then(function (response) {
      return response.text().then(function (html) {
        if (!response.ok) throw new Error(html.replace(/<[^>]*>/g, " ").trim()
          || "The editor could not be loaded.");
        return html;
      });
    }).then(function (html) {
      if (dialog._scEditorAbort !== abort) return;
      replaceEditorBody(body, html);
      restoreActionVariants(body);
      initializeRecordEditor(body.querySelector("[data-sc-record-editor-form]"));
      if (notice) {
        var result = body.querySelector("[data-sc-record-editor-result]");
        if (result) {
          result.textContent = notice;
          result.hidden = false;
          result.classList.add("is-success");
        }
      }
      var first = body.querySelector("input:not([type=hidden]),textarea,select,button");
      if (first) first.focus();
    }).catch(function (error) {
      if (error && error.name === "AbortError") return;
      body.replaceChildren();
      var message = document.createElement("div");
      message.className = "sc-record-editor-error-panel";
      message.setAttribute("role", "alert");
      message.textContent = error && error.message || "The editor could not be loaded.";
      body.appendChild(message);
    }).finally(function () {
      if (dialog._scEditorAbort === abort) {
        body.removeAttribute("aria-busy");
        if (loading) loading.hidden = true;
      }
    });
  }

  function setRowDialogIndex(dialog, index) {
    var rows = rowDialogRows(dialog);
    if (!rows.length) return;
    var nextIndex = Math.max(0, Math.min(Number(index) || 0, rows.length - 1));
    var row = rows[nextIndex];
    var url = rowActionUrl(row);
    if (!url) return;
    var title = row.dataset.scRowClickTitle || "Details";
    var heading = dialog.querySelector("[data-sc-row-dialog-title]");
    var frame = dialog.querySelector("[data-sc-row-dialog-frame]");
    var loading = dialog.querySelector("[data-sc-row-dialog-loading]");
    var fullPage = dialog.querySelector("[data-sc-row-dialog-open]");
    var position = dialog.querySelector("[data-sc-row-dialog-position]");
    var previous = dialog.querySelector('[data-sc-row-dialog-nav="previous"]');
    var next = dialog.querySelector('[data-sc-row-dialog-nav="next"]');
    dialog.dataset.scRowDialogIndex = String(nextIndex);
    if (heading) heading.textContent = title;
    if (fullPage) {
      fullPage.href = url;
      fullPage.rel = "noopener noreferrer";
    }
    if (position) position.textContent = "Row " + (nextIndex + 1) + " of " + rows.length + " on this page";
    if (previous) previous.disabled = nextIndex === 0;
    if (next) next.disabled = nextIndex === rows.length - 1;
    if (dialog.dataset.scRowDialogKind === "record_editor") {
      loadRecordEditor(dialog, url);
      return;
    }
    if (frame) {
      frame.title = title;
      if (frame.getAttribute("src") !== url) {
        if (loading) loading.hidden = false;
        frame.classList.add("is-loading");
        frame.setAttribute("src", url);
      }
    }
  }

  function openRowDialog(row) {
    var dialog = document.getElementById(row && row.dataset.scRowDialogId || "");
    if (!dialog) return;
    if (dialog.open && !confirmEditorDiscard(dialog)) return;
    var rows = rowDialogRows(dialog);
    var index = rows.indexOf(row);
    if (index < 0) return;
    preserveRowDialogHostTitle(dialog);
    setRowDialogIndex(dialog, index);
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
  }

  function moveRowDialog(dialog, offset) {
    if (!dialog) return;
    if (!confirmEditorDiscard(dialog)) return;
    var current = Number(dialog.dataset.scRowDialogIndex || 0);
    setRowDialogIndex(dialog, current + offset);
  }

  function clearRowDialog(dialog) {
    if (!dialog) return;
    if (dialog._scEditorAbort) {
      dialog._scEditorAbort.abort();
      dialog._scEditorAbort = null;
    }
    var frame = dialog.querySelector("[data-sc-row-dialog-frame]");
    var editorBody = dialog.querySelector("[data-sc-row-editor-body]");
    var loading = dialog.querySelector("[data-sc-row-dialog-loading]");
    if (frame) {
      frame.removeAttribute("src");
      frame.classList.remove("is-loading");
    }
    restoreRowDialogHostTitle(dialog, true);
    if (editorBody) editorBody.replaceChildren();
    if (loading) loading.hidden = true;
    delete dialog.dataset.scRowDialogIndex;
  }

  function closeRowDialog(dialog) {
    if (!dialog) return;
    var retiredFocus = dialog._scRetiredFocus;
    dialog._scRetiredFocus = null;
    clearRowDialog(dialog);
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    if (retiredFocus && retiredFocus.isConnected) retiredFocus.focus();
  }

  function retireEditedRow(row, minimal) {
    if (!row) return null;
    if (row.dataset.scRowRetired === "1") {
      var existingNotice = row.nextElementSibling;
      return row.querySelector(".sc-row-retired-badge")
        || existingNotice && existingNotice.matches(".sc-row-retired-notice")
          && existingNotice.querySelector(".sc-row-retired-badge");
    }
    row.dataset.scRowRetired = "1";
    row.classList.add("sc-row-retired");
    row.setAttribute("aria-disabled", "true");
    row.removeAttribute("tabindex");
    row.removeAttribute("data-sc-row-click");
    row.removeAttribute("data-sc-row-click-url");
    row.querySelectorAll("a,button,input,select,textarea").forEach(function (control) {
      if ("disabled" in control) control.disabled = true;
      if ("checked" in control) control.checked = false;
      control.setAttribute("tabindex", "-1");
    });
    var cells = Array.from(row.children).filter(function (cell) {
      return cell.matches("td,th");
    });
    if (!cells.length) return null;
    var statusHost;
    if (minimal) {
      var first = cells[0];
      first.colSpan = cells.length;
      first.replaceChildren();
      cells.slice(1).forEach(function (cell) { cell.remove(); });
      var identity = document.createElement("span");
      identity.className = "sc-row-retired-identity";
      identity.textContent = "Record " + (row.dataset.scRecordId || "");
      first.appendChild(identity);
      statusHost = first;
    } else {
      var noticeRow = document.createElement("tr");
      noticeRow.className = "sc-row-retired-notice";
      noticeRow.dataset.scRowRetiredNotice = row.dataset.scRecordId || "";
      var noticeCell = document.createElement("td");
      noticeCell.colSpan = cells.length;
      statusHost = document.createElement("div");
      statusHost.className = "sc-row-retired-notice-content";
      noticeCell.appendChild(statusHost);
      noticeRow.appendChild(noticeCell);
      row.insertAdjacentElement("afterend", noticeRow);
    }
    var badge = document.createElement("span");
    badge.className = "sc-row-retired-badge";
    badge.textContent = minimal
      ? "Updated — no longer available"
      : "Updated — no longer matches this result";
    badge.setAttribute("role", "status");
    badge.setAttribute("tabindex", "-1");
    statusHost.appendChild(document.createTextNode(" "));
    statusHost.appendChild(badge);
    var refresh = document.createElement("button");
    refresh.type = "button";
    refresh.className = "sc-button sc-secondary sc-row-retired-refresh";
    refresh.dataset.scRefreshResults = "1";
    refresh.textContent = "Refresh results";
    statusHost.appendChild(refresh);
    var results = row.closest(".sc-results");
    if (results) {
      var total = results.querySelector(".sc-result-meta strong");
      var count = total && Number(String(total.textContent).replace(/,/g, ""));
      if (total && Number.isFinite(count) && count > 0) total.textContent = String(count - 1);
      results.querySelectorAll("[data-sc-bulk-action]").forEach(function (root) {
        refreshBulkAction(root);
      });
    }
    return badge;
  }

  function synchronizeEditedRow(dialog, payload) {
    var currentRows = rowDialogRows(dialog);
    var current = currentRows[Number(dialog.dataset.scRowDialogIndex || 0)];
    var rowId = String(payload.row_id || current && current.dataset.scRecordId || "");
    if (!current || !rowId) return Promise.resolve({retired: true});
    if (!payload.authorized) {
      dialog._scRetiredFocus = retireEditedRow(current, true);
      return Promise.resolve({retired: true});
    }
    var surface = dialog.closest("[data-selecto-url]");
    var explorerTarget = localSelectoUrl(surface && surface.dataset.selectoUrl);
    if (!explorerTarget) return Promise.resolve({retired: true});
    var explorerPath = new URL(explorerTarget).pathname;
    function explorerReturnTarget(value) {
      var target = localSelectoUrl(value);
      return target && new URL(target).pathname === explorerPath ? target : "";
    }
    var returnTarget = explorerReturnTarget(payload.return_to)
      || explorerReturnTarget(window.location.href) || explorerTarget;
    var returnUrl = new URL(returnTarget);
    var ordered = returnUrl.searchParams.getAll("order");
    if ((payload.changed_fields || []).some(function (field) { return ordered.includes(field); })) {
      window.location.assign(returnTarget);
      return Promise.resolve({navigating: true});
    }
    return window.fetch(returnTarget, {
      credentials: "same-origin",
      headers: {"X-Requested-With": "XMLHttpRequest"}
    }).then(function (response) {
      if (!response.ok) throw new Error("The updated result could not be refreshed.");
      return response.text();
    }).then(function (html) {
      var parsed = new DOMParser().parseFromString(html, "text/html");
      var replacement = Array.from(parsed.querySelectorAll("[data-sc-record-id]")).find(
        function (candidate) { return candidate.dataset.scRecordId === rowId; }
      );
      if (!replacement) {
        dialog._scRetiredFocus = retireEditedRow(current, false);
        return {retired: true};
      }
      var imported = document.importNode(replacement, true);
      current.replaceWith(imported);
      return {row: imported};
    }).catch(function () {
      window.location.assign(returnTarget);
      return {navigating: true};
    });
  }

  function finishEditorMutation(dialog, payload, message) {
    document.dispatchEvent(new CustomEvent("selecto:records-changed"));
    return synchronizeEditedRow(dialog, payload).then(function (outcome) {
      if (!outcome || outcome.navigating) return;
      if (payload.close_dialog || outcome.retired) {
        closeRowDialog(dialog);
        return;
      }
      var editorUrl = outcome.row && outcome.row.dataset.scRowClickUrl;
      if (!editorUrl) {
        closeRowDialog(dialog);
        return;
      }
      return loadRecordEditor(dialog, editorUrl, message);
    });
  }

  document.addEventListener("submit", function (event) {
    var form = event.target.closest && event.target.closest("[data-sc-record-editor-form]");
    if (!form || typeof window.fetch !== "function") return;
    event.preventDefault();
    var actionUrl = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!actionUrl) return;
    if (!form.reportValidity()) return;
    var dialog = form.closest("[data-sc-row-dialog]");
    var submit = form.querySelector('button[type="submit"]');
    var result = form.querySelector("[data-sc-record-editor-result]");
    form.querySelectorAll("[data-sc-record-editor-error]").forEach(function (node) {
      node.hidden = true;
      node.textContent = "";
    });
    if (submit) {
      submit.disabled = true;
      submit.dataset.scOriginalLabel = submit.textContent;
      submit.textContent = "Saving…";
    }
    if (result) {
      result.hidden = true;
      result.textContent = "";
      result.classList.remove("is-success", "is-error");
    }
    window.fetch(actionUrl, {
      method: "POST", body: new FormData(form), credentials: "same-origin",
      headers: {"Accept": "application/json", "X-Requested-With": "XMLHttpRequest"}
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (payload) {
        payload._responseOk = response.ok;
        return payload;
      });
    }).then(function (payload) {
      if (!payload._responseOk || !payload.ok) {
        Object.keys(payload.field_errors || {}).forEach(function (field) {
          var wrapper = form.querySelector('[data-sc-record-editor-field="' +
            (window.CSS && CSS.escape ? CSS.escape(field) : field) + '"]');
          var error = wrapper && wrapper.querySelector("[data-sc-record-editor-error]");
          if (error) {
            error.textContent = payload.field_errors[field];
            error.hidden = false;
          }
        });
        throw new Error(payload.message || "The record could not be saved.");
      }
      form.dataset.scInitialValues = recordEditorSignature(form);
      form.dataset.scRecordEditorDirty = "0";
      return finishEditorMutation(
        dialog, payload, payload.message || "The record was updated."
      );
    }).catch(function (error) {
      if (result) {
        result.textContent = error && error.message || "The record could not be saved.";
        result.hidden = false;
        result.classList.add("is-error");
      }
    }).finally(function () {
      if (submit && submit.isConnected) {
        submit.disabled = false;
        submit.textContent = submit.dataset.scOriginalLabel || "Save changes";
      }
    });
  });

  document.addEventListener("input", function (event) {
    var form = event.target.closest && event.target.closest("[data-sc-record-editor-form]");
    if (form) updateRecordEditorDirty(form);
  });

  document.addEventListener("change", function (event) {
    var form = event.target.closest && event.target.closest("[data-sc-record-editor-form]");
    if (form) updateRecordEditorDirty(form);
  });

  document.addEventListener("click", function (event) {
    var open = event.target.closest
      && event.target.closest("[data-sc-record-editor-action-open]");
    var close = event.target.closest
      && event.target.closest("[data-sc-record-editor-action-close]");
    if (!open && !close) return;
    var actions = (open || close).closest(".sc-record-editor-actions");
    if (!actions) return;
    var panels = Array.from(actions.querySelectorAll("[data-sc-record-editor-action-panel]"));
    var buttons = Array.from(actions.querySelectorAll("[data-sc-record-editor-action-open]"));
    panels.forEach(function (panel) { panel.hidden = true; });
    buttons.forEach(function (button) { button.setAttribute("aria-expanded", "false"); });
    actions.classList.remove("is-action-open");
    if (close) {
      var owner = buttons.find(function (button) {
        return button.dataset.scRecordEditorActionOpen === close.closest("form").id;
      });
      if (owner) owner.focus();
      return;
    }
    var panelId = open.dataset.scRecordEditorActionOpen;
    var panel = panels.find(function (candidate) { return candidate.id === panelId; });
    if (!panel) return;
    panel.hidden = false;
    open.setAttribute("aria-expanded", "true");
    actions.classList.add("is-action-open");
    var firstInput = panel.querySelector("input:not([type=hidden]),select,textarea,button[type=submit]");
    if (firstInput) firstInput.focus();
  });

  document.addEventListener("submit", function (event) {
    var form = event.target.closest && event.target.closest("[data-sc-record-editor-action-form]");
    if (!form || typeof window.fetch !== "function") return;
    event.preventDefault();
    var actionUrl = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!actionUrl) return;
    if (!form.reportValidity()) return;
    var dialog = form.closest("[data-sc-row-dialog]");
    var submit = form.querySelector('button[type="submit"]');
    var result = form.querySelector("[data-sc-action-result]");
    if (submit) {
      submit.disabled = true;
      submit.dataset.scOriginalLabel = submit.textContent;
      submit.textContent = "Applying…";
    }
    if (result) {
      result.hidden = true;
      result.textContent = "";
      result.classList.remove("is-success", "is-error");
    }
    window.fetch(actionUrl, {
      method: "POST", body: new FormData(form), credentials: "same-origin",
      headers: {"Accept": "application/json", "X-Requested-With": "XMLHttpRequest"}
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (payload) {
        payload._responseOk = response.ok;
        return payload;
      });
    }).then(function (payload) {
      if (!payload._responseOk || !payload.ok) {
        throw new Error(payload.message || "The action could not be completed.");
      }
      if (!Object.prototype.hasOwnProperty.call(payload, "row_id")) {
        payload.row_id = form.dataset.scRecordId;
      }
      if (!Object.prototype.hasOwnProperty.call(payload, "return_to")) {
        payload.return_to = form.dataset.scReturnTo;
      }
      if (!Object.prototype.hasOwnProperty.call(payload, "authorized")) payload.authorized = 1;
      if (!Array.isArray(payload.changed_fields)) payload.changed_fields = [];
      return finishEditorMutation(
        dialog, payload, payload.message || "The action was completed."
      );
    }).catch(function (error) {
      if (result) {
        result.textContent = error && error.message || "The action could not be completed.";
        result.hidden = false;
        result.classList.add("is-error");
      }
    }).finally(function () {
      if (submit && submit.isConnected) {
        submit.disabled = false;
        submit.textContent = submit.dataset.scOriginalLabel || "Apply";
      }
    });
  });

  // Source: grid.js
  function gridCells(root, selector) {
    var cells = Array.from(root.querySelectorAll("[data-sc-grid-cell]"));
    return selector ? cells.filter(selector) : cells;
  }

  function gridIndex(root) {
    var cells = gridCells(root);
    var rows = new Map();
    var columns = new Map();
    cells.forEach(function (cell) {
      var row = cell.dataset.scGridRow;
      var column = cell.dataset.scGridColumn;
      if (!rows.has(row)) rows.set(row, []);
      if (!columns.has(column)) columns.set(column, []);
      rows.get(row).push(cell);
      columns.get(column).push(cell);
    });
    return {cells: cells, rows: rows, columns: columns};
  }

  function clearGridAxisHover(root) {
    if (!root) return;
    root.querySelectorAll(".is-grid-axis-hover").forEach(function (header) {
      header.classList.remove("is-grid-axis-hover");
    });
  }

  function showGridAxisHover(cell) {
    var root = cell && cell.closest("[data-sc-grid-selection]");
    if (!root) return;
    clearGridAxisHover(root);
    var rowToggle = root.querySelector('[data-sc-grid-row-toggle="' + cell.dataset.scGridRow + '"]');
    var columnToggle = root.querySelector('[data-sc-grid-column-toggle="' + cell.dataset.scGridColumn + '"]');
    if (rowToggle && rowToggle.closest("th")) rowToggle.closest("th").classList.add("is-grid-axis-hover");
    if (columnToggle && columnToggle.closest("th")) columnToggle.closest("th").classList.add("is-grid-axis-hover");
  }

  document.addEventListener("mouseover", function (event) {
    var cell = event.target.closest && event.target.closest(".sc-aggregate-grid td[data-sc-grid-row][data-sc-grid-column]");
    if (!cell || (event.relatedTarget && cell.contains(event.relatedTarget))) return;
    showGridAxisHover(cell);
  });

  document.addEventListener("mouseout", function (event) {
    var cell = event.target.closest && event.target.closest(".sc-aggregate-grid td[data-sc-grid-row][data-sc-grid-column]");
    if (!cell || (event.relatedTarget && cell.contains(event.relatedTarget))) return;
    clearGridAxisHover(cell.closest("[data-sc-grid-selection]"));
  });

  document.addEventListener("focusin", function (event) {
    if (event.target.matches && event.target.matches("[data-sc-grid-cell]")) showGridAxisHover(event.target);
  });

  document.addEventListener("focusout", function (event) {
    if (event.target.matches && event.target.matches("[data-sc-grid-cell]")) {
      clearGridAxisHover(event.target.closest("[data-sc-grid-selection]"));
    }
  });

  function gridSelectionPlan(root, index) {
    index = index || gridIndex(root);
    var selected = index.cells.filter(function (cell) { return cell.checked; });
    var uncovered = new Set(selected);
    var candidates = [];
    root.querySelectorAll("[data-sc-grid-row-toggle], [data-sc-grid-column-toggle]").forEach(function (toggle) {
      var cells = toggle.matches("[data-sc-grid-row-toggle]")
        ? (index.rows.get(toggle.dataset.scGridRowToggle) || [])
        : (index.columns.get(toggle.dataset.scGridColumnToggle) || []);
      if (cells.length && cells.every(function (cell) { return cell.checked; })) {
        candidates.push({toggle: toggle, cells: cells});
      }
    });
    var axes = [];
    while (true) {
      var best = null;
      var bestCoverage = 0;
      candidates.forEach(function (candidate) {
        var coverage = candidate.cells.filter(function (cell) { return uncovered.has(cell); }).length;
        if (coverage > bestCoverage) {
          best = candidate;
          bestCoverage = coverage;
        }
      });
      if (!best) break;
      axes.push(best.toggle);
      best.cells.forEach(function (cell) { uncovered.delete(cell); });
      candidates = candidates.filter(function (candidate) { return candidate !== best; });
    }
    return {axes: axes, cells: Array.from(uncovered), clauseCount: axes.length + uncovered.size};
  }

  function setGridCells(root, cells, checked) {
    var maximum = Number(root.dataset.scGridMax || 50);
    var previous = cells.map(function (cell) { return cell.checked; });
    cells.forEach(function (cell) {
      cell.checked = !!checked;
    });
    var plan = gridSelectionPlan(root);
    if (checked && plan.clauseCount > maximum) {
      cells.forEach(function (cell, index) { cell.checked = previous[index]; });
      root.dataset.scGridSelectionError = "That selection would create " + plan.clauseCount +
        " filter groups; the limit is " + maximum + ". Clear some cells and try again.";
      return false;
    }
    delete root.dataset.scGridSelectionError;
    return true;
  }

  function syncGridAxisToggle(toggle, cells) {
    var selected = cells.filter(function (cell) { return cell.checked; }).length;
    toggle.checked = cells.length > 0 && selected === cells.length;
    toggle.indeterminate = selected > 0 && selected < cells.length;
  }

  function updateGridSelection(root) {
    if (!root) return;
    var index = gridIndex(root);
    var cells = index.cells;
    var selected = cells.filter(function (cell) { return cell.checked; });
    var plan = gridSelectionPlan(root, index);
    var maximum = Number(root.dataset.scGridMax || 50);
    var count = root.querySelector("[data-sc-grid-selection-count]");
    var label = root.querySelector("[data-sc-grid-selection-label]");
    var apply = root.querySelector("[data-sc-grid-apply]");
    var clear = root.querySelector("[data-sc-grid-clear]");
    var help = root.querySelector("[data-sc-grid-selection-help]");
    if (count) count.textContent = selected.length;
    if (label) label.textContent = selected.length === 1 ? "cell selected" : "cells selected";
    if (apply) apply.disabled = selected.length === 0;
    if (clear) clear.disabled = selected.length === 0;
    if (help) {
      var selectionError = root.dataset.scGridSelectionError || "";
      help.textContent = selectionError || ("Selected cells compile to " + plan.clauseCount + " of " + maximum +
        " filter groups. Full rows and columns become one condition; remaining cells use paired conditions.");
      help.classList.toggle("is-error", !!selectionError);
    }
    root.querySelectorAll("[data-sc-grid-row-toggle]").forEach(function (toggle) {
      syncGridAxisToggle(toggle, index.rows.get(toggle.dataset.scGridRowToggle) || []);
    });
    root.querySelectorAll("[data-sc-grid-column-toggle]").forEach(function (toggle) {
      syncGridAxisToggle(toggle, index.columns.get(toggle.dataset.scGridColumnToggle) || []);
    });
    var all = root.querySelector("[data-sc-grid-toggle-all]");
    if (all) syncGridAxisToggle(all, cells);
  }

  function restoreGridSelections() {
    document.querySelectorAll("[data-sc-grid-selection]").forEach(updateGridSelection);
  }

  document.addEventListener("change", function (event) {
    var root = event.target.closest && event.target.closest("[data-sc-grid-selection]");
    if (!root) return;
    if (event.target.matches("[data-sc-grid-cell]")) {
      var maximum = Number(root.dataset.scGridMax || 50);
      var plan = gridSelectionPlan(root);
      if (event.target.checked && plan.clauseCount > maximum) {
        event.target.checked = false;
        root.dataset.scGridSelectionError = "The limit is " + maximum +
          " filter groups. Complete a row or column, or clear a cell before choosing another.";
      } else {
        delete root.dataset.scGridSelectionError;
      }
    } else if (event.target.matches("[data-sc-grid-row-toggle]")) {
      setGridCells(root,
        gridIndex(root).rows.get(event.target.dataset.scGridRowToggle) || [],
        event.target.checked);
    } else if (event.target.matches("[data-sc-grid-column-toggle]")) {
      setGridCells(root,
        gridIndex(root).columns.get(event.target.dataset.scGridColumnToggle) || [],
        event.target.checked);
    } else if (event.target.matches("[data-sc-grid-toggle-all]")) {
      setGridCells(root, gridCells(root), event.target.checked);
    } else {
      return;
    }
    updateGridSelection(root);
  });

  document.addEventListener("submit", function (event) {
    var root = event.target.closest && event.target.closest("[data-sc-grid-selection]");
    if (!root) return;
    var plan = gridSelectionPlan(root);
    var controls = Array.from(root.querySelectorAll("[data-sc-grid-cell], [name='grid_axis']"));
    controls.forEach(function (control) { control.disabled = true; });
    plan.axes.forEach(function (axis) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = "grid_axis";
      input.value = axis.value;
      input.dataset.scGridCompactInput = "";
      root.appendChild(input);
    });
    plan.cells.forEach(function (cell) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = "grid_cell";
      input.value = cell.value;
      input.dataset.scGridCompactInput = "";
      root.appendChild(input);
    });
    window.setTimeout(function () {
      controls.forEach(function (control) { control.disabled = false; });
      root.querySelectorAll("[data-sc-grid-compact-input]").forEach(function (input) { input.remove(); });
    }, 0);
  }, true);

  // Source: drilldown-open.js
  // A drilldown (a summary group, a pivot heading or cell, a grid cell)
  // replaces the results in place. With the platform's link modifiers it
  // opens elsewhere instead:
  //   Shift+click                       a new window
  //   Cmd+click (Mac), Ctrl+click       a new tab
  //   Cmd+Shift+click, Ctrl+Shift+click a dialog over this page
  // While a modifier is held, the drilldown under the pointer shows which
  // (data-sc-drill-open on the root element). Each sends the drilldown's own
  // form, so it works for GET and POST explorers alike.
  var drilldownFrames = 0;
  var drilldownOnMac = /mac|iphone|ipad/i.test(
    (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "");

  function drilldownOpening(event) {
    if (event.altKey) return "";
    var command = drilldownOnMac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
    if (command && event.shiftKey) return canShowDialogs() ? "dialog" : "tab";
    if (command) return "tab";
    if (event.shiftKey && !event.ctrlKey && !event.metaKey) return "window";
    return "";
  }

  function canShowDialogs() {
    return typeof HTMLDialogElement === "function"
      && typeof HTMLDialogElement.prototype.showModal === "function";
  }

  function drilldownUnder(target) {
    var button = target && target.closest ? target.closest("button.sc-drilldown-value") : null;
    return button && button.form && !button.disabled ? button : null;
  }

  // A plain copy of the drilldown's form: the live one is sent over the page's
  // channel, and a results-only render is no page to open on its own.
  function sendDrilldownTo(button, target) {
    var form = button.form;
    var action = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!action) return;
    var copy = document.createElement("form");
    copy.hidden = true;
    copy.action = action;
    copy.method = form.method || "get";
    copy.target = target;
    new FormData(form, button).forEach(function (value, name) {
      if (name === "render_scope" || name === "selecto_request_id" || typeof value !== "string") return;
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = name;
      input.value = value;
      copy.appendChild(input);
    });
    document.body.appendChild(copy);
    copy.submit();
    copy.remove();
  }

  function openDrilldownWindow(button) {
    if (!localSelectoUrl(button.form.getAttribute("action") || window.location.href)) return;
    var name = "sc-drilldown-window-" + (++drilldownFrames);
    var width = Math.min(1280, Math.max(640, window.outerWidth - 80));
    var height = Math.min(900, Math.max(480, window.outerHeight - 80));
    var opened = window.open("", name, "popup,width=" + width + ",height=" + height);
    sendDrilldownTo(button, opened ? name : "_blank");
  }

  function openDrilldownDialog(button) {
    if (!localSelectoUrl(button.form.getAttribute("action") || window.location.href)) return;
    var title = (button.getAttribute("aria-label") || button.textContent || "").trim()
      .replace(/^Show details for /, "") || "Details";
    var name = "sc-drilldown-frame-" + (++drilldownFrames);
    var dialog = document.createElement("dialog");
    dialog.className = "sc-row-dialog sc-row-dialog-xl sc-drilldown-dialog";
    dialog.setAttribute("aria-label", "Details: " + title);
    var panel = document.createElement("section");
    panel.className = "sc-row-dialog-panel sc-drilldown-dialog-panel";
    var header = document.createElement("header");
    var heading = document.createElement("div");
    var eyebrow = document.createElement("p");
    eyebrow.className = "sc-eyebrow";
    eyebrow.textContent = "Details";
    var h3 = document.createElement("h3");
    h3.textContent = title;
    heading.append(eyebrow, h3);
    var tools = document.createElement("div");
    tools.className = "sc-drilldown-dialog-tools";
    var open = document.createElement("button");
    open.type = "button";
    open.className = "sc-button sc-secondary";
    open.textContent = "Open in new window";
    open.addEventListener("click", function () {
      dialog.close();
      if (button.isConnected) openDrilldownWindow(button);
    });
    var close = document.createElement("button");
    close.type = "button";
    close.className = "sc-action-close";
    close.setAttribute("aria-label", "Close details");
    close.textContent = "×";
    close.addEventListener("click", function () { dialog.close(); });
    tools.append(open, close);
    header.append(heading, tools);
    var shell = document.createElement("div");
    shell.className = "sc-row-dialog-frame-shell";
    var frame = document.createElement("iframe");
    frame.name = name;
    frame.title = "Details: " + title;
    shell.appendChild(frame);
    panel.append(header, shell);
    dialog.appendChild(panel);
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();   // the backdrop
    });
    dialog.addEventListener("close", function () {
      frame.removeAttribute("src");
      dialog.remove();
      if (button.isConnected) button.focus({preventScroll: true});
    }, {once: true});
    document.body.appendChild(dialog);
    dialog.showModal();
    sendDrilldownTo(button, name);
    close.focus({preventScroll: true});
  }

  document.addEventListener("click", function (event) {
    if (event.button !== 0) return;
    var opening = drilldownOpening(event);
    var button = opening && drilldownUnder(event.target);
    if (!button) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    markDrilldownOpening("");
    if (opening === "dialog") openDrilldownDialog(button);
    else if (opening === "window") openDrilldownWindow(button);
    else sendDrilldownTo(button, "_blank");
  }, true);

  // Shift+press would otherwise select text up to the drilldown.
  document.addEventListener("mousedown", function (event) {
    if (event.button === 0 && drilldownOpening(event) && drilldownUnder(event.target)) event.preventDefault();
  }, true);

  // What a click would do, shown on the drilldown under the pointer.
  function markDrilldownOpening(opening) {
    var root = document.documentElement;
    if (opening) root.setAttribute("data-sc-drill-open", opening);
    else root.removeAttribute("data-sc-drill-open");
  }
  function trackDrilldownModifiers(event) { markDrilldownOpening(drilldownOpening(event)); }
  document.addEventListener("keydown", trackDrilldownModifiers, true);
  document.addEventListener("keyup", trackDrilldownModifiers, true);
  document.addEventListener("mousemove", trackDrilldownModifiers, {capture: true, passive: true});
  window.addEventListener("blur", function () { markDrilldownOpening(""); });

  // Source: table-headers.js
  // Horizontal table scrolling establishes a sticky containing block even
  // when the document owns vertical scrolling. Move the native header within
  // that block, below any host toolbar, without cloning interactive controls.
  var stickyResultTables = [];
  var stickyResultFrame = null;
  var stickyResultResize = typeof ResizeObserver === "function"
    ? new ResizeObserver(scheduleResultTableHeaders) : null;

  function scheduleResultTableHeaders() {
    if (stickyResultFrame !== null) return;
    stickyResultFrame = window.requestAnimationFrame(positionResultTableHeaders);
  }

  function positionResultTableHeaders() {
    stickyResultFrame = null;
    // Read before writing, and do not traverse table cells on scroll.
    var positions = stickyResultTables.filter(function (entry) {
      return entry.wrap.isConnected && entry.head.isConnected;
    }).map(function (entry) {
      var bounds = entry.wrap.getBoundingClientRect();
      var hostTop = parseFloat(window.getComputedStyle(entry.wrap).getPropertyValue("--sc-sticky-top")) || 0;
      var limit = Math.max(0, entry.wrap.clientHeight - entry.head.offsetHeight);
      return {entry: entry, offset: Math.max(0, Math.min(limit, hostTop - bounds.top - entry.wrap.clientTop))};
    });
    positions.forEach(function (position) {
      var value = position.offset + "px";
      if (position.entry.offset === value) return;
      position.entry.offset = value;
      position.entry.wrap.style.setProperty("--sc-table-header-offset", value);
    });
  }

  function restoreResultTableHeaders() {
    if (stickyResultResize) stickyResultResize.disconnect();
    stickyResultTables = Array.from(document.querySelectorAll(".sc-table-wrap > table > thead"))
      .filter(function (head) { return !head.closest("dialog, [role=dialog]"); })
      .map(function (head) {
        var wrap = head.parentElement.parentElement;
        if (stickyResultResize) {
          stickyResultResize.observe(wrap);
          stickyResultResize.observe(head);
        }
        return {head: head, wrap: wrap};
      });
    if (stickyResultResize && document.body) stickyResultResize.observe(document.body);
    scheduleResultTableHeaders();
  }

  function initResultTableHeaders() {
    restoreResultTableHeaders();
    // Toolbar sizes and host menu classes can change without a window resize.
    if (document.body && typeof MutationObserver === "function") {
      new MutationObserver(scheduleResultTableHeaders).observe(document.body, {
        attributes: true, attributeFilter: ["style", "class"],
      });
    }
  }

  document.addEventListener("scroll", scheduleResultTableHeaders, {capture: true, passive: true});
  window.addEventListener("resize", scheduleResultTableHeaders);
  window.addEventListener("pageshow", restoreResultTableHeaders);
  document.addEventListener("htmx:after:swap", restoreResultTableHeaders);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initResultTableHeaders);
  } else {
    initResultTableHeaders();
  }

  // Source: deferred-count.js
  // A Detail page that returned before its count (Explorer defer_count) names
  // its count URL on the matched-rows text. Its total and pagination replace
  // the placeholders when the count returns; a page replaced meanwhile by
  // another query keeps what it has.
  function loadDeferredCounts(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var pending = scope.matches && scope.matches("[data-sc-deferred-count]")
      ? [scope] : Array.prototype.slice.call(scope.querySelectorAll("[data-sc-deferred-count]"));
    pending.forEach(function (matched) {
      if (matched.hasAttribute("data-sc-count-started")) return;
      matched.setAttribute("data-sc-count-started", "");
      var url = localSelectoUrl(matched.getAttribute("data-sc-deferred-count"));
      if (!url) return;
      var results = matched.closest('[id^="selecto-results-"]');
      fetch(url, {credentials: "same-origin", headers: {Accept: "application/json"}})
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || typeof data.matched !== "string") throw new Error(data.error || "not counted");
            return data;
          });
        })
        .then(function (data) {
          if (!matched.isConnected) return;
          replaceWithHtml(matched, data.matched);
          if (results && data.pagination) {
            ["top", "bottom"].forEach(function (position) {
              var nav = results.querySelector('nav.sc-pagination[data-sc-pagination-position="' + position + '"]');
              if (nav && typeof data.pagination[position] === "string") {
                var replacement = replaceWithHtml(nav, data.pagination[position]);
                if (replacement && window.htmx && typeof window.htmx.process === "function") {
                  window.htmx.process(replacement);
                }
              }
            });
          }
          var card = results && results.querySelector("[data-sc-debug-count] strong");
          if (card && data.count_ms !== undefined && data.count_ms !== null) {
            card.textContent = data.count_ms + " ms, after the page";
          }
          var matchedCard = results && results.querySelector("[data-sc-debug-matched] strong");
          if (matchedCard && typeof data.total_count === "number") {
            matchedCard.textContent = data.total_count.toLocaleString("en-US");
          }
          var trips = results && results.querySelector("[data-sc-debug-count-trips]");
          if (trips && typeof data.count_round_trips === "string" && data.count_round_trips) {
            replaceWithHtml(trips, data.count_round_trips);
          }
          document.dispatchEvent(new CustomEvent("selecto:count", {detail: {
            total_count: data.total_count, total_pages: data.total_pages
          }}));
        })
        .catch(function () {
          if (!matched.isConnected) return;
          var status = matched.querySelector("[data-sc-count-status]");
          if (status) status.textContent = "more on the next";
        });
    });
  }

  function replaceWithHtml(element, html) {
    var template = document.createElement("template");
    template.innerHTML = html.trim();
    var replacement = template.content.firstElementChild;
    if (!replacement) return null;
    element.replaceWith(replacement);
    return replacement;
  }

  document.addEventListener("DOMContentLoaded", function () { loadDeferredCounts(document); });
  if (document.readyState !== "loading") loadDeferredCounts(document);
  document.addEventListener("htmx:after:swap", function (event) {
    var target = event.detail && event.detail.ctx && event.detail.ctx.target;
    loadDeferredCounts(target && target.isConnected ? target : document);
  });

  // Source: explorer-session.js
  // Keep only the last acknowledged form snapshot. A new connection starts
  // with a full form; subsequent messages may send revisioned differences.
  var explorerSessions = new WeakMap();
  var explorerMutationGeneration = 0;

  function explorerChannel(event) {
    var target = event.target;
    var channel = target && target.closest && target.closest('[hx-ws\\:connect]');
    return channel && channel.querySelector('[data-sc-builder]') ? channel : null;
  }

  function explorerSession(channel) {
    var state = explorerSessions.get(channel);
    if (!state) {
      state = {input: null, revision: null, pending: new Map(), generation: explorerMutationGeneration};
      explorerSessions.set(channel, state);
    }
    return state;
  }

  document.addEventListener("selecto:records-changed", function () {
    explorerMutationGeneration++;
  });

  document.addEventListener("htmx:ws:after:connection", function (event) {
    var channel = explorerChannel(event);
    if (!channel) return;
    var state = explorerSession(channel);
    state.input = null;
    state.revision = null;
  });

  document.addEventListener("htmx:ws:before:message:outgoing", function (event) {
    var channel = explorerChannel(event);
    var message = event.detail && event.detail.message;
    if (!channel || !message || !message.values) return;
    var full = JSON.parse(JSON.stringify(message.values));
    var requestId = full.selecto_request_id;
    if (!requestId) return;
    var state = explorerSession(channel);
    var input = Object.assign({}, full);
    delete input.selecto_request_id;
    delete input.selecto_refresh;
    delete input.selecto_session;
    if (state.generation !== explorerMutationGeneration) full.selecto_refresh = 1;
    var outgoing = full;
    if (state.input && !state.pending.size) {
      var set = {};
      var remove = [];
      Object.keys(input).forEach(function (key) {
        if (JSON.stringify(input[key]) !== JSON.stringify(state.input[key])) set[key] = input[key];
      });
      Object.keys(state.input).forEach(function (key) {
        if (!Object.prototype.hasOwnProperty.call(input, key)) remove.push(key);
      });
      outgoing = {selecto_request_id: requestId, selecto_refresh: full.selecto_refresh || 0,
        selecto_session: {revision: state.revision, set: set, remove: remove}};
    }
    state.latest = requestId;
    state.pending.set(requestId, {full: full, input: input, headers: message.headers,
      generation: explorerMutationGeneration});
    while (state.pending.size > 8) state.pending.delete(state.pending.keys().next().value);
    message.data = JSON.stringify(Object.assign({}, outgoing, {headers: message.headers || {}}));
  });

  document.addEventListener("htmx:ws:before:message:incoming", function (event) {
    var channel = explorerChannel(event);
    var detail = event.detail;
    if (!channel || !detail || !detail.message || typeof detail.waitUntil !== "function") return;
    detail.waitUntil(detail.message.json().then(function (message) {
      var response = message && message.selecto;
      if (!response || !response.session) return;
      var state = explorerSession(channel);
      var pending = state.pending.get(response.request_id);
      if (response.session.resync) {
        detail.cancelled = true;
        state.input = null;
        state.revision = null;
        // Reconnects and concurrent submissions can lose the patch base.
        // Retry the latest request once with the original complete form.
        var socket = detail.connection && detail.connection.socket;
        if (pending && state.latest === response.request_id && !pending.retried
            && socket && socket.readyState === WebSocket.OPEN) {
          pending.retried = true;
          socket.send(JSON.stringify(Object.assign({}, pending.full, {headers: pending.headers || {}})));
        }
        if (state.latest !== response.request_id) state.pending.delete(response.request_id);
        return;
      }
      state.pending.delete(response.request_id);
      if (state.latest === response.request_id) state.pending.clear();
      if (pending && state.latest === response.request_id && response.session.accepted) {
        state.input = pending.input;
        state.revision = response.session.revision;
        state.generation = pending.generation;
      }
    }));
  });

  // Source: lifecycle.js
  document.addEventListener("DOMContentLoaded", function () {
    restoreHostMenuLayout();
    rememberSelectoHistory(window.location.pathname + window.location.search + window.location.hash, false);
    renderConnectionStatus();
    restoreBuilderTabs();
    restoreBuilderTrays();
    restoreResultViews();
    restoreCharts();
    restoreGridSelections();
    scheduleSelectoWebSocketRecovery(750);
  });

  // Never store result HTML in history. Ordinary document Back goes through
  // no-store HTTP responses and leaves form restoration to the browser. A
  // bfcache restore can cross an actor/tenant/policy change without HTTP.
  var selectoRenderedHistoryUrl = window.location.pathname + window.location.search;
  window.addEventListener("pageshow", function (event) {
    clearSelectoHistory();
    if (event.persisted && document.querySelector('[id^="selecto-surface-"]')) {
      discardSelectoSurface(); window.location.reload();
    } else scheduleSelectoWebSocketRecovery(750);
  });

  window.addEventListener("pagehide", function (event) {
    clearSelectoHistory();
    if (event.persisted) discardSelectoSurface();
  });

  window.addEventListener("popstate", function (event) {
    if (!event.state || event.state.selecto !== true) return;
    if (!document.querySelector('[id^="selecto-surface-"]')) return;
    // Anchors and host routers can traverse back to the same Explorer entry.
    // Only an Explorer query transition requires new governed results.
    if (window.location.pathname + window.location.search === selectoRenderedHistoryUrl) return;
    activeSelectoRequestId = null;
    clearSelectoHistory(); discardSelectoSurface(); window.location.reload();
  });

  function usesSelectoHostMenu() {
    return !!(document.body && document.body.matches(
      ".sc-host-menu-toolbar, .sc-host-menu-dynamic"
    ));
  }

  function restoreHostMenuLayout() {
    if (!document.body || !document.querySelector("toolbar-menu[sidebar-always-open]")) return;
    // The toolbar component normally owns this class. Chrome history can
    // retain the element while restoring an older body class list, placing
    // application content underneath the visible sidebar.
    document.body.classList.add("toolbar-left-menu-open");
  }

  function isPrivateSelectoSurface(surface) {
    surface = surface || document.querySelector('[id^="selecto-surface-"]');
    return !!(surface && surface.getAttribute("data-sc-query-params") === "disabled");
  }

  function discardSelectoSurface() {
    var surface = document.querySelector('[id^="selecto-surface-"]');
    if (surface) surface.replaceChildren();
  }

  function clearSelectoHistory() {
    try {
      var keys = [];
      for (var i = 0; i < window.sessionStorage.length; i += 1) {
        var key = window.sessionStorage.key(i);
        if (key && key.indexOf("selecto-history:") === 0) keys.push(key);
      }
      keys.forEach(function (key) { window.sessionStorage.removeItem(key); });
    } catch (_error) {}
    var state = Object.assign({}, window.history.state || {});
    delete state.selectoSnapshot;
    delete state.selectoPendingNavigation;
    delete state.selectoRequestId;
    try {
      if (isPrivateSelectoSurface()) window.history.replaceState(state, "", window.location.pathname);
      else window.history.replaceState(state, "");
    } catch (_error) {}
  }

  // Hosts dispatch this event at logout, principal, tenant or policy changes.
  window.addEventListener("selecto:context-changed", function () {
    clearSelectoHistory();
    var surface = document.querySelector('[id^="selecto-surface-"]');
    if (surface) { surface.replaceChildren(); window.location.reload(); }
  });

  function rememberSelectoHistory(url, push, pendingNavigation, requestId) {
    if (isPrivateSelectoSurface()) { clearSelectoHistory(); return; }
    url = localSelectoUrl(url);
    if (!url) return;
    var historyUrl = new URL(url, window.location.href);
    selectoRenderedHistoryUrl = historyUrl.pathname + historyUrl.search;
    var surface = document.querySelector('[id^="selecto-surface-"]');
    if (!surface || !window.history) return;
    if (surface.getAttribute("data-sc-query-params") !== "enabled") { clearSelectoHistory(); return; }
    var state = window.history.state && typeof window.history.state === "object"
      ? Object.assign({}, window.history.state) : {};
    clearSelectoHistory();
    delete state.selectoSnapshot;
    state.selecto = true;
    if (pendingNavigation) {
      state.selectoPendingNavigation = true;
      state.selectoRequestId = requestId;
    } else {
      delete state.selectoPendingNavigation;
      delete state.selectoRequestId;
    }
    try {
      if (push) window.history.pushState(state, "", url);
      else window.history.replaceState(state, "", url);
    } catch (_error) {}
  }

  function formNavigationUrl(form, submitter) {
    if (!form) return null;
    try {
      var local = localSelectoUrl(form.getAttribute("action") || window.location.href);
      if (!local) return null;
      var target = new URL(local);
      if (target.origin !== window.location.origin) return null;
      if ((form.getAttribute("method") || "get").toLowerCase() === "get") {
        var query = new URLSearchParams();
        var data = submitter ? new FormData(form, submitter) : new FormData(form);
        data.forEach(function (value, name) {
          if (typeof File !== "undefined" && value instanceof File) return;
          if (name === "selecto_request_id" || (name === "as_of" && !value)) return;
          query.append(name, value);
        });
        normalizeQueryOptions(query, form);
        target.search = query.toString();
      }
      return target.pathname + target.search + target.hash;
    } catch (_error) {
      return null;
    }
  }

  function syncSavedQueryForms(url) {
    if (!url) return;
    document.querySelectorAll('form.sc-saved-query-form').forEach(function (form) {
      var value = form.querySelector('input[name="saved_query_url"]');
      var returnTo = form.querySelector('input[name="return_to"]');
      if (value) value.value = url;
      if (returnTo) returnTo.value = url;
    });
  }

  function updateSavedQueryStatus(canonicalUrl) {
    document.querySelectorAll('form[data-sc-saved-original-url]').forEach(function (form) {
      var status = form.querySelector('[data-sc-saved-edit-status]');
      if (!status) return;
      var original = form.getAttribute('data-sc-saved-original-url') || '';
      var name = form.getAttribute('data-sc-saved-name') || '';
      status.textContent = 'Editing ' + name +
        (canonicalUrl === original ? ' — unchanged' : ' — unsaved changes');
    });
  }

  function beginSelectoNavigation(form, submitter) {
    var url = formNavigationUrl(form, submitter);
    if (!url) return;
    syncSavedQueryForms(url);
    var requestId = "selecto-" + Date.now() + "-" + (++selectoRequestCounter);
    // Create the joint-history entry while the submit event is still in
    // progress. Waiting for the asynchronous WebSocket response leaves a
    // short window in which browser Back exits the Explorer (and, in a
    // framed host, can also leave the surrounding application shell).
    rememberSelectoHistory(url, true, true, requestId);
    activeSelectoRequestId = requestId;
    var input = form.querySelector('input[name="selecto_request_id"]');
    if (!input) {
      input = document.createElement("input");
      input.type = "hidden";
      input.name = "selecto_request_id";
      form.appendChild(input);
    }
    input.value = requestId;
  }

  function usesSelectoWebSocket(form) {
    return !!(form && form.hasAttribute("hx-ws:send")
      && form.closest('[hx-ws\\:connect]'));
  }

  // A page can show its results before HTMX has opened its WebSocket, and
  // HTMX binds hx-ws:send forms only once it has, so a submit in that window
  // would be cancelled and never sent. Hold it until the connection opens and
  // submit again; if it does not open in time, finish through the HTTP route.
  var pendingConnectionSubmits = [];
  function deferUntilConnected(form, event, buttonLabel) {
    var channel = form.closest('[hx-ws\\:connect]');
    var connection = channel && channel._htmx && channel._htmx.ws && channel._htmx.ws.connection;
    var socket = connection && connection.socket;
    // Without HTMX there is no WebSocket transport to wait for.
    if (!channel || !window.htmx || connectionStatus === "Live"
        || (socket && socket.readyState === WebSocket.OPEN)) return false;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (pendingConnectionSubmits.some(function (pending) { return pending.form === form; })) return true;
    var submitter = event.submitter && event.submitter.form === form ? event.submitter : null;
    var pending = {form: form, submitter: submitter, timer: null};
    pending.timer = window.setTimeout(function () {
      pendingConnectionSubmits = pendingConnectionSubmits.filter(function (item) { return item !== pending; });
      submitWithoutWebSocket(form, buttonLabel, submitter);
    }, 5000);
    pendingConnectionSubmits.push(pending);
    return true;
  }
  document.addEventListener("htmx:ws:after:connection", function () {
    var ready = pendingConnectionSubmits;
    pendingConnectionSubmits = [];
    // Let HTMX bind the channel's forms first.
    window.setTimeout(function () {
      ready.forEach(function (pending) {
        window.clearTimeout(pending.timer);
        if (!pending.form.isConnected) return;
        if (typeof pending.form.requestSubmit === "function") pending.form.requestSubmit(pending.submitter || undefined);
        else submitWithoutWebSocket(pending.form, undefined, pending.submitter);
      });
    }, 0);
  });

  function recoverClosedWebSocketChannels() {
    selectoWebSocketRecoveryTimer = null;
    if (!window.htmx || typeof window.htmx.process !== "function") return;
    var recovering = false;
    document.querySelectorAll('[id^="selecto-channel-"][hx-ws\\:connect]').forEach(function (channel) {
      var connection = channel._htmx && channel._htmx.ws && channel._htmx.ws.connection;
      var socket = connection && connection.socket;
      if (socket && (socket.readyState === WebSocket.OPEN
          || socket.readyState === WebSocket.CONNECTING)) return;
      recovering = true;
      var replacement = channel.cloneNode(false);
      while (channel.firstChild) replacement.appendChild(channel.firstChild);
      channel.replaceWith(replacement);
      window.htmx.process(replacement);
    });
    if (recovering) connectionStatus = "Connecting";
    renderConnectionStatus();
  }

  function scheduleSelectoWebSocketRecovery(delay) {
    if (selectoWebSocketRecoveryTimer !== null) {
      window.clearTimeout(selectoWebSocketRecoveryTimer);
    }
    selectoWebSocketRecoveryTimer = window.setTimeout(
      recoverClosedWebSocketChannels,
      delay === undefined ? 750 : delay
    );
  }

  document.addEventListener("htmx:ws:after:connection", function () {
    if (selectoWebSocketRecoveryTimer !== null) {
      window.clearTimeout(selectoWebSocketRecoveryTimer);
      selectoWebSocketRecoveryTimer = null;
    }
    connectionStatus = "Live";
    renderConnectionStatus();
  });

  document.addEventListener("htmx:ws:close", function (event) {
    var closeCode = event.detail && event.detail.code;
    connectionStatus = closeCode === 1008 ? "Unavailable" : "Reconnecting";
    renderConnectionStatus();
    if (closeCode === 1008) return;
    scheduleSelectoWebSocketRecovery(750);
  });

  document.addEventListener("htmx:ws:error", function (event) {
    var detail = event.detail || {};
    var socket = detail.connection && detail.connection.socket;
    connectionStatus = socket && socket.readyState === WebSocket.OPEN
      ? "Live" : "Reconnecting";
    renderConnectionStatus();
    var target = event.target instanceof Element ? event.target : null;
    var form = target && (target.matches("form") ? target : target.closest("form"));
    if (connectionStatus === "Live") {
      clearPaginationLoading(form);
      return;
    }
    scheduleSelectoWebSocketRecovery(750);
    if (!form || !form.hasAttribute("hx-ws:send")) return;
    // A channel can be present in the DOM while its HTMX connection object is
    // absent (for example after browser restoration or a reconnect race).
    // Explorer queries are ordinary GET/POST forms, so preserve the user's
    // submitted state and finish through the equivalent HTTP route.
    submitWithoutWebSocket(
      form,
      form.matches("[data-sc-builder]") ? "Running…" : "Opening…",
      form.querySelector('button[name="page"].is-loading')
    );
  });

  document.addEventListener("htmx:after:swap", renderConnectionStatus);

  window.addEventListener("submit", function (event) {
    var gridForm = event.target.closest("[data-sc-grid-selection]");
    if (gridForm) {
      var selected = gridCells(gridForm, function (cell) { return cell.checked; });
      if (!selected.length) {
        event.preventDefault();
        return;
      }
      rememberSelectoHistory(window.location.pathname + window.location.search + window.location.hash, false);
      var workspace = gridForm.closest("[data-sc-workspace]");
      var shell = workspace && workspace.querySelector("[data-sc-builder-shell]");
      if (shell) {
        setBuilderTrayCollapsed(shell, true);
      }
      var connection = document.querySelector("[data-selecto-connection]");
      if (usesSelectoWebSocket(gridForm)) {
        if (deferUntilConnected(gridForm, event, "Opening details…")) return;
        // Do not depend on the WebSocket extension's form listener to cancel
        // native navigation. Freshly swapped forms can be submitted before
        // HTMX has initialized them; the event must still bubble so an
        // initialized/queued WebSocket transport can send it.
        event.preventDefault();
        beginSelectoNavigation(gridForm);
        window.setTimeout(function () { showWorkspaceResultsLoading(workspace); }, 0);
        return;
      }
      if (connection && connection.classList.contains("is-live")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      showWorkspaceResultsLoading(workspace);
      submitWithoutWebSocket(gridForm, "Opening details…");
      return;
    }
    var form = event.target.closest("[data-sc-builder]");
    if (!form) {
      var websocketForm = event.target.closest("form");
      if (!websocketForm || !websocketForm.hasAttribute("hx-ws:send")) return;
      if (websocketForm.dataset.scPaginationPending === "true") {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      if (websocketForm.hasAttribute("data-selecto-template-event")) {
        if (usesSelectoWebSocket(websocketForm)) {
          event.preventDefault();
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        submitWithoutWebSocket(websocketForm);
        return;
      }
      rememberSelectoHistory(window.location.pathname + window.location.search + window.location.hash, false);
      var websocketConnection = document.querySelector("[data-selecto-connection]");
      if (usesSelectoWebSocket(websocketForm)) {
        if (deferUntilConnected(websocketForm, event, "Loading…")) return;
        event.preventDefault();
        beginSelectoNavigation(websocketForm, event.submitter);
        showPaginationLoading(websocketForm, event.submitter);
        return;
      }
      showPaginationLoading(websocketForm, event.submitter);
      if (websocketConnection && websocketConnection.classList.contains("is-live")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      submitWithoutWebSocket(websocketForm, "Loading…", event.submitter);
      return;
    }
    rememberSelectoHistory(window.location.pathname + window.location.search + window.location.hash, false);
    var pageInput = form.querySelector('[name="page"]');
    if (form.classList.contains("is-dirty") && pageInput) pageInput.value = "1";
    var activeLibraryView = form.querySelector(
      '[name="query_library_view"]:checked, select[name="query_library_view"]'
    );
    // A changed row grain changes the column pickers, so the whole surface
    // is rendered again rather than only the results.
    var rowsOf = form.querySelector("[data-sc-rows-of]");
    var grainChanged = rowsOf && rowsOf.value !== rowsOf.getAttribute("data-sc-rows-of");
    if (grainChanged) {
      var staleScope = form.querySelector('[name="render_scope"]');
      if (staleScope) staleScope.value = "";
    } else if (!activeLibraryView || !activeLibraryView.value) {
      var renderScope = form.querySelector('[name="render_scope"]');
      if (!renderScope) {
        renderScope = document.createElement("input");
        renderScope.type = "hidden";
        renderScope.name = "render_scope";
        form.appendChild(renderScope);
      }
      renderScope.value = "results";
    }
    showResultsLoading(form);
    setBuilderTrayCollapsed(form.closest("[data-sc-builder-shell]"), true);
    var connection = document.querySelector("[data-selecto-connection]");
    if (usesSelectoWebSocket(form)) {
      if (deferUntilConnected(form, event, "Running…")) return;
      event.preventDefault();
      beginSelectoNavigation(form);
      return;
    }
    if (connection && connection.classList.contains("is-live")) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    submitWithoutWebSocket(form, "Running…");
  }, true);

  function showPaginationLoading(form, submitter) {
    var pagination = form && form.closest(".sc-pagination");
    if (!pagination || !submitter || submitter.name !== "page") return;
    form.dataset.scPaginationPending = "true";
    var requestId = form.querySelector('input[name="selecto_request_id"]');
    if (requestId) form.dataset.scPaginationRequestId = requestId.value;
    pagination.classList.add("is-loading");
    form.setAttribute("aria-busy", "true");
    pagination.querySelectorAll('button[name="page"]').forEach(function (button) {
      button.setAttribute("aria-disabled", "true");
    });
    submitter.classList.add("is-loading");
    var status = pagination.querySelector("[data-sc-pagination-status]");
    if (status) {
      status.textContent = "Loading page " + submitter.value + "…";
      status.hidden = false;
    }
  }

  function clearPaginationLoading(form) {
    var pagination = form && form.closest(".sc-pagination");
    if (!pagination) return;
    delete form.dataset.scPaginationPending;
    delete form.dataset.scPaginationRequestId;
    pagination.classList.remove("is-loading");
    form.removeAttribute("aria-busy");
    pagination.querySelectorAll('button[name="page"]').forEach(function (button) {
      button.removeAttribute("aria-disabled");
      button.classList.remove("is-loading");
    });
    var status = pagination.querySelector("[data-sc-pagination-status]");
    if (status) {
      status.hidden = true;
      status.textContent = "";
    }
  }

  function submitWithoutWebSocket(form, buttonLabel, submitter) {
    if (!form || form.dataset.scHttpSubmitting === "true") return;
    var local = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!local) return;
    form.action = local;
    form.dataset.scHttpSubmitting = "true";
    if (submitter && submitter.name) {
      var submittedValue = document.createElement("input");
      submittedValue.type = "hidden";
      submittedValue.name = submitter.name;
      submittedValue.value = submitter.value;
      form.appendChild(submittedValue);
    }
    var requestId = form.querySelector('input[name="selecto_request_id"]');
    if (requestId) requestId.disabled = true;
    var button = submitter || form.querySelector('button[type="submit"]');
    if (button) {
      button.disabled = true;
      if (buttonLabel) button.textContent = buttonLabel;
    }
    HTMLFormElement.prototype.submit.call(form);
  }

  function exportUrlFromBuilder(form, format) {
    var local = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!local) throw new Error("Export URL is unavailable");
    var target = new URL(local);
    var query = new URLSearchParams();
    new FormData(form).forEach(function (value, name) {
      // The Explorer builder has no file controls, but do not turn one into
      // a misleading URL if a host adds one around the surface.
      if (typeof File !== "undefined" && value instanceof File) return;
      if (name === "as_of" && !value) return;
      query.append(name, value);
    });
    normalizeQueryOptions(query, form);
    query.set("format", format);
    target.search = query.toString();
    return target.pathname + target.search + target.hash;
  }

  function replaceApiConsoleControl(html) {
    if (typeof html !== "string") return;
    document.querySelectorAll("[data-sc-api-console]").forEach(function (current) {
      if (!html.length) {
        current.remove();
        return;
      }
      var template = document.createElement("template");
      template.innerHTML = html.trim();
      var replacement = template.content.firstElementChild;
      if (replacement) current.replaceWith(replacement.cloneNode(true));
    });
  }

  function replaceHeroActionsControl(html) {
    var template = document.createElement("template");
    template.innerHTML = html.trim();
    var replacement = template.content.firstElementChild;
    if (!replacement || !replacement.id || !replacement.hasAttribute("data-sc-hero-actions")) return;
    var current = document.getElementById(replacement.id);
    if (current && current.hasAttribute("data-sc-hero-actions")) current.replaceWith(replacement);
  }

  // Export links are rendered from the last completed query.  The picker can
  // be edited locally immediately before a download, so rebuild the link from
  // the live form as it is clicked. This keeps the export projection, filters,
  // and ordering aligned with what the user currently selected.
  document.addEventListener("click", function (event) {
    var link = event.target.closest("[data-sc-export-format]");
    if (!link) return;
    var surface = link.closest('[id^="selecto-surface-"]');
    var form = surface && surface.querySelector("form[data-sc-builder]");
    var format = link.dataset.scExportFormat;
    if (!form || !format) return;
    try {
      link.href = exportUrlFromBuilder(form, format);
    } catch (_error) {}
  });

  document.addEventListener("htmx:ws:before:message:incoming", function (event) {
    var detail = event.detail;
    var incoming = detail && detail.message;
    if (!incoming || typeof incoming.json !== "function"
        || typeof detail.waitUntil !== "function") return;
    // A request queued during reconnect can finish after Back has restored an
    // older snapshot. Reject it before hx-ws swaps that stale surface into the
    // current history entry.
    detail.waitUntil(incoming.json().then(function (message) {
      var requestId = message && message.selecto && message.selecto.request_id;
      if (requestId && requestId !== activeSelectoRequestId) detail.cancelled = true;
      if (!prepareTemplateWebSocketMessage(message)) detail.cancelled = true;
    }).catch(function () {}));
  });

  document.addEventListener("htmx:ws:after:message:incoming", function (event) {
    var incoming = event.detail && event.detail.message;
    if (incoming && typeof incoming.json === "function") {
      incoming.json().then(function (message) {
        reconcileTemplateWebSocketMessage(message);
        var requestId = message && message.selecto && message.selecto.request_id;
        if (requestId && requestId === activeSelectoRequestId) activeSelectoRequestId = null;
        if (requestId) {
          document.querySelectorAll("form[data-sc-pagination-pending]").forEach(function (form) {
            if (form.dataset.scPaginationRequestId === requestId) clearPaginationLoading(form);
          });
        }
        var nextUrl = message && message.selecto && message.selecto.url;
        if (message && message.selecto
            && typeof message.selecto.hero_actions_control === "string") {
          // A results-only swap leaves the header in place. Refresh its
          // canonical links from the completed query, scoped to this Explorer.
          replaceHeroActionsControl(message.selecto.hero_actions_control);
        } else if (message && message.selecto
            && typeof message.selecto.api_console_control === "string") {
          replaceApiConsoleControl(message.selecto.api_console_control);
        }
        if (message && message.selecto && message.selecto.performance) {
          selectoPerformance = message.selecto.performance;
          if (typeof message.selecto.query_summary === "string") {
            document.querySelectorAll("[data-sc-query-summary]").forEach(function (summary) {
              summary.outerHTML = message.selecto.query_summary;
            });
          }
          renderSelectoPerformance();
        }
        nextUrl = localSelectoUrl(nextUrl);
        if (nextUrl) {
          var localUrl = new URL(nextUrl);
          nextUrl = localUrl.pathname + localUrl.search + localUrl.hash;
          updateSavedQueryStatus(nextUrl);
          var loadedId = document.querySelector('[data-sc-builder-query] input[name="saved_query_id"]');
          if (loadedId && loadedId.value) {
            var trackedUrl = new URL(nextUrl, window.location.href);
            trackedUrl.searchParams.set("saved_query_id", loadedId.value);
            nextUrl = trackedUrl.pathname + trackedUrl.search;
          }
          syncSavedQueryForms(nextUrl);
          var currentUrl = window.location.pathname + window.location.search + window.location.hash;
          var pendingNavigation = window.history && window.history.state
            && window.history.state.selectoPendingNavigation;
          rememberSelectoHistory(nextUrl, !pendingNavigation && nextUrl !== currentUrl);
        }
      }).catch(function () {});
    }
    // htmx:after:swap below owns DOM initialization. Running it here as well
    // traversed the freshly inserted surface twice for every WebSocket reply.
  });

  document.addEventListener("htmx:after:swap", function (event) {
    var ctx = event.detail && event.detail.ctx;
    reconcileTemplateHttpSwap(ctx);
    restoreBuilderTabs();
    restoreBuilderTrays();
    restoreResultViews();
    restoreCharts();
    restoreGridSelections();
    if (selectoPerformance && selectoSwapStarted) {
      selectoPerformance.swap_ms = Math.round(performance.now() - selectoSwapStarted);
      selectoSwapStarted = 0;
    }
    renderSelectoPerformance();
  });

  document.addEventListener("htmx:before:swap", function (event) {
    var ctx = event.detail && event.detail.ctx;
    if (!prepareTemplateHttpSwap(ctx)) {
      event.preventDefault();
      return;
    }
    selectoSwapStarted = performance.now();
    destroyChartsWithin(event.detail && event.detail.target);
  });

  function renderSelectoPerformance() {
    if (!selectoPerformance) return;
    var parts = [
      "HTML render: " + selectoPerformance.render_ms + " ms",
      "response: " + Number(selectoPerformance.response_chars || 0).toLocaleString() + " characters"
    ];
    if (selectoPerformance.swap_ms !== undefined) {
      parts.push("browser swap: " + selectoPerformance.swap_ms + " ms");
    }
    if (selectoPerformance.results_only) parts.push("results-only update");
    if (selectoPerformance.results_only) {
      document.querySelectorAll("[data-sc-builder]").forEach(function (builder) {
        builder.classList.remove("is-dirty");
        var pending = builder.querySelector("[data-sc-builder-pending]");
        if (pending) pending.textContent = "";
        var signature = builder.querySelector('[name="query_signature"]');
        if (signature && selectoPerformance.query_signature) {
          signature.value = selectoPerformance.query_signature;
        }
        var page = builder.querySelector('[name="page"]');
        if (page && selectoPerformance.page) page.value = selectoPerformance.page;
      });
    }
    document.querySelectorAll("[data-sc-client-performance]").forEach(function (node) {
      node.textContent = parts.join(" · ");
    });
    document.dispatchEvent(new CustomEvent("selecto:performance", {
      detail: Object.assign({}, selectoPerformance)
    }));
  }

  document.addEventListener("click", function (event) {
    var rowDialogClose = event.target.closest("[data-sc-row-dialog-close]");
    if (rowDialogClose) {
      var closingDialog = rowDialogClose.closest("[data-sc-row-dialog]");
      if (confirmEditorDiscard(closingDialog)) closeRowDialog(closingDialog);
      return;
    }
    var refreshResults = event.target.closest("[data-sc-refresh-results]");
    if (refreshResults) {
      window.location.reload();
      return;
    }
    var rowDialogNav = event.target.closest("[data-sc-row-dialog-nav]");
    if (rowDialogNav && !rowDialogNav.disabled) {
      moveRowDialog(
        rowDialogNav.closest("[data-sc-row-dialog]"),
        rowDialogNav.dataset.scRowDialogNav === "previous" ? -1 : 1
      );
      return;
    }
    var rowDialogBackdrop = event.target.closest("[data-sc-row-dialog]");
    if (rowDialogBackdrop && event.target === rowDialogBackdrop) {
      if (confirmEditorDiscard(rowDialogBackdrop)) closeRowDialog(rowDialogBackdrop);
      return;
    }
    var resultRow = event.target.closest("[data-sc-row-click]");
    if (resultRow && event.button === 0 && !event.defaultPrevented
        && !rowClickIsInteractive(event.target)) {
      var selection = window.getSelection && window.getSelection();
      if (!selection || selection.isCollapsed || !String(selection).length) openResultRow(resultRow);
      return;
    }
    var debugCopy = event.target.closest("[data-sc-debug-copy]");
    if (debugCopy) {
      copyDebugSql(debugCopy);
      return;
    }
    var gridClear = event.target.closest("[data-sc-grid-clear]");
    if (gridClear) {
      var gridRoot = gridClear.closest("[data-sc-grid-selection]");
      setGridCells(gridRoot, gridCells(gridRoot), false);
      updateGridSelection(gridRoot);
      return;
    }
    var toggle = event.target.closest("[data-sc-builder-toggle]");
    if (toggle) {
      var tray = builderTrayForToggle(toggle);
      if (tray) setBuilderTrayCollapsed(tray, !tray.classList.contains("is-collapsed"));
      return;
    }
    var tab = event.target.closest("[data-sc-builder-tab]");
    if (!tab) return;
    activateBuilderTab(tab.closest("[data-sc-builder-shell]"), tab.dataset.scBuilderTab);
  });

  document.addEventListener("keydown", function (event) {
    var rowDialog = event.target.closest && event.target.closest("[data-sc-row-dialog]");
    if (rowDialog && rowDialog.open && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      moveRowDialog(rowDialog, event.key === "ArrowLeft" ? -1 : 1);
      return;
    }
    var resultRow = event.target.closest("[data-sc-row-click]");
    if (resultRow && event.target === resultRow && event.key === "Enter") {
      event.preventDefault();
      openResultRow(resultRow);
      return;
    }
    var tab = event.target.closest("[data-sc-builder-tab]");
    if (!tab || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
    var root = tab.closest("[data-sc-builder-shell]");
    var tabs = Array.from(root.querySelectorAll("[data-sc-builder-tab]"));
    var offset = event.key === "ArrowRight" ? 1 : -1;
    var next = tabs[(tabs.indexOf(tab) + offset + tabs.length) % tabs.length];
    event.preventDefault();
    activateBuilderTab(root, next.dataset.scBuilderTab);
    next.focus();
  });

  document.addEventListener("load", function (event) {
    var frame = event.target;
    if (!frame.matches || !frame.matches("[data-sc-row-dialog-frame]")) return;
    frame.classList.remove("is-loading");
    var dialog = frame.closest("[data-sc-row-dialog]");
    var loading = dialog && dialog.querySelector("[data-sc-row-dialog-loading]");
    if (loading) loading.hidden = true;
    restoreRowDialogHostTitle(dialog, false);
  }, true);

  document.addEventListener("cancel", function (event) {
    if (event.target.matches && event.target.matches("[data-sc-row-dialog]")) {
      if (!confirmEditorDiscard(event.target)) {
        event.preventDefault();
        return;
      }
      clearRowDialog(event.target);
    }
  }, true);

  document.addEventListener("close", function (event) {
    if (event.target.matches && event.target.matches("[data-sc-row-dialog]")) {
      clearRowDialog(event.target);
    }
  }, true);

  // Public hooks for pages that insert Selecto results themselves, such as
  // dashboards showing several views: mount(node) starts the charts in newly
  // inserted results, unmount(node) releases the charts in results about to be
  // replaced or removed. The page must give inserted charts an ancestor with
  // data-sc-chart-src.
  window.SelectoComponents = Object.assign(window.SelectoComponents || {}, {
    mount: function (node) {
      var roots = node && node.querySelectorAll
        ? Array.from(node.querySelectorAll("[data-sc-chart]")) : [];
      if (node && node.matches && node.matches("[data-sc-chart]")) roots.unshift(node);
      roots = roots.filter(function (root) { return !chartInstances.get(root); });
      roots.forEach(setChartLoading);
      loadChartsForRoots(roots, 0);
    },
    unmount: function (node) {
      destroyChartsWithin(node);
    }
  });

  function updateAsOfDate(input) {
    var form = input.closest("form[data-sc-builder]");
    if (!form) return;
    form.querySelectorAll('input[type="hidden"][name="as_of"]').forEach(function (node) { node.remove(); });
    input.name = "as_of";
    var page = form.querySelector('[name="page"]');
    if (page) page.value = "1";
    form.requestSubmit();
  }

  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-sc-query-option]")) {
      var form = event.target.form;
      var page = form && form.querySelector('[name="page"]');
      if (page) page.value = "1";
      if (form) form.requestSubmit();
    }
    if (event.target.matches("[data-sc-as-of-date]")) updateAsOfDate(event.target);
  });

  document.addEventListener("click", function (event) {
    var clear = event.target.closest("[data-sc-as-of-clear]");
    if (!clear) return;
    event.preventDefault();
    var input = clear.closest("[data-sc-as-of-control]").querySelector("[data-sc-as-of-date]");
    input.value = "";
    updateAsOfDate(input);
  });

  // Source: picker.js
  function setItems(root) {
    return Array.from(root.querySelectorAll("[data-sc-picker-set-item]"));
  }

  function setAvailablePickerOpen(root, open) {
    if (!root) return;
    var available = root.querySelector(".sc-picker-available-pane");
    var mobile = window.matchMedia("(max-width: 620px)").matches;
    var focusWasInside = available && available.contains(document.activeElement);
    if (available && typeof available.showPopover === "function"
      && available.matches(":popover-open")) available.hidePopover();
    if (available) {
      available.removeAttribute("popover");
      available.removeAttribute("role");
      available.removeAttribute("aria-modal");
      available.removeAttribute("aria-label");
    }
    root.classList.toggle("is-available-open", open);
    var toggle = root.querySelector("[data-sc-picker-available-toggle]");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      if (mobile && available && typeof available.showPopover === "function") {
        available.setAttribute("popover", "manual");
        available.setAttribute("role", "dialog");
        available.setAttribute("aria-modal", "true");
        available.setAttribute("aria-label", root.hasAttribute("data-sc-filter-root")
          ? "Available filters" : "Available fields");
        available.showPopover();
      }
      var search = root.querySelector("[data-sc-picker-filter], [data-sc-filter-search]");
      if (search) search.focus();
    } else if (focusWasInside && toggle && getComputedStyle(toggle).display !== "none") {
      toggle.focus();
    }
  }

  window.matchMedia("(max-width: 620px)").addEventListener("change", function () {
    document.querySelectorAll(".sc-list-picker.is-available-open").forEach(function (picker) {
      setAvailablePickerOpen(picker, false);
    });
  });

  document.addEventListener("click", function (event) {
    var control = event.target.closest(
      "[data-sc-picker-available-toggle], [data-sc-picker-available-close]"
    );
    if (control) {
      var picker = control.closest(".sc-list-picker");
      var opening = control.hasAttribute("data-sc-picker-available-toggle")
        && !picker.classList.contains("is-available-open");
      if (opening) {
        document.querySelectorAll(".sc-list-picker.is-available-open").forEach(function (other) {
          if (other !== picker) setAvailablePickerOpen(other, false);
        });
      }
      setAvailablePickerOpen(picker, opening);
      return;
    }
    document.querySelectorAll(".sc-list-picker.is-available-open").forEach(function (picker) {
      if (!picker.contains(event.target)) setAvailablePickerOpen(picker, false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Tab") {
      var sheet = typeof HTMLElement.prototype.showPopover === "function"
        ? document.querySelector(".sc-picker-available-pane:popover-open") : null;
      if (sheet) {
        var focusable = Array.from(sheet.querySelectorAll(
          'button:not(:disabled), input:not(:disabled), select:not(:disabled), summary, a[href]'
        )).filter(function (element) { return element.getClientRects().length > 0; });
        if (focusable.length) {
          var first = focusable[0];
          var last = focusable[focusable.length - 1];
          if (event.shiftKey && (document.activeElement === first || !sheet.contains(document.activeElement))) {
            last.focus();
            event.preventDefault();
          } else if (!event.shiftKey && (document.activeElement === last || !sheet.contains(document.activeElement))) {
            first.focus();
            event.preventDefault();
          }
        }
      }
    }
    if (event.key !== "Escape") return;
    var openPickers = document.querySelectorAll(".sc-list-picker.is-available-open");
    if (!openPickers.length) return;
    openPickers.forEach(function (picker) {
      setAvailablePickerOpen(picker, false);
    });
    var toggle = openPickers[openPickers.length - 1].querySelector(
      "[data-sc-picker-available-toggle]"
    );
    if (toggle) toggle.focus();
    event.preventDefault();
  });

  // Tones follow pick order: the nth distinct field gets tone n, so neighbours
  // never share a colour and no colour repeats until all eight are in use. A
  // field picked twice keeps one tone, shared with its available choice.
  function pickerTones(items) {
    var tones = new Map();
    items.forEach(function (item) {
      var field = item.dataset.field;
      if (field && !tones.has(field)) tones.set(field, tones.size % 8);
    });
    return tones;
  }

  function refreshPickerHighlights(items, available) {
    var tones = pickerTones(items);
    items.concat(available).forEach(function (item) {
      for (var tone = 0; tone < 8; tone += 1) item.classList.remove("sc-pick-tone-" + tone);
      item.classList.remove("sc-is-picked");
      if (tones.has(item.dataset.field)) {
        item.classList.add("sc-is-picked", "sc-pick-tone-" + tones.get(item.dataset.field));
      }
    });
  }

  var activeDraggedItem = null;

  function appendLabel(parent, label, type, field, className, description) {
    var wrapper = document.createElement("span");
    if (className) wrapper.className = className;
    var strong = document.createElement("strong");
    strong.textContent = label;
    var small = document.createElement("small");
    small.textContent = field + " - " + type;
    wrapper.appendChild(strong);
    wrapper.appendChild(small);
    if (description) {
      var note = document.createElement("small");
      note.className = "sc-field-description";
      note.textContent = description;
      wrapper.appendChild(note);
    }
    parent.appendChild(wrapper);
    return wrapper;
  }

  function createAvailableChoice(kind, field, label, type, metadata) {
    metadata = metadata || {};
    var choice = document.createElement("button");
    choice.className = "sc-picker-choice";
    choice.type = "button";
    choice.dataset.field = field;
    choice.dataset.label = label;
    choice.dataset.type = type;
    choice.dataset.search = (label + " " + type + (metadata.description ? " " + metadata.description : "")).toLowerCase();
    if (metadata.description) {
      choice.dataset.description = metadata.description;
      choice.title = metadata.description;
    }
    choice.dataset.defaultFunction = metadata.defaultFunction || "";
    choice.dataset.measureField = metadata.measureField || "";
    choice.dataset.scPickerGroupKey = metadata.groupKey || "";
    if (kind === "filter") {
      choice.dataset.scFilterAction = "add";
      choice.setAttribute("data-sc-filter-available-item", "");
    } else {
      choice.dataset.scPickerAction = "add";
      choice.setAttribute("data-sc-picker-available-item", "");
    }
    appendLabel(choice, label, type, field);
    var plus = document.createElement("span");
    plus.setAttribute("aria-hidden", "true");
    plus.textContent = "+";
    choice.appendChild(plus);
    return choice;
  }

  function createColumnControl(action, label, text) {
    var control = document.createElement("button");
    control.type = "button";
    control.dataset.scPickerAction = action;
    var verb = action === "up" ? "Move " : action === "down" ? "Move " : "Remove ";
    var suffix = action === "up" ? " up" : action === "down" ? " down" : "";
    control.setAttribute("aria-label", verb + label + suffix);
    control.title = action === "up" ? "Move up" : action === "down" ? "Move down" : "Remove";
    control.textContent = text;
    return control;
  }

  function createColumnSetItem(choice, root) {
    var field = choice.dataset.field;
    var label = choice.dataset.label;
    var type = choice.dataset.type;
    var kind = root.dataset.scPickerKind || "field";
    var item = document.createElement("article");
    item.className = "sc-picker-set-item";
    item.draggable = true;
    item.setAttribute("data-sc-picker-set-item", "");
    item.dataset.field = field;
    item.dataset.label = label;
    item.dataset.type = type;
    item.dataset.defaultFunction = choice.dataset.defaultFunction || "";
    if (choice.dataset.description) item.dataset.description = choice.dataset.description;
    item.dataset.measureField = choice.dataset.measureField || "";
    item.dataset.scPickerGroupKey = choice.dataset.scPickerGroupKey || "";
    if (choice.hasAttribute("data-sc-picker-repeatable")) {
      item.setAttribute("data-sc-picker-repeatable", "");
    }
    var input = document.createElement("input");
    input.type = "hidden";
    input.name = kind;
    input.value = field;
    item.appendChild(input);
    var grip = document.createElement("button");
    grip.className = "sc-picker-grip";
    grip.type = "button";
    grip.title = "Drag to reorder";
    grip.setAttribute("aria-label", "Drag " + label + " to reorder");
    grip.textContent = "⠿";
    item.appendChild(grip);
    appendLabel(item, label, type, field, "sc-picker-set-label", choice.dataset.description);
    var controls = document.createElement("span");
    controls.className = "sc-picker-controls";
    controls.appendChild(createColumnControl("up", label, "↑"));
    controls.appendChild(createColumnControl("down", label, "↓"));
    controls.appendChild(createColumnControl("remove", label, "×"));
    item.appendChild(controls);
    if (kind === "field" && type === "action") {
      ["field_alias", "field_format"].forEach(function (name) {
        var alignment = document.createElement("input");
        alignment.type = "hidden";
        alignment.name = name;
        item.appendChild(alignment);
      });
    } else if (kind === "order") {
      var directionLabel = document.createElement("label");
      directionLabel.className = "sc-order-direction";
      directionLabel.appendChild(document.createTextNode("Direction"));
      var direction = document.createElement("select");
      direction.name = "direction";
      direction.setAttribute("aria-label", "Direction for " + label);
      [["asc", "Ascending"], ["desc", "Descending"]].forEach(function (entry) {
        var option = document.createElement("option");
        option.value = entry[0];
        option.textContent = entry[1];
        direction.appendChild(option);
      });
      directionLabel.appendChild(direction);
      item.appendChild(directionLabel);
    } else {
      var details = document.createElement("details");
      details.className = "sc-column-config";
      var summary = document.createElement("summary");
      summary.textContent = "Configure";
      details.appendChild(summary);
      var grid = document.createElement("div");
      grid.className = "sc-column-config-grid";
      var aliasLabel = document.createElement("label");
      aliasLabel.appendChild(document.createTextNode(kind === "measure" ? "Measure label" : "Column label"));
      var alias = document.createElement("input");
      alias.name = kind + "_alias";
      alias.maxLength = 80;
      alias.setAttribute("aria-label", (kind === "measure" ? "Measure label for " : "Column label for ") + label);
      aliasLabel.appendChild(alias);
      grid.appendChild(aliasLabel);
      if (kind === "group") {
        appendGroupConfig(grid, type, label);
      } else if (kind === "measure") {
        appendMeasureConfig(grid, type, label, choice.dataset.defaultFunction || "count");
      } else if (/(?:date|time)/i.test(type)) {
        var formatLabel = document.createElement("label");
        formatLabel.appendChild(document.createTextNode("Date format"));
        var format = document.createElement("select");
        format.name = kind + "_format";
        format.setAttribute("aria-label", "Date format for " + label);
        [["", "Default"]].concat(dateFormats).forEach(function (entry) {
          var option = document.createElement("option");
          option.value = entry[0];
          option.textContent = entry[1];
          format.appendChild(option);
        });
        formatLabel.appendChild(format);
        grid.appendChild(formatLabel);
      } else {
        var emptyFormat = document.createElement("input");
        emptyFormat.type = "hidden";
        emptyFormat.name = kind + "_format";
        grid.appendChild(emptyFormat);
      }
      details.appendChild(grid);
      item.appendChild(details);
      syncPickerConfig(item);
    }
    return item;
  }

  function appendOptions(select, options, selected) {
    options.forEach(function (entry) {
      var option = document.createElement("option");
      option.value = entry[0];
      option.textContent = entry[1];
      option.selected = entry[0] === selected;
      select.appendChild(option);
    });
  }

  function appendConfigLabel(grid, text, control, marker) {
    var label = document.createElement("label");
    if (marker) label.setAttribute(marker, "");
    label.appendChild(document.createTextNode(text));
    label.appendChild(control);
    grid.appendChild(label);
    return label;
  }

  function groupFormatsForType(type) {
    if (/(?:date|time)/i.test(type)) {
      return [["", "Default"]].concat(dateFormats).concat([
        ["age_buckets", "Age buckets"],
        ["custom_buckets", "Relative date buckets"],
        ["year_buckets", "Year buckets"],
        ["month_buckets", "Month buckets"]
      ]);
    }
    if (numericFilterType(type)) return [["", "Default"], ["buckets", "Buckets"]];
    if (/(?:string|text|char|citext)/i.test(type)) {
      return [["", "Default"], ["text_prefix", "Text prefix"]];
    }
    return [["", "Default"]];
  }

  function appendGroupConfig(grid, type, label) {
    var format = document.createElement("select");
    format.name = "group_format";
    format.setAttribute("data-sc-group-format", "");
    format.setAttribute("aria-label", "Group format for " + label);
    appendOptions(format, groupFormatsForType(type), "");
    appendConfigLabel(grid, "Format", format);

    var ranges = document.createElement("input");
    ranges.name = "group_bucket_ranges";
    ranges.placeholder = "1, 2-5, 6-14, 15+ or */10";
    ranges.setAttribute("aria-label", "Bucket ranges for " + label);
    appendConfigLabel(grid, "Bucket ranges", ranges, "data-sc-group-buckets");

    var prefix = document.createElement("input");
    prefix.type = "number";
    prefix.min = "1";
    prefix.max = "10";
    prefix.value = "2";
    prefix.name = "group_prefix_length";
    prefix.setAttribute("aria-label", "Prefix length for " + label);
    appendConfigLabel(grid, "Prefix length", prefix, "data-sc-group-prefix");

    var articles = document.createElement("select");
    articles.name = "group_exclude_articles";
    articles.setAttribute("aria-label", "Leading articles for " + label);
    appendOptions(articles, [["1", "Exclude a, an, the"], ["0", "Keep articles"]], "1");
    appendConfigLabel(grid, "Leading articles", articles, "data-sc-group-prefix");
    // One group may become the aggregate grid's columns. syncPickerConfig
    // gives the box its group's field and hides it outside the aggregate view.
    var gridColumn = document.createElement("label");
    gridColumn.className = "sc-option-check";
    gridColumn.setAttribute("data-sc-group-grid-column", "");
    var gridColumnBox = document.createElement("input");
    gridColumnBox.type = "checkbox";
    gridColumnBox.name = "pivot_column";
    gridColumnBox.value = "";
    gridColumnBox.setAttribute("data-sc-grid-column-choice", "");
    gridColumnBox.setAttribute("aria-label", "Show " + label + " as columns");
    gridColumn.appendChild(gridColumnBox);
    var gridColumnText = document.createElement("span");
    gridColumnText.textContent = "Show as columns";
    gridColumn.appendChild(gridColumnText);
    var gridColumnHelp = document.createElement("small");
    gridColumnHelp.textContent = "The other groups become rows, with every aggregate under each column.";
    gridColumn.appendChild(gridColumnHelp);
    grid.appendChild(gridColumn);

    // The pivot's Total columns: sent only by the group shown as columns.
    var pivotTotals = document.createElement("label");
    pivotTotals.className = "sc-option-check";
    pivotTotals.setAttribute("data-sc-group-pivot-totals", "");
    pivotTotals.hidden = true;
    var pivotTotalsOff = document.createElement("input");
    pivotTotalsOff.type = "hidden";
    pivotTotalsOff.name = "pivot_totals";
    pivotTotalsOff.value = "0";
    pivotTotalsOff.disabled = true;
    pivotTotals.appendChild(pivotTotalsOff);
    var pivotTotalsBox = document.createElement("input");
    pivotTotalsBox.type = "checkbox";
    pivotTotalsBox.name = "pivot_totals";
    pivotTotalsBox.value = "1";
    pivotTotalsBox.checked = true;
    pivotTotalsBox.disabled = true;
    pivotTotalsBox.setAttribute("aria-label", "Show Total columns");
    pivotTotals.appendChild(pivotTotalsBox);
    var pivotTotalsText = document.createElement("span");
    pivotTotalsText.textContent = "Show Total columns";
    pivotTotals.appendChild(pivotTotalsText);
    var pivotTotalsHelp = document.createElement("small");
    pivotTotalsHelp.textContent = "A last group of columns with each row's totals.";
    pivotTotals.appendChild(pivotTotalsHelp);
    grid.appendChild(pivotTotals);
    var values = document.createElement("div");
    values.setAttribute("data-sc-pivot-values", "");
    values.hidden = true;
    values.innerHTML = '<div data-sc-pivot-chosen-controls><label>Choose column values<input type="search" data-sc-pivot-search autocomplete="off" aria-label="Search column values"></label><div data-sc-pivot-options role="list"></div><ol data-sc-pivot-chosen></ol></div><label>Top columns<input type="number" name="pivot_column_top" min="1" max="500" disabled></label><label>Rank by<select name="pivot_column_top_measure" disabled></select></label><label data-sc-pivot-top-order hidden>Column order<select name="pivot_column_top_order" aria-label="Column order" disabled><option value="rank">Largest first</option><option value="natural">Natural order</option></select></label><small>Top columns applies when no values are chosen.</small><label><input type="checkbox" name="pivot_column_other" value="1" disabled>Include Other</label>';
    grid.appendChild(values);

    // Leaving out rows with no value is a filter on the group's field.
    var excludeMissing = document.createElement("label");
    excludeMissing.className = "sc-option-check";
    excludeMissing.setAttribute("data-sc-group-exclude-missing", "");
    var excludeMissingBox = document.createElement("input");
    excludeMissingBox.type = "checkbox";
    excludeMissingBox.name = "group_exclude_missing";
    excludeMissingBox.value = "";
    excludeMissingBox.setAttribute("aria-label", "Leave out rows with no " + label);
    excludeMissing.appendChild(excludeMissingBox);
    var excludeMissingText = document.createElement("span");
    excludeMissingText.textContent = "Leave out rows with no value";
    excludeMissing.appendChild(excludeMissingText);
    var excludeMissingHelp = document.createElement("small");
    excludeMissingHelp.textContent = "Adds a filter, so totals leave them out too. Bucket ranges already leave out everything outside them.";
    excludeMissing.appendChild(excludeMissingHelp);
    grid.appendChild(excludeMissing);
  }

  function measureFunctionsForType(type) {
    if (type === "rows") return [["count", "Count"]];
    if (numericFilterType(type)) {
      return [
        ["count", "Count"], ["count_distinct", "Count distinct"],
        ["avg", "Average"], ["sum", "Sum"], ["min", "Minimum"], ["max", "Maximum"],
        ["buckets", "Buckets"]
      ];
    }
    if (temporalFilterType(type)) {
      return [
        ["count", "Count"], ["count_distinct", "Count distinct"],
        ["min", "Minimum"], ["max", "Maximum"], ["age_buckets", "Age buckets"]
      ];
    }
    if (booleanFilterType(type)) {
      return [["count", "Count"], ["true_count", "True count"], ["false_count", "False count"]];
    }
    return [
      ["count", "Count"], ["count_distinct", "Count distinct"],
      ["min", "Minimum"], ["max", "Maximum"]
    ];

  }

  // Show Total columns appears, and is sent, only for the group shown as
  // columns in the aggregate view.
  function syncPivotTotals(root, viewName) {
    root.querySelectorAll("[data-sc-group-pivot-totals], [data-sc-pivot-values]").forEach(function (node) {
      var item = node.closest("[data-sc-picker-set-item]");
      var choice = item && item.querySelector("[data-sc-grid-column-choice]");
      var seriesGroup = root.closest("form") && root.closest("form").querySelector('select[name="graph_series_group"]');
      if (viewName === "graph" && seriesGroup && choice) choice.checked = choice.value === seriesGroup.value;
      var active = !!choice && choice.checked && (viewName === "aggregate" ||
        (node.hasAttribute("data-sc-pivot-values") && viewName === "graph"));
      var format = item && item.querySelector('[name="group_format"]');
      node.hidden = !active;
      node.querySelectorAll("input, select").forEach(function (input) { input.disabled = !active; });
      var chosen = node.querySelector("[data-sc-pivot-chosen-controls]");
      if (chosen) {
        var formatted = format && format.value && format.value !== "default";
        chosen.hidden = !!formatted;
        chosen.querySelectorAll("input").forEach(function (input) { input.disabled = !active || formatted; });
      }
      syncPivotTopOrder(node);
    });
  }

  function syncPivotTopOrder(node) {
    var order = node.querySelector("[data-sc-pivot-top-order]");
    var top = node.querySelector('[name="pivot_column_top"]');
    if (!order || !top) return;
    order.hidden = !top.value;
    order.querySelector("select").disabled = top.disabled || !top.value;
  }

  function appendMeasureConfig(grid, type, label, selected) {
    var seriesId = document.createElement("input");
    seriesId.type = "hidden";
    seriesId.name = "measure_series_id";
    var usedSeriesIds = new Set(Array.from(
      document.querySelectorAll('input[name="measure_series_id"]'),
      function (input) { return input.value; }
    ));
    var nextSeries = 1;
    while (usedSeriesIds.has("series_" + nextSeries)) nextSeries += 1;
    seriesId.value = "series_" + nextSeries;
    grid.appendChild(seriesId);
    var ratio = selected === "ratio_of_sums";
    var functions = ratio ? [] : measureFunctionsForType(type);
    if (!ratio && !functions.some(function (entry) { return entry[0] === selected; })) selected = functions[0][0];
    var functionSelect = document.createElement(ratio ? "input" : "select");
    if (ratio) { functionSelect.type = "hidden"; functionSelect.value = selected; }
    functionSelect.name = "measure_function";
    functionSelect.setAttribute("data-sc-measure-function", "");
    functionSelect.setAttribute("aria-label", "Measure function for " + label);
    if (ratio) grid.appendChild(functionSelect);
    else {
      appendOptions(functionSelect, functions, selected);
      appendConfigLabel(grid, "Function", functionSelect);
    }

    var ranges = document.createElement("input");
    ranges.name = "measure_bucket_ranges";
    ranges.placeholder = "0-10, 11-50, 51+";
    ranges.setAttribute("aria-label", "Measure bucket ranges for " + label);
    appendConfigLabel(grid, "Bucket ranges", ranges, "data-sc-measure-buckets");

    var nulls = document.createElement("select");
    nulls.name = "measure_ignore_nulls";
    nulls.setAttribute("aria-label", "NULL handling for " + label);
    appendOptions(nulls, [
      ["0", "Keep SQL SUM behavior"], ["1", "Always treat NULL as 0"],
      ["auto", "Automatic for view"]
    ], "auto");
    appendConfigLabel(grid, "NULL handling", nulls, "data-sc-measure-sum");

    var chartType = document.createElement("select");
    chartType.name = "measure_chart_type";
    chartType.setAttribute("aria-label", "Series style for " + label);
    appendOptions(chartType, [
      ["auto", "Use chart default"], ["bar", "Bar"], ["line", "Line"], ["area", "Area"]
    ], "auto");
    appendConfigLabel(grid, "Series style", chartType, "data-sc-measure-graph");

    var axis = document.createElement("select");
    axis.name = "measure_axis";
    axis.setAttribute("aria-label", "Y axis for " + label);
    appendOptions(axis, [["auto", "Automatic"], ["left", "Left"], ["right", "Right"]], "auto");
    appendConfigLabel(grid, "Y axis", axis, "data-sc-measure-graph");

    var stack = document.createElement("input");
    stack.name = "measure_stack";
    stack.maxLength = 32;
    stack.pattern = "[a-z][a-z0-9_]*";
    stack.placeholder = "e.g. expenses";
    stack.setAttribute("aria-label", "Stack group for " + label);
    appendConfigLabel(grid, "Stack group", stack, "data-sc-measure-graph");

    var colorControl = document.createElement("div");
    colorControl.className = "sc-series-color";
    colorControl.setAttribute("data-sc-measure-color-control", "");
    var colorTitle = document.createElement("span");
    colorTitle.textContent = "Series color";
    colorControl.appendChild(colorTitle);
    var colorValue = document.createElement("input");
    colorValue.type = "hidden";
    colorValue.name = "measure_color";
    colorControl.appendChild(colorValue);
    var colorPicker = document.createElement("input");
    colorPicker.type = "color";
    colorPicker.value = "#55d6be";
    colorPicker.disabled = true;
    colorPicker.setAttribute("data-sc-measure-color-picker", "");
    colorPicker.setAttribute("aria-label", "Color for " + label);
    colorControl.appendChild(colorPicker);
    var autoLabel = document.createElement("label");
    autoLabel.className = "sc-option-check";
    var autoColor = document.createElement("input");
    autoColor.type = "checkbox";
    autoColor.checked = true;
    autoColor.setAttribute("data-sc-measure-color-auto", "");
    autoLabel.appendChild(autoColor);
    var autoText = document.createElement("span");
    autoText.textContent = "Automatic contrasting color";
    autoLabel.appendChild(autoText);
    colorControl.appendChild(autoLabel);
    // The colour block has its own display rule, so a plain wrapper hides it.
    var colorWrapper = document.createElement("div");
    colorWrapper.setAttribute("data-sc-measure-graph", "");
    colorWrapper.appendChild(colorControl);
    grid.appendChild(colorWrapper);

    var opacity = document.createElement("input");
    opacity.type = "number";
    opacity.name = "measure_fill_opacity";
    opacity.min = "0";
    opacity.max = "1";
    opacity.step = "0.01";
    opacity.value = "0.22";
    opacity.setAttribute("aria-label", "Fill opacity for " + label);
    appendConfigLabel(grid, "Fill opacity", opacity, "data-sc-measure-graph");

    var transform = document.createElement("select");
    transform.name = "measure_transform";
    transform.setAttribute("data-sc-measure-transform", "");
    transform.setAttribute("aria-label", "Analytical transform for " + label);
    appendOptions(transform, [
      ["", "None"], ["percent_of_total", "Percent of total"],
      ["percent_change", "Percent change"], ["index_to_first", "Index to first value"],
      ["cumulative", "Cumulative total"], ["moving_average", "Moving average"],
      ["exponential_moving_average", "Exponential moving average"]
    ], "");
    appendConfigLabel(grid, "Transform", transform);

    var windowInput = document.createElement("input");
    windowInput.type = "number";
    windowInput.name = "measure_transform_window";
    windowInput.min = "2";
    windowInput.max = "365";
    windowInput.value = "3";
    windowInput.setAttribute("aria-label", "Moving-average window for " + label);
    appendConfigLabel(grid, "Moving window", windowInput, "data-sc-measure-transform-window");

    var alphaInput = document.createElement("input");
    alphaInput.type = "number";
    alphaInput.name = "measure_transform_alpha";
    alphaInput.min = "0.01";
    alphaInput.max = "1";
    alphaInput.step = "0.01";
    alphaInput.value = "0.5";
    alphaInput.setAttribute("aria-label", "Exponential-moving-average alpha for " + label);
    var alphaLabel = appendConfigLabel(grid, "Smoothing (alpha)", alphaInput, "data-sc-measure-transform-alpha");
    var alphaHint = document.createElement("small");
    alphaHint.textContent = "Higher follows recent values more closely.";
    alphaLabel.appendChild(alphaHint);
  }

  function syncPickerConfig(item) {
    // Series settings only draw a graph: show them in the graph view alone.
    var form = item.closest("form");
    var view = form && form.querySelector('input[name="view"]:checked');
    var viewName = view ? view.value : "";
    item.querySelectorAll("[data-sc-measure-graph]").forEach(function (node) { node.hidden = viewName !== "graph"; });
    // The grid column choice belongs to the aggregate view.
    item.querySelectorAll("[data-sc-group-grid-column]").forEach(function (node) { node.hidden = viewName !== "aggregate"; });
    var gridColumnChoice = item.querySelector("[data-sc-grid-column-choice]");
    if (gridColumnChoice && !gridColumnChoice.value) gridColumnChoice.value = item.dataset.field || "";
    var topMeasure = item.querySelector('[name="pivot_column_top_measure"]');
    if (topMeasure && form) {
      var selectedTop = topMeasure.value;
      topMeasure.replaceChildren();
      form.querySelectorAll('[data-sc-picker-kind="measure"] [data-sc-picker-set-item]').forEach(function (measure) {
        var option = document.createElement("option"); option.value = measure.dataset.field;
        option.textContent = measure.dataset.label || option.value;
        option.selected = option.value === selectedTop; topMeasure.appendChild(option);
      });
    }
    syncPivotTotals(item, viewName);
    var excludeMissingChoice = item.querySelector('[data-sc-group-exclude-missing] input');
    if (excludeMissingChoice && !excludeMissingChoice.value) excludeMissingChoice.value = item.dataset.field || "";
    var groupFormat = item.querySelector("[data-sc-group-format]");
    if (groupFormat) {
      var groupRoot = item.closest('[data-sc-picker-kind="group"]');
      if (groupRoot) syncGroupReferences(groupRoot, setItems(groupRoot));
      var buckets = /^(?:buckets|age_buckets|custom_buckets|year_buckets|month_buckets)$/.test(groupFormat.value);
      item.querySelectorAll("[data-sc-group-buckets]").forEach(function (node) { node.hidden = !buckets; });
      var rangesInput = item.querySelector('input[name="group_bucket_ranges"]');
      if (rangesInput) {
        rangesInput.placeholder = groupFormat.value === "month_buckets"
          ? "Months ago: 12-6, 5-3, 2, 1, 0" : "1, 2-5, 6-14, 15+ or */10";
      }
      item.querySelectorAll("[data-sc-group-prefix]").forEach(function (node) {
        node.hidden = groupFormat.value !== "text_prefix";
      });
    }
    var measureFunction = item.querySelector("[data-sc-measure-function]");
    if (measureFunction) {
      var measureBuckets = /^(?:buckets|age_buckets)$/.test(measureFunction.value);
      item.querySelectorAll("[data-sc-measure-buckets]").forEach(function (node) { node.hidden = !measureBuckets; });
      item.querySelectorAll("[data-sc-measure-sum]").forEach(function (node) {
        node.hidden = measureFunction.value !== "sum";
      });
    }
    var measureTransform = item.querySelector("[data-sc-measure-transform]");
    if (measureTransform) {
      item.querySelectorAll("[data-sc-measure-transform-window]").forEach(function (node) {
        node.hidden = measureTransform.value !== "moving_average";
      });
      item.querySelectorAll("[data-sc-measure-transform-alpha]").forEach(function (node) {
        node.hidden = measureTransform.value !== "exponential_moving_average";
      });
    }
  }

  function syncMeasureColor(item, source) {
    var control = item && item.querySelector("[data-sc-measure-color-control]");
    if (!control) return;
    var hidden = control.querySelector('input[name="measure_color"]');
    var picker = control.querySelector("[data-sc-measure-color-picker]");
    var automatic = control.querySelector("[data-sc-measure-color-auto]");
    if (!hidden || !picker || !automatic) return;
    if (source === picker) automatic.checked = false;
    picker.disabled = automatic.checked;
    hidden.value = automatic.checked ? "" : picker.value.toLowerCase();
  }

  function addCategoryColor(root) {
    var list = root && root.querySelector("[data-sc-category-colors]");
    var button = list && list.querySelector("[data-sc-category-color-add]");
    if (!list || !button || list.querySelectorAll("[data-sc-category-color-row]").length >= 50) return;
    var row = document.createElement("div");
    row.className = "sc-category-color-row";
    row.setAttribute("data-sc-category-color-row", "");
    [["Group field", "graph_category_field", "text", ""],
      ["Value", "graph_category_value", "text", ""],
      ["Format", "graph_category_format", "text", ""],
      ["Color", "graph_category_color", "color", "#55d6be"]].forEach(function (definition) {
        var label = document.createElement("label");
        label.appendChild(document.createTextNode(definition[0]));
        var input = document.createElement("input");
        input.name = definition[1];
        input.type = definition[2];
        input.value = definition[3];
        label.appendChild(input);
        row.appendChild(label);
      });
    var remove = document.createElement("button");
    remove.type = "button";
    remove.className = "sc-button sc-secondary";
    remove.setAttribute("data-sc-category-color-remove", "");
    remove.textContent = "Remove";
    row.appendChild(remove);
    list.insertBefore(row, button);
  }

  function syncGroupReferences(root, items) {
    var form = root.closest("form");
    var series = form && form.querySelector('select[name="graph_series_group"]');
    var selectedItem = series && items.find(function (item) {
      return (item.dataset.scGroupId || item.dataset.field) === series.value;
    });
    var counts = {};
    items.forEach(function (item) { counts[item.dataset.field] = (counts[item.dataset.field] || 0) + 1; });
    items.forEach(function (item, index) {
      var id = counts[item.dataset.field] > 1 ? "group:" + (index + 1) : item.dataset.field;
      item.dataset.scGroupId = id;
      item.querySelectorAll('[name="pivot_column"], [name="group_exclude_missing"]').forEach(function (input) {
        input.value = id;
      });
    });
    if (series) {
      series.replaceChildren(new Option("One series per measure", ""));
      items.forEach(function (item) {
        var format = item.querySelector('[name="group_format"]');
        var alias = item.querySelector('[name="group_alias"]');
        var label = alias && alias.value || item.dataset.label;
        if (!(alias && alias.value) && counts[item.dataset.field] > 1 && format) {
          label += " (" + format.options[format.selectedIndex].textContent + ")";
        }
        series.add(new Option(label, item.dataset.scGroupId, false, item === selectedItem));
      });
    }
  }

  function refreshColumnPicker(root) {
    var items = setItems(root);
    if (root.dataset.scPickerKind === "group") syncGroupReferences(root, items);
    var available = Array.from(root.querySelectorAll("[data-sc-picker-available-item]"));
    refreshPickerHighlights(items, available);
    var availableList = root.querySelector("[data-sc-picker-available]");
    var availableEmpty = availableList && availableList.querySelector(".sc-picker-empty");
    if (available.length && availableEmpty) availableEmpty.remove();
    if (!available.length && availableList && !availableEmpty) {
      availableEmpty = document.createElement("p");
      availableEmpty.className = "sc-picker-empty";
      availableEmpty.textContent = "Every available field is set.";
      availableList.appendChild(availableEmpty);
    }
    var search = root.querySelector("[data-sc-picker-filter]");
    var query = search ? search.value.trim().toLowerCase() : "";
    var maximum = Number(root.dataset.scPickerMax || available.length + items.length);
    available.forEach(function (choice) {
      choice.disabled = items.length >= maximum;
    });
    refreshGroupedPickerSearch(availableList, query, "[data-sc-picker-available-item]");
    var setCount = root.querySelector("[data-sc-picker-set-count]");
    var availableCount = root.querySelector("[data-sc-picker-available-count]");
    if (setCount) setCount.textContent = items.length;
    if (availableCount) availableCount.textContent = available.length;
    items.forEach(function (item, index) {
      syncPickerConfig(item);
      var up = item.querySelector('[data-sc-picker-action="up"]');
      var down = item.querySelector('[data-sc-picker-action="down"]');
      var remove = item.querySelector('[data-sc-picker-action="remove"]');
      if (up) up.disabled = index === 0;
      if (down) down.disabled = index === items.length - 1;
      if (remove) remove.disabled = items.length === 1;
    });
  }

  function refreshGroupedPickerSearch(container, query, selector) {
    if (!container) return;
    container.querySelectorAll("[data-sc-picker-group]").forEach(function (group) {
      var choices = Array.from(group.querySelectorAll(selector));
      var headingMatches = query && (group.dataset.searchLabel || "").includes(query);
      var matching = 0;
      choices.forEach(function (choice) {
        choice.hidden = !!query && !headingMatches && !(choice.dataset.search || "").includes(query);
        if (!choice.hidden) matching += 1;
      });
      var count = group.querySelector("summary small");
      if (count) count.textContent = choices.length;
      group.hidden = !choices.length || (!!query && !matching);
      if (query) {
        if (group.dataset.scOpenBeforeSearch === undefined) {
          group.dataset.scOpenBeforeSearch = group.open ? "1" : "0";
        }
        if (!group.hidden) group.open = true;
      } else if (group.dataset.scOpenBeforeSearch !== undefined) {
        group.open = group.dataset.scOpenBeforeSearch === "1";
        delete group.dataset.scOpenBeforeSearch;
      }
    });
    container.querySelectorAll(selector).forEach(function (choice) {
      if (choice.closest("[data-sc-picker-group]")) return;
      choice.hidden = !!query && !(choice.dataset.search || "").includes(query);
    });
  }

  var dateShortcuts = [
    ["Days", "today", "Today"],
    ["Days", "yesterday", "Yesterday"],
    ["Days", "tomorrow", "Tomorrow"],
    ["Weeks", "this_week", "This Week"],
    ["Weeks", "last_week", "Last Week"],
    ["Weeks", "next_week", "Next Week"],
    ["Months", "this_month", "This Month"],
    ["Months", "last_month", "Last Month"],
    ["Months", "next_month", "Next Month"],
    ["Months", "mtd", "Month to Date"],
    ["Months", "mtd_all_years", "Month to Date (All Years)"],
    ["Quarters", "this_quarter", "This Quarter"],
    ["Quarters", "last_quarter", "Last Quarter"],
    ["Quarters", "next_quarter", "Next Quarter"],
    ["Quarters", "qtd", "Quarter to Date"],
    ["Quarters", "qtd_all_years", "Quarter to Date (All Years)"],
    ["Years", "this_year", "This Year"],
    ["Years", "last_year", "Last Year"],
    ["Years", "next_year", "Next Year"],
    ["Years", "ytd", "Year to Date"],
    ["Years", "ytd_all_years", "Year to Date (All Years)"],
    ["Relative periods", "last_7_days", "Last 7 Days"],
    ["Relative periods", "last_30_days", "Last 30 Days"],
    ["Relative periods", "last_90_days", "Last 90 Days"],
    ["Relative periods", "next_7_days", "Next 7 Days"],
    ["Relative periods", "next_30_days", "Next 30 Days"]
  ];

  function dateShortcutsFor(node) {
    var builder = node && node.closest("[data-sc-date-shortcuts]");
    if (!builder) return dateShortcuts;
    try {
      var configured = JSON.parse(builder.dataset.scDateShortcuts || "[]");
      return Array.isArray(configured) && configured.length ? configured : dateShortcuts;
    } catch (_error) {
      return dateShortcuts;
    }
  }

  async function searchPivotValues(input) {
    var box = input.closest("[data-sc-pivot-values]");
    var item = box.closest("[data-sc-picker-set-item]");
    var form = input.closest("form");
    var actionUrl = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!actionUrl) return;
    var url = new URL(actionUrl);
    url.pathname = url.pathname.replace(/\/$/, "") + "/column-values";
    var body = new URLSearchParams({field: item.dataset.field, term: input.value,
      csrf_token: form.dataset.scColumnValuesCsrf || ""});
    var clock = new FormData(form).get("as_of");
    var optionData = new FormData(form);
    form.querySelectorAll("[data-sc-query-option]").forEach(function (control) {
      var values = optionData.getAll(control.name);
      if (values.length) body.set(control.name, values[values.length - 1]);
    });
    body.set("q", "1");
    if (clock) body.set("as_of", clock);
    var sequence = (input._scSequence || 0) + 1;
    input._scSequence = sequence;
    try {
      var response = await fetch(url, {method: "POST", body: body, credentials: "same-origin", headers: {Accept: "application/json"}});
      if (!response.ok) throw new Error("Search failed");
      var data = await response.json();
      if (input._scSequence !== sequence || !input.isConnected) return;
      var options = box.querySelector("[data-sc-pivot-options]");
      options.replaceChildren();
      (data.choices || []).forEach(function (choice) {
        var button = document.createElement("button");
        button.type = "button";
        button.textContent = choice.label;
        button.dataset.scPivotAdd = String(choice.value);
        options.appendChild(button);
      });
    } catch (_) {
      box.querySelector("[data-sc-pivot-options]").textContent = "Search unavailable. Try again.";
    }
  }
  document.addEventListener("input", function (event) {
    if (event.target.matches("[data-sc-pivot-search]")) searchPivotValues(event.target);
    if (event.target.matches('[name="pivot_column_top"]')) syncPivotTopOrder(event.target.closest("[data-sc-pivot-values]"));
  });
  document.addEventListener("focusin", function (event) {
    if (event.target.matches("[data-sc-pivot-search]")) searchPivotValues(event.target);
  });
  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-sc-pivot-add], [data-sc-pivot-remove], [data-sc-pivot-move]");
    if (!button) return;
    event.preventDefault();
    var box = button.closest("[data-sc-pivot-values]");
    var list = box.querySelector("[data-sc-pivot-chosen]");
    var row = button.closest("li");
    if (button.hasAttribute("data-sc-pivot-add")) {
      var value = button.dataset.scPivotAdd;
      if (Array.from(list.querySelectorAll("input")).some(function (input) { return input.value === value; }) || list.children.length >= 100) return;
      row = document.createElement("li");
      var hidden = document.createElement("input");
      hidden.type = "hidden"; hidden.name = "pivot_column_value"; hidden.value = value;
      var label = document.createElement("span"); label.textContent = button.textContent;
      row.append(hidden, label);
      [["up", "Move value up"], ["down", "Move value down"], ["remove", "Remove value"]].forEach(function (action) {
        var control = document.createElement("button"); control.type = "button";
        control.textContent = action[1]; control.setAttribute("aria-label", action[1]);
        if (action[0] === "remove") control.setAttribute("data-sc-pivot-remove", "");
        else control.dataset.scPivotMove = action[0];
        row.appendChild(control);
      });
      list.appendChild(row);
    } else if (button.hasAttribute("data-sc-pivot-remove")) row.remove();
    else if (button.dataset.scPivotMove === "up" && row.previousElementSibling) list.insertBefore(row, row.previousElementSibling);
    else if (button.dataset.scPivotMove === "down" && row.nextElementSibling) list.insertBefore(row.nextElementSibling, row);
    box.dispatchEvent(new Event("change", {bubbles: true}));
  });

  // Source: filters.js
  function temporalFilterType(type) {
    return /(?:date|time)/i.test(type || "");
  }

  function temporalFilterInputType(type, values) {
    if (String(type || "").toLowerCase() === "date") return "date";
    var populated = (values || []).filter(function (value) {
      return String(value || "").length;
    });
    if (populated.length && populated.every(function (value) {
      return /^\d{4}-\d{2}-\d{2}$/.test(String(value));
    })) return "date";
    return "datetime-local";
  }

  function numericFilterType(type) {
    return /^(?:integer|decimal|number|numeric|float|double|real)$/i.test(type || "");
  }

  function booleanFilterType(type) {
    return /^(?:bool|boolean)$/i.test(type || "");
  }

  function filterOperatorsForType(type, choices) {
    if (choices) {
      // Choices pick the value; the field's type still decides which
      // operators the server accepts (a boolean takes no "one of").
      var allowed = filterOperatorsForType(type, false).map(function (entry) { return entry[0]; });
      return [
        ["eq", "equals"], ["ne", "does not equal"],
        ["in", "one of"], ["not_in", "not one of"],
        ["is_null", "is empty"], ["not_null", "is not empty"]
      ].filter(function (entry) { return allowed.indexOf(entry[0]) !== -1; });
    }
    if (booleanFilterType(type)) {
      return [["eq", "is"], ["is_null", "is empty"], ["not_null", "is not empty"]];
    }
    if (temporalFilterType(type)) {
      return [
        ["eq", "on"], ["ne", "not on"], ["gt", "after"],
        ["gte", "on or after"], ["lt", "before"], ["lte", "on or before"],
        ["between", "between"], ["date_shortcut", "quick select"],
        ["is_null", "is empty"], ["not_null", "is not empty"]
      ];
    }
    if (numericFilterType(type)) {
      return [
        ["eq", "equals"], ["ne", "does not equal"], ["gte", "at least"],
        ["gt", "greater than"], ["lte", "at most"], ["lt", "less than"],
        ["between", "between"], ["in", "one of"],
        ["is_null", "is empty"], ["not_null", "is not empty"]
      ];
    }
    var textOperators = /^(?:string|text)$/.test(type || "") ? [
      ["text_contains_ci", "contains (ignore case)"],
      ["starts_with_ci", "starts with (ignore case)"],
      ["ends_with_ci", "ends with (ignore case)"],
      ["text_contains", "contains (match case)"],
      ["starts_with", "starts with (match case)"],
      ["ends_with", "ends with (match case)"]
    ] : [];
    return [
      ["eq", "equals"], ["ne", "does not equal"], ["in", "one of"],
      ["not_in", "not one of"]
    ].concat(textOperators, [
      ["is_null", "is empty"], ["not_null", "is not empty"]
    ]);
  }

  function hiddenFilterValue(name, value) {
    var input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value || "";
    return input;
  }

  function labeledFilterControl(text, control, wide) {
    var label = document.createElement("label");
    if (wide) label.className = "sc-filter-value-wide";
    label.appendChild(document.createTextNode(text));
    label.appendChild(control);
    return label;
  }

  function filterInput(type, name, value, label, placeholder) {
    var input = document.createElement("input");
    input.type = type;
    input.name = name;
    input.value = value || "";
    input.setAttribute("aria-label", label);
    if (placeholder) input.placeholder = placeholder;
    if (type === "number") input.step = "any";
    return input;
  }

  function filterChoices(item) {
    try {
      var choices = JSON.parse(item.dataset.scFilterChoices || "[]");
      return Array.isArray(choices) ? choices : [];
    } catch (_error) {
      return [];
    }
  }

  function filterLookup(item) {
    try {
      var spec = JSON.parse(item.dataset.scFilterLookup || "null");
      return spec && typeof spec === "object" && spec.lookup_url ? spec : null;
    } catch (_error) {
      return null;
    }
  }

  function lookupFilterControls(item, operator, previousValue, values, lookup) {
    var label = item.dataset.label || "field";
    var field = item.dataset.field || "field";
    var multiple = operator === "in" || operator === "not_in";
    var wrapper = document.createElement("div");
    wrapper.className = "sc-action-lookup sc-filter-lookup";
    wrapper.dataset.scActionLookup = "";
    wrapper.dataset.scFilterLookupControl = "";
    if (multiple) wrapper.dataset.scLookupMulti = "1";

    var selected = hiddenFilterValue("filter_value", previousValue || "");
    selected.dataset.scLookupValue = "";

    var resultsId = "sc-filter-lookup-" + field.replace(/[^A-Za-z0-9_-]/g, "-") + "-" + Math.random().toString(36).slice(2, 8);
    var query = document.createElement("input");
    query.type = "search";
    query.autocomplete = "off";
    query.spellcheck = false;
    query.className = "sc-action-lookup-query";
    query.dataset.scLookupQuery = "";
    query.dataset.scLookupUrl = lookup.lookup_url || "";
    query.dataset.scLookupMinimumLength = String(lookup.minimum_query_length || 1);
    query.dataset.scLookupDirectEntry = "1";
    query.dataset.scLookupValueType = lookup.value_type || "string";
    query.dataset.scLookupSelectedValue = previousValue || "";
    query.value = previousValue || "";
    query.placeholder = multiple
      ? "Search to add " + label.toLowerCase() + " values"
      : "Search and choose " + label.toLowerCase();
    query.setAttribute("role", "combobox");
    query.setAttribute("aria-autocomplete", "list");
    query.setAttribute("aria-expanded", "false");
    query.setAttribute("aria-controls", resultsId);
    query.setAttribute("aria-label", "Search " + label);

    var results = document.createElement("div");
    results.className = "sc-action-lookup-results";
    results.dataset.scLookupResults = "";
    results.id = resultsId;
    results.setAttribute("role", "listbox");
    results.hidden = true;

    var hint = document.createElement("small");
    hint.className = "sc-action-lookup-hint";
    hint.textContent = multiple
      ? "Search and pick results (comma-separated IDs)."
      : "Search and choose a result, or enter a known ID.";
    wrapper.append(selected, query, results, hint);
    values.appendChild(labeledFilterControl(multiple ? "Values" : "Value", wrapper, true));
    values.appendChild(hiddenFilterValue("filter_value_end", ""));
  }

  function enhanceFilterChoices(root) {
    root.querySelectorAll("[data-sc-filter-choice-select]").forEach(function (select) {
      var input = select.parentElement.querySelector("[data-sc-filter-choice-value]");
      if (!input) return;
      input.hidden = true;
      select.hidden = false;
    });
  }

  function choiceFilterControls(item, operator, previousValue, values) {
    var label = item.dataset.label || "field";
    var multiple = operator === "in" || operator === "not_in";
    var selected = String(previousValue || "").split(",").map(function (id) {
      return id.trim();
    }).filter(Boolean);
    if (!multiple) selected = selected.slice(0, 1);
    var known = new Set();
    var valueInput = filterInput("text", "filter_value", multiple ? previousValue : (selected[0] || ""),
      "Option IDs for " + label);
    valueInput.dataset.scFilterChoiceValue = "";
    var select = document.createElement("select");
    select.dataset.scFilterChoiceSelect = "";
    select.setAttribute("aria-label", "Choices for " + label);
    select.multiple = multiple;
    if (multiple) select.size = Math.min(8, Math.max(3, filterChoices(item).length));
    if (!multiple) select.add(new Option("Choose a value", ""));
    filterChoices(item).forEach(function (choice) {
      var id = String(choice.value);
      known.add(id);
      var option = new Option(choice.label, id);
      option.selected = selected.includes(id);
      select.add(option);
    });
    selected.forEach(function (id) {
      if (!known.has(id)) select.add(new Option("Unavailable option", id, true, true));
    });
    var control = labeledFilterControl(multiple ? "Values" : "Value", valueInput, true);
    control.appendChild(select);
    if (multiple) {
      var hint = document.createElement("small");
      hint.className = "sc-filter-choice-hint";
      hint.textContent = "Use Ctrl or Command to select multiple options.";
      control.appendChild(hint);
    }
    values.appendChild(control);
    values.appendChild(hiddenFilterValue("filter_value_end", ""));
    enhanceFilterChoices(values);
  }

  function rebuildFilterValues(item, previousValue, previousEnd) {
    var existing = item.querySelector("[data-sc-filter-values]");
    if (existing) existing.remove();
    var editor = item.querySelector(".sc-filter-editor");
    var operator = item.querySelector('[name="filter_op"]').value;
    var type = item.dataset.type || "string";
    var label = item.dataset.label;
    var values = document.createElement("div");
    values.className = "sc-filter-values";
    values.setAttribute("data-sc-filter-values", "");
    values.appendChild(hiddenFilterValue("filter_values_json", ""));

    if (/_null$/.test(operator)) {
      values.appendChild(hiddenFilterValue("filter_value", ""));
      values.appendChild(hiddenFilterValue("filter_value_end", ""));
      var noValue = document.createElement("p");
      noValue.className = "sc-filter-value-note";
      noValue.textContent = "No value needed.";
      values.appendChild(noValue);
    } else if (operator === "date_shortcut") {
      var shortcut = document.createElement("select");
      shortcut.name = "filter_value";
      shortcut.setAttribute("aria-label", "Period for " + label);
      var availableShortcuts = dateShortcutsFor(item);
      var selectedShortcut = availableShortcuts.some(function (entry) {
        return entry[1] === previousValue;
      }) ? previousValue : "today";
      var groups = {};
      availableShortcuts.forEach(function (entry) {
        if (!groups[entry[0]]) {
          groups[entry[0]] = document.createElement("optgroup");
          groups[entry[0]].label = entry[0];
          shortcut.appendChild(groups[entry[0]]);
        }
        var option = document.createElement("option");
        option.value = entry[1];
        option.textContent = entry[2];
        option.selected = entry[1] === selectedShortcut;
        groups[entry[0]].appendChild(option);
      });
      values.appendChild(labeledFilterControl("Period", shortcut, true));
      values.appendChild(hiddenFilterValue("filter_value_end", ""));
    } else if (operator === "between") {
      var rangeType = temporalFilterType(type) ?
        temporalFilterInputType(type, [previousValue, previousEnd]) :
        (numericFilterType(type) ? "number" : "text");
      values.appendChild(labeledFilterControl("Start",
        filterInput(rangeType, "filter_value", previousValue, "Start value for " + label, "Start")));
      values.appendChild(labeledFilterControl("End",
        filterInput(rangeType, "filter_value_end", previousEnd, "End value for " + label, "End")));
    } else if (filterChoices(item).length && /^(?:eq|ne|in|not_in)$/.test(operator)) {
      choiceFilterControls(item, operator, previousValue, values);
    } else if (filterLookup(item) && /^(?:eq|ne|in|not_in)$/.test(operator)) {
      lookupFilterControls(item, operator, previousValue, values, filterLookup(item));
    } else if (booleanFilterType(type)) {
      var booleanValue = document.createElement("select");
      booleanValue.name = "filter_value";
      booleanValue.setAttribute("aria-label", "Value for " + label);
      [["", "Choose true or false"], ["true", "True"], ["false", "False"]].forEach(function (entry) {
        var option = document.createElement("option");
        option.value = entry[0];
        option.textContent = entry[1];
        option.selected = entry[0] === String(previousValue).toLowerCase();
        booleanValue.appendChild(option);
      });
      values.appendChild(labeledFilterControl("Value", booleanValue, true));
      values.appendChild(hiddenFilterValue("filter_value_end", ""));
    } else {
      var inputType = operator === "in" ? "text" : temporalFilterType(type) ?
        temporalFilterInputType(type, [previousValue]) :
        numericFilterType(type) ? "number" : "text";
      var placeholder = operator === "in" ? "Comma-separated values" :
        temporalFilterType(type) ? "Choose a date" : "Enter a value";
      values.appendChild(labeledFilterControl("Value",
        filterInput(inputType, "filter_value", previousValue, "Value for " + label, placeholder), true));
      values.appendChild(hiddenFilterValue("filter_value_end", ""));
    }
    editor.appendChild(values);
  }

  function createFilterSetItem(choice) {
    var field = choice.dataset.field;
    var label = choice.dataset.label;
    var type = choice.dataset.type;
    var item = document.createElement("article");
    item.className = "sc-filter-set-item is-draft";
    item.setAttribute("data-sc-filter-set-item", "");
    item.dataset.field = field;
    item.dataset.label = label;
    item.dataset.type = type;
    if (choice.dataset.scFilterChoices) item.dataset.scFilterChoices = choice.dataset.scFilterChoices;
    if (choice.dataset.scFilterLookup) item.dataset.scFilterLookup = choice.dataset.scFilterLookup;
    if (choice.dataset.description) item.dataset.description = choice.dataset.description;
    var fieldInput = document.createElement("input");
    fieldInput.type = "hidden";
    fieldInput.name = "filter_field";
    fieldInput.value = field;
    item.appendChild(fieldInput);
    item.appendChild(hiddenFilterValue("filter_group", "0"));
    item.appendChild(hiddenFilterValue("filter_clause", ""));
    var heading = document.createElement("div");
    heading.className = "sc-filter-set-heading";
    appendLabel(heading, label, type, field, undefined, choice.dataset.description);
    var remove = document.createElement("button");
    remove.type = "button";
    remove.dataset.scFilterAction = "remove";
    remove.setAttribute("aria-label", "Remove " + label + " filter");
    remove.title = "Remove filter";
    remove.textContent = "×";
    heading.appendChild(remove);
    item.appendChild(heading);
    var editor = document.createElement("div");
    editor.className = "sc-filter-editor";
    var operatorLabel = document.createElement("label");
    operatorLabel.appendChild(document.createTextNode("Operator"));
    var operator = document.createElement("select");
    operator.name = "filter_op";
    operator.setAttribute("aria-label", "Operator for " + label);
    filterOperatorsForType(type, !!choice.dataset.scFilterChoices).forEach(function (entry) {
      var option = document.createElement("option");
      option.value = entry[0];
      option.textContent = entry[1];
      operator.appendChild(option);
    });
    operatorLabel.appendChild(operator);
    editor.appendChild(operatorLabel);
    item.appendChild(editor);
    if (choice.dataset.scFilterChoices && operator.querySelector('option[value="in"]')) operator.value = "in";
    rebuildFilterValues(item, "", "");
    var promote = document.createElement("label");
    promote.className = "sc-filter-promote";
    var promoteInput = document.createElement("input");
    promoteInput.type = "checkbox";
    promoteInput.name = "filter_promote_index";
    promoteInput.value = "";
    promote.appendChild(promoteInput);
    promote.appendChild(document.createTextNode(" Promote to View Controller"));
    editor.appendChild(promote);
    var note = document.createElement("p");
    note.className = "sc-filter-draft-note";
    note.textContent = "Enter a value to apply this filter.";
    item.appendChild(note);
    return item;
  }

  function updateFilterDraft(item) {
    if (!item) return;
    var operator = item.querySelector('[name="filter_op"]');
    var value = item.querySelector('[name="filter_value"]');
    if (!operator || !value) return;
    var nullOperator = /_null$/.test(operator.value);
    var end = item.querySelector('[name="filter_value_end"]');
    var exactValues = item.querySelector('[name="filter_values_json"]');
    var hasExactValues = /^(?:in|not_in)$/.test(operator.value)
      && exactValues && exactValues.value.length > 0;
    var draft = !nullOperator && ((!hasExactValues && value.value.length === 0) ||
      (operator.value === "between" && (!end || end.value.length === 0)));
    item.classList.toggle("is-draft", draft);
    var note = item.querySelector(".sc-filter-draft-note");
    if (draft && !note) {
      note = document.createElement("p");
      note.className = "sc-filter-draft-note";
      note.textContent = operator.value === "between" ?
        "Enter both values to apply this filter." : "Enter a value to apply this filter.";
      item.appendChild(note);
    } else if (!draft && note) {
      note.remove();
    }
    var clause = item.closest("[data-sc-filter-clause]");
    if (clause) {
      var clauseDraft = Array.from(clause.querySelectorAll("[data-sc-filter-condition]")).some(function (condition) {
        return condition.classList.contains("is-draft");
      });
      clause.classList.toggle("is-draft", clauseDraft);
      var clauseNote = clause.querySelector("[data-sc-filter-clause-note]");
      if (clauseDraft && !clauseNote) {
        clauseNote = document.createElement("p");
        clauseNote.className = "sc-filter-draft-note";
        clauseNote.dataset.scFilterClauseNote = "";
        clauseNote.textContent = "Complete all conditions to apply this alternative.";
        clause.appendChild(clauseNote);
      } else if (!clauseDraft && clauseNote) {
        clauseNote.remove();
      }
    }
  }

  function refreshFilterPicker(root) {
    var items = Array.from(root.querySelectorAll("[data-sc-filter-set-item]"));
    var available = Array.from(root.querySelectorAll("[data-sc-filter-available-item]"));
    refreshPickerHighlights(items, available);
    var availableList = root.querySelector("[data-sc-filter-available]");
    var availableEmpty = availableList && availableList.querySelector(".sc-picker-empty");
    if (available.length && availableEmpty) availableEmpty.remove();
    if (!available.length && availableList && !availableEmpty) {
      availableEmpty = document.createElement("p");
      availableEmpty.className = "sc-picker-empty";
      availableEmpty.textContent = "Every available filter is set.";
      availableList.appendChild(availableEmpty);
    }
    var search = root.querySelector("[data-sc-filter-search]");
    var query = search ? search.value.trim().toLowerCase() : "";
    var maximum = Number(root.dataset.scFilterMax || 20);
    var setCount = root.querySelector("[data-sc-filter-set-count]");
    var availableCount = root.querySelector("[data-sc-filter-available-count]");
    if (setCount) setCount.textContent = items.length;
    if (availableCount) availableCount.textContent = available.length;
    available.forEach(function (choice) {
      choice.disabled = items.length >= maximum;
    });
    refreshGroupedPickerSearch(availableList, query, "[data-sc-filter-available-item]");
    var builder = root.closest("[data-sc-builder]");
    refreshFilterPromoteIndices(builder);
    refreshFilterBadge(builder, items.length);
  }

  // A filter's position, counting from 1, is both its promote index and the
  // instance the server renders on its promoted card. A results-only render
  // replaces the cards but keeps this builder, so its items take the same
  // instance here, including items added in the browser, which have none.
  function refreshFilterPromoteIndices(builder) {
    if (!builder) return;
    builder.querySelectorAll('[name="filter_field"]').forEach(function (field, index) {
      var item = field.closest("[data-sc-filter-set-item]");
      if (!item) return;
      item.dataset.filterInstance = String(index + 1);
      var promote = item.querySelector('[name="filter_promote_index"]');
      if (promote) promote.value = String(index + 1);
    });
  }

  function queryLibrarySegmentIds(builder) {
    var ids = new Set();
    if (!builder) return ids;
    var view = builder.querySelector('[name="query_library_view"]');
    var option = view && view.selectedOptions && view.selectedOptions[0];
    if (option && option.dataset.scViewSegments) {
      try {
        JSON.parse(option.dataset.scViewSegments).forEach(function (id) { ids.add(String(id)); });
      } catch (_error) {
        // Invalid presentation metadata cannot affect the submitted governed state.
      }
    }
    builder.querySelectorAll('[name="query_library_segment"]:checked').forEach(function (input) {
      ids.add(input.value);
    });
    builder.querySelectorAll('[data-sc-query-library-group-choice]:checked').forEach(function (input) {
      if (input.value) ids.add(input.value);
    });
    return ids;
  }

  function refreshFilterBadge(builder, visualCount) {
    if (!builder) return;
    if (visualCount === undefined) {
      visualCount = builder.querySelectorAll("[data-sc-filter-set-item]").length;
    }
    visualCount += builder.querySelectorAll("[data-sc-filter-clause]").length;
    var badge = builder.querySelector("[data-sc-filter-badge]");
    if (badge) badge.textContent = visualCount + queryLibrarySegmentIds(builder).size;
  }

  function syncPromotedFilterInput(control) {
    var field = control && control.dataset.filterField;
    var kind = control && control.dataset.scPromotedFilterInput;
    if (!field || !kind) return;
    var builder = promotedFilterBuilder(control);
    var clauseId = control.dataset.filterClause;
    var filterInstance = control.dataset.filterInstance;
    var filterItem;
    if (clauseId) {
      var clause = builder && Array.from(builder.querySelectorAll("[data-sc-filter-clause]")).find(function (item) {
        return item.dataset.scFilterClause === clauseId;
      });
      filterItem = clause && Array.from(clause.querySelectorAll("[data-sc-filter-condition]")).find(function (item) {
        return item.dataset.field === field;
      });
    } else {
      filterItem = builder && Array.from(builder.querySelectorAll("[data-sc-filter-set-item]")).find(function (item) {
        return item.dataset.field === field &&
          (!filterInstance || item.dataset.filterInstance === filterInstance);
      });
    }
    if (!filterItem) return;
    var target = filterItem.querySelector('[name="filter_' + kind + '"]');
    if (target) {
      target.value = control.multiple
        ? Array.from(control.selectedOptions).map(function (option) { return option.value; }).join(",")
        : control.value;
      if (kind === "op") {
        target.dispatchEvent(new Event("change", { bubbles: true }));
        refreshPromotedFilterValues(control, filterItem);
      }
    }
    updateFilterDraft(filterItem);
  }

  function refreshPromotedFilterValues(control, filterItem) {
    var card = control && control.closest("[data-sc-promoted-filter-condition], [data-sc-promoted-filter]");
    var source = filterItem && filterItem.querySelector("[data-sc-filter-values]");
    var current = card && card.querySelector("[data-sc-promoted-filter-values]");
    if (!card || !source || !current) return;
    var replacement = document.createElement("div");
    replacement.setAttribute("data-sc-promoted-filter-values", "");
    replacement.appendChild(source.cloneNode(true));
    replacement.querySelectorAll("input, select, textarea").forEach(function (input) {
      var name = input.getAttribute("name");
      if (input.type === "hidden") {
        input.remove();
        return;
      }
      if (name === "filter_value" || name === "filter_value_end" || name === "filter_values_json") {
        input.removeAttribute("name");
        input.dataset.scPromotedFilterInput = name.replace(/^filter_/, "");
        input.dataset.filterField = control.dataset.filterField;
        if (control.dataset.filterInstance) {
          input.dataset.filterInstance = control.dataset.filterInstance;
        }
        if (control.dataset.filterClause) input.dataset.filterClause = control.dataset.filterClause;
      }
    });
    current.replaceWith(replacement);
  }

  function promotedFilterBuilder(control) {
    var root = control && control.closest("[data-sc-promoted-filters]");
    var submit = root && root.querySelector("button[form]");
    return submit ? document.getElementById(submit.getAttribute("form")) : null;
  }

  function removeFilterClause(builder, clauseId) {
    if (!builder || !clauseId) return;
    var clause = Array.from(builder.querySelectorAll("[data-sc-filter-clause]")).find(function (item) {
      return item.dataset.scFilterClause === clauseId;
    });
    var clauses = clause && clause.closest("[data-sc-filter-clauses]");
    if (!clause || !clauses) return;
    clause.remove();
    var remaining = clauses.querySelectorAll("[data-sc-filter-clause]").length;
    var count = clauses.querySelector("[data-sc-filter-clause-count]");
    if (count) count.textContent = remaining;
    if (!remaining) clauses.remove();
    var workspace = builder.closest("[data-sc-workspace]");
    var promoted = workspace && workspace.querySelector("[data-sc-promoted-filters]");
    var promotedClause = promoted && Array.from(promoted.querySelectorAll("[data-sc-promoted-filter-clause]")).find(function (item) {
      return item.dataset.scPromotedFilterClause === clauseId;
    });
    if (promotedClause) promotedClause.remove();
    if (promoted && !promoted.querySelector("[data-sc-promoted-filter]")) promoted.remove();
    refreshFilterBadge(builder);
    refreshFilterPromoteIndices(builder);
    markBuilderDirty(builder);
  }

  document.addEventListener("submit", function (event) {
    refreshFilterPromoteIndices(event.target.closest("[data-sc-builder]"));
  }, true);

  document.addEventListener("input", function (event) {
    if (event.target.matches("[data-sc-promoted-filter-input]")) {
      syncPromotedFilterInput(event.target);
      markBuilderDirty(promotedFilterBuilder(event.target));
      return;
    }
    if (event.target.matches("[data-sc-picker-filter]")) {
      var pickerRoot = event.target.closest("[data-sc-picker-root]");
      if (!pickerRoot) return;
      refreshColumnPicker(pickerRoot);
      return;
    } else if (event.target.matches("[data-sc-filter-search]")) {
      var filterRoot = event.target.closest("[data-sc-filter-root]");
      if (!filterRoot) return;
      refreshFilterPicker(filterRoot);
      return;
    }
    if (event.target.matches('[name="filter_value"], [name="filter_value_end"], [name="filter_values_json"]')) {
      updateFilterDraft(event.target.closest("[data-sc-filter-set-item], [data-sc-filter-condition]"));
    }
    markBuilderDirty(event.target);
  });

  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-sc-filter-choice-select]")) {
      var choiceSelect = event.target;
      var choiceInput = choiceSelect.parentElement.querySelector("[data-sc-filter-choice-value]");
      if (choiceInput) {
        choiceInput.value = Array.from(choiceSelect.selectedOptions).map(function (option) {
          return option.value;
        }).filter(Boolean).join(",");
        choiceInput.dispatchEvent(new Event("change", {bubbles: true}));
      }
      return;
    }
    if (event.target.matches("[data-sc-promoted-filter-input]")) {
      syncPromotedFilterInput(event.target);
      markBuilderDirty(promotedFilterBuilder(event.target));
      return;
    }
    var builder = event.target.closest("[data-sc-builder]");
    if (!builder) return;
    if (event.target.matches("[data-sc-rows-of]")) {
      // The column, group, and measure pickers depend on the row grain.
      if (typeof builder.requestSubmit === "function") builder.requestSubmit();
      return;
    }
    if (event.target.matches('input[name="view"]')) {
      stageResultView(builder, event.target.value);
    } else if (event.target.matches('[name="filter_op"]')) {
      var filterItem = event.target.closest("[data-sc-filter-set-item], [data-sc-filter-condition]");
      var currentValue = filterItem.querySelector('[name="filter_value"]');
      var currentEnd = filterItem.querySelector('[name="filter_value_end"]');
      rebuildFilterValues(
        filterItem,
        currentValue ? currentValue.value : "",
        currentEnd ? currentEnd.value : ""
      );
      updateFilterDraft(filterItem);
    } else if (event.target.matches('[name="filter_value"], [name="filter_value_end"], [name="filter_values_json"]')) {
      updateFilterDraft(event.target.closest("[data-sc-filter-set-item], [data-sc-filter-condition]"));
    } else if (event.target.matches('[name="query_library_view"], [name="query_library_segment"], [data-sc-query-library-group-choice]')) {
      refreshFilterBadge(builder);
    } else if (event.target.matches("[data-sc-group-format], [data-sc-measure-function], [data-sc-measure-transform]")) {
      syncPickerConfig(event.target.closest("[data-sc-picker-set-item]"));
    } else if (event.target.matches("[data-sc-group-exclude-missing] input")) {
      // The filter a group adds goes when its box is cleared; a newly ticked
      // one is listed once the query is applied.
      if (!event.target.checked) {
        builder.querySelectorAll("[data-sc-group-filter]").forEach(function (node) {
          if (node.dataset.scGroupFilter === event.target.value) node.remove();
        });
      }
    } else if (event.target.matches('[name="graph_series_group"]')) {
      var seriesBuilder = event.target.closest("form[data-sc-builder]");
      if (seriesBuilder) syncPivotTotals(seriesBuilder, "graph");
    } else if (event.target.matches("[data-sc-grid-column-choice]")) {
      // At most one group is the grid's columns.
      if (event.target.checked) {
        builder.querySelectorAll("[data-sc-grid-column-choice]").forEach(function (box) {
          if (box !== event.target) box.checked = false;
        });
      }
      var chosenView = builder.querySelector('input[name="view"]:checked');
      syncPivotTotals(builder, chosenView ? chosenView.value : "");
    } else if (event.target.matches("[data-sc-measure-color-auto], [data-sc-measure-color-picker]")) {
      syncMeasureColor(event.target.closest("[data-sc-picker-set-item]"), event.target);
    }
    markBuilderDirty(builder);
  });

  document.addEventListener("click", function (event) {
    var addCategoryColorButton = event.target.closest("[data-sc-category-color-add]");
    if (addCategoryColorButton) {
      var categoryBuilder = addCategoryColorButton.closest("[data-sc-builder]");
      addCategoryColor(categoryBuilder);
      markBuilderDirty(categoryBuilder);
      return;
    }
    var removeCategoryColorButton = event.target.closest("[data-sc-category-color-remove]");
    if (removeCategoryColorButton) {
      var categoryRoot = removeCategoryColorButton.closest("[data-sc-builder]");
      removeCategoryColorButton.closest("[data-sc-category-color-row]").remove();
      markBuilderDirty(categoryRoot);
      return;
    }
    var control = event.target.closest("[data-sc-picker-action]");
    if (!control || control.disabled) return;
    var root = control.closest("[data-sc-picker-root]");
    var set = root && root.querySelector("[data-sc-picker-set]");
    if (!root || !set) return;
    var action = control.dataset.scPickerAction;

    if (action === "add") {
      var empty = set.querySelector(".sc-picker-empty");
      if (empty) empty.remove();
      set.appendChild(createColumnSetItem(control, root));
      if (!control.hasAttribute("data-sc-picker-repeatable")) control.remove();
      refreshColumnPicker(root);
      markBuilderDirty(root);
      return;
    }

    var item = control.closest("[data-sc-picker-set-item]");
    if (!item) return;
    var items = setItems(root);
    var index = items.indexOf(item);
    if (action === "remove") {
      var available = root.querySelector("[data-sc-picker-available]");
      var availableEmpty = available && available.querySelector(".sc-picker-empty");
      if (availableEmpty) availableEmpty.remove();
      if (available && !item.hasAttribute("data-sc-picker-repeatable")) {
        var group = Array.from(available.querySelectorAll("[data-sc-picker-group]")).find(function (entry) {
          return entry.dataset.scPickerGroupKey === (item.dataset.scPickerGroupKey || "");
        });
        var destination = group && group.querySelector("[data-sc-picker-group-items]") || available;
        destination.appendChild(createAvailableChoice(
          "column", item.dataset.field, item.dataset.label, item.dataset.type, {
            defaultFunction: item.dataset.defaultFunction,
            measureField: item.dataset.measureField,
            groupKey: item.dataset.scPickerGroupKey,
            description: item.dataset.description
          }
        ));
      }
      item.remove();
    } else if (action === "up" && index > 0) {
      set.insertBefore(item, items[index - 1]);
    } else if (action === "down" && index >= 0 && index < items.length - 1) {
      set.insertBefore(items[index + 1], item);
    } else {
      return;
    }
    refreshColumnPicker(root);
    markBuilderDirty(root);
  });

  document.addEventListener("click", function (event) {
    var clauseRemove = event.target.closest("[data-sc-filter-clause-remove], [data-sc-promoted-clause-remove]");
    if (clauseRemove) {
      var clause = clauseRemove.closest("[data-sc-filter-clause]");
      var builder = clause ? clause.closest("[data-sc-builder]") : promotedFilterBuilder(clauseRemove);
      var clauseId = clause ? clause.dataset.scFilterClause : clauseRemove.dataset.filterClause;
      removeFilterClause(builder, clauseId);
      return;
    }
    var control = event.target.closest("[data-sc-filter-action]");
    if (!control || control.disabled) return;
    var root = control.closest("[data-sc-filter-root]");
    var set = root && root.querySelector("[data-sc-filter-set]");
    if (!root || !set) return;

    if (control.dataset.scFilterAction === "add") {
      var empty = set.querySelector(".sc-picker-empty");
      if (empty) empty.remove();
      set.appendChild(createFilterSetItem(control));
      refreshFilterPicker(root);
      markBuilderDirty(root);
      return;
    }

    if (control.dataset.scFilterAction === "remove") {
      var item = control.closest("[data-sc-filter-set-item]");
      if (!item) return;
      item.remove();
      refreshFilterPicker(root);
      markBuilderDirty(root);
    }
  });

  document.addEventListener("dragstart", function (event) {
    var item = event.target.closest("[data-sc-picker-set-item]");
    if (!item) return;
    item.classList.add("is-dragging");
    activeDraggedItem = item;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", item.dataset.field);
  });

  document.addEventListener("dragover", function (event) {
    if (!event.target.closest("[data-sc-picker-set-item]")) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  });

  document.addEventListener("drop", function (event) {
    var target = event.target.closest("[data-sc-picker-set-item]");
    if (!target) return;
    event.preventDefault();
    var root = target.closest("[data-sc-picker-root]");
    var set = root && root.querySelector("[data-sc-picker-set]");
    if (!root || !set) return;
    var dragged = activeDraggedItem;
    if (!dragged || dragged === target) return;
    var bounds = target.getBoundingClientRect();
    if (event.clientY > bounds.top + bounds.height / 2) {
      target.after(dragged);
    } else {
      set.insertBefore(dragged, target);
    }
    dragged.classList.remove("is-dragging");
    refreshColumnPicker(root);
    markBuilderDirty(root);
  });

  document.addEventListener("dragend", function (event) {
    var item = event.target.closest("[data-sc-picker-set-item]");
    if (item) item.classList.remove("is-dragging");
    activeDraggedItem = null;
  });

  document.addEventListener("DOMContentLoaded", function () { enhanceFilterChoices(document); });
  if (document.readyState !== "loading") enhanceFilterChoices(document);
  document.addEventListener("htmx:afterSwap", function (event) {
    enhanceFilterChoices(event.detail && event.detail.target || document);
  });

  // Source: actions.js
  function bulkActionResults(root) {
    return root && root.closest(".sc-results");
  }

  function actionIdFor(root) {
    return root && root.dataset.scActionId || "";
  }

  function actionMode(root) {
    return root && root.dataset.scActionMode || "rows";
  }

  function actionMaxRows(root) {
    var value = Number(root && root.dataset.scActionMaxRows);
    return Number.isInteger(value) && value > 0 ? value : Infinity;
  }

  function actionControls(results, selector, actionId) {
    if (!results || !actionId) return [];
    return Array.from(results.querySelectorAll(selector)).filter(function (input) {
      return input.dataset.scActionId === actionId;
    });
  }

  function actionRoot(results, actionId) {
    if (!results) return null;
    return Array.from(results.querySelectorAll("[data-sc-bulk-action]")).find(function (root) {
      return actionIdFor(root) === actionId;
    });
  }

  var groupedActionStates = Object.create(null);

  function groupedActionState(root) {
    var key = root.dataset.scActionStateKey || actionIdFor(root);
    if (!groupedActionStates[key]) {
      groupedActionStates[key] = {
        groupCount: 0,
        assignments: Object.create(null),
        inputs: Object.create(null),
        lookupLabels: Object.create(null)
      };
    }
    if (!groupedActionStates[key].lookupLabels) {
      groupedActionStates[key].lookupLabels = Object.create(null);
    }
    return groupedActionStates[key];
  }

  function groupedActionMarkers(root) {
    if (root._scActionMarkers) return root._scActionMarkers;
    try {
      root._scActionMarkers = JSON.parse(root.dataset.scActionMarkers || "[]");
    } catch (_error) {
      root._scActionMarkers = [];
    }
    return root._scActionMarkers;
  }

  function groupedActionInputSpecs(root) {
    if (root._scGroupInputs) return root._scGroupInputs;
    try {
      root._scGroupInputs = JSON.parse(root.dataset.scGroupInputs || "[]");
    } catch (_error) {
      root._scGroupInputs = [];
    }
    return root._scGroupInputs;
  }

  function groupedActionRows(root) {
    var results = bulkActionResults(root);
    return actionControls(results, "[data-sc-group-markers]", actionIdFor(root));
  }

  function groupedRowDetails(cell) {
    try {
      var details = JSON.parse(cell.dataset.scRowDetails || "[]");
      return Array.isArray(details) ? details.filter(function (detail) {
        return detail && typeof detail === "object";
      }) : [];
    } catch (_error) {
      return [];
    }
  }

  function selectedGroupedRows(root) {
    var state = groupedActionState(root);
    return groupedActionRows(root).reduce(function (rows, cell) {
      var rowId = cell.dataset.scRowId;
      if (rowId && Object.prototype.hasOwnProperty.call(state.assignments, rowId)) {
        rows.push({
          id: rowId,
          index: state.assignments[rowId],
          details: groupedRowDetails(cell)
        });
      }
      return rows;
    }, []);
  }

  function activeActionGroups(root) {
    var state = groupedActionState(root);
    var markers = groupedActionMarkers(root);
    var byIndex = Object.create(null);
    selectedGroupedRows(root).forEach(function (row) {
      if (!byIndex[row.index]) {
        byIndex[row.index] = {
          index: row.index,
          marker: markers[row.index],
          selected_ids: [],
          orders: [],
          inputs: state.inputs[row.index] || Object.create(null)
        };
      }
      byIndex[row.index].selected_ids.push(row.id);
      byIndex[row.index].orders.push(row);
    });
    return Object.keys(byIndex).map(Number).sort(function (left, right) {
      return left - right;
    }).map(function (index) {
      return byIndex[index];
    });
  }

  function markerSvgPart(svg, name, attributes) {
    var part = document.createElementNS("http://www.w3.org/2000/svg", name);
    Object.keys(attributes).forEach(function (attribute) {
      part.setAttribute(attribute, attributes[attribute]);
    });
    svg.appendChild(part);
    return part;
  }

  function markerGlyph(marker, filled) {
    var glyph = document.createElement("span");
    glyph.className = "sc-group-marker-glyph";
    glyph.dataset.scMarkerShape = marker.shape;
    glyph.setAttribute("aria-hidden", "true");

    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("focusable", "false");
    var shape = {
      fill: filled ? "currentColor" : "none",
      stroke: "currentColor",
      "stroke-width": filled ? "1.1" : "1.7",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    };

    if (marker.shape === "star") {
      markerSvgPart(svg, "polygon", Object.assign({
        points: "12,2.3 14.9,8.2 21.4,9.1 16.7,13.7 17.8,20.2 12,17.2 6.2,20.2 7.3,13.7 2.6,9.1 9.1,8.2"
      }, shape));
    } else if (marker.shape === "circle") {
      markerSvgPart(svg, "circle", Object.assign({cx: "12", cy: "12", r: "8.2"}, shape));
    } else if (marker.shape === "horseshoe") {
      markerSvgPart(svg, "path", Object.assign({
        d: "M5 3.5v8.3a7 7 0 0 0 14 0V3.5h-4v8.3a3 3 0 0 1-6 0V3.5Z"
      }, shape));
    } else if (marker.shape === "moon") {
      markerSvgPart(svg, "path", Object.assign({
        d: "M18.8 16.8A8.5 8.5 0 0 1 9.2 4.7a8.5 8.5 0 1 0 9.6 12.1Z"
      }, shape));
    } else if (marker.shape === "heart") {
      markerSvgPart(svg, "path", Object.assign({
        d: "M12 20.3 4.2 13A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 19.8 13Z"
      }, shape));
    } else if (marker.shape === "clover") {
      [[9, 8], [15, 8], [9, 14], [15, 14]].forEach(function (center) {
        markerSvgPart(svg, "circle", Object.assign({
          cx: String(center[0]), cy: String(center[1]), r: "3.5"
        }, shape));
      });
      markerSvgPart(svg, "path", {
        d: "M12 16.5v4", fill: "none", stroke: "currentColor",
        "stroke-width": filled ? "2.1" : "1.7", "stroke-linecap": "round"
      });
    } else if (marker.shape === "diamond") {
      markerSvgPart(svg, "polygon", Object.assign({points: "12,2.5 21,12 12,21.5 3,12"}, shape));
    } else if (marker.shape === "rainbow") {
      [0, 3, 6].forEach(function (inset) {
        markerSvgPart(svg, "path", {
          d: "M" + (3 + inset / 2) + " " + (18 - inset / 2) +
            "a" + (9 - inset / 2) + " " + (9 - inset / 2) + " 0 0 1 " +
            (18 - inset) + " 0",
          fill: "none", stroke: "currentColor",
          "stroke-width": filled ? "2.2" : "1.35", "stroke-linecap": "round"
        });
      });
    } else {
      markerSvgPart(svg, "circle", Object.assign({cx: "12", cy: "12", r: "8.2"}, shape));
    }
    glyph.appendChild(svg);
    return glyph;
  }

  function markerButton(marker, index, rowId, selected) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "sc-group-marker" + (selected ? " is-selected" : "");
    button.dataset.scGroupMarker = String(index);
    button.dataset.scRowId = rowId;
    button.style.setProperty("--sc-marker-color", marker.color);
    button.title = selected ? "Remove from " + marker.label + " load" : "Add to " + marker.label + " load";
    button.setAttribute("aria-label", button.title);
    button.appendChild(markerGlyph(marker, selected));
    return button;
  }

  function rememberGroupedRowOrder(root) {
    if (root._scGroupedRowOrder) return root._scGroupedRowOrder;
    root._scGroupedRowOrder = Object.create(null);
    groupedActionRows(root).forEach(function (cell, index) {
      var rowId = cell.dataset.scRowId;
      if (rowId) root._scGroupedRowOrder[rowId] = index;
    });
    return root._scGroupedRowOrder;
  }

  function reorderGroupedActionRows(root) {
    var state = groupedActionState(root);
    var originalOrder = rememberGroupedRowOrder(root);
    var tableBodies = new Map();
    groupedActionRows(root).forEach(function (cell) {
      var row = cell.closest("tr");
      var body = row && row.parentElement;
      if (!row || !body || body.tagName !== "TBODY") return;
      if (!tableBodies.has(body)) tableBodies.set(body, []);
      tableBodies.get(body).push({row: row, id: cell.dataset.scRowId});
    });
    tableBodies.forEach(function (rows, body) {
      var firstPositions = new Map();
      rows.forEach(function (entry) {
        Array.from(entry.row.children).forEach(function (cell) {
          if (typeof cell.getAnimations === "function") {
            cell.getAnimations().forEach(function (animation) { animation.cancel(); });
          }
        });
        firstPositions.set(entry.row, entry.row.getBoundingClientRect().top);
      });
      rows.sort(function (left, right) {
        var leftAssigned = Object.prototype.hasOwnProperty.call(state.assignments, left.id);
        var rightAssigned = Object.prototype.hasOwnProperty.call(state.assignments, right.id);
        if (leftAssigned !== rightAssigned) return leftAssigned ? -1 : 1;
        if (leftAssigned && state.assignments[left.id] !== state.assignments[right.id]) {
          return state.assignments[left.id] - state.assignments[right.id];
        }
        return (originalOrder[left.id] || 0) - (originalOrder[right.id] || 0);
      });
      rows.forEach(function (entry) { body.appendChild(entry.row); });
      if (typeof window.matchMedia === "function"
          && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      rows.forEach(function (entry) {
        var previousTop = firstPositions.get(entry.row);
        var currentTop = entry.row.getBoundingClientRect().top;
        var distance = previousTop - currentTop;
        if (Math.abs(distance) < 1) return;
        Array.from(entry.row.children).forEach(function (cell) {
          if (typeof cell.animate !== "function") return;
          cell.animate([
            {transform: "translateY(" + distance + "px)"},
            {transform: "translateY(0)"}
          ], {
            duration: 280,
            easing: "cubic-bezier(.2,.8,.2,1)"
          });
        });
      });
    });
  }

  function renderGroupedActionRows(root) {
    var state = groupedActionState(root);
    var markers = groupedActionMarkers(root);
    groupedActionRows(root).forEach(function (cell) {
      var rowId = cell.dataset.scRowId;
      cell.replaceChildren();
      if (!rowId || !markers.length) return;
      if (Object.prototype.hasOwnProperty.call(state.assignments, rowId)) {
        var selectedIndex = state.assignments[rowId];
        if (markers[selectedIndex]) {
          cell.appendChild(markerButton(markers[selectedIndex], selectedIndex, rowId, true));
        }
        return;
      }
      var visibleCount = Math.min(state.groupCount + 1, markers.length);
      for (var index = 0; index < visibleCount; index += 1) {
        cell.appendChild(markerButton(markers[index], index, rowId, false));
      }
    });
    reorderGroupedActionRows(root);
  }

  function restoreGroupedAction(root) {
    var visible = Object.create(null);
    groupedActionRows(root).forEach(function (cell) {
      if (cell.dataset.scRowId) visible[cell.dataset.scRowId] = true;
    });
    var state = groupedActionState(root);
    Object.keys(state.assignments).forEach(function (rowId) {
      if (!visible[rowId]) delete state.assignments[rowId];
    });
    renderGroupedActionRows(root);
  }

  function resetGroupedAction(root) {
    var state = groupedActionState(root);
    state.groupCount = 0;
    state.assignments = Object.create(null);
    state.inputs = Object.create(null);
    state.lookupLabels = Object.create(null);
    renderGroupedActionRows(root);
  }

  function selectedRowIds(root) {
    if (actionMode(root) === "row-dialog" || actionMode(root) === "row-inline") {
      return root && root.dataset.scRowId ? [root.dataset.scRowId] : [];
    }
    var results = bulkActionResults(root);
    if (!results) return [];
    if (actionMode(root) === "groups") {
      return selectedGroupedRows(root).map(function (row) { return row.id; });
    }
    var seen = Object.create(null);
    return actionControls(results, "[data-sc-row-select]:checked", actionIdFor(root)).reduce(function (ids, input) {
      if (input.value && !seen[input.value]) {
        seen[input.value] = true;
        ids.push(input.value);
      }
      return ids;
    }, []);
  }

  function populateActionTargets(form, ids) {
    var target = form.querySelector("[data-sc-action-targets]");
    if (!target) return;
    target.replaceChildren();
    ids.forEach(function (id) {
      var input = document.createElement("input");
      input.type = "hidden";
      input.name = "selected_id";
      input.value = id;
      target.appendChild(input);
    });
    var count = form.querySelector("[data-sc-action-selection-count]");
    if (count) count.textContent = ids.length;
  }

  function refreshBulkAction(root) {
    if (!root) return;
    var actionId = actionIdFor(root);
    var ids = selectedRowIds(root);
    var count = root.querySelector("[data-sc-selection-count]");
    var label = root.querySelector("[data-sc-selection-label]");
    if (count) count.textContent = ids.length;
    if (label) label.textContent = actionMode(root) === "groups"
      ? (ids.length === 1 ? "row assigned" : "rows assigned")
      : (ids.length === 1 ? "row selected" : "rows selected");
    if (actionMode(root) === "groups") {
      var groups = activeActionGroups(root);
      var groupCount = root.querySelector("[data-sc-group-count]");
      if (groupCount) groupCount.textContent = groups.length;
      root.querySelectorAll("[data-sc-action-open]").forEach(function (button) {
        button.disabled = ids.length === 0 || button.dataset.scActionDisabled === "1";
      });
      return;
    }
    if (actionMode(root) === "row-dialog" || actionMode(root) === "row-inline") return;
    root.querySelectorAll("[data-sc-action-open]").forEach(function (button) {
      button.disabled = ids.length === 0 || button.dataset.scActionDisabled === "1";
    });
    var results = bulkActionResults(root);
    var pageToggle = actionControls(results, "[data-sc-select-page]", actionId)[0];
    var rowToggles = actionControls(results, "[data-sc-row-select]", actionId);
    var checked = rowToggles.filter(function (input) { return input.checked; }).length;
    var maximum = actionMaxRows(root);
    rowToggles.forEach(function (input) {
      input.disabled = !input.checked && checked >= maximum;
    });
    if (pageToggle) {
      pageToggle.checked = rowToggles.length > 0 && checked === rowToggles.length;
      pageToggle.indeterminate = checked > 0 && checked < rowToggles.length;
      pageToggle.disabled = maximum < rowToggles.length;
    }
  }

  function restoreBulkActions() {
    restoreActionVariants(document);
    document.querySelectorAll("[data-sc-bulk-action]").forEach(function (root) {
      if (actionMode(root) === "groups") restoreGroupedAction(root);
      refreshBulkAction(root);
    });
  }

  document.addEventListener("DOMContentLoaded", restoreBulkActions);
  document.addEventListener("htmx:after:swap", restoreBulkActions);
  document.addEventListener("htmx:ws:after:message:incoming", function () {
    window.requestAnimationFrame(restoreBulkActions);
  });

  // Source: action-variants.js
  function actionVariantState(root) {
    var spec;
    try { spec = JSON.parse(root.dataset.scActionVariants); } catch (_) { return null; }
    var selectors = new Set();
    spec.variants.forEach(function (variant) {
      Object.keys(variant.when).forEach(function (id) { selectors.add(id); });
    });
    var values = Object.create(null);
    var base = root.querySelector("[data-sc-action-base]");
    spec.inputs.forEach(function (input) {
      if (!selectors.has(input.id)) return;
      var control = Array.from(base.querySelectorAll("[name]")).find(function (item) {
        return item.name === "action_input_" + input.id;
      });
      if (!control) return;
      var value = input.trim ? control.value.trim() : control.value;
      if (value === "") return;
      if (input.type === "boolean") {
        if (!/^(true|false|1|0)$/i.test(value)) return;
        value = /^(true|1)$/i.test(value);
      } else if (input.type === "number" || input.type === "integer") {
        if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(value)) return;
        value = Number(value);
        if (input.type === "integer" && !Number.isInteger(value)) return;
      } else if (input.type === "collection") {
        try { value = JSON.parse(value); } catch (_) { return; }
        if (!Array.isArray(value)) return;
      }
      values[input.id] = value;
    });
    function same(left, right) {
      if (left === right) return true;
      if (!left || !right || typeof left !== "object" || typeof right !== "object"
          || Array.isArray(left) !== Array.isArray(right)) return false;
      var keys = Object.keys(left);
      return keys.length === Object.keys(right).length && keys.every(function (key) {
        return Object.prototype.hasOwnProperty.call(right, key) && same(left[key], right[key]);
      });
    }
    var matches = spec.variants.filter(function (variant) {
      return Object.keys(variant.when).every(function (id) {
        return Object.prototype.hasOwnProperty.call(values, id) && same(values[id], variant.when[id]);
      });
    });
    return {values: values, matches: matches};
  }

  function updateActionVariant(root) {
    var state = actionVariantState(root);
    var selected = state && state.matches.length === 1 ? state.matches[0] : null;
    var changed = root.dataset.scActiveVariant !== (selected ? selected.id : "");
    root.dataset.scActiveVariant = selected ? selected.id : "";
    root.querySelectorAll("[data-sc-action-variant]").forEach(function (panel) {
      var active = !!selected && panel.dataset.scActionVariant === selected.id;
      panel.hidden = !active;
      panel.disabled = !active;
    });
    root.querySelectorAll("[data-sc-action-base] [data-sc-action-input-id]").forEach(function (field) {
      var overridden = !!selected && selected.fields.includes(field.dataset.scActionInputId);
      field.hidden = overridden;
      field.querySelectorAll("input,select,textarea,button").forEach(function (control) {
        control.disabled = overridden;
      });
    });
    if (changed) root.querySelectorAll("[data-sc-lookup-query]").forEach(function (query) {
      if (query._scLookupTimer) window.clearTimeout(query._scLookupTimer);
      if (query._scLookupAbort) query._scLookupAbort.abort();
      query._scLookupAbort = null;
      closeLookup(query);
    });
    var message = selected ? selected.label + " form. Required fields are marked *."
      : state && state.matches.length > 1
        ? "These choices match more than one action form. Contact the administrator."
        : "Choose values that select an available action form.";
    var status = root.querySelector("[data-sc-action-variant-status]");
    if (status && status.textContent !== message) status.textContent = message;
    var first = root.querySelector('[data-sc-action-base] input:not([type="hidden"]), [data-sc-action-base] select, [data-sc-action-base] textarea');
    if (first) {
      if (first._scVariantValidity && first.validationMessage === first._scVariantValidity) first.setCustomValidity("");
      first._scVariantValidity = selected ? "" : message;
      if (!selected) first.setCustomValidity(message);
    }
  }

  function restoreActionVariants(scope) {
    (scope || document).querySelectorAll("[data-sc-action-variants]").forEach(updateActionVariant);
  }

  function loadTargetActionForm(form, ids) {
    var formUrl = localSelectoUrl(form.dataset.scActionFormUrl);
    if (!formUrl) return;
    if (form._scFormAbort) form._scFormAbort.abort();
    var abort = new AbortController();
    form._scFormAbort = abort;
    var fields = form.querySelector("[data-sc-action-fields]");
    var submit = form.querySelector('button[type="submit"]');
    var result = form.querySelector("[data-sc-action-result]");
    form.dataset.scActionFormReady = "0";
    form.setAttribute("aria-busy", "true");
    if (submit) submit.disabled = true;
    fields.replaceChildren();
    fields.textContent = "Loading action form…";
    var url = new URL(formUrl);
    ids.forEach(function (id) { url.searchParams.append("selected_id", id); });
    appendQueryOptions(url.searchParams, form);
    window.fetch(url, {credentials: "same-origin", cache: "no-store", signal: abort.signal,
      headers: {"Accept": "application/json"}}).then(async function (response) {
      var body = await response.json();
      if (!response.ok || !body.ok || typeof body.html !== "string") {
        throw new Error(body.message || "The action form could not be loaded.");
      }
      if (abort.signal.aborted || form._scFormAbort !== abort) return;
      // Same-origin, authorized, server-rendered fragment; all field content is escaped.
      fields.innerHTML = body.html;
      restoreActionVariants(fields);
      form.dataset.scActionFormReady = "1";
      if (submit) submit.disabled = false;
      var focus = fields.querySelector('input:not([type="hidden"]),select,textarea');
      if (focus) focus.focus();
    }).catch(function (error) {
      if (abort.signal.aborted || form._scFormAbort !== abort) return;
      fields.replaceChildren();
      if (result) {
        result.hidden = false;
        result.classList.add("is-error");
        result.textContent = error.message || "The action form could not be loaded. Close and try again.";
      }
    }).finally(function () {
      if (form._scFormAbort === abort) form.removeAttribute("aria-busy");
    });
  }

  document.addEventListener("close", function (event) {
    if (!event.target.matches("[data-sc-action-dialog]")) return;
    var form = event.target.querySelector("[data-sc-action-form]");
    if (form && form._scFormAbort) form._scFormAbort.abort();
  }, true);

  ["input", "change"].forEach(function (name) {
    document.addEventListener(name, function (event) {
      var root = event.target.closest && event.target.closest("[data-sc-action-variants]");
      if (root) updateActionVariant(root);
    });
  });
  document.addEventListener("reset", function (event) {
    if (event.target.matches("[data-sc-action-form]")) {
      window.setTimeout(function () { restoreActionVariants(event.target); }, 0);
    }
  });

  // Source: lookups.js
  function groupLookupControl(spec, value, displayValue, groupIndex) {
    var wrapper = document.createElement("div");
    wrapper.className = "sc-action-lookup";
    wrapper.dataset.scActionLookup = "";

    var selected = document.createElement("input");
    selected.type = "hidden";
    selected.dataset.scLookupValue = "";
    selected.dataset.scGroupInput = spec.id;
    selected.dataset.scGroupIndex = String(groupIndex);
    selected.value = value === undefined || value === null ? "" : value;

    var query = document.createElement("input");
    query.type = "search";
    query.autocomplete = "off";
    query.spellcheck = false;
    query.className = "sc-action-lookup-query";
    query.dataset.scLookupQuery = "";
    query.dataset.scLookupUrl = spec.lookup_url || "";
    query.dataset.scLookupInput = spec.id;
    query.dataset.scLookupGroupIndex = String(groupIndex);
    query.dataset.scLookupMinimumLength = String(spec.minimum_query_length || 2);
    query.dataset.scLookupDirectEntry = spec.direct_entry ? "1" : "0";
    query.dataset.scLookupValueType = spec.value_type || "string";
    query.dataset.scLookupSelectedValue = selected.value;
    query.placeholder = spec.placeholder || "Search and choose " + String(spec.label || spec.id).toLowerCase();
    query.setAttribute("role", "combobox");
    query.setAttribute("aria-autocomplete", "list");
    query.setAttribute("aria-expanded", "false");
    query.setAttribute("aria-label", spec.label || spec.id);
    query.required = Boolean(spec.required);
    query.value = displayValue || selected.value;

    var results = document.createElement("div");
    results.className = "sc-action-lookup-results";
    results.dataset.scLookupResults = "";
    results.id = "sc-action-lookup-" + groupIndex + "-" + spec.id;
    results.setAttribute("role", "listbox");
    results.hidden = true;
    query.setAttribute("aria-controls", results.id);

    var hint = document.createElement("small");
    hint.className = "sc-action-lookup-hint";
    hint.textContent = "Search by name, key, ID, or location.";
    wrapper.append(query, selected, results, hint);
    return wrapper;
  }

  function groupInputControl(spec, value, displayValue, groupIndex) {
    var control;
    if (spec.type === "lookup") {
      return groupLookupControl(spec, value, displayValue, groupIndex);
    } else if (spec.type === "select") {
      control = document.createElement("select");
      var blank = document.createElement("option");
      blank.value = "";
      blank.textContent = "Choose " + String(spec.label || spec.id).toLowerCase();
      control.appendChild(blank);
      (spec.options || []).forEach(function (option) {
        var item = document.createElement("option");
        item.value = option.value;
        item.textContent = option.label;
        control.appendChild(item);
      });
    } else if (spec.type === "textarea") {
      control = document.createElement("textarea");
      control.rows = spec.rows || 4;
    } else {
      control = document.createElement("input");
      control.type = spec.type === "string" ? "text" : spec.type;
    }
    control.dataset.scGroupInput = spec.id;
    control.dataset.scGroupIndex = String(groupIndex);
    control.required = Boolean(spec.required);
    if (spec.minimum !== undefined) control.min = spec.minimum;
    if (spec.maximum !== undefined) control.max = spec.maximum;
    if (spec.min_length !== undefined) control.minLength = spec.min_length;
    if (spec.max_length !== undefined) control.maxLength = spec.max_length;
    control.value = value === undefined || value === null ? "" : value;
    return control;
  }

  function lookupElements(query) {
    var wrapper = query && query.closest("[data-sc-action-lookup]");
    var resultsId = query && query.getAttribute("aria-controls");
    return {
      wrapper: wrapper,
      selected: wrapper && wrapper.querySelector("[data-sc-lookup-value]"),
      results: (wrapper && wrapper.querySelector("[data-sc-lookup-results]"))
        || (resultsId && document.getElementById(resultsId))
    };
  }

  function positionLookup(query) {
    var elements = lookupElements(query);
    if (!elements.results || elements.results.hidden || !query.isConnected) return;
    var bounds = query.getBoundingClientRect();
    var viewportWidth = document.documentElement.clientWidth || window.innerWidth;
    var viewportHeight = document.documentElement.clientHeight || window.innerHeight;
    var margin = 8;
    var width = Math.min(bounds.width, viewportWidth - margin * 2);
    var left = Math.max(margin, Math.min(bounds.left, viewportWidth - width - margin));
    var below = viewportHeight - bounds.bottom - margin;
    var above = bounds.top - margin;
    var openAbove = below < 150 && above > below;
    var available = Math.max(80, openAbove ? above : below);

    elements.results.classList.add("is-portaled");
    elements.results.style.left = left + "px";
    elements.results.style.right = "auto";
    elements.results.style.width = width + "px";
    elements.results.style.maxHeight = Math.min(260, available) + "px";
    if (openAbove) {
      elements.results.style.top = "auto";
      elements.results.style.bottom = (viewportHeight - bounds.top + 4) + "px";
    } else {
      elements.results.style.top = (bounds.bottom + 4) + "px";
      elements.results.style.bottom = "auto";
    }
  }

  function portalLookup(query) {
    var elements = lookupElements(query);
    var dialog = query && query.closest("[data-sc-action-dialog], [data-sc-row-dialog]");
    if (!elements.results || !dialog) return;
    if (elements.results.parentElement !== dialog) dialog.appendChild(elements.results);
    elements.results._scLookupQuery = query;
  }

  function closeLookup(query) {
    var elements = lookupElements(query);
    if (!elements.results) return;
    if (query._scLookupTimer) window.clearTimeout(query._scLookupTimer);
    if (query._scLookupAbort) query._scLookupAbort.abort();
    query._scLookupTimer = null;
    query._scLookupAbort = null;
    elements.results.hidden = true;
    elements.results.replaceChildren();
    elements.results.classList.remove("is-portaled");
    elements.results.removeAttribute("style");
    elements.results._scLookupQuery = null;
    if (elements.wrapper && elements.results.parentElement !== elements.wrapper) {
      elements.wrapper.appendChild(elements.results);
    }
    query.setAttribute("aria-expanded", "false");
    query.removeAttribute("aria-activedescendant");
    query._scLookupIndex = -1;
  }

  function lookupMessage(results, message) {
    results.replaceChildren();
    var status = document.createElement("div");
    status.className = "sc-action-lookup-status";
    status.setAttribute("role", "status");
    status.textContent = message;
    results.appendChild(status);
    results.hidden = false;
  }

  function chooseLookupResult(query, option) {
    var elements = lookupElements(query);
    if (!elements.selected || !elements.results) return;
    var value = option.dataset.scLookupValue || "";
    var label = option.dataset.scLookupLabel || value;
    var multi = elements.wrapper && elements.wrapper.dataset.scLookupMulti === "1";
    if (multi) {
      var existing = String(elements.selected.value || "").split(",").map(function (s) {
        return s.trim();
      }).filter(Boolean);
      if (value && existing.indexOf(value) === -1) existing.push(value);
      var combined = existing.join(",");
      elements.selected.value = combined;
      query.value = combined;
      query.dataset.scLookupSelectedValue = combined;
    } else {
      elements.selected.value = value;
      query.value = label + (label.indexOf("(" + value + ")") === -1 ? " (" + value + ")" : "");
      query.dataset.scLookupSelectedValue = value;
    }
    query.setCustomValidity("");
    elements.selected.dispatchEvent(new Event("change", {bubbles: true}));

    var form = query.closest("[data-sc-action-form]");
    var root = form && form.closest("[data-sc-bulk-action]");
    var index = query.dataset.scLookupGroupIndex;
    if (root && index !== undefined) {
      var state = groupedActionState(root);
      if (!state.lookupLabels[index]) state.lookupLabels[index] = Object.create(null);
      state.lookupLabels[index][query.dataset.scLookupInput] = query.value;
      serializeGroupedAction(root, form);
    }
    closeLookup(query);
    query.focus();
  }

  function renderLookupResults(query, items) {
    var elements = lookupElements(query);
    if (!elements.results) return;
    elements.results.replaceChildren();
    if (!items.length) {
      lookupMessage(elements.results, "No matching records.");
      query.setAttribute("aria-expanded", "true");
      portalLookup(query);
      positionLookup(query);
      return;
    }
    items.forEach(function (item, index) {
      if (!item || item.value === undefined || item.label === undefined) return;
      var option = document.createElement("button");
      option.type = "button";
      option.className = "sc-action-lookup-option";
      option.id = elements.results.id + "-option-" + index;
      option.dataset.scLookupOption = "";
      option.dataset.scLookupValue = String(item.value);
      option.dataset.scLookupLabel = String(item.label);
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      var label = document.createElement("strong");
      label.textContent = String(item.label);
      option.appendChild(label);
      if (item.description) {
        var description = document.createElement("small");
        description.textContent = String(item.description);
        option.appendChild(description);
      }
      elements.results.appendChild(option);
    });
    elements.results.hidden = false;
    query.setAttribute("aria-expanded", "true");
    query._scLookupIndex = -1;
    portalLookup(query);
    positionLookup(query);
  }

  function searchLookup(query) {
    if (query.matches(":disabled")) return;
    var elements = lookupElements(query);
    var multi = elements.wrapper && elements.wrapper.dataset.scLookupMulti === "1";
    var rawTerm = query.value.trim();
    var term = multi ? rawTerm.split(",").pop().trim() : rawTerm;
    var minimum = Number(query.dataset.scLookupMinimumLength || 2);
    if (!elements.results || term.length < minimum) {
      closeLookup(query);
      return;
    }
    if (query._scLookupAbort) query._scLookupAbort.abort();
    var abort = typeof window.AbortController === "function" ? new AbortController() : null;
    query._scLookupAbort = abort;
    lookupMessage(elements.results, "Searching…");
    query.setAttribute("aria-expanded", "true");
    portalLookup(query);
    positionLookup(query);

    var lookupUrl = localSelectoUrl(query.dataset.scLookupUrl);
    if (!lookupUrl) { lookupMessage(elements.results, "Lookup URL is unavailable."); return; }
    var url = new URL(lookupUrl);
    url.searchParams.set("q", term);
    var form = query.closest("[data-sc-action-form]");
    var root = form && form.closest("[data-sc-bulk-action]");
    appendQueryOptions(url.searchParams, form);
    var rawIndex = query.dataset.scLookupGroupIndex;
    var variants = form && form.querySelector("[data-sc-action-variants]");
    var variantState = variants && actionVariantState(variants);
    if (variantState) Object.keys(variantState.values).forEach(function (id) {
      var value = variantState.values[id];
      url.searchParams.set("action_input_" + id, typeof value === "object" ? JSON.stringify(value) : String(value));
    });
    var index = Number(rawIndex);
    if (root && rawIndex !== undefined) {
      var group = activeActionGroups(root).find(function (item) { return item.index === index; });
      (group ? group.selected_ids : []).forEach(function (id) {
        url.searchParams.append("selected_id", id);
      });
    } else if (form) {
      form.querySelectorAll('input[name="selected_id"]').forEach(function (input) {
        if (input.value) url.searchParams.append("selected_id", input.value);
      });
    }
    window.fetch(url.toString(), {
      credentials: "same-origin",
      headers: {"Accept": "application/json", "X-Requested-With": "XMLHttpRequest"},
      signal: abort ? abort.signal : undefined
    }).then(function (response) {
      return response.json().catch(function () { return {}; }).then(function (payload) {
        if (!response.ok) throw new Error(payload.error || "Lookup failed");
        return Array.isArray(payload.results) ? payload.results : [];
      });
    }).then(function (items) {
      if (query._scLookupAbort !== abort) return;
      renderLookupResults(query, items);
    }).catch(function (error) {
      if (error && error.name === "AbortError") return;
      if (query._scLookupAbort !== abort) return;
      lookupMessage(elements.results, "Search unavailable. Try again.");
      query.setAttribute("aria-expanded", "true");
    });
  }

  function stageLookupSearch(query) {
    var elements = lookupElements(query);
    if (!elements.selected) return;
    var term = query.value.trim();
    var multi = elements.wrapper && elements.wrapper.dataset.scLookupMulti === "1";
    var direct = query.dataset.scLookupDirectEntry === "1";
    var integer = query.dataset.scLookupValueType === "integer";
    var directValue;
    if (multi && direct) {
      var parts = term.split(",").map(function (s) { return s.trim(); }).filter(Boolean);
      var validParts = parts.filter(function (p) { return !integer || /^\d+$/.test(p); });
      elements.selected.value = validParts.join(",");
      directValue = validParts.length === parts.length;
    } else {
      directValue = direct && (!integer || /^\d+$/.test(term));
      elements.selected.value = directValue ? term : "";
    }
    query.dataset.scLookupSelectedValue = elements.selected.value;
    query.setCustomValidity(term && !directValue ? "Choose a result from the list." : "");
    elements.selected.dispatchEvent(new Event("change", {bubbles: true}));

    var form = query.closest("[data-sc-action-form]");
    var root = form && form.closest("[data-sc-bulk-action]");
    var index = query.dataset.scLookupGroupIndex;
    if (root && index !== undefined) {
      var state = groupedActionState(root);
      if (!state.lookupLabels[index]) state.lookupLabels[index] = Object.create(null);
      state.lookupLabels[index][query.dataset.scLookupInput] = directValue ? term : "";
      serializeGroupedAction(root, form);
    }
    if (query._scLookupTimer) window.clearTimeout(query._scLookupTimer);
    query._scLookupTimer = window.setTimeout(function () { searchLookup(query); }, 300);
  }

  function renderGroupedActionDialog(root, form) {
    var groups = activeActionGroups(root);
    var specs = groupedActionInputSpecs(root);
    var container = form.querySelector("[data-sc-group-action-groups]");
    if (!container) return;
    container.replaceChildren();
    groups.forEach(function (group) {
      var card = document.createElement("section");
      card.className = "sc-group-action-card";
      card.dataset.scGroupActionCard = group.marker.id;
      card.style.setProperty("--sc-marker-color", group.marker.color);

      var header = document.createElement("header");
      header.className = "sc-group-action-card-header";
      var marker = document.createElement("span");
      marker.className = "sc-group-dialog-marker";
      marker.style.setProperty("--sc-marker-color", group.marker.color);
      marker.appendChild(markerGlyph(group.marker, true));
      var heading = document.createElement("div");
      var title = document.createElement("h4");
      title.textContent = group.marker.label + " load";
      var summary = document.createElement("p");
      summary.textContent = group.selected_ids.length +
        (group.selected_ids.length === 1 ? " order" : " orders");
      heading.append(title, summary);
      header.append(marker, heading);
      card.appendChild(header);

      var orders = document.createElement("ul");
      orders.className = "sc-group-action-orders";
      group.orders.forEach(function (order) {
        var item = document.createElement("li");
        var orderId = document.createElement("strong");
        orderId.textContent = "Order " + order.id;
        item.appendChild(orderId);
        var locations = (order.details || []).map(function (detail) {
          return detail.value === undefined || detail.value === null ? "" : String(detail.value);
        }).filter(function (value) { return value.length > 0; });
        if (locations.length) {
          var route = document.createElement("span");
          route.textContent = locations.join(" \u2192 ");
          item.appendChild(route);
        }
        orders.appendChild(item);
      });
      card.appendChild(orders);

      specs.forEach(function (spec) {
        var field = document.createElement("div");
        field.className = "sc-action-input";
        var caption = document.createElement("span");
        caption.textContent = spec.label + (spec.required ? " *" : "");
        var state = groupedActionState(root);
        var displayValue = state.lookupLabels[group.index]
          && state.lookupLabels[group.index][spec.id];
        field.append(
          caption,
          groupInputControl(spec, group.inputs[spec.id], displayValue, group.index)
        );
        card.appendChild(field);
      });
      container.appendChild(card);
    });
    var groupCount = form.querySelector("[data-sc-action-group-count]");
    if (groupCount) groupCount.textContent = groups.length;
    populateActionTargets(form, selectedRowIds(root));
    serializeGroupedAction(root, form);
  }

  function serializeGroupedAction(root, form) {
    var state = groupedActionState(root);
    form.querySelectorAll("[data-sc-group-input]").forEach(function (control) {
      var index = control.dataset.scGroupIndex;
      if (!state.inputs[index]) state.inputs[index] = Object.create(null);
      state.inputs[index][control.dataset.scGroupInput] = control.value;
    });
    var payload = activeActionGroups(root).map(function (group) {
      return {index: group.index, selected_ids: group.selected_ids, inputs: state.inputs[group.index] || {}};
    });
    var hidden = form.querySelector("[data-sc-action-groups]");
    if (hidden) hidden.value = JSON.stringify(payload);
  }

  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-sc-group-input]")) {
      var groupForm = event.target.closest("[data-sc-action-form]");
      var groupRoot = groupForm && groupForm.closest("[data-sc-bulk-action]");
      if (groupRoot) serializeGroupedAction(groupRoot, groupForm);
      return;
    }
    if (event.target.matches("[data-sc-select-page]")) {
      var results = event.target.closest(".sc-results");
      var actionId = event.target.dataset.scActionId;
      var pageRoot = actionRoot(results, actionId);
      var maximum = actionMaxRows(pageRoot);
      actionControls(results, "[data-sc-row-select]", actionId).forEach(function (input, index) {
        input.checked = event.target.checked && index < maximum;
      });
      refreshBulkAction(pageRoot);
      return;
    }
    if (event.target.matches("[data-sc-row-select]")) {
      var rowResults = event.target.closest(".sc-results");
      refreshBulkAction(actionRoot(rowResults, event.target.dataset.scActionId));
    }
  });

  document.addEventListener("input", function (event) {
    if (event.target.matches("[data-sc-lookup-query]")) stageLookupSearch(event.target);
  });

  document.addEventListener("focusin", function (event) {
    if (!event.target.matches("[data-sc-lookup-query]")) return;
    var query = event.target;
    if (!query.dataset.scLookupSelectedValue) searchLookup(query);
  });

  document.addEventListener("scroll", function () {
    document.querySelectorAll("[data-sc-lookup-results].is-portaled:not([hidden])").forEach(function (results) {
      if (results._scLookupQuery) positionLookup(results._scLookupQuery);
    });
  }, true);

  window.addEventListener("resize", function () {
    document.querySelectorAll("[data-sc-lookup-results].is-portaled:not([hidden])").forEach(function (results) {
      if (results._scLookupQuery) positionLookup(results._scLookupQuery);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (!event.target.matches("[data-sc-lookup-query]")) return;
    var query = event.target;
    var elements = lookupElements(query);
    var options = elements.results
      ? Array.from(elements.results.querySelectorAll("[data-sc-lookup-option]")) : [];
    if (event.key === "Escape") {
      closeLookup(query);
      return;
    }
    if (!options.length || (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Enter")) {
      return;
    }
    event.preventDefault();
    var index = Number.isInteger(query._scLookupIndex) ? query._scLookupIndex : -1;
    if (event.key === "ArrowDown") index = Math.min(index + 1, options.length - 1);
    if (event.key === "ArrowUp") index = Math.max(index - 1, 0);
    if (event.key === "Enter" && index >= 0) {
      chooseLookupResult(query, options[index]);
      return;
    }
    query._scLookupIndex = index;
    options.forEach(function (option, optionIndex) {
      var active = optionIndex === index;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-selected", active ? "true" : "false");
    });
    query.setAttribute("aria-activedescendant", options[index].id);
    options[index].scrollIntoView({block: "nearest"});
  });

  document.addEventListener("click", function (event) {
    var lookupOption = event.target.closest("[data-sc-lookup-option]");
    if (lookupOption) {
      var lookupResults = lookupOption.closest("[data-sc-lookup-results]");
      var lookup = lookupOption.closest("[data-sc-action-lookup]");
      var lookupQuery = (lookupResults && lookupResults._scLookupQuery)
        || (lookup && lookup.querySelector("[data-sc-lookup-query]"));
      if (lookupQuery) chooseLookupResult(lookupQuery, lookupOption);
      return;
    }
    if (!event.target.closest("[data-sc-action-lookup]")) {
      document.querySelectorAll("[data-sc-lookup-query]").forEach(closeLookup);
    }
    var groupMarker = event.target.closest("[data-sc-group-marker]");
    if (groupMarker) {
      var markerResults = groupMarker.closest(".sc-results");
      var markerCell = groupMarker.closest("[data-sc-group-markers]");
      var markerRoot = actionRoot(markerResults, markerCell.dataset.scActionId);
      if (!markerRoot) return;
      var markerState = groupedActionState(markerRoot);
      var rowId = markerCell.dataset.scRowId;
      var markerIndex = Number(groupMarker.dataset.scGroupMarker);
      if (Object.prototype.hasOwnProperty.call(markerState.assignments, rowId)
          && markerState.assignments[rowId] === markerIndex) {
        delete markerState.assignments[rowId];
      } else {
        if (markerIndex === markerState.groupCount) markerState.groupCount += 1;
        markerState.assignments[rowId] = markerIndex;
      }
      renderGroupedActionRows(markerRoot);
      refreshBulkAction(markerRoot);
      return;
    }

    var open = event.target.closest("[data-sc-action-open]");
    if (open && !open.disabled) {
      var openResults = open.closest(".sc-results");
      var root = open.closest("[data-sc-bulk-action]")
        || actionRoot(openResults, open.dataset.scActionId);
      if (root && open.dataset.scRowActionTarget) {
        root.dataset.scRowId = open.dataset.scRowActionTarget;
      }
      var dialog = document.getElementById(open.dataset.scActionOpen);
      var form = dialog && dialog.querySelector("[data-sc-action-form]");
      var ids = selectedRowIds(root);
      if (!form || ids.length === 0) return;
      form.reset();
      restoreActionVariants(form);
      form.querySelectorAll("[data-sc-lookup-query]").forEach(function (query) {
        query.dataset.scLookupSelectedValue = "";
        query.setCustomValidity("");
        closeLookup(query);
      });
      populateActionTargets(form, ids);
      if (actionMode(root) === "groups") renderGroupedActionDialog(root, form);
      var result = form.querySelector("[data-sc-action-result]");
      if (result) {
        result.hidden = true;
        result.textContent = "";
        result.classList.remove("is-success", "is-error");
      }
      var submit = form.querySelector('button[type="submit"]');
      if (submit) {
        submit.disabled = false;
        submit.hidden = false;
        submit.textContent = root.dataset.scActionSubmitLabel || "Apply to selected rows";
      }
      var footerClose = form.querySelector("footer [data-sc-action-close]");
      if (footerClose) footerClose.textContent = "Cancel";
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      loadTargetActionForm(form, ids);
      return;
    }

    var close = event.target.closest("[data-sc-action-close]");
    if (close) {
      var closeDialog = close.closest("[data-sc-action-dialog]");
      if (!closeDialog) return;
      if (typeof closeDialog.close === "function") closeDialog.close();
      else closeDialog.removeAttribute("open");
    }
  });

  // Source: action-results.js
  function localActionResultUrl(value) {
    return localSelectoUrl(value);
  }

  function actionResultLink(record) {
    var url = localActionResultUrl(record.url);
    var title = document.createElement(url ? "a" : "strong");
    title.className = "sc-action-built-record-link";
    if (url) {
      title.href = url;
      title.target = "_blank";
      title.rel = "noopener noreferrer";
    }
    title.textContent = record.label || "Record " + String(record.id);
    return title;
  }

  function actionResultDetails(record) {
    var meta = document.createElement("p");
    meta.className = "sc-action-built-record-meta";
    (Array.isArray(record.details) ? record.details : []).forEach(function (detail) {
      if (!detail || typeof detail.text !== "string") return;
      if (meta.childNodes.length) {
        var separator = document.createElement("span");
        separator.className = "sc-action-built-record-separator";
        separator.textContent = "·";
        meta.appendChild(separator);
      }
      var url = localActionResultUrl(detail.url);
      var item = document.createElement(url ? "a" : "span");
      if (url) item.href = url;
      item.textContent = detail.text;
      meta.appendChild(item);
    });
    return meta;
  }

  function renderActionResultCard(card, record) {
    card.replaceChildren();
    card.classList.add("is-built");
    if (record.marker && record.marker.color) {
      card.style.setProperty("--sc-marker-color", String(record.marker.color));
    }
    var header = document.createElement("header");
    header.className = "sc-group-action-card-header";
    if (record.marker && typeof record.marker === "object") {
      var marker = document.createElement("span");
      marker.className = "sc-group-dialog-marker";
      marker.appendChild(markerGlyph(record.marker, true));
      header.appendChild(marker);
    }
    var heading = document.createElement("div");
    var title = document.createElement("h4");
    title.appendChild(actionResultLink(record));
    var summary = document.createElement("p");
    summary.textContent = record.summary || "Group completed";
    heading.append(title, summary);
    header.appendChild(heading);
    card.append(header, actionResultDetails(record));
  }

  function renderActionResult(result, payload, succeeded, root) {
    result.replaceChildren();
    var message = document.createElement("div");
    message.className = "sc-action-result-message";
    message.textContent = payload.message || (succeeded ? "Action completed." : "Action failed.");
    result.appendChild(message);
    if (!succeeded || !Array.isArray(payload.records)) return;
    var list = document.createElement("ul");
    list.className = "sc-action-built-records";
    payload.records.forEach(function (record) {
      if (!record || !/^\d+$/.test(String(record.id || ""))) return;
      var markerId = record.marker && record.marker.id ? String(record.marker.id) : "";
      var card = root && Array.from(root.querySelectorAll("[data-sc-group-action-card]")).find(function (candidate) {
        return candidate.dataset.scGroupActionCard === markerId;
      });
      if (card) renderActionResultCard(card, record);
      else {
        var item = document.createElement("li");
        item.className = "sc-group-action-card";
        renderActionResultCard(item, record);
        list.appendChild(item);
      }
    });
    if (list.childNodes.length) result.appendChild(list);
  }

  document.addEventListener("submit", function (event) {
    var form = event.target.closest("[data-sc-action-form]");
    if (!form || typeof window.fetch !== "function") return;
    if (form.matches("[data-sc-record-editor-action-form]")) return;
    event.preventDefault();
    var actionUrl = localSelectoUrl(form.getAttribute("action") || window.location.href);
    if (!actionUrl) return;
    if (form.dataset.scActionFormUrl && form.dataset.scActionFormReady !== "1") return;
    var root = form.closest("[data-sc-bulk-action]");
    var ids = selectedRowIds(root);
    populateActionTargets(form, ids);
    if (actionMode(root) === "groups") serializeGroupedAction(root, form);
    if (!ids.length || !form.reportValidity()) return;

    var submit = form.querySelector('button[type="submit"]');
    var result = form.querySelector("[data-sc-action-result]");
    if (submit) {
      submit.disabled = true;
      submit.textContent = "Applying…";
    }
    if (result) {
      result.hidden = true;
      result.replaceChildren();
      result.classList.remove("is-success", "is-error");
    }

    window.fetch(actionUrl, {
      method: "POST",
      body: new FormData(form),
      credentials: "same-origin",
      headers: {"Accept": "application/json", "X-Requested-With": "XMLHttpRequest"}
    }).then(function (response) {
      return response.json().catch(function () {
        return {ok: false, message: "The server returned an unreadable action response."};
      }).then(function (payload) {
        return {response: response, payload: payload};
      });
    }).then(function (outcome) {
      var succeeded = outcome.response.ok && outcome.payload.ok;
      if (result) {
        result.hidden = false;
        result.classList.add(succeeded ? "is-success" : "is-error");
        renderActionResult(result, outcome.payload, succeeded, root);
      }
      if (succeeded) {
        document.dispatchEvent(new CustomEvent("selecto:records-changed"));
        if (actionMode(root) === "groups") {
          resetGroupedAction(root);
        } else {
          actionControls(
            bulkActionResults(root), "[data-sc-row-select]:checked", actionIdFor(root)
          ).forEach(function (input) {
            input.checked = false;
          });
        }
        refreshBulkAction(root);
        if (submit) {
          if (actionMode(root) === "groups") submit.hidden = true;
          else submit.textContent = "Applied";
        }
        if (actionMode(root) === "groups") {
          var footerClose = form.querySelector("footer [data-sc-action-close]");
          if (footerClose) footerClose.textContent = "Close";
        }
      } else if (submit) {
        submit.disabled = false;
        submit.textContent = root.dataset.scActionSubmitLabel || "Apply to selected rows";
      }
    }).catch(function () {
      if (result) {
        result.hidden = false;
        result.classList.add("is-error");
        renderActionResult(result, {
          message: "The action request could not reach the server."
        }, false, root);
      }
      if (submit) {
        submit.disabled = false;
        submit.textContent = root.dataset.scActionSubmitLabel || "Apply to selected rows";
      }
    });
  });

  // Source: templates.js
  // Template transport consistency is independent from the Explorer lifecycle.
  // The generated bundle keeps these functions private inside its shared closure.
  function normalizedTemplateRevision(value) {
    if (typeof value === "number") {
      if (!Number.isSafeInteger(value) || value < 0) return null;
      value = String(value);
    }
    if (typeof value !== "string" || !/^\d+$/.test(value)) return null;
    return value.replace(/^0+(?=\d)/, "");
  }

  function compareTemplateRevisions(left, right) {
    if (left.length !== right.length) return left.length < right.length ? -1 : 1;
    if (left === right) return 0;
    return left < right ? -1 : 1;
  }

  function nextTemplateRevision(value) {
    value = normalizedTemplateRevision(value);
    if (value === null) return null;
    var digits = value.split("");
    var carry = 1;
    for (var index = digits.length - 1; index >= 0 && carry; index -= 1) {
      var digit = Number(digits[index]) + carry;
      digits[index] = String(digit % 10);
      carry = digit > 9 ? 1 : 0;
    }
    if (carry) digits.unshift("1");
    return digits.join("");
  }

  var pendingTemplateControlSnapshots = new Map();
  var templateEventQueues = new Map();
  var templateEventKeysById = new Map();
  var templateEventQueueLimit = 16;
  var templateControlDraftValues = new WeakMap();

  function templateEventFormInfo(form) {
    if (!(form instanceof HTMLFormElement)) return null;
    var action = form.querySelector('input[name="template_action"]');
    var event = form.querySelector('input[name="event"]');
    var eventId = form.querySelector('input[name="event_id"]');
    var revision = form.querySelector('input[name="state_revision"]');
    var componentId = form.querySelector('input[name="component_id"]');
    var componentLifetime = form.querySelector('input[name="component_lifetime"]');
    var formRevision = form.querySelector('input[name="form_revision"]');
    var root = form.closest("[data-selecto-template-instance]");
    var region = form.closest("[data-selecto-template-node]");
    var nativeEvent = form.getAttribute("data-selecto-template-event");
    if (!action || action.value !== "event" || !event || !event.value
        || !eventId || !eventId.value || !revision || !componentId
        || !componentId.value || !componentLifetime || !componentLifetime.value
        || !formRevision || normalizedTemplateRevision(formRevision.value) === null
        || !root || (!region && nativeEvent !== event.value)) return null;
    var values = new FormData(form).getAll("value");
    if (values.length !== 1 || typeof values[0] !== "string") return null;
    var key = [
      root.dataset.selectoTemplateInstance,
      componentId.value,
      event.value
    ].join("\u0000");
    return {
      key: key,
      instance_id: root.dataset.selectoTemplateInstance,
      component_id: componentId.value,
      component_lifetime: componentLifetime.value,
      form_revision: formRevision.value,
      event: event.value,
      event_id: eventId.value,
      value: values[0]
    };
  }

  function emitTemplateQueueEvent(name, entry, reason) {
    var root = entry && templateRootForInstance(entry.instance_id);
    (root || document).dispatchEvent(new CustomEvent(name, {
      bubbles: true,
      detail: {
        instance_id: entry && entry.instance_id,
        component_id: entry && entry.component_id,
        event: entry && entry.event,
        reason: reason
      }
    }));
  }

  function currentTemplateEventForm(entry) {
    var root = templateRootForInstance(entry.instance_id);
    if (!root) return null;
    for (var form of root.querySelectorAll("form")) {
      var info = templateEventFormInfo(form);
      if (info && info.key === entry.key) return form;
    }
    return null;
  }

  function setTemplateEventValue(form, value) {
    var controls = form.querySelectorAll('[name="value"]');
    if (controls.length !== 1
        || !(controls[0] instanceof HTMLInputElement
          || controls[0] instanceof HTMLSelectElement
          || controls[0] instanceof HTMLTextAreaElement)) return false;
    controls[0].value = value;
    return true;
  }

  function setTemplateEventFormRevision(form, revision) {
    var input = form && form.querySelector('input[name="form_revision"]');
    revision = normalizedTemplateRevision(revision);
    if (!input || revision === null) return false;
    input.value = revision;
    return true;
  }

  function advanceTemplateEventFormRevision(form) {
    var input = form && form.querySelector('input[name="form_revision"]');
    var next = input && nextTemplateRevision(input.value);
    if (!input || next === null) return false;
    input.value = next;
    return true;
  }

  function resetTemplateEventValue(form) {
    var controls = form.querySelectorAll('[name="value"]');
    if (controls.length !== 1) return false;
    var control = controls[0];
    if (control instanceof HTMLSelectElement) {
      for (var option of control.options) option.selected = option.defaultSelected;
      return true;
    }
    if (control instanceof HTMLInputElement
        || control instanceof HTMLTextAreaElement) {
      control.value = control.defaultValue;
      return true;
    }
    return false;
  }

  function cancelTemplateEventEntry(entry, reason) {
    if (!entry) return;
    if (entry.in_flight_event_id) {
      templateEventKeysById.delete(entry.in_flight_event_id);
    }
    templateEventQueues.delete(entry.key);
    emitTemplateQueueEvent("selecto:template:queue:cancelled", entry, reason);
  }

  function completeTemplateEvent(eventId, accepted) {
    if (typeof eventId !== "string" || !eventId) return;
    var key = templateEventKeysById.get(eventId);
    if (!key) return;
    templateEventKeysById.delete(eventId);
    var entry = templateEventQueues.get(key);
    if (!entry || entry.in_flight_event_id !== eventId) return;
    entry.in_flight_event_id = null;
    if (!accepted) return cancelTemplateEventEntry(entry, "request_failed");
    var form = currentTemplateEventForm(entry);
    if (form) resetTemplateEventValue(form);
    var queued = entry.pending.shift();
    if (!queued) {
      templateEventQueues.delete(key);
      return;
    }
    if (!form || !setTemplateEventValue(form, queued.value)
        || !setTemplateEventFormRevision(form, queued.form_revision)) {
      return cancelTemplateEventEntry(entry, "form_disposed");
    }
    form.requestSubmit();
  }

  function cancelTemplateEventQueuesForInstance(instanceId, reason) {
    if (typeof instanceId !== "string") return;
    for (var entry of Array.from(templateEventQueues.values())) {
      if (entry.instance_id === instanceId) cancelTemplateEventEntry(entry, reason);
    }
  }

  function templateControlKey(control) {
    if (!(control instanceof Element)
        || !control.matches("input, select, textarea")) return null;
    var field = control.getAttribute("data-selecto-template-field");
    if (field) return "field:" + field;
    return control.id ? "id:" + control.id : null;
  }

  function templateControlState(control) {
    if (control instanceof HTMLInputElement) {
      if (control.type === "file" || control.type === "hidden") return null;
      if (control.type === "checkbox" || control.type === "radio") {
        return {kind: "checked", checked: control.checked};
      }
    }
    if (control instanceof HTMLSelectElement && control.multiple) {
      return {
        kind: "selected",
        values: Array.from(control.selectedOptions, function (option) {
          return option.value;
        })
      };
    }
    return {kind: "value", value: control.value};
  }

  function templateEventForm(root, eventId) {
    if (!eventId) return null;
    for (var input of root.querySelectorAll('form input[name="event_id"]')) {
      if (input.value === eventId) return input.form;
    }
    return null;
  }

  function templateControlMap(root) {
    var controls = new Map();
    var duplicates = new Set();
    for (var control of root.querySelectorAll("input, select, textarea")) {
      var key = templateControlKey(control);
      if (!key || duplicates.has(key)) continue;
      if (controls.has(key)) {
        controls.delete(key);
        duplicates.add(key);
      } else {
        controls.set(key, control);
      }
    }
    return controls;
  }

  function captureTemplateControls(root, metadata) {
    if (!root) return null;
    var controls = templateControlMap(root);
    var submittedForm = templateEventForm(root, metadata && metadata.event_id);
    var values = [];
    controls.forEach(function (control, key) {
      if (!control.hasAttribute("data-selecto-template-dirty")
          || (submittedForm && submittedForm.contains(control))) return;
      var state = templateControlState(control);
      if (state) values.push({key: key, state: state});
    });
    var active = document.activeElement;
    var focus = null;
    if (active && root.contains(active)) {
      var activeKey = templateControlKey(active);
      if (activeKey && controls.get(activeKey) === active) {
        focus = {key: activeKey};
        try {
          if (typeof active.selectionStart === "number") {
            focus.start = active.selectionStart;
            focus.end = active.selectionEnd;
            focus.direction = active.selectionDirection;
          }
        } catch (_error) {}
      }
    }
    return {
      instance_id: root.dataset.selectoTemplateInstance,
      values: values,
      focus: focus
    };
  }

  function restoreTemplateControls(snapshot) {
    if (!snapshot || typeof snapshot.instance_id !== "string") return;
    var root = templateRootForInstance(snapshot.instance_id);
    if (!root) return;
    var controls = templateControlMap(root);
    var editedForms = new Set();
    snapshot.values.forEach(function (entry) {
      var control = controls.get(entry.key);
      if (!control) return;
      if (entry.state.kind === "checked") control.checked = entry.state.checked;
      else if (entry.state.kind === "selected" && control instanceof HTMLSelectElement) {
        var selected = new Set(entry.state.values);
        for (var option of control.options) option.selected = selected.has(option.value);
      } else if (entry.state.kind === "value") control.value = entry.state.value;
      else return;
      control.setAttribute("data-selecto-template-dirty", "true");
      if (control.form && templateEventFormInfo(control.form)) {
        editedForms.add(control.form);
      }
    });
    editedForms.forEach(advanceTemplateEventFormRevision);
    var focus = snapshot.focus;
    var focused = focus && controls.get(focus.key);
    if (!focused) return;
    try { focused.focus({preventScroll: true}); }
    catch (_error) { focused.focus(); }
    if (typeof focus.start === "number" && focused.setSelectionRange) {
      try { focused.setSelectionRange(focus.start, focus.end, focus.direction); }
      catch (_error) {}
    }
  }

  function templateRootForInstance(instanceId, target) {
    if (target !== undefined) {
      if (!(target instanceof Element)) return null;
      var targetedRoot = target.closest("[data-selecto-template-instance]");
      if (targetedRoot
          && targetedRoot.dataset.selectoTemplateInstance === instanceId) {
        return targetedRoot;
      }
      return null;
    }
    for (var candidate of document.querySelectorAll("[data-selecto-template-instance]")) {
      if (candidate.dataset.selectoTemplateInstance === instanceId) return candidate;
    }
    return null;
  }

  function templateResponseComponentIsCurrent(metadata, root) {
    var fields = [
      metadata.component_id,
      metadata.component_lifetime,
      metadata.form_revision
    ];
    if (fields.every(function (value) { return value === undefined || value === null; })) {
      return true;
    }
    if (typeof metadata.component_id !== "string"
        || typeof metadata.component_lifetime !== "string") return false;
    var responseRevision = normalizedTemplateRevision(metadata.form_revision);
    if (responseRevision === null) return false;
    for (var form of root.querySelectorAll("form")) {
      var info = templateEventFormInfo(form);
      if (info && info.component_id === metadata.component_id
          && info.component_lifetime === metadata.component_lifetime
          && (normalizedTemplateRevision(info.form_revision) === responseRevision
            || templateResponseAdvancesQueuedDraft(metadata, info))) {
        return true;
      }
    }
    return false;
  }

  function templateResponseAdvancesQueuedDraft(metadata, info) {
    if (!metadata || Number(metadata.status || 0) >= 400
        || typeof metadata.event_id !== "string") return false;
    var key = templateEventKeysById.get(metadata.event_id);
    var entry = key && templateEventQueues.get(key);
    return !!(entry && entry.key === info.key
      && entry.in_flight_event_id === metadata.event_id
      && entry.pending.length);
  }

  function templateResponseIsStale(metadata, target) {
    if (!metadata || typeof metadata.instance_id !== "string") return false;
    if (metadata.state_revision === undefined || metadata.store_revision === undefined) {
      return false;
    }
    var incomingState = normalizedTemplateRevision(metadata.state_revision);
    var incomingStore = normalizedTemplateRevision(metadata.store_revision);
    if (incomingState === null || incomingStore === null) return true;
    var root = templateRootForInstance(metadata.instance_id, target);
    if (!root) return true;
    if (!templateResponseComponentIsCurrent(metadata, root)) return true;
    var currentState = normalizedTemplateRevision(root.dataset.selectoStateRevision);
    var currentStore = normalizedTemplateRevision(root.dataset.selectoStoreRevision);
    if (currentState === null || currentStore === null) return false;
    return compareTemplateRevisions(incomingStore, currentStore) < 0
      || compareTemplateRevisions(incomingState, currentState) < 0;
  }

  function templateResponseKey(metadata) {
    if (!metadata || typeof metadata.instance_id !== "string") return null;
    var state = normalizedTemplateRevision(metadata.state_revision);
    var store = normalizedTemplateRevision(metadata.store_revision);
    return state === null || store === null
      ? null : metadata.instance_id + "\u0000" + state + "\u0000" + store;
  }

  function applyTemplateMetadata(metadata) {
    if (!metadata || typeof metadata.instance_id !== "string") return;
    var state = normalizedTemplateRevision(metadata.state_revision);
    var store = normalizedTemplateRevision(metadata.store_revision);
    if (state === null || store === null) return;
    var root = templateRootForInstance(metadata.instance_id);
    if (!root) return;
    root.dataset.selectoStateRevision = state;
    root.dataset.selectoStoreRevision = store;
  }

  function httpTemplateMetadata(ctx) {
    var headers = ctx && ctx.response && ctx.response.raw && ctx.response.raw.headers;
    if (!headers || typeof headers.get !== "function") return null;
    var instanceId = headers.get("X-Selecto-Template-Instance");
    var stateRevision = headers.get("X-Selecto-State-Revision");
    var storeRevision = headers.get("X-Selecto-Store-Revision");
    if (instanceId === null || stateRevision === null || storeRevision === null) return null;
    return {
      instance_id: instanceId,
      state_revision: stateRevision,
      store_revision: storeRevision,
      event_id: headers.get("X-Selecto-Event-ID"),
      component_id: headers.get("X-Selecto-Component-ID"),
      component_lifetime: headers.get("X-Selecto-Component-Lifetime"),
      form_revision: headers.get("X-Selecto-Form-Revision"),
      source_id: headers.get("X-Selecto-Source"),
      source_generation: headers.get("X-Selecto-Source-Generation"),
      status: ctx.response.status
    };
  }

  function prepareTemplateWebSocketMessage(message) {
    var target;
    if (message && typeof message.target === "string") {
      try { target = document.querySelector(message.target); }
      catch (_error) { target = null; }
    }
    var metadata = message && message.selecto;
    if (templateResponseIsStale(metadata, target)) {
      completeTemplateEvent(metadata && metadata.event_id, false);
      return false;
    }
    if (metadata && metadata.status) return true;
    var key = templateResponseKey(metadata);
    if (!key) return true;
    pendingTemplateControlSnapshots.set(
      key,
      captureTemplateControls(
        templateRootForInstance(metadata.instance_id, target), metadata
      )
    );
    while (pendingTemplateControlSnapshots.size > 32) {
      pendingTemplateControlSnapshots.delete(
        pendingTemplateControlSnapshots.keys().next().value
      );
    }
    return true;
  }

  function reconcileTemplateWebSocketMessage(message) {
    var metadata = message && message.selecto;
    if (metadata && metadata.status) {
      if (typeof metadata.event_id === "string"
          && templateEventKeysById.has(metadata.event_id)) {
        completeTemplateEvent(metadata.event_id, false);
      } else if (typeof metadata.instance_id === "string") {
        cancelTemplateEventQueuesForInstance(metadata.instance_id, "server_rejected");
      }
      return;
    }
    var key = templateResponseKey(metadata);
    if (!key) return;
    var snapshot = pendingTemplateControlSnapshots.get(key);
    pendingTemplateControlSnapshots.delete(key);
    applyTemplateMetadata(metadata);
    restoreTemplateControls(snapshot);
    completeTemplateEvent(metadata.event_id, true);
  }

  function prepareTemplateHttpSwap(ctx) {
    var metadata = httpTemplateMetadata(ctx);
    var fullNavigation = metadata && ctx && ctx.target === document.body
      && ctx.request && ctx.request.method === "GET"
      && ctx.request.headers && ctx.request.headers["HX-Request-Type"] === "full"
      && ctx.response && ctx.response.status >= 200 && ctx.response.status < 300;
    if (fullNavigation) {
      // A full GET mounts a new server-issued instance. Revision checks apply to
      // updates of the current instance, not a deliberate page replacement.
      ctx.selectoTemplateMetadata = metadata;
      return true;
    }
    if (templateResponseIsStale(metadata, ctx && ctx.target)) {
      completeTemplateEvent(metadata && metadata.event_id, false);
      return false;
    }
    if (metadata) {
      ctx.selectoTemplateMetadata = metadata;
      if (Number(metadata.status || 0) < 400) {
        ctx.selectoTemplateControlSnapshot = captureTemplateControls(
          templateRootForInstance(metadata.instance_id, ctx.target), metadata
        );
      }
    }
    return true;
  }

  function reconcileTemplateHttpSwap(ctx) {
    applyTemplateMetadata(ctx && ctx.selectoTemplateMetadata);
    restoreTemplateControls(ctx && ctx.selectoTemplateControlSnapshot);
  }

  function templateWebSocketCanSend(form) {
    var channel = form.closest('[hx-ws\\:connect]');
    var connection = channel && channel._htmx && channel._htmx.ws
      && channel._htmx.ws.connection;
    var socket = connection && connection.socket;
    return !!socket && (socket.readyState === 0 || socket.readyState === 1);
  }

  function showTemplateSourceNetworkError(form) {
    var status = form.querySelector('[role="status"], [role="alert"]');
    if (!status) {
      status = document.createElement("p");
      form.appendChild(status);
    }
    status.setAttribute("role", "alert");
    status.textContent = "Source could not be loaded. Reload this page to retry.";
  }

  function clearResolvedTemplateSourceRecoveryMarkers() {
    for (var root of document.querySelectorAll("[data-selecto-template-instance]")) {
      var instanceId = root.dataset.selectoTemplateInstance;
      if (!instanceId) continue;
      var prefix = "selecto:template:source-recovery:" + instanceId + ":";
      try {
        var keys = [];
        for (var index = 0; index < window.sessionStorage.length; index += 1) {
          var key = window.sessionStorage.key(index);
          if (key && key.startsWith(prefix)) keys.push(key);
        }
        for (var key of keys) {
          var sourceId = key.slice(prefix.length);
          if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(sourceId)) continue;
          var pending = Array.from(root.querySelectorAll(
            "form[data-selecto-template-resume-url]"
          )).some(function (form) {
            return form.getAttribute("data-native-source") === sourceId
              || form.getAttribute("data-selecto-template-source") === sourceId;
          });
          if (!pending) window.sessionStorage.removeItem(key);
        }
      } catch (_error) {
        // Storage may be unavailable; source error handling remains local.
      }
    }
  }

  function recoverLostTemplateSource(ctx) {
    var source = ctx && ctx.sourceElement;
    var form = source instanceof HTMLFormElement
      ? source : source instanceof Element && (source.form || source.closest("form"));
    if (!(form instanceof HTMLFormElement)
        || !form.hasAttribute("data-selecto-template-resume-url")) return;
    var root = form.closest("[data-selecto-template-instance]");
    var instanceId = root && root.dataset.selectoTemplateInstance;
    var sourceId = form.getAttribute("data-native-source")
      || form.getAttribute("data-selecto-template-source");
    if (!instanceId || !sourceId || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(sourceId)) return;
    var action;
    var resume;
    try {
      action = new URL(localSelectoUrl(form.getAttribute("action")));
      resume = new URL(localSelectoUrl(form.getAttribute("data-selecto-template-resume-url")));
    } catch (_error) { return; }
    var suffix = "/sources/" + sourceId;
    if (action.origin !== window.location.origin
        || resume.origin !== window.location.origin
        || !action.pathname.endsWith(suffix)
        || resume.pathname !== action.pathname.slice(0, -suffix.length)
        || resume.search || resume.hash
        || !resume.pathname.endsWith("/" + instanceId)) return;
    var key = "selecto:template:source-recovery:" + instanceId + ":" + sourceId;
    try {
      if (ctx.response && ctx.response.status >= 200 && ctx.response.status < 300) {
        window.sessionStorage.removeItem(key);
        return;
      }
      if (ctx.response || typeof ctx.status !== "string"
          || !ctx.status.startsWith("error:")) return;
      var lastAttempt = Number(window.sessionStorage.getItem(key));
      if (lastAttempt > 0 && Date.now() - lastAttempt < 30_000) {
        showTemplateSourceNetworkError(form);
        return;
      }
      window.sessionStorage.setItem(key, String(Date.now()));
    } catch (_error) {
      showTemplateSourceNetworkError(form);
      return;
    }
    window.location.assign(resume.href);
  }

  clearResolvedTemplateSourceRecoveryMarkers();

  document.addEventListener("submit", function (event) {
    var info = templateEventFormInfo(event.target);
    if (!info) return;
    if (event.target.hasAttribute("hx-ws:send")
        && !templateWebSocketCanSend(event.target)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      submitWithoutWebSocket(event.target);
      return;
    }
    var entry = templateEventQueues.get(info.key);
    if (!entry) {
      entry = {
        key: info.key,
        instance_id: info.instance_id,
        component_id: info.component_id,
        event: info.event,
        in_flight_event_id: info.event_id,
        pending: []
      };
      templateEventQueues.set(info.key, entry);
      templateEventKeysById.set(info.event_id, info.key);
      return;
    }
    if (!entry.in_flight_event_id) {
      entry.in_flight_event_id = info.event_id;
      templateEventKeysById.set(info.event_id, info.key);
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    if (entry.pending.length >= templateEventQueueLimit) {
      emitTemplateQueueEvent("selecto:template:queue:overflow", entry, "queue_full");
      return;
    }
    entry.pending.push({value: info.value, form_revision: info.form_revision});
  }, true);

  document.addEventListener("htmx:before:request", function (event) {
    var ctx = event.detail && event.detail.ctx;
    var source = ctx && ctx.sourceElement;
    var form = source instanceof HTMLFormElement
      ? source : source instanceof Element && (source.form || source.closest("form"));
    var eventId = form && form.querySelector('input[name="event_id"]');
    if (eventId && templateEventKeysById.has(eventId.value)) {
      ctx.selectoTemplateEventId = eventId.value;
    }
  });

  document.addEventListener("htmx:finally:request", function (event) {
    var ctx = event.detail && event.detail.ctx;
    recoverLostTemplateSource(ctx);
    var metadata = httpTemplateMetadata(ctx);
    var eventId = ctx && ctx.selectoTemplateEventId;
    if (!eventId || !templateEventKeysById.has(eventId)) return;
    var status = ctx && ctx.response && ctx.response.status;
    completeTemplateEvent(
      eventId,
      status >= 200 && status < 300
        && metadata && metadata.event_id === eventId
    );
  });

  document.addEventListener("htmx:ws:close", function (event) {
    var root = event.target && event.target.querySelector
      && event.target.querySelector("[data-selecto-template-instance]");
    if (root) {
      cancelTemplateEventQueuesForInstance(
        root.dataset.selectoTemplateInstance, "connection_closed"
      );
    }
  });

  document.addEventListener("htmx:ws:error", function (event) {
    var root = event.target && event.target.querySelector
      && event.target.querySelector("[data-selecto-template-instance]");
    if (root) {
      cancelTemplateEventQueuesForInstance(
        root.dataset.selectoTemplateInstance, "connection_error"
      );
    }
  });

  function markTemplateControlEdited(control) {
    if (!templateControlKey(control)
        || !control.closest("[data-selecto-template-instance]")) return;
    var draftValue = control instanceof HTMLInputElement
        && (control.type === "checkbox" || control.type === "radio")
      ? String(control.checked)
      : control instanceof HTMLSelectElement && control.multiple
        ? Array.from(control.selectedOptions, function (option) {
            return option.value;
          }).join("\u0000")
        : control.value;
    if (templateControlDraftValues.get(control) === draftValue) return;
    templateControlDraftValues.set(control, draftValue);
    control.setAttribute("data-selecto-template-dirty", "true");
    if (control.form && templateEventFormInfo(control.form)) {
      advanceTemplateEventFormRevision(control.form);
    }
  }

  document.addEventListener("input", function (event) {
    var control = event.target;
    markTemplateControlEdited(control);
  });

  document.addEventListener("change", function (event) {
    var control = event.target;
    markTemplateControlEdited(control);
  });

  window.addEventListener("pageshow", function (event) {
    if (!event.persisted
        || !document.querySelector("[data-selecto-template-instance]")) return;
    // A private template restored from bfcache contains the previous session's
    // rendered DOM. Reload it so the host resolves tenant/session authority again.
    window.location.reload();
  });

  // Source: catalog.js
  document.addEventListener("click", async function (event) {
    var button = event.target.closest("[data-sc-catalog-copy]");
    if (!button) return;
    var text = document.getElementById(button.dataset.scCatalogCopy);
    var status = button.parentElement.querySelector("[data-sc-catalog-copy-status]");
    if (!text || !status) return;
    try {
      await navigator.clipboard.writeText(text.textContent);
      status.textContent = button.dataset.scCopied;
    } catch (_) {
      status.textContent = button.dataset.scCopyFailed;
    }
  });
})();
