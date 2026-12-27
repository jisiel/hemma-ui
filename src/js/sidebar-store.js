export const SIDEBAR_KEY = "hemma-ui-sidebar";

export function readCollapsed() {
  try {
    return localStorage.getItem(SIDEBAR_KEY) === "collapsed";
  } catch {
    return false;
  }
}

export function applyCollapsed(collapsed) {
  if (collapsed) document.documentElement.dataset.hmSidebar = "collapsed";
  else delete document.documentElement.dataset.hmSidebar;
}
