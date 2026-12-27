import { delegate, findAll, once } from "./dom.js";
import { SIDEBAR_KEY, readCollapsed, applyCollapsed } from "./sidebar-store.js";

const KEY = "hemma-sidebar";

function readPosition() {
  try {
    return Number(sessionStorage.getItem(KEY));
  } catch {
    return 0; // Storage can be turned off.
  }
}

function savePosition(position) {
  try {
    sessionStorage.setItem(KEY, String(position));
  } catch {
    // Storage can be turned off.
  }
}

/* The part that scrolls is the sidebar or something in it, or nothing if all fits. */
function scrollerOf(element) {
  for (let parent = element; parent; parent = parent.parentElement) {
    if (parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY)) return parent;
    if (parent.matches(".hm-sidebar")) break;
  }
  return null;
}

/* Goes back to where the sidebar was, and further only if the current page would be out of sight. */
function restore(start, current) {
  const scroller = scrollerOf(start);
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

/* Without this a long sidebar starts from the top on every new page. */
export function initSidebar(root) {
  applyCollapsed(readCollapsed());
  syncToggles(root);
  for (const sidebar of findAll(root, ".hm-sidebar")) {
    if (!once(sidebar, "sidebar")) continue;
    const nav = sidebar.querySelector("nav") ?? sidebar;
    const current = nav.querySelector('[aria-current]:not([aria-current="false"])');
    const start = current ?? nav;
    const scroller = restore(start, current);
    // Safari can run this before every stylesheet applies, when another part or nothing scrolls.
    if (document.readyState !== "complete") {
      addEventListener("load", () => scrollerOf(start) !== scroller && restore(start, current), { once: true });
    }
    addEventListener("pagehide", () => savePosition(scrollerOf(start)?.scrollTop ?? 0));
  }
}

/* Collapsed, the links show only their icons, so the name comes as a tooltip. */
function syncToggles(root, collapsed = readCollapsed()) {
  for (const toggle of findAll(root, "[data-hm-sidebar-toggle]")) {
    toggle.setAttribute("aria-expanded", String(!collapsed));
    for (const link of toggle.closest(".hm-sidebar")?.querySelectorAll(".hm-nav__link") ?? []) {
      if (collapsed) link.title = link.textContent.trim();
      else link.removeAttribute("title");
    }
  }
}

delegate("click", "[data-hm-sidebar-toggle]", () => {
  const collapsed = document.documentElement.dataset.hmSidebar !== "collapsed";
  try {
    if (collapsed) localStorage.setItem(SIDEBAR_KEY, "collapsed");
    else localStorage.removeItem(SIDEBAR_KEY);
  } catch {
    // Storage can be turned off. The choice then lasts until the next page.
  }
  applyCollapsed(collapsed);
  syncToggles(document, collapsed);
});

window.addEventListener("storage", (event) => {
  if (event.key !== SIDEBAR_KEY) return;
  applyCollapsed(readCollapsed());
  syncToggles(document);
});
