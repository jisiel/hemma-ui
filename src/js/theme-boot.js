/* Loaded in the head without defer, so a saved theme and a collapsed sidebar apply before first paint. */
import { readCollapsed, applyCollapsed } from "./sidebar-store.js";
import { readTheme, applyTheme } from "./theme-store.js";

const saved = readTheme();
if (saved !== "system") applyTheme(saved);
if (readCollapsed()) applyCollapsed(true);
