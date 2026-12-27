import { delegate, findAll, once, pageLanguage } from "./dom.js";

const ALL = "[data-hm-select-all]";
const ROW = "[data-hm-select-row]";

function updateSelection(area) {
  const rows = [...area.querySelectorAll(ROW)].filter((box) => !box.disabled);
  const count = rows.filter((box) => box.checked).length;
  for (const all of area.querySelectorAll(ALL)) {
    all.checked = count > 0 && count === rows.length;
    all.indeterminate = count > 0 && count < rows.length;
  }
  for (const text of area.querySelectorAll("[data-hm-selection-count]")) {
    text.textContent = (text.dataset.hmSelectionCount || "{count} selected").replace("{count}", count);
  }
  for (const actions of area.querySelectorAll("[data-hm-selection-actions]")) {
    actions.hidden = count === 0;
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
  const text = new Intl.Collator(pageLanguage(), { numeric: true });
  const compare = type === "number" ? (a, b) => a - b : (a, b) => text.compare(a, b);
  for (const body of table.tBodies) {
    const rows = [...body.rows].map((row) => [sortValue(row, heading.cellIndex, type), row]);
    rows.sort(([a], [b]) => sign * compare(a, b));
    body.append(...rows.map(([, row]) => row));
  }
  for (const other of heading.parentElement.cells) other.removeAttribute("aria-sort");
  heading.setAttribute("aria-sort", direction);
}

export function initTables(root) {
  // Sorting in the browser suits a table that is complete. A table with
  // several pages has links in its headings and is sorted by the server.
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

/* The browser may restore checked boxes without a change event. */
window.addEventListener("pageshow", () => {
  document.querySelectorAll("[data-hm-selection]").forEach(updateSelection);
});
