import { delegate } from "./dom.js";

/* What is ticked moves to the group for what is done, and back again to where it was. */
const places = new WeakMap();

delegate("change", "[data-hm-tasks] .hm-choice--task input", (event, box) => {
  const tasks = box.closest("[data-hm-tasks]");
  const done = tasks.querySelector("[data-hm-tasks-done]");
  const row = box.closest("li");
  if (!done || !row || done.contains(row) === box.checked) return;
  if (box.checked) {
    const from = row.parentElement;
    const rows = [...from.children];
    places.set(row, { from, after: rows.slice(rows.indexOf(row) + 1) });
    done.querySelector("ul").append(row);
  } else {
    const { from, after = [] } = places.get(row) ?? { from: document.getElementById(row.dataset.hmList) };
    const to = from ?? [...tasks.querySelectorAll("ul")].find((list) => !done.contains(list));
    to?.insertBefore(row, after.find((other) => other.parentElement === to) ?? null);
  }
  done.hidden = !done.querySelector("li");
  // Moving an element takes the focus from it. The page stays where it is.
  box.focus({ preventScroll: true });
});
