import "./menu.js";
import "./dialog.js";
import "./bottom-nav.js";
import "./filter-bar.js";
import "./form.js";
import "./notice.js";
import "./file.js";
import "./filter-list.js";
import { initTables } from "./table.js";
import { initPeriods } from "./period.js";
import { initCharts } from "./chart.js";
import { initSidebar } from "./sidebar.js";
import { initTheme, setTheme, getTheme } from "./theme.js";

/* global __VERSION__ */
export const version = __VERSION__;

/**
 * Prepares components inside root. Runs once for the document on load. Call it
 * again after inserting HTML that contains tables, period pickers or charts.
 */
export function init(root = document) {
  initTables(root);
  initPeriods(root);
  initCharts(root);
  initTheme(root);
  initSidebar(root);
}

export { setTheme, getTheme };

document.documentElement.classList.add("hm-js");

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => init());
} else {
  init();
}
