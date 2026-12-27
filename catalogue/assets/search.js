/* Search in the catalogue. The index is written when the catalogue is built. */
const index = window.catalogueIndex.map((entry) => ({ ...entry, name: entry.title.toLowerCase() }));

/* Every word has to match. A name counts more than other names, and those more than the text. */
function score(entry, words) {
  let total = 0;
  for (const word of words) {
    if (entry.name.startsWith(word)) total += 5;
    else if (entry.name.includes(word)) total += 4;
    else if (entry.keywords.startsWith(word) || entry.keywords.includes(` ${word}`)) total += 3;
    else if (entry.text.includes(word)) total += 1;
    else return 0;
  }
  return total + (entry.page ? 0 : 0.5);
}

/* Says where an example is, or which other name of the component was matched. */
function explain({ name, page, keywords }, words) {
  if (page) return page;
  const names = keywords.split(", ").filter((other) => words.some((word) => !name.includes(word) && ` ${other}`.includes(` ${word}`)));
  return names.length ? `Also called ${names.join(", ")}` : "";
}

function result(entry, words) {
  const { title, href } = entry;
  const explanation = explain(entry, words);
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "cat-nav__link cat-result";
  link.href = href;
  link.append(title);
  if (explanation) {
    const place = document.createElement("span");
    place.className = "cat-result__page";
    place.textContent = explanation;
    link.append(place);
  }
  item.append(link);
  return item;
}

for (const search of document.querySelectorAll("[data-cat-search]")) {
  const input = search.querySelector("input");
  const status = search.querySelector("[role=status]");
  const list = search.querySelector("ul");
  const nav = search.nextElementSibling;

  const update = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    const found = index
      .map((entry) => [score(entry, words), entry])
      .filter(([points]) => words.length && points)
      .sort(([a], [b]) => b - a)
      .slice(0, 12);
    list.replaceChildren(...found.map(([, entry]) => result(entry, words)));
    nav.hidden = words.length > 0;
    list.parentElement.hidden = !words.length;
    status.textContent = found.length ? `${found.length} ${found.length === 1 ? "match" : "matches"}` : "Nothing matches. Try another word.";
  };

  input.addEventListener("input", update);
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      input.value = "";
      update();
    }
    if (event.key === "Enter") list.querySelector("a")?.click();
  });
  // The browser may bring back the text when someone returns to the page.
  addEventListener("pageshow", update);
}

/* A result on the same page only moves to the example, so the menu is closed. */
document.addEventListener("click", (event) => {
  if (event.target.closest(".cat-mobile-nav a")) event.target.closest("details").open = false;
});
