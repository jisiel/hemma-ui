import { delegate, findAll } from "./dom.js";
import { readTheme, applyTheme, STORAGE_KEY } from "./theme-store.js";

const CONTROL = "input[data-hm-theme]";

function syncControls(root, theme = readTheme()) {
  for (const input of findAll(root, CONTROL)) input.checked = input.value === theme;
}

export const getTheme = readTheme;

/** Theme is "light", "dark" or "system". */
export function setTheme(theme) {
  try {
    if (theme === "system") localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked. The theme then lasts until the next page.
  }
  applyTheme(theme);
  syncControls(document, theme);
}

export function initTheme(root) {
  if (findAll(root, CONTROL).length > 0) syncControls(root);
}

delegate("change", CONTROL, (event, input) => setTheme(input.value));

window.addEventListener("storage", (event) => {
  if (event.key !== STORAGE_KEY) return;
  applyTheme(readTheme());
  syncControls(document);
});
