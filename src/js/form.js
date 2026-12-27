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

/* The back button can bring the page back exactly as it was left. */
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  for (const reset of sent.values()) reset?.();
  sent.clear();
});
