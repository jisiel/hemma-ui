/*
 * What the browser finds wrong in a form is shown as text at the field, and not in the browser's own bubble. It looks
 * like an error from the server. The text is the browser's, or that of the control:
 * data-hm-error           what to do when the value is wrong
 * data-hm-error-missing   the same for an empty field, when it needs another text
 * data-hm-max-size        the largest file, in MB, for a file field with data-hm-error
 */
import { delegate } from "./dom.js";

const script = document.currentScript?.src;
const shown = new Map();
let count = 0;
let focused = false;

/* Radio buttons with the same name have one error together. */
const groupOf = (control) =>
  control.type === "radio" && control.name ? [...control.form.elements].filter(({ type, name }) => type === "radio" && name === control.name) : [control];
const keyOf = (control) => groupOf(control)[0];

function text(control) {
  // In a group it is enough that one of them has the text.
  const { hmError, hmErrorMissing } = (groupOf(control).find(({ dataset }) => dataset.hmError) ?? control).dataset;
  if (control.validity.customError) return control.validationMessage;
  return (control.validity.valueMissing && hmErrorMissing) || hmError || control.validationMessage;
}

function icon() {
  const known = document.querySelector('use[href*="icons.svg"]')?.getAttribute("href").split("#")[0];
  const holder = document.createElement("template");
  holder.innerHTML = '<svg class="hm-icon" aria-hidden="true"><use></use></svg>';
  holder.content.querySelector("use").setAttribute("href", `${known ?? (script ? new URL("icons.svg", script) : "")}#error`);
  return holder.content.firstChild;
}

const ids = (element) => (element.getAttribute("aria-describedby") ?? "").split(" ").filter(Boolean);

function show(control) {
  const key = keyOf(control);
  let error = shown.get(key);
  if (!error) {
    // A group of radio buttons is described as a whole.
    const target = (control.type === "radio" && control.closest("fieldset")) || control;
    // The browser's error takes the place of one from the server.
    const old = ids(target).map((id) => document.getElementById(id)).find((element) => element?.matches(".hm-field__error"));
    const message = old ?? document.createElement("p");
    if (!old) {
      message.className = "hm-field__error";
      message.id = `hm-error-${(count += 1)}`;
      const field = control.closest(".hm-form__row--items") ?? control.closest(".hm-field");
      if (field) field.append(message);
      else (control.closest(".hm-file-upload, .hm-input-group, .hm-select-wrap, .hm-choice") ?? control).after(message);
      target.setAttribute("aria-describedby", [...ids(target), message.id].join(" "));
    }
    // In a segmented control the group is marked, since its radio buttons are not seen.
    const marked = control.closest(".hm-segmented-control") ? [target] : groupOf(control);
    for (const element of marked) element.setAttribute("aria-invalid", "true");
    error = { target, message, marked };
    shown.set(key, error);
  }
  const words = document.createElement("span");
  words.textContent = text(control);
  if (error.message.textContent.trim() !== words.textContent) error.message.replaceChildren(icon(), words);
}

function clear(key) {
  const { target, message, marked } = shown.get(key);
  const left = ids(target).filter((id) => id !== message.id);
  if (left.length) target.setAttribute("aria-describedby", left.join(" "));
  else target.removeAttribute("aria-describedby");
  for (const element of marked) element.removeAttribute("aria-invalid");
  message.remove();
  shown.delete(key);
}

function clearIn(root) {
  for (const key of [...shown.keys()]) if (root.contains(key) || key.form === root || !key.isConnected) clear(key);
}

/* The event does not bubble. It comes for one control after the other, and the first one gets focus. */
document.addEventListener(
  "invalid",
  (event) => {
    const control = event.target;
    if (event.defaultPrevented || !control.form) return;
    event.preventDefault();
    show(control);
    if (focused) return;
    focused = true;
    setTimeout(() => (focused = false));
    control.focus();
  },
  true,
);

function update({ target }) {
  if (!target.form || !target.validity) return;
  const key = keyOf(target);
  if (!shown.has(key)) return;
  if (target.validity.valid) clear(key);
  else show(target);
}

/*
 * The browser does not check the type of a dropped file, nor the size of any. This runs before update, and the answer
 * comes at once.
 */
const accepts = (accept, { name, type }) =>
  !accept.trim() ||
  accept.toLowerCase().split(",").map((part) => part.trim()).some((part) =>
    part.startsWith(".") ? name.toLowerCase().endsWith(part) : part.endsWith("/*") ? type.startsWith(part.slice(0, -1)) : type === part,
  );

delegate("change", "input[type=file][data-hm-error]", (_, input) => {
  const limit = Number(input.dataset.hmMaxSize) || Infinity;
  const wrong = [...input.files].some((file) => !accepts(input.accept, file) || file.size > limit * 1024 * 1024);
  input.setCustomValidity(wrong ? input.dataset.hmError : "");
  if (wrong && input.form && !input.form.noValidate) show(input);
});

document.addEventListener("input", update);
document.addEventListener("change", update);

document.addEventListener("reset", ({ target }) => {
  clearIn(target);
  for (const control of target.elements) if (control.type === "file" && control.dataset.hmError) control.setCustomValidity("");
});

/* A dialog opens without the errors from last time. */
document.addEventListener("close", ({ target }) => clearIn(target), true);
