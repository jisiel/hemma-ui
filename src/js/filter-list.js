import { delegate, pageLanguage } from "./dom.js";

/* input[data-hm-filter-list] hides the items of a list that do not match. */
function filter(input) {
  const list = document.getElementById(input.dataset.hmFilterList);
  if (!list) return;
  const query = input.value.trim().toLocaleLowerCase(pageLanguage());
  let shown = 0;
  for (const item of list.children) {
    item.hidden = !item.textContent.toLocaleLowerCase(pageLanguage()).includes(query);
    if (!item.hidden) shown += 1;
  }
  const empty = document.querySelector(`[data-hm-filter-empty="${CSS.escape(list.id)}"]`);
  if (empty) empty.hidden = shown > 0;
}

delegate("input", "input[data-hm-filter-list]", (event, input) => filter(input));

/* The browser may restore the search text when the page is reloaded. */
window.addEventListener("pageshow", () => {
  for (const input of document.querySelectorAll("input[data-hm-filter-list]")) if (input.value) filter(input);
});

/* Enter in the search field should not send the form around the list. */
delegate("keydown", "input[data-hm-filter-list]", (event) => {
  if (event.key === "Enter") event.preventDefault();
});
