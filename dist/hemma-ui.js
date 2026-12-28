/*! hemma-ui 4.1.0 */
var Hemma = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/js/index.js
  var index_exports = {};
  __export(index_exports, {
    getTheme: () => getTheme,
    init: () => init,
    setTheme: () => setTheme,
    version: () => version
  });

  // src/js/dom.js
  function delegate(type, selector, handler, options) {
    document.addEventListener(
      type,
      (event) => {
        if (!(event.target instanceof Element)) return;
        const match = event.target.closest(selector);
        if (match) handler(event, match);
      },
      options
    );
  }
  function findAll(root, selector) {
    const found = [...root.querySelectorAll(selector)];
    if (root instanceof Element && root.matches(selector)) found.unshift(root);
    return found;
  }
  var prepared = /* @__PURE__ */ new WeakMap();
  function once(element, name) {
    const names = prepared.get(element) ?? /* @__PURE__ */ new Set();
    if (names.has(name)) return false;
    prepared.set(element, names.add(name));
    return true;
  }
  var pageLanguage = () => document.documentElement.lang || void 0;

  // src/js/menu.js
  var GAP = 4;
  var MARGIN = 8;
  var panelOf = (menu) => menu.querySelector(":scope > .hm-menu__panel");
  var openMenus = () => document.querySelectorAll("details.hm-menu[open]");
  function closeMenu(menu, { restoreFocus = false } = {}) {
    menu.open = false;
    if (restoreFocus) menu.querySelector(":scope > summary").focus();
  }
  function place(menu) {
    const panel = panelOf(menu);
    if (!panel) return;
    const trigger = menu.querySelector(":scope > summary").getBoundingClientRect();
    Object.assign(panel.style, { position: "fixed", right: "auto", bottom: "auto" });
    const { width, height } = panel.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const start2 = panel.classList.contains("hm-menu__panel--start");
    const left = start2 ? trigger.left : trigger.right - width;
    const below = trigger.bottom + GAP;
    const above = trigger.top - GAP - height;
    const lowest = window.innerHeight - MARGIN - height;
    const top = below <= lowest ? below : above >= MARGIN ? above : Math.max(MARGIN, lowest);
    panel.style.left = `${Math.max(MARGIN, Math.min(left, viewportWidth - width - MARGIN))}px`;
    panel.style.top = `${top}px`;
  }
  function visibleItems(menu) {
    return [...panelOf(menu).querySelectorAll("a[href], button:not(:disabled)")].filter(
      (item) => item.getClientRects().length > 0
    );
  }
  function monthFrom(month, step) {
    const cells = [...month.closest(".hm-month-picker__months").children];
    let index = cells.indexOf(month.closest("li")) + step;
    while (cells[index] && !cells[index].querySelector("a[href]")) index += step;
    return cells[index]?.querySelector("a[href]") ?? month;
  }
  document.addEventListener(
    "toggle",
    (event) => {
      const menu = event.target;
      if (!(menu instanceof Element) || !menu.matches("details.hm-menu") || !panelOf(menu)) return;
      if (menu.open) {
        for (const other of openMenus()) if (other !== menu) closeMenu(other);
        place(menu);
      } else {
        panelOf(menu).removeAttribute("style");
      }
    },
    true
  );
  for (const type of ["scroll", "resize"]) {
    window.addEventListener(type, () => openMenus().forEach(place), { capture: true, passive: true });
  }
  var pressed = null;
  document.addEventListener("pointerdown", (event) => {
    pressed = event.target;
    for (const menu of openMenus()) if (!menu.contains(event.target)) closeMenu(menu);
  });
  for (const type of ["click", "pointercancel", "keydown"]) {
    document.addEventListener(type, () => pressed = null, true);
  }
  delegate("focusout", "details.hm-menu[open]", (event, menu) => {
    if (menu.contains(pressed)) return;
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) closeMenu(menu);
  });
  delegate("click", ".hm-menu__item", (event, item) => {
    closeMenu(item.closest(".hm-menu"), { restoreFocus: item === document.activeElement });
  });
  delegate("keydown", "details.hm-menu", (event, menu) => {
    if (event.key === "Escape" && menu.open) {
      event.preventDefault();
      event.stopPropagation();
      closeMenu(menu, { restoreFocus: true });
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const inGrid = Boolean(event.target.closest(".hm-month-picker__months"));
    const steps = inGrid ? { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 } : { ArrowDown: 1, ArrowUp: -1 };
    if (!(event.key in steps) && event.key !== "Home" && event.key !== "End") return;
    const onTrigger = event.target.closest("summary") !== null;
    if (onTrigger && event.key !== "ArrowDown") return;
    event.preventDefault();
    if (onTrigger) {
      menu.open = true;
      const items2 = visibleItems(menu);
      (items2.find((item) => item.matches("[aria-current]")) ?? items2[0])?.focus();
      return;
    }
    const items = inGrid ? visibleItems(menu).filter((item) => item.matches(".hm-month-picker__month")) : visibleItems(menu);
    const last = items.length - 1;
    const index = items.indexOf(document.activeElement);
    let next;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else if (inGrid) next = items.indexOf(monthFrom(event.target, steps[event.key]));
    else next = (index + steps[event.key] + items.length) % items.length;
    items[next]?.focus();
  });

  // src/js/dialog.js
  var SLOT = "data-hm-slot-";
  var openers = /* @__PURE__ */ new WeakMap();
  var originals = /* @__PURE__ */ new WeakMap();
  function reset(dialog) {
    const form = dialog.querySelector("form[data-hm-dialog-form]");
    if (!originals.has(dialog)) {
      const slots = [...dialog.querySelectorAll("[data-hm-slot]")];
      originals.set(dialog, {
        texts: slots.map((slot) => [slot, slot.textContent]),
        action: form?.getAttribute("action")
      });
    }
    const { texts, action } = originals.get(dialog);
    for (const [slot, text2] of texts) slot.textContent = text2;
    if (action != null) form?.setAttribute("action", action);
    else form?.removeAttribute("action");
  }
  function fill(dialog, opener) {
    for (const { name, value } of opener.attributes) {
      if (!name.startsWith(SLOT)) continue;
      const slot = name.slice(SLOT.length);
      for (const target of dialog.querySelectorAll(`[data-hm-slot="${CSS.escape(slot)}"]`)) {
        target.textContent = value;
      }
    }
    if (opener.dataset.hmAction) {
      dialog.querySelector("form[data-hm-dialog-form]")?.setAttribute("action", opener.dataset.hmAction);
    }
  }
  delegate("click", "[data-hm-dialog-open]", (event, opener) => {
    const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
    const dialog = document.getElementById(opener.dataset.hmDialogOpen);
    if (newTab || event.defaultPrevented || !(dialog instanceof HTMLDialogElement) || dialog.open) return;
    event.preventDefault();
    reset(dialog);
    fill(dialog, opener);
    openers.set(dialog, opener.closest(".hm-menu")?.querySelector("summary") ?? opener);
    dialog.dispatchEvent(new CustomEvent("hm:dialog-open", { bubbles: true, detail: { opener } }));
    dialog.showModal();
  });
  delegate("click", "[data-hm-dialog-close]", (event, button) => {
    const dialog = button.closest("dialog");
    if (!dialog?.open) return;
    event.preventDefault();
    dialog.close();
  });
  var backdrop = null;
  function backdropAt(event) {
    const dialog = event.target;
    if (!(dialog instanceof HTMLDialogElement) || !dialog.matches(".hm-dialog[open]")) return null;
    const box = dialog.getBoundingClientRect();
    const inside = event.clientX >= box.left && event.clientX <= box.right && event.clientY >= box.top && event.clientY <= box.bottom;
    return inside ? null : dialog;
  }
  document.addEventListener("pointerdown", (event) => backdrop = backdropAt(event));
  document.addEventListener("click", (event) => {
    if (backdrop && backdropAt(event) === backdrop) backdrop.close();
    backdrop = null;
  });
  document.addEventListener(
    "close",
    (event) => {
      openers.get(event.target)?.focus();
      openers.delete(event.target);
    },
    true
  );

  // src/js/tab-bar.js
  document.addEventListener("focusin", ({ target }) => {
    const nav = document.querySelector(".hm-tab-bar");
    if (!nav || nav.contains(target) || target.closest("dialog") || !target.matches(":focus-visible")) return;
    const limit = nav.getBoundingClientRect();
    if (limit.height === 0) return;
    requestAnimationFrame(() => {
      const { top, bottom } = target.getBoundingClientRect();
      if (bottom > limit.top) window.scrollBy(0, Math.min(bottom - limit.top + 16, top));
    });
  });

  // src/js/filter-bar.js
  var narrow = window.matchMedia("(width < 37.5em)");
  var FIELDS = ".hm-filter-bar__fields";
  document.addEventListener("hm:dialog-open", (event) => {
    const dialog = event.target;
    const bar = dialog.closest("[data-hm-filter-bar]");
    const slot = dialog.querySelector("[data-hm-filter-slot]");
    const fields = bar?.querySelector(`:scope > ${FIELDS}`);
    if (slot && fields) slot.append(fields);
  });
  function restore(dialog) {
    const bar = dialog.closest("[data-hm-filter-bar]");
    const fields = dialog.querySelector(`[data-hm-filter-slot] > ${FIELDS}`);
    if (!bar || !fields) return;
    const opener = bar.querySelector(":scope > .hm-filter-bar__open");
    opener.before(fields);
    if (opener.getClientRects().length === 0) fields.querySelector("input, select, textarea, button")?.focus();
  }
  document.addEventListener(
    "close",
    (event) => {
      if (event.target instanceof HTMLDialogElement) restore(event.target);
    },
    true
  );
  narrow.addEventListener("change", () => {
    if (narrow.matches) return;
    document.querySelectorAll("[data-hm-filter-bar] dialog[open]").forEach((dialog) => dialog.close());
  });

  // src/js/form.js
  var sent = /* @__PURE__ */ new Map();
  document.addEventListener("submit", (event) => {
    const form = event.target;
    if (!form.matches("[data-hm-submit-once]")) return;
    if (sent.has(form)) {
      event.preventDefault();
      return;
    }
    if (event.defaultPrevented) return;
    const button = event.submitter;
    sent.set(form, null);
    if (!button?.matches(".hm-button")) return;
    const label = button.querySelector("[data-hm-button-label]") ?? button;
    const original = label.innerHTML;
    sent.set(form, () => {
      button.removeAttribute("aria-busy");
      label.innerHTML = original;
    });
    button.setAttribute("aria-busy", "true");
    if (button.dataset.hmBusyLabel) label.textContent = button.dataset.hmBusyLabel;
  });
  var PLACE = "hm-place";
  document.addEventListener("change", ({ target }) => {
    if (!target.matches("form[data-hm-submit-on-change] :is([type=checkbox], [type=radio], select)")) return;
    try {
      sessionStorage.setItem(PLACE, JSON.stringify({ path: location.pathname, top: scrollY, name: target.name, value: target.value }));
    } catch {
    }
    target.form.requestSubmit();
  });
  function returnToPlace() {
    let place2;
    try {
      place2 = JSON.parse(sessionStorage.getItem(PLACE));
      sessionStorage.removeItem(PLACE);
    } catch {
      return;
    }
    if (place2?.path !== location.pathname) return;
    scrollTo({ top: place2.top, behavior: "instant" });
    const controls = document.querySelectorAll("form[data-hm-submit-on-change] :is(input, select)");
    [...controls].find(({ name, value }) => name === place2.name && value === place2.value)?.focus({ preventScroll: true });
  }
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    for (const reset2 of sent.values()) reset2?.();
    sent.clear();
  });

  // src/js/validate.js
  var script = document.currentScript?.src;
  var shown = /* @__PURE__ */ new Map();
  var count = 0;
  var focused = false;
  var groupOf = (control) => control.type === "radio" && control.name ? [...control.form.elements].filter(({ type, name }) => type === "radio" && name === control.name) : [control];
  var keyOf = (control) => groupOf(control)[0];
  function text(control) {
    const { hmError, hmErrorMissing } = (groupOf(control).find(({ dataset }) => dataset.hmError) ?? control).dataset;
    if (control.validity.customError) return control.validationMessage;
    return control.validity.valueMissing && hmErrorMissing || hmError || control.validationMessage;
  }
  function icon() {
    const known = document.querySelector('use[href*="icons.svg"]')?.getAttribute("href").split("#")[0];
    const holder = document.createElement("template");
    holder.innerHTML = '<svg class="hm-icon" aria-hidden="true"><use></use></svg>';
    holder.content.querySelector("use").setAttribute("href", `${known ?? (script ? new URL("icons.svg", script) : "")}#error`);
    return holder.content.firstChild;
  }
  var ids = (element) => (element.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);
  function show(control) {
    const key = keyOf(control);
    let error = shown.get(key);
    if (!error) {
      const target = control.type === "radio" && control.closest("fieldset") || control;
      const old = ids(target).map((id) => document.getElementById(id)).find((element) => element?.matches(".hm-field__error"));
      const message = old ?? document.createElement("p");
      if (!old) {
        message.className = "hm-field__error";
        message.id = `hm-error-${count += 1}`;
        const field = control.closest(".hm-form__row--items") ?? control.closest(".hm-field");
        if (field) field.append(message);
        else (control.closest(".hm-file-upload, .hm-input-group, .hm-select-wrap, .hm-choice") ?? control).after(message);
        target.setAttribute("aria-describedby", [...ids(target), message.id].join(" "));
      }
      const marked = control.closest(".hm-segmented-control") ? [target] : groupOf(control);
      for (const element of marked) element.setAttribute("aria-invalid", "true");
      error = { target, message, marked };
      shown.set(key, error);
    }
    const words = document.createElement("span");
    words.textContent = text(control);
    if (error.message.textContent.trim() !== words.textContent) error.message.replaceChildren(icon(), words);
  }
  function clear(key) {
    const { target, message, marked } = shown.get(key);
    const left = ids(target).filter((id) => id !== message.id);
    if (left.length) target.setAttribute("aria-describedby", left.join(" "));
    else target.removeAttribute("aria-describedby");
    for (const element of marked) element.removeAttribute("aria-invalid");
    message.remove();
    shown.delete(key);
  }
  function clearIn(root) {
    for (const key of [...shown.keys()]) if (root.contains(key) || key.form === root || !key.isConnected) clear(key);
  }
  document.addEventListener(
    "invalid",
    (event) => {
      const control = event.target;
      if (event.defaultPrevented || !control.form) return;
      event.preventDefault();
      show(control);
      if (focused) return;
      focused = true;
      setTimeout(() => focused = false);
      control.focus();
    },
    true
  );
  function update({ target }) {
    if (!target.form || !target.validity) return;
    const key = keyOf(target);
    if (!shown.has(key)) return;
    if (target.validity.valid) clear(key);
    else show(target);
  }
  var accepts = (accept, { name, type }) => !accept.trim() || accept.toLowerCase().split(",").map((part) => part.trim()).some(
    (part) => part.startsWith(".") ? name.toLowerCase().endsWith(part) : part.endsWith("/*") ? type.startsWith(part.slice(0, -1)) : type === part
  );
  delegate("change", "input[type=file][data-hm-error]", (_, input) => {
    const limit = Number(input.dataset.hmMaxSize) || Infinity;
    const wrong = [...input.files].some((file) => !accepts(input.accept, file) || file.size > limit * 1024 * 1024);
    input.setCustomValidity(wrong ? input.dataset.hmError : "");
    if (wrong && input.form && !input.form.noValidate) show(input);
  });
  document.addEventListener("input", update);
  document.addEventListener("change", update);
  document.addEventListener("reset", ({ target }) => {
    clearIn(target);
    for (const control of target.elements) if (control.type === "file" && control.dataset.hmError) control.setCustomValidity("");
  });
  document.addEventListener("close", ({ target }) => clearIn(target), true);

  // src/js/banner.js
  delegate("click", "[data-hm-dismiss]", (event, button) => {
    const banner = button.closest(".hm-banner");
    if (!banner) return;
    const main = banner.closest("main") ?? document.querySelector("main");
    banner.remove();
    if (main) {
      if (!main.hasAttribute("tabindex")) main.tabIndex = -1;
      main.focus({ preventScroll: true });
    }
  });

  // src/js/file.js
  var hasFiles = (event) => event.dataTransfer?.types.includes("Files");
  var inputOf = (area) => area.querySelector("input[type=file]:not(:disabled)");
  delegate("dragover", ".hm-file-upload", (event, area) => {
    if (!hasFiles(event) || !inputOf(area)) return;
    event.preventDefault();
    area.toggleAttribute("data-hm-dragging", true);
  });
  delegate("dragleave", ".hm-file-upload", (event, area) => {
    if (!area.contains(event.relatedTarget)) area.removeAttribute("data-hm-dragging");
  });
  delegate("drop", ".hm-file-upload", (event, area) => {
    const input = inputOf(area);
    if (!hasFiles(event) || !input) return;
    event.preventDefault();
    area.removeAttribute("data-hm-dragging");
    const files = new DataTransfer();
    for (const file of event.dataTransfer.files) {
      files.items.add(file);
      if (!input.multiple) break;
    }
    input.files = files.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });

  // src/js/filter-list.js
  function filter(input) {
    const list = document.getElementById(input.dataset.hmFilterList);
    if (!list) return;
    const query = input.value.trim().toLocaleLowerCase(pageLanguage());
    let shown2 = 0;
    for (const item of list.children) {
      item.hidden = !item.textContent.toLocaleLowerCase(pageLanguage()).includes(query);
      if (!item.hidden) shown2 += 1;
    }
    const empty = document.querySelector(`[data-hm-filter-empty="${CSS.escape(list.id)}"]`);
    if (empty) empty.hidden = shown2 > 0;
  }
  delegate("input", "input[data-hm-filter-list]", (event, input) => filter(input));
  window.addEventListener("pageshow", () => {
    for (const input of document.querySelectorAll("input[data-hm-filter-list]")) if (input.value) filter(input);
  });
  delegate("keydown", "input[data-hm-filter-list]", (event) => {
    if (event.key === "Enter") event.preventDefault();
  });

  // src/js/print.js
  delegate("click", "[data-hm-print]", () => window.print());

  // src/js/table.js
  var ALL = "[data-hm-select-all]";
  var ROW = "[data-hm-select-row]";
  function updateSelection(area) {
    const rows = [...area.querySelectorAll(ROW)].filter((box) => !box.disabled);
    const count2 = rows.filter((box) => box.checked).length;
    for (const all of area.querySelectorAll(ALL)) {
      all.checked = count2 > 0 && count2 === rows.length;
      all.indeterminate = count2 > 0 && count2 < rows.length;
    }
    for (const text2 of area.querySelectorAll("[data-hm-selection-count]")) {
      text2.textContent = (text2.dataset.hmSelectionCount || "{count} selected").replace("{count}", count2);
    }
    for (const actions of area.querySelectorAll("[data-hm-selection-actions]")) {
      actions.hidden = count2 === 0;
    }
  }
  delegate("change", `${ALL}, ${ROW}`, (event, box) => {
    const area = box.closest("[data-hm-selection]");
    if (!area) return;
    if (box.matches(ALL)) {
      for (const row of area.querySelectorAll(ROW)) if (!row.disabled) row.checked = box.checked;
    }
    updateSelection(area);
  });
  function sortValue(row, index, type) {
    const cell = row.cells[index];
    const value = cell?.dataset.hmSortValue ?? cell?.textContent.trim() ?? "";
    return type === "number" ? Number(value) : value;
  }
  function sortBy(table, heading) {
    const direction = heading.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";
    const sign = direction === "ascending" ? 1 : -1;
    const type = heading.dataset.hmSort;
    const text2 = new Intl.Collator(pageLanguage(), { numeric: true });
    const compare = type === "number" ? (a, b) => a - b : (a, b) => text2.compare(a, b);
    for (const body of table.tBodies) {
      const rows = [...body.rows].map((row) => [sortValue(row, heading.cellIndex, type), row]);
      rows.sort(([a], [b]) => sign * compare(a, b));
      body.append(...rows.map(([, row]) => row));
    }
    for (const other of heading.parentElement.cells) other.removeAttribute("aria-sort");
    heading.setAttribute("aria-sort", direction);
  }
  function initTables(root) {
    for (const heading of findAll(root, "th[data-hm-sort]")) {
      if (!once(heading, "sort")) continue;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "hm-table__sort";
      button.append(...heading.childNodes);
      heading.append(button);
      button.addEventListener("click", () => sortBy(heading.closest("table"), heading));
    }
    findAll(root, "[data-hm-selection]").forEach(updateSelection);
  }
  window.addEventListener("pageshow", () => {
    document.querySelectorAll("[data-hm-selection]").forEach(updateSelection);
  });

  // src/js/page-nav.js
  function initPageNavs(root) {
    for (const current of findAll(root, ".hm-segmented-control--pages > [aria-current]")) {
      const nav = current.parentElement;
      const [outer, inner] = [nav, current].map((element) => element.getBoundingClientRect());
      const room = 24;
      if (inner.right > outer.right) nav.scrollLeft += inner.right - outer.right + room;
      else if (inner.left < outer.left) nav.scrollLeft -= outer.left - inner.left + room;
    }
  }

  // src/js/month-picker.js
  function initMonthPickers(root) {
    for (const panel of findAll(root, ".hm-month-picker__panel")) {
      if (!once(panel, "month-picker")) continue;
      const years = [...panel.querySelectorAll(".hm-month-picker__year")];
      const [first, last] = [years[0], years.at(-1)].map((year) => Number(year?.querySelector(".hm-month-picker__year-header > span")?.textContent));
      if (first > last) years.reverse();
      const current = years.findIndex((year) => year.querySelector("[aria-current]"));
      const show2 = (index) => {
        years.forEach((year, position) => {
          year.hidden = position !== index;
          for (const button of year.querySelectorAll("[data-hm-year-step]")) {
            button.disabled = !years[position + Number(button.dataset.hmYearStep)];
          }
        });
      };
      panel.addEventListener("click", (event) => {
        const button = event.target.closest("[data-hm-year-step]");
        if (!button) return;
        const step = button.dataset.hmYearStep;
        const index = years.indexOf(button.closest(".hm-month-picker__year")) + Number(step);
        show2(index);
        const same = years[index].querySelector(`[data-hm-year-step="${step}"]`);
        (same.disabled ? years[index].querySelector("a, button:not(:disabled)") : same)?.focus();
      });
      show2(current === -1 ? years.length - 1 : current);
    }
  }

  // src/js/chart.js
  var HEIGHT = 240;
  var SVG = "http://www.w3.org/2000/svg";
  function svg(name, attributes = {}, ...children) {
    const element = document.createElementNS(SVG, name);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    element.append(...children);
    return element;
  }
  function html(name, className, ...children) {
    const element = document.createElement(name);
    if (className) element.className = className;
    element.append(...children);
    return element;
  }
  var localeOf = (figure) => figure.dataset.hmLocale || pageLanguage();
  var hueClass = ({ dataset }) => dataset.hmHue ? `hm-hue-${dataset.hmHue}` : "";
  var seriesClass = (heading, series) => series.length === 1 && !heading.dataset.hmHue ? "hm-chart__mark--page" : hueClass(heading);
  var textOf = (cell) => cell?.textContent.trim() ?? "";
  function nameOf(cell) {
    const link = cell.querySelector("a[href]");
    if (!link) return textOf(cell);
    const copy = html("a", "hm-link", textOf(cell));
    copy.href = link.getAttribute("href");
    return copy;
  }
  function hideDrawing(graphic) {
    const links = graphic.querySelector(".hm-chart__legend a");
    graphic.toggleAttribute("aria-hidden", false);
    for (const element of links ? graphic.querySelectorAll("svg") : [graphic]) element.setAttribute("aria-hidden", "true");
  }
  function valueOf(cell) {
    const value = cell?.dataset.hmValue ?? textOf(cell);
    return value === "" ? NaN : Number(value);
  }
  var pen;
  function widthOf(text2) {
    pen ??= document.createElement("canvas").getContext("2d");
    if (!pen) return text2.length * 7;
    pen.font = `13px ${getComputedStyle(document.body).fontFamily}`;
    return Math.max(Math.min(text2.length, 40) * 7, pen.measureText(text2).width * 1.1);
  }
  function shorten(text2, width) {
    if (widthOf(text2) <= width) return text2;
    const signs = [...text2];
    while (signs.length > 1 && widthOf(`${signs.join("")}…`) > width) signs.pop();
    return `${signs.join("").trimEnd()}…`;
  }
  function ticks(low, high, count2 = 4, zero = true) {
    let min = zero ? Math.min(0, low) : low;
    let max = zero ? Math.max(0, high) : high;
    if (min === max && zero) return [0, 1];
    if (min === max) [min, max] = [min - 1, max + 1];
    const rough = (max - min) / count2;
    const power = 10 ** Math.floor(Math.log10(rough));
    const step = [1, 2, 5, 10].find((factor) => factor * power >= rough) * power;
    const first = Math.floor(min / step);
    const last = Math.ceil(max / step);
    return Array.from({ length: last - first + 1 }, (_, index) => (first + index) * step);
  }
  var barPath = (x, width, base, end) => `M${x} ${base}V${end}H${x + width}V${base}Z`;
  function plot(table, figure, width) {
    const larger = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16 || 1;
    return drawPlot(table, figure, width / larger);
  }
  function drawPlot(table, figure, width) {
    const lines = figure.dataset.hmChart === "line";
    const [head] = table.tHead.rows;
    const series = [...head.cells].slice(1);
    const rows = [...table.tBodies[0].rows];
    const values = rows.flatMap((row) => [...row.cells].slice(1).map(valueOf)).filter(Number.isFinite);
    const steps = values.length ? ticks(Math.min(...values), Math.max(...values), 4, !lines) : [0, 1];
    let number = new Intl.NumberFormat(localeOf(figure));
    const format = (value) => number.format(value).replace("-", "−");
    if (Math.max(...steps.map((step) => format(step).length)) * 9 > width / 4) {
      const short = new Intl.NumberFormat(localeOf(figure), { notation: "compact" });
      if (new Set(steps.map((step) => short.format(step))).size === steps.length) number = short;
    }
    const names = rows.map((row) => textOf(row.cells[0]));
    const longest = Math.max(...steps.map((step) => format(step).length));
    const left = longest * 9 + 8;
    const top = 8;
    const band = (width - left) / rows.length;
    const labels = names.map((name) => shorten(name, Math.max(band - 8, Math.min(140, (width - left) / 2))));
    const every = Math.ceil((Math.max(...labels.map(widthOf)) + 8) / band);
    const centreOf = (rowIndex) => left + band * (rowIndex + 0.5);
    const placeOf = (rowIndex) => {
      const half = widthOf(labels[rowIndex]) / 2;
      return Math.max(half, Math.min(centreOf(rowIndex), width - half));
    };
    const apart = (one, other) => placeOf(other) - placeOf(one) >= (widthOf(labels[one]) + widthOf(labels[other])) / 2 + 8;
    let labelRows = !lines && rows.length <= 8 ? Math.min(every, rows.length) : 1;
    while (labelRows > 1 && labelRows < rows.length && !rows.every((_, index) => index + labelRows >= rows.length || apart(index, index + labelRows))) labelRows += 1;
    const height = HEIGHT + (labelRows - 1) * 16;
    const bottom = HEIGHT - 28;
    const low = steps[0];
    const high = steps.at(-1);
    const y = (value) => bottom - (value - low) / (high - low) * (bottom - top);
    const chart = svg("svg", { viewBox: `0 0 ${width} ${height}` });
    for (const step of steps) {
      chart.append(
        svg("line", { class: step === 0 ? "hm-chart__axis" : "hm-chart__grid", x1: left, x2: width, y1: y(step), y2: y(step) }),
        svg("text", { x: left - 8, y: y(step) + 4, "text-anchor": "end" }, format(step))
      );
    }
    const gap = 2;
    const bar = Math.max(2, Math.min(24, (band * 0.7 - gap * (series.length - 1)) / series.length));
    const group = bar * series.length + gap * (series.length - 1);
    const chosen = rows.some((row) => "hmSelected" in row.dataset);
    if (lines) {
      series.forEach((heading, index) => {
        let path = "";
        let last;
        rows.forEach((row, rowIndex) => {
          const value = valueOf(row.cells[index + 1]);
          if (!Number.isFinite(value)) return last = void 0;
          const joined = last === rowIndex - 1;
          path += `${joined ? "L" : "M"}${centreOf(rowIndex)} ${y(value)}${joined ? "" : "h0"}`;
          last = rowIndex;
        });
        chart.append(svg("path", { class: `hm-chart__line ${seriesClass(heading, series)}`, d: path }));
      });
    }
    rows.forEach((row, rowIndex) => {
      const centre = centreOf(rowIndex);
      const label = labels[rowIndex];
      const selected = "hmSelected" in row.dataset;
      if (labelRows > 1 || rowIndex % every === 0 && (rowIndex === 0 || centre + widthOf(label) / 2 <= width + 1)) {
        const x = labelRows > 1 ? placeOf(rowIndex) : centre;
        chart.append(svg("text", { x, y: HEIGHT - 8 + rowIndex % labelRows * 16, "text-anchor": "middle", class: selected ? "hm-chart__selected" : "" }, label));
      }
      series.forEach((heading, index) => {
        const cell = row.cells[index + 1];
        if (!Number.isFinite(valueOf(cell))) return;
        const title = svg("title", {}, `${names[rowIndex]}, ${textOf(heading)}: ${textOf(cell)}`);
        if (lines) {
          chart.append(svg("circle", { class: "hm-chart__point", cx: centre, cy: y(valueOf(cell)), r: 10 }, title));
          return;
        }
        const x = centre - group / 2 + index * (bar + gap);
        chart.append(
          svg("path", { class: `hm-chart__mark ${seriesClass(heading, series)}${chosen && !selected ? " hm-chart__mark--other" : ""}`, d: barPath(x, bar, y(0), y(valueOf(cell))) }, title)
        );
      });
    });
    const legend = series.map(
      (heading) => html("li", "", html("span", `hm-chart__swatch ${hueClass(heading)}`), nameOf(heading))
    );
    return series.length > 1 ? [html("ul", "hm-chart__legend", ...legend), chart] : [chart];
  }
  function drawDonut(table, figure, disc) {
    const size = 200;
    const outer = disc ? 84 : 96;
    const inner = 64;
    const rows = [...table.tBodies[0].rows].map((row) => ({
      row,
      name: nameOf(row.cells[0]),
      label: textOf(row.cells[0]),
      text: textOf(row.cells[1]),
      value: Math.max(0, valueOf(row.cells[1]) || 0)
    }));
    const total = rows.reduce((sum, { value }) => sum + value, 0);
    const percent = new Intl.NumberFormat(localeOf(figure), { style: "percent", maximumFractionDigits: 0 });
    const chart = svg("svg", { viewBox: `0 0 ${size} ${size}` });
    const slices = rows.filter(({ value }) => value > 0);
    const point = (radius, angle2) => `${size / 2 + radius * Math.sin(angle2)} ${size / 2 - radius * Math.cos(angle2)}`;
    let angle = 0;
    for (const { row, label, text: text2, value } of slices) {
      const sweep = value / total * 2 * Math.PI;
      const pad = slices.length > 1 ? Math.min(1 / outer, sweep / 4) : 1e-5;
      const [from, to] = [angle + pad, angle + sweep - pad];
      const large = to - from > Math.PI ? 1 : 0;
      chart.append(
        svg(
          "path",
          {
            class: `hm-chart__mark ${hueClass(row)}`,
            d: `M${point(outer, from)}A${outer} ${outer} 0 ${large} 1 ${point(outer, to)}L${point(inner, to)}A${inner} ${inner} 0 ${large} 0 ${point(inner, from)}Z`
          },
          svg("title", {}, `${label}: ${text2}, ${percent.format(value / total)}`)
        )
      );
      angle += sweep;
    }
    const { hmTotal, hmTotalLabel } = figure.dataset;
    if (hmTotal && !disc) {
      const text2 = svg("text", { class: "hm-chart__total", x: size / 2, y: size / 2 + (hmTotalLabel ? 0 : 7), "text-anchor": "middle" }, hmTotal);
      const room = inner * 1.7 / (widthOf(hmTotal) * 1.6);
      if (room < 1) text2.style.fontSize = `${Math.max(10, 20 * room)}px`;
      chart.append(text2);
    }
    if (hmTotalLabel && !disc) {
      chart.append(svg("text", { x: size / 2, y: size / 2 + 20, "text-anchor": "middle" }, shorten(hmTotalLabel, inner * 1.6)));
    }
    const legend = rows.map(
      ({ row, name, text: text2, value }) => html(
        "li",
        "",
        html("span", `hm-chart__swatch ${hueClass(row)}`),
        html("span", "hm-chart__legend-label", name),
        html("span", "hm-number", text2),
        html("span", "hm-chart__percent", total ? percent.format(value / total) : "–")
      )
    );
    return [chart, html("ul", "hm-chart__legend", ...legend)];
  }
  function initCharts(root) {
    for (const figure of findAll(root, "figure[data-hm-chart]")) {
      const table = figure.querySelector("table");
      if (!table?.tHead || !table.tBodies[0]?.rows.length || !once(figure, "chart")) continue;
      const graphic = html("div", "hm-chart__graphic");
      const data = figure.querySelector(".hm-chart__data");
      (data ?? table).before(graphic);
      if (figure.dataset.hmChart === "donut") {
        const disc = document.getElementById(figure.dataset.hmDisc);
        const [chart, legend] = drawDonut(table, figure, disc);
        if (disc) {
          chart.setAttribute("aria-hidden", "true");
          disc.append(chart);
          graphic.append(legend);
        } else {
          graphic.append(chart, legend);
        }
        hideDrawing(graphic);
        if (data) data.open = false;
        continue;
      }
      if (data) data.open = false;
      const draw = (width) => {
        const focused2 = [...graphic.querySelectorAll("a")].indexOf(document.activeElement);
        graphic.replaceChildren(...plot(table, figure, width));
        hideDrawing(graphic);
        if (focused2 >= 0) graphic.querySelectorAll("a")[focused2].focus({ preventScroll: true });
      };
      let drawn = Math.round(graphic.getBoundingClientRect().width);
      if (drawn > 0) draw(drawn);
      new ResizeObserver(([entry]) => {
        const width = Math.round(entry.contentRect.width);
        if (width === 0 || width === drawn) return;
        drawn = width;
        requestAnimationFrame(() => draw(width));
      }).observe(graphic);
    }
  }

  // src/js/disc.js
  function fit(disc, fact) {
    fact.style.fontSize = "";
    const room = disc.clientWidth * (disc.classList.contains("hm-disc--chart") ? 0.6 : 0.88);
    const range = document.createRange();
    range.selectNodeContents(fact);
    const { width } = range.getBoundingClientRect();
    if (width > room) fact.style.fontSize = `${parseFloat(getComputedStyle(fact).fontSize) * room / width}px`;
  }
  function initDiscs(root) {
    for (const disc of findAll(root, ".hm-disc")) {
      const fact = disc.querySelector(".hm-disc__fact");
      if (!fact || !once(disc, "disc")) continue;
      new ResizeObserver(() => fit(disc, fact)).observe(disc);
      document.fonts.ready.then(() => fit(disc, fact));
    }
  }

  // src/js/sidebar-store.js
  var SIDEBAR_KEY = "hemma-ui-sidebar";
  function readCollapsed() {
    try {
      return localStorage.getItem(SIDEBAR_KEY) === "collapsed";
    } catch {
      return false;
    }
  }
  function applyCollapsed(collapsed) {
    if (collapsed) document.documentElement.dataset.hmSidebar = "collapsed";
    else delete document.documentElement.dataset.hmSidebar;
  }

  // src/js/sidebar.js
  var KEY = "hemma-sidebar";
  function readPosition() {
    try {
      return Number(sessionStorage.getItem(KEY));
    } catch {
      return 0;
    }
  }
  function savePosition(position) {
    try {
      sessionStorage.setItem(KEY, String(position));
    } catch {
    }
  }
  function scrollerOf(element) {
    for (let parent = element; parent; parent = parent.parentElement) {
      if (parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY)) return parent;
      if (parent.matches(".hm-sidebar")) break;
    }
    return null;
  }
  function restore2(start2, current) {
    const scroller = scrollerOf(start2);
    if (!scroller) return null;
    scroller.scrollTop = readPosition();
    if (current) {
      const view = scroller.getBoundingClientRect();
      const link = current.getBoundingClientRect();
      if (link.top < view.top || link.bottom > view.bottom) {
        scroller.scrollTop += link.top - view.top - (view.height - link.height) / 2;
      }
    }
    return scroller;
  }
  function initSidebar(root) {
    applyCollapsed(readCollapsed());
    syncToggles(root);
    for (const sidebar of findAll(root, ".hm-sidebar")) {
      if (!once(sidebar, "sidebar")) continue;
      const nav = sidebar.querySelector("nav") ?? sidebar;
      let current = nav.querySelector('[aria-current]:not([aria-current="false"])');
      if (current && !current.getClientRects().length) current = current.closest(".hm-nav__sub")?.previousElementSibling ?? current;
      const start2 = current ?? nav;
      const scroller = restore2(start2, current);
      if (document.readyState !== "complete") {
        addEventListener("load", () => scrollerOf(start2) !== scroller && restore2(start2, current), { once: true });
      }
      addEventListener("pagehide", () => savePosition(scrollerOf(start2)?.scrollTop ?? 0));
    }
  }
  function syncToggles(root, collapsed = readCollapsed()) {
    for (const toggle of findAll(root, "[data-hm-sidebar-toggle]")) toggle.setAttribute("aria-expanded", String(!collapsed));
  }
  delegate("click", "[data-hm-sidebar-toggle]", () => {
    const collapsed = document.documentElement.dataset.hmSidebar !== "collapsed";
    try {
      if (collapsed) localStorage.setItem(SIDEBAR_KEY, "collapsed");
      else localStorage.removeItem(SIDEBAR_KEY);
    } catch {
    }
    applyCollapsed(collapsed);
    syncToggles(document, collapsed);
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== SIDEBAR_KEY) return;
    applyCollapsed(readCollapsed());
    syncToggles(document);
  });

  // src/js/theme-store.js
  var STORAGE_KEY = "hemma-ui-theme";
  function readTheme() {
    try {
      const theme = localStorage.getItem(STORAGE_KEY);
      return theme === "light" || theme === "dark" ? theme : "system";
    } catch {
      return "system";
    }
  }
  function applyTheme(theme) {
    if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
    else delete document.documentElement.dataset.theme;
  }

  // src/js/theme.js
  var CONTROL = "input[data-hm-theme]";
  function syncControls(root, theme = readTheme()) {
    for (const input of findAll(root, CONTROL)) input.checked = input.value === theme;
  }
  var getTheme = readTheme;
  function setTheme(theme) {
    try {
      if (theme === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, theme);
    } catch {
    }
    applyTheme(theme);
    syncControls(document, theme);
  }
  function initTheme(root) {
    if (findAll(root, CONTROL).length > 0) syncControls(root);
  }
  delegate("change", CONTROL, (event, input) => setTheme(input.value));
  delegate("click", "[data-hm-theme-toggle]", () => {
    const device = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    const next = (document.documentElement.dataset.theme ?? device) === "dark" ? "light" : "dark";
    setTheme(next === device ? "system" : next);
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== STORAGE_KEY) return;
    applyTheme(readTheme());
    syncControls(document);
  });

  // src/js/index.js
  var version = "4.1.0";
  function init(root = document) {
    initTables(root);
    initMonthPickers(root);
    initCharts(root);
    initDiscs(root);
    initTheme(root);
    initSidebar(root);
    initPageNavs(root);
  }
  document.documentElement.classList.add("hm-js");
  function start() {
    init();
    returnToPlace();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
  return __toCommonJS(index_exports);
})();
