/*
 * On small screens the filter fields move into a dialog inside the same form,
 * so they are the same controls and are submitted the same way.
 */
const narrow = window.matchMedia("(width < 37.5em)");
const FIELDS = ".hm-filter-bar__fields";

document.addEventListener("hm:dialog-open", (event) => {
  const dialog = event.target;
  const bar = dialog.closest("[data-hm-filter-bar]");
  const slot = dialog.querySelector("[data-hm-filter-slot]");
  const fields = bar?.querySelector(`:scope > ${FIELDS}`);
  if (slot && fields) slot.append(fields);
});

function restore(dialog) {
  const bar = dialog.closest("[data-hm-filter-bar]");
  const fields = dialog.querySelector(`[data-hm-filter-slot] > ${FIELDS}`);
  if (!bar || !fields) return;
  const opener = bar.querySelector(":scope > .hm-filter-bar__open");
  opener.before(fields);
  // The button is gone when the window has become wider.
  if (opener.getClientRects().length === 0) fields.querySelector("input, select, textarea, button")?.focus();
}

document.addEventListener(
  "close",
  (event) => {
    if (event.target instanceof HTMLDialogElement) restore(event.target);
  },
  true,
);

narrow.addEventListener("change", () => {
  if (narrow.matches) return;
  document.querySelectorAll("[data-hm-filter-bar] dialog[open]").forEach((dialog) => dialog.close());
});
