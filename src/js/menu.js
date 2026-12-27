import { delegate } from "./dom.js";

const GAP = 4;
const MARGIN = 8;
const panelOf = (menu) => menu.querySelector(":scope > .hm-menu__panel");
const openMenus = () => document.querySelectorAll("details.hm-menu[open]");

export function closeMenu(menu, { restoreFocus = false } = {}) {
  menu.open = false;
  if (restoreFocus) menu.querySelector(":scope > summary").focus();
}

/* Fixed placement keeps the panel from being cut off by a scrolling table. */
function place(menu) {
  const panel = panelOf(menu);
  if (!panel) return;
  const trigger = menu.querySelector(":scope > summary").getBoundingClientRect();
  Object.assign(panel.style, { position: "fixed", right: "auto", bottom: "auto" });
  const { width, height } = panel.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  const start = panel.classList.contains("hm-menu__panel--start");
  const left = start ? trigger.left : trigger.right - width;
  const below = trigger.bottom + GAP;
  const above = trigger.top - GAP - height;
  const lowest = window.innerHeight - MARGIN - height;
  const top = below <= lowest ? below : above >= MARGIN ? above : Math.max(MARGIN, lowest);
  panel.style.left = `${Math.max(MARGIN, Math.min(left, viewportWidth - width - MARGIN))}px`;
  panel.style.top = `${top}px`;
}

function visibleItems(menu) {
  return [...panelOf(menu).querySelectorAll("a[href], button:not(:disabled)")].filter(
    (item) => item.getClientRects().length > 0,
  );
}

/** The nearest month in steps of the given size. Months without a link are passed. */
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
  true,
);

for (const type of ["scroll", "resize"]) {
  window.addEventListener(type, () => openMenus().forEach(place), { capture: true, passive: true });
}

/* Safari does not focus a pressed button, so focus leaves although the press is inside. */
let pressed = null;

document.addEventListener("pointerdown", (event) => {
  pressed = event.target;
  for (const menu of openMenus()) if (!menu.contains(event.target)) closeMenu(menu);
});

for (const type of ["click", "pointercancel", "keydown"]) {
  document.addEventListener(type, () => (pressed = null), true);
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
    // Keeps an enclosing dialog open.
    event.preventDefault();
    event.stopPropagation();
    closeMenu(menu, { restoreFocus: true });
    return;
  }

  if (event.altKey || event.ctrlKey || event.metaKey) return;

  // Month grids have rows, so up and down move by a whole row there.
  const inGrid = Boolean(event.target.closest(".hm-month-picker__months"));
  const steps = inGrid
    ? { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 }
    : { ArrowDown: 1, ArrowUp: -1 };
  if (!(event.key in steps) && event.key !== "Home" && event.key !== "End") return;

  const onTrigger = event.target.closest("summary") !== null;
  if (onTrigger && event.key !== "ArrowDown") return;
  event.preventDefault();
  if (onTrigger) {
    menu.open = true;
    const items = visibleItems(menu);
    (items.find((item) => item.matches("[aria-current]")) ?? items[0])?.focus();
    return;
  }

  const items = inGrid
    ? visibleItems(menu).filter((item) => item.matches(".hm-month-picker__month"))
    : visibleItems(menu);
  const last = items.length - 1;
  const index = items.indexOf(document.activeElement);
  let next;
  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = last;
  else if (inGrid) next = items.indexOf(monthFrom(event.target, steps[event.key]));
  else next = (index + steps[event.key] + items.length) % items.length;
  items[next]?.focus();
});
