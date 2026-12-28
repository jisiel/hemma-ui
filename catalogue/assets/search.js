/*
 * Search in the catalogue. It looks for names, not for words in the text, so a
 * result is always the thing itself. The index is written when the catalogue is built.
 */
const LIMIT = 8;
const EXAMPLE = 6;
const plain = (text) => text.toLowerCase().replaceAll("-", " ").trim();
const joined = (text) => plain(text).replaceAll(" ", "");

const index = window.catalogueIndex.map((page) => ({ ...page, words: plain(page.title).split(/\s+/) }));

/* "drop down" and "pop-up" are found however they are written. */
const startsWith = (name, query) => joined(name).startsWith(joined(query));

function findPage(page, query) {
  const { title, href, names, parts } = page;
  if (joined(title) === joined(query)) return { title, href, rank: 0 };
  if (startsWith(title, query)) return { title, href, rank: 1 };
  if (plain(query).split(/\s+/).every((part) => page.words.some((word) => word.startsWith(part)))) return { title, href, rank: 2 };
  const name = names.find((entry) => joined(entry.name) === joined(query)) ?? names.find((entry) => startsWith(entry.name, query));
  if (name) return { title, href, rank: joined(name.name) === joined(query) ? 3 : 4, note: `${name.from}: ${name.name}` };
  const part = parts.find((entry) => startsWith(entry, query));
  return part && { title, href, rank: 5, note: `Includes ${part}` };
}

/* Examples come after the components, and only when their title starts with the query. */
const findExamples = ({ title, href, examples }, query) =>
  examples
    .filter((example) => startsWith(example.title, query) && !new RegExp(`^${title}(e?s)?$`, "i").test(example.title))
    .map((example) => ({ title: example.title, href: `${href}#${example.id}`, rank: EXAMPLE, note: `Example in ${title}` }));

function findNames(query) {
  return index
    .flatMap((page) => [findPage(page, query), ...findExamples(page, query)])
    .filter(Boolean)
    .sort((a, b) => a.rank - b.rank);
}

/* A class leads to the component it belongs to, or else to the pages that use it. */
function findCode(query) {
  const own = index.filter(({ href }) => `hm-${href.split("/").pop().slice(0, -5)}`.startsWith(query));
  const using = index.filter(({ code }) => code.some((name) => name.startsWith(query)));
  return (own.length ? own : using).map(({ title, href, code }) => ({ title, href, note: code.find((name) => name.startsWith(query)) }));
}

function find(text) {
  const query = text.trim().toLowerCase();
  if (/^\.?(hm|data-hm)-/.test(query)) return findCode(query.replace(/^\./, ""));
  if (!joined(query)) return [];
  // A plural is tried without its ending, since the names are in the singular.
  const tries = [query, query.replace(/s$/, ""), query.replace(/es$/, "")].map(findNames);
  return tries.find(([first]) => first?.rank < EXAMPLE) ?? tries[0];
}

function result({ title, href, note }) {
  const item = document.createElement("li");
  const link = document.createElement("a");
  link.className = "cat-nav__link cat-result";
  link.href = href;
  link.append(title);
  if (note) {
    const text = document.createElement("span");
    text.className = "cat-result__note";
    text.textContent = note;
    link.append(text);
  }
  item.append(link);
  return item;
}

for (const search of document.querySelectorAll("[data-cat-search]")) {
  const input = search.querySelector("input");
  const status = search.querySelector("[role=status]");
  const list = search.querySelector("ul");
  const names = search.querySelector("[data-cat-names]");
  const nav = search.nextElementSibling;

  const update = () => {
    const searching = Boolean(input.value.trim());
    const found = find(input.value).slice(0, LIMIT);
    list.replaceChildren(...found.map(result));
    nav.hidden = searching;
    list.parentElement.hidden = !searching;
    names.hidden = found.length > 0;
    status.textContent = found.length ? `${found.length} ${found.length === 1 ? "result" : "results"}` : `Nothing here is called “${input.value.trim()}”.`;
  };

  input.addEventListener("input", update);
  search.addEventListener("keydown", (event) => {
    const links = [...list.querySelectorAll("a")];
    const position = links.indexOf(document.activeElement);
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      input.value = "";
      input.focus();
      update();
    } else if (event.key === "Enter" && event.target === input) {
      links[0]?.click();
    } else if (event.key === "ArrowDown" && links[position + 1]) {
      event.preventDefault();
      links[position + 1].focus();
    } else if (event.key === "ArrowUp" && position >= 0) {
      event.preventDefault();
      (links[position - 1] ?? input).focus();
    }
  });
  // The browser may bring back the text when someone returns to the page.
  addEventListener("pageshow", update);
}

/* A result on the same page only moves to the example, so the menu is closed. */
document.addEventListener("click", (event) => {
  const link = event.target.closest(".cat-mobile-nav a");
  if (link?.hash && link.pathname === location.pathname) link.closest(".cat-mobile-nav").open = false;
});
