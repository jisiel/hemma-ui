/*
 * Stands in for the server in the examples, so that they answer as they do in an app. Not part of Hemma UI.
 * A choice moves, a filter filters, and what is removed can be brought back. Where the answer would be another
 * page, a message says so. It is loaded on the pages of the catalogue and in the examples that have a page of their own.
 */
const rootOf = (element) => element.closest(".cat-example__preview") ?? (document.querySelector(".cat-main") ? null : document.body);
const all = (root, selector) => [...root.querySelectorAll(selector)];
const make = (tag, className, ...children) => {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.append(...children);
  return element;
};

/* What someone would call a control: its title or text, and its hidden text when that is all there is. */
function nameOf(control) {
  const text = (element) => element.textContent.replace(/\s+/g, " ").trim();
  const title = control.querySelector('[class$="__title"], [class$="__name"], [class$="__label"]');
  if (title) return text(title);
  const seen = control.cloneNode(true);
  for (const part of all(seen, ".hm-visually-hidden, .hm-badge")) part.remove();
  return text(seen) || text(control);
}

/* The message. An example inside a page shows it on that page, where it is in sight. */
const place = make("div", "cat-answer");
place.setAttribute("role", "status");
document.body.append(place);
let timer = 0;

const icon = (name) => {
  const sprite = document.querySelector('link[href$="hemma-ui.min.css"]').getAttribute("href").replace("hemma-ui.min.css", "icons.svg");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "hm-icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `${sprite}#${name}`);
  svg.append(use);
  return svg;
};

function showAnswer(text, tone, undo) {
  const banner = make("div", `hm-banner hm-tone-${tone}`, icon(tone === "info" ? "info" : "success"), make("div", "hm-banner__body", make("p", "", text)));
  if (undo) {
    const button = make("button", "hm-button hm-button--secondary", "Undo");
    button.type = "button";
    button.addEventListener("click", () => {
      place.replaceChildren();
      undo();
    });
    banner.append(button);
  }
  place.replaceChildren(banner);
  const leave = () => (place.matches(":hover, :focus-within") ? (timer = setTimeout(leave, 2000)) : place.replaceChildren());
  clearTimeout(timer);
  timer = setTimeout(leave, 8000);
}
window.showExampleAnswer = showAnswer;

const answer = (...message) => ((window.frameElement && window.parent.showExampleAnswer) || showAnswer)(...message);
const done = (text, undo) => answer(text, "positive", undo);
const opens = (control) => answer(`“${nameOf(control)}” opens a page in an app. This example has no page behind it.`, "info");

/* Selection is counted by Hemma UI when a box changes. */
function recount(area) {
  const box = area?.querySelector("[data-hm-select-row]") ?? area?.querySelector("[data-hm-select-all]");
  if (!box) return;
  if (box.matches("[data-hm-select-all]")) box.checked = false;
  box.dispatchEvent(new Event("change", { bubbles: true }));
}

function remove(items, text) {
  const places = items.map((item) => [item, item.parentNode, item.nextSibling]);
  const area = items[0].closest("[data-hm-selection]");
  for (const item of items) item.remove();
  recount(area);
  done(text, () => {
    for (const [item, parent, next] of places.reverse()) parent.insertBefore(item, next);
    recount(area);
  });
}

/* Choices: the pages of an app, segments and chips that are links. */
const BOOKINGS = {
  Coming: [["Laundry room", "Monday 08.00–11.00", "Booked", "positive"], ["Cargo bike", "Saturday 10.00–14.00", "Waiting", "accent"]],
  Earlier: [["Guest room", "12–14 December", "Used", "neutral"], ["Laundry room", "7 December 08.00–11.00", "Cancelled", "neutral"]],
};

function choose(link, group) {
  const root = rootOf(link);
  const current = group.querySelector("[aria-current]");
  if (!current || link === current) return;
  const name = nameOf(link);
  if (group.matches(".hm-nav, .hm-tab-bar, .hm-segmented-control--pages")) {
    const title = root.querySelector("h1");
    if (title?.textContent !== nameOf(current)) return opens(link);
    title.textContent = name;
  }
  link.setAttribute("aria-current", current.getAttribute("aria-current"));
  current.removeAttribute("aria-current");
  const rows = all(root, ".hm-list > li");
  if (BOOKINGS[name]) {
    rows.forEach((row, index) => {
      const [title, meta, status, tone] = BOOKINGS[name][index];
      row.querySelector(".hm-list-item__title").textContent = title;
      row.querySelector(".hm-list-item__meta").textContent = meta;
      const label = row.querySelector(".hm-status-label");
      label.textContent = status;
      label.className = `hm-status-label hm-tone-${tone}`;
    });
  } else if (group.matches(".hm-chips")) {
    showRows(root, (row) => name === "All" || row.querySelector(".hm-list-item__meta").textContent.includes(name));
    for (const list of all(root, ".hm-list")) list.parentElement.hidden = !list.children.length;
  }
}

/* Rows that do not match leave the list, as in an answer from the server, and come back in their places. */
const complete = new WeakMap();
function showRows(root, matches) {
  let [shown, total] = [0, 0];
  for (const list of all(root, ".hm-list")) {
    if (!complete.has(list)) complete.set(list, [...list.children]);
    const rows = complete.get(list);
    const right = rows.filter(matches);
    list.replaceChildren(...right);
    shown += right.length;
    total += rows.length;
  }
  return [shown, total];
}

/* A step to the page before or after. Without such a page it is text, not a link. */
function setStep(step, open, text) {
  const next = make(open ? "a" : "span", step.className, step.querySelector("svg"), make("span", "hm-visually-hidden", text));
  if (open) next.setAttribute("href", "#");
  else next.setAttribute("aria-disabled", "true");
  step.replaceWith(next);
  return next;
}

function chooseMonth(link) {
  const picker = link.closest(".hm-month-picker");
  const months = all(picker, ".hm-month-picker__month[href]").sort((a, b) => new Date(`1 ${a.ariaLabel}`) - new Date(`1 ${b.ariaLabel}`));
  const now = months.findIndex((month) => month.ariaCurrent);
  const steps = all(picker, ".hm-month-picker__step");
  const index = link.matches(".hm-month-picker__month") ? months.indexOf(link) : now + (link === steps[0] ? -1 : 1);
  months[now].removeAttribute("aria-current");
  months[index].setAttribute("aria-current", "date");
  const trigger = picker.querySelector(".hm-month-picker__trigger");
  [...trigger.childNodes].find((node) => node.nodeType === 3 && node.data.trim()).data = ` ${months[index].ariaLabel} `;
  setStep(steps[0], index > 0, index > 0 ? "Previous month" : "No earlier month");
  setStep(steps[1], index < months.length - 1, index < months.length - 1 ? "Next month" : "No later month");
  picker.querySelector("details").open = false;
  trigger.focus();
}

const DAY = 86400000;
let monday = Date.UTC(2026, 11, 28);
function chooseWeek(link) {
  monday += (link.rel === "prev" ? -7 : 7) * DAY;
  const date = (time, options) => new Date(time).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
  const year = new Date(monday + 3 * DAY).getUTCFullYear();
  const week = Math.floor((monday + 3 * DAY - Date.UTC(year, 0, 1)) / DAY / 7) + 1;
  const both = { day: "numeric", month: "short" };
  link.closest(".hm-month-picker").querySelector(".hm-month-picker__trigger").textContent = `Week ${week}, ${date(monday, both)} – ${date(monday + 6 * DAY, both)}`;
}

/* The table: sorting and pages. */
function sort(link) {
  const heading = link.closest("th");
  const table = heading.closest("table");
  const down = heading.ariaSort === "ascending";
  for (const other of all(table, "[aria-sort]")) other.removeAttribute("aria-sort");
  heading.setAttribute("aria-sort", down ? "descending" : "ascending");
  const text = (row) => row.cells[heading.cellIndex].textContent.trim();
  const rows = [...table.tBodies[0].rows].sort((a, b) => text(a).localeCompare(text(b)) * (down ? -1 : 1));
  table.tBodies[0].append(...rows);
}

const TASKS = [["Clean the oven", "Kitchen", 45], ["Vacuum all floors", "Whole home", 40], ["Sort the recycling", "Hall", 10], ["Rake the leaves", "Garden", 60], ["Wipe the shelves", "Kitchen", 25]];
const TOTAL = 27;
let pageNumber = 0;
let firstRows;

function turnPage(link) {
  const area = link.closest("form");
  const body = area.querySelector("tbody");
  firstRows ??= [...body.rows].map((row) => row.cloneNode(true));
  pageNumber += link.rel === "next" ? 1 : -1;
  const first = pageNumber * 2;
  const last = Math.min(first + 2, TOTAL);
  body.replaceChildren(...firstRows.slice(0, last - first).map((row, index) => {
    const copy = row.cloneNode(true);
    if (pageNumber === 0) return copy;
    const plain = firstRows.at(-1).cloneNode(true);
    const [name, room, minutes] = TASKS[(first + index) % TASKS.length];
    const day = new Date(Date.UTC(2026, 11, 21 - (first + index - 1) * 2));
    const spoken = `${name}, ${day.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}`;
    const box = plain.querySelector("input");
    box.removeAttribute("checked");
    box.checked = false;
    box.value = first + index + 1;
    box.setAttribute("aria-label", `Select ${spoken}`);
    plain.querySelector(".hm-table__date").textContent = day.toISOString().slice(0, 10);
    plain.querySelector("th").textContent = name;
    plain.cells[4].firstElementChild.textContent = room;
    plain.querySelector(".hm-number").textContent = `${minutes}\u00a0min`;
    plain.querySelector("summary .hm-visually-hidden").textContent = `Actions for ${spoken}`;
    return plain;
  }));
  const pages = area.querySelector(".hm-pagination");
  pages.firstElementChild.textContent = last - first > 1 ? `${first + 1}–${last} of ${TOTAL}` : `${last} of ${TOTAL}`;
  const [previous, next] = pages.querySelector(".hm-pagination__buttons").children;
  const back = setStep(previous, first > 0, first > 0 ? "Previous page" : "No previous page");
  const on = setStep(next, last < TOTAL, last < TOTAL ? "Next page" : "No next page");
  if (first > 0) back.rel = "prev";
  if (last < TOTAL) on.rel = "next";
  (link.rel === "next" && last < TOTAL ? on : first > 0 ? back : on).focus({ preventScroll: true });
  recount(area);
}

document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href="#"]');
  if (!link || !rootOf(link)) return pressed(event);
  event.preventDefault();
  if (link.matches("[data-hm-dialog-open]")) return;
  const menu = link.closest("details.hm-menu");
  if (link.matches(".hm-table__sort")) return sort(link);
  if (link.closest(".hm-pagination")) return turnPage(link);
  if (link.closest(".hm-month-picker")) return link.closest(".hm-month-picker").querySelector("details") ? chooseMonth(link) : chooseWeek(link);
  if (menu) menu.open = false;
  if (link.matches(".hm-chip--removable")) return remove([link.closest("li")], `Without “${nameOf(link)}” the page shows more.`);
  if (nameOf(link) === "Clear filters") return remove(all(link.closest("ul"), "li"), "The page shows everything again.");
  const group = link.closest(".hm-nav, .hm-tab-bar, .hm-segmented-control, .hm-chips");
  if (group) return choose(link, group);
  const item = link.closest("tr") ?? link.closest(".hm-list > li");
  if (item && /^Delete/.test(nameOf(link))) return remove([item], `“${(item.querySelector(".hm-list-item__title, th")).textContent}” was deleted.`);
  opens(link);
});

/* A button outside a form has nothing to send in the example. */
function pressed(event) {
  const button = event.target.closest("button");
  if (!button || !rootOf(button) || button.form || button.closest(".cat-answer, dialog") || button.ariaBusy) return;
  if ([...button.attributes].some(({ name }) => name.startsWith("data-")) || button.closest("[data-hm-sort]")) return;
  answer(`“${nameOf(button)}” sends its form in an app. This example has only the button.`, "info");
}

/* The board: a card goes on to the next group. */
const STEPS = ["Start", "Finish"];
function moveCard(card, section, sections, next = null) {
  const from = card.closest("section");
  section.querySelector(":scope > p")?.remove();
  section.insertBefore(card, next);
  if (!from.querySelector("article")) from.append(make("p", "hm-text hm-text--muted", "Nothing here."));
  const step = STEPS[sections.indexOf(section)];
  card.querySelector("form").hidden = !step;
  if (step) card.querySelector("button").firstChild.data = step;
}

/* Filters show the rows that have every chosen value. */
function filter(form) {
  const root = rootOf(form);
  form.querySelector("dialog[open]")?.close();
  const fields = all(form, "select").filter((select) => select.value);
  const values = [...new FormData(form).values()].map((value) => value.trim().toLowerCase()).filter(Boolean);
  const open = form.querySelector(".hm-filter-bar__open");
  if (open) open.lastChild.data = ` Filter (${fields.length})`;
  const [count, total] = showRows(root, (row) => values.every((value) => row.textContent.toLowerCase().includes(value)));
  if (!total) return answer(values.length ? "In an app the page now shows what matches." : "Write something to search for.", "info");
  answer(count ? `${count} of ${total} ${count === 1 ? "is" : "are"} shown.` : "Nothing matches. Choose something else, or search for less.", "info");
}

/* Several rows at once, marked as done or deleted. */
function changeSelected(form, action) {
  const boxes = all(form, "[data-hm-select-row]:checked");
  const rows = boxes.map((box) => box.closest("tr, li"));
  if (!rows.length) return;
  const count = rows.length === 1 ? "1 task was" : `${rows.length} tasks were`;
  if (action === "delete") return remove(rows, `${count} deleted.`);
  const before = rows.map((row) => [row, row.cloneNode(true)]);
  for (const row of rows) {
    row.querySelector("[data-hm-select-row]").checked = false;
    markAsDone(row);
  }
  recount(form);
  done(`${count} marked as done.`, () => {
    for (const [row, old] of before) row.replaceWith(old);
    recount(form);
  });
}

function markAsDone(row) {
  const list = row.matches("li");
  row.classList.add(list ? "hm-list-item--done" : "hm-table__row--done");
  if (list) {
    const meta = row.querySelector(".hm-list-item__meta");
    if (!meta.textContent.endsWith(", done")) meta.append(", done");
  } else row.querySelector(".hm-status-label").replaceChildren(make("span", "hm-status-mark hm-status-mark--done", icon("check")), "Done");
}

/* Rows in a form that can be added and removed. */
let rowNumber = 1;
function addRow(form) {
  const rows = all(form, ".hm-form__row--items");
  const row = rows.at(-1).cloneNode(true);
  rowNumber += 1;
  row.querySelector(".hm-field__error")?.remove();
  for (const label of all(row, "label")) label.htmlFor = label.htmlFor.replace(/\d+$/, rowNumber);
  for (const input of all(row, "input")) {
    input.id = input.id.replace(/\d+$/, rowNumber);
    input.value = "";
    input.removeAttribute("value");
    input.removeAttribute("aria-invalid");
    input.removeAttribute("aria-describedby");
  }
  row.querySelector("button .hm-visually-hidden").textContent = `Remove row ${rowNumber}`;
  rows.at(-1).after(row);
  row.querySelector("input").focus();
}

function saveRows(form) {
  for (const input of all(form, "[name=amount]")) {
    const right = /^\d+([.,]\d+)?$/.test(input.value.trim());
    const row = input.closest(".hm-form__row--items");
    row.querySelector(".hm-field__error")?.remove();
    input.toggleAttribute("aria-invalid", false);
    if (right) continue;
    const error = make("p", "hm-field__error", icon("error"), " Write the amount as a number.");
    error.id = `${input.id}-error`;
    row.append(error);
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", error.id);
  }
  const wrong = form.querySelector("[aria-invalid=true]");
  if (wrong) wrong.focus();
  else done("The ingredients were saved.");
}

/* Forms. Hemma UI has already checked the fields, and stops a form that is not right. */
document.addEventListener("submit", (event) => {
  const { target: form, submitter } = event;
  if (form.method === "dialog") return;
  const sentTwice = event.defaultPrevented;
  event.preventDefault();
  const root = rootOf(form);
  if (!root || sentTwice) return;
  if (form.matches("[data-hm-submit-on-change]") && !submitter) return; // The choice itself has already changed.

  const board = form.closest(".hm-grid--board");
  if (board) {
    const sections = [...board.children];
    const card = form.closest("article");
    const from = card.closest("section");
    const next = card.nextElementSibling;
    const to = sections[sections.indexOf(from) + 1];
    moveCard(card, to, sections);
    if (!card.querySelector("form").hidden) submitter.focus();
    return done(`“${nameOf(card.querySelector("a"))}” was moved to ${to.querySelector("h2").textContent}.`, () => moveCard(card, from, sections, next));
  }
  if (form.matches(".hm-filter-bar")) return filter(form);
  if (form.matches("[data-hm-selection]")) return changeSelected(form, submitter?.value);
  if (submitter?.name === "add") return addRow(form);
  if (submitter?.name === "remove") {
    const rows = all(form, ".hm-form__row--items");
    const row = submitter.closest(".hm-form__row--items");
    if (rows.length > 1) return remove([row], "The row was removed.");
    addRow(form);
    return row.remove();
  }
  if (form.querySelector(".hm-form__row--items")) return saveRows(form);
  if (form.closest(".hm-banner")) return remove([form.closest(".hm-banner")], "The readings were removed again.");
  if (form.matches(".hm-list-item__row")) {
    const row = form.closest("li");
    const old = row.cloneNode(true);
    markAsDone(row);
    submitter.remove();
    return done(`“${row.querySelector(".hm-list-item__title").textContent}” is done.`, () => row.replaceWith(old));
  }
  if (form.matches("[data-hm-submit-once]")) {
    // In an app the next page takes over. Coming back to a page is what makes the button ready again.
    setTimeout(() => {
      window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }));
      done("The form was saved.");
    }, 1500);
    return;
  }

  const file = form.querySelector("input[type=file]")?.files[0];
  const text = form.querySelector("input:not([type]), input[type=text]")?.value.trim();
  const choice = form.querySelector("input[type=radio]:checked");
  const message = file ? `“${file.name}” was received.`
    : form.querySelector("[type=password]") ? `${text} is signed in.`
    : submitter?.matches(".hm-button--danger-solid") ? `“${form.querySelector("[data-hm-slot=item]").textContent.split(" · ")[0]}” was deleted.`
    : text ? `“${text}” was saved.`
    : choice ? `“${nameOf(choice.parentElement)}” was saved for this person.`
    : { "Sign out": "You are signed out.", Duplicate: "The task was copied." }[nameOf(submitter ?? form)] ?? "The form was saved.";
  const menu = form.closest("details.hm-menu");
  if (menu) menu.open = false;
  form.closest("dialog")?.close();
  if (text) form.reset();
  done(message);
});

/* A list to tick beside its progress, with one list for each part of the day. */
const DAY_PARTS = { morning: ["Eat breakfast", "Brush teeth", "Pack the bag"], evening: ["Do the homework", "Lay out clothes", "Brush teeth"] };
document.addEventListener("change", ({ target }) => {
  const root = rootOf(target);
  const progress = root?.querySelector(".hm-progress-row");
  const boxes = root ? all(root, ".hm-option-list .hm-checkbox") : [];
  if (!progress || !boxes.length) return;
  if (DAY_PARTS[target.value]) {
    boxes.forEach((box, index) => {
      box.checked = false;
      box.parentElement.querySelector(".hm-option__label").textContent = DAY_PARTS[target.value][index];
    });
    progress.querySelector(".hm-progress-row__label").textContent = nameOf(target.parentElement);
  }
  const ticked = boxes.filter((box) => box.checked).length;
  progress.querySelector("progress").value = ticked;
  progress.querySelector(".hm-progress-row__value").textContent = `${ticked} of ${boxes.length} done`;
});
