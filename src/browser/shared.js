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
