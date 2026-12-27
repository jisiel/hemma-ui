import { delegate } from "./dom.js";

const SLOT = "data-hm-slot-";
const openers = new WeakMap();

/** Copies the opener's data-hm-slot-* texts and form action into the dialog. */
function fill(dialog, opener) {
  for (const { name, value } of opener.attributes) {
    if (!name.startsWith(SLOT)) continue;
    const slot = name.slice(SLOT.length);
    for (const target of dialog.querySelectorAll(`[data-hm-slot="${CSS.escape(slot)}"]`)) {
      target.textContent = value;
    }
  }
  if (opener.dataset.hmAction) {
    dialog.querySelector("form[data-hm-dialog-form]")?.setAttribute("action", opener.dataset.hmAction);
  }
}

/*
 * An opener is a link to a page that does the same job, or a button. Without
 * script the link is followed.
 */
delegate("click", "[data-hm-dialog-open]", (event, opener) => {
  const newTab = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  const dialog = document.getElementById(opener.dataset.hmDialogOpen);
  if (newTab || event.defaultPrevented || !(dialog instanceof HTMLDialogElement) || dialog.open) return;
  event.preventDefault();
  fill(dialog, opener);
  // An item in a menu is hidden once the menu closes, so focus returns to its trigger.
  openers.set(dialog, opener.closest(".hm-menu")?.querySelector("summary") ?? opener);
  dialog.dispatchEvent(new CustomEvent("hm:dialog-open", { bubbles: true, detail: { opener } }));
  dialog.showModal();
});

delegate("click", "[data-hm-dialog-close]", (event, button) => {
  const dialog = button.closest("dialog");
  if (!dialog?.open) return;
  event.preventDefault();
  dialog.close();
});

/* A press that starts on the backdrop closes the dialog. */
document.addEventListener("pointerdown", (event) => {
  const dialog = event.target;
  if (!(dialog instanceof HTMLDialogElement) || !dialog.matches(".hm-dialog[open]")) return;
  const box = dialog.getBoundingClientRect();
  const inside =
    event.clientX >= box.left && event.clientX <= box.right &&
    event.clientY >= box.top && event.clientY <= box.bottom;
  if (!inside) {
    event.preventDefault();
    dialog.close();
  }
});

document.addEventListener(
  "close",
  (event) => {
    openers.get(event.target)?.focus();
    openers.delete(event.target);
  },
  true,
);
