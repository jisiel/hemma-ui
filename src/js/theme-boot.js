/* Loaded in the head without defer, so a saved theme applies before first paint. */
import { readTheme, applyTheme } from "./theme-store.js";

const saved = readTheme();
if (saved !== "system") applyTheme(saved);
