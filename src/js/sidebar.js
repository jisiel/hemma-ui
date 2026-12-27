import { findAll, once } from "./dom.js";

const KEY = "hemma-sidebar";

function scrollerOf(element) {
  for (let parent = element; parent; parent = parent.parentElement) {
    if (parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY)) return parent;
    if (parent.matches(".hm-sidebar")) return null;
  }
  return null;
}

/* A new page starts with the sidebar at the top. A long one goes back to where
   it was, and is moved further only if the current page would be out of sight. */
export function initSidebar(root) {
  for (const sidebar of findAll(root, ".hm-sidebar")) {
    if (!once(sidebar, "sidebar")) continue;
    const nav = sidebar.querySelector("nav") ?? sidebar;
    const current = nav.querySelector('[aria-current]:not([aria-current="false"])');
    const scroller = scrollerOf(current ?? nav);
    if (scroller) {
      try {
        scroller.scrollTop = Number(sessionStorage.getItem(KEY));
      } catch {
        // Storage can be turned off.
      }
      if (current) {
        const view = scroller.getBoundingClientRect();
        const link = current.getBoundingClientRect();
        if (link.top < view.top || link.bottom > view.bottom) {
          scroller.scrollTop += link.top - view.top - (view.height - link.height) / 2;
        }
      }
    }
    addEventListener("pagehide", () => {
      try {
        sessionStorage.setItem(KEY, String(scrollerOf(current ?? nav)?.scrollTop ?? 0));
      } catch {
        // Storage can be turned off.
      }
    });
  }
}
