/* The categories in the menu stay open or closed from page to page. It runs before the page is painted, so nothing moves. */
{
  const KEY = "catalogue-groups";
  const groups = [...document.querySelectorAll("[data-cat-group]")];
  const open = new Set();
  try {
    for (const name of JSON.parse(sessionStorage.getItem(KEY) ?? "[]")) open.add(name);
  } catch {
    // Storage can be turned off. Only the category of the page is then open.
  }
  const save = () => {
    try {
      sessionStorage.setItem(KEY, JSON.stringify([...open]));
    } catch {
      // Storage can be turned off.
    }
  };
  for (const group of groups) if (group.open) open.add(group.dataset.catGroup);
  for (const group of groups) {
    const name = group.dataset.catGroup;
    group.open = open.has(name);
    // A click comes before the change. The toggle event can come too late, when someone goes on to a page at once.
    group.querySelector("summary").addEventListener("click", () => {
      const opens = !group.open;
      open[opens ? "add" : "delete"](name);
      // The menu is there twice, for wide and small screens.
      for (const other of groups) if (other !== group && other.dataset.catGroup === name) other.open = opens;
      save();
    });
  }
  save();
}
