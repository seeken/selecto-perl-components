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
