import "./menu.js";
import "./dialog.js";
import "./tab-bar.js";
import "./filter-bar.js";
import { returnToPlace } from "./form.js";
import "./validate.js";
import "./banner.js";
import "./file.js";
import "./filter-list.js";
import "./print.js";
import { initTables } from "./table.js";
import { initPageNavs } from "./page-nav.js";
import { initMonthPickers } from "./month-picker.js";
import { initCharts } from "./chart.js";
import { initDiscs } from "./disc.js";
import { initSidebar } from "./sidebar.js";
import { initTheme, setTheme, getTheme } from "./theme.js";

/* global __VERSION__ */
export const version = __VERSION__;

/**
 * Prepares components inside root. Runs once for the document on load. Call it
 * again after inserting HTML that contains tables, month pickers or charts.
 */
export function init(root = document) {
  initTables(root);
  initMonthPickers(root);
  initCharts(root);
  initDiscs(root);
  initTheme(root);
  initSidebar(root);
  initPageNavs(root);
}

export { setTheme, getTheme };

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
