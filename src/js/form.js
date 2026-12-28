/*
 * form[data-hm-submit-once] is sent once. The button that sent it shows that
 * it is busy, with the text from data-hm-busy-label if it has one.
 */
const sent = new Map();

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!form.matches("[data-hm-submit-once]")) return;
  if (sent.has(form)) {
    event.preventDefault();
    return;
  }
  if (event.defaultPrevented) return;

  const button = event.submitter;
  sent.set(form, null);
  if (!button?.matches(".hm-button")) return;
  // Not disabled, since that would drop the button's own value from the form.
  const label = button.querySelector("[data-hm-button-label]") ?? button;
  const original = label.innerHTML;
  sent.set(form, () => {
    button.removeAttribute("aria-busy");
    label.innerHTML = original;
  });
  button.setAttribute("aria-busy", "true");
  if (button.dataset.hmBusyLabel) label.textContent = button.dataset.hmBusyLabel;
});

/*
 * form[data-hm-submit-on-change] is sent when a checkbox, a radio button or a select in it changes. When
 * the server sends the person back to the same page, it stands where it was left.
 */
const PLACE = "hm-place";

document.addEventListener("change", ({ target }) => {
  if (!target.matches("form[data-hm-submit-on-change] :is([type=checkbox], [type=radio], select)")) return;
  try {
    sessionStorage.setItem(PLACE, JSON.stringify({ path: location.pathname, top: scrollY, name: target.name, value: target.value }));
  } catch {
    // Without storage the page opens at the top.
  }
  target.form.requestSubmit();
});

/** Runs when the charts and the rest have their size. */
export function returnToPlace() {
  let place;
  try {
    place = JSON.parse(sessionStorage.getItem(PLACE));
    sessionStorage.removeItem(PLACE);
  } catch {
    return;
  }
  if (place?.path !== location.pathname) return;
  scrollTo({ top: place.top, behavior: "instant" });
  const controls = document.querySelectorAll("form[data-hm-submit-on-change] :is(input, select)");
  [...controls].find(({ name, value }) => name === place.name && value === place.value)?.focus({ preventScroll: true });
}

/* The back button can bring the page back exactly as it was left. */
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  for (const reset of sent.values()) reset?.();
  sent.clear();
});
