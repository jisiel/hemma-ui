/* Loaded in the head without defer, so that nothing changes place or colour after the first paint. */
import { readCollapsed, applyCollapsed } from "./sidebar-store.js";
import { readTheme, applyTheme } from "./theme-store.js";

// Parts that need script take their place at once.
document.documentElement.classList.add("hm-js");

const saved = readTheme();
if (saved !== "system") applyTheme(saved);
if (readCollapsed()) applyCollapsed(true);
