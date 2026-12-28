/* Difficult content for the examples, and what to look for in a page that has it. */

const WORD = "Donaudampfschifffahrtsgesellschaftskapitänswitwenrentenauszahlungsstelle";
const LONG = "Clean the whole kitchen, the hall and both bathrooms before the guests come on Saturday afternoon, and do not forget the balcony";
const letters = /\p{L}{3}/u;
const digits = /\d/;

/* Each one takes the text of an element and returns another. */
const contents = {
  "long words": (text) => (letters.test(text) ? WORD : text),
  "long texts": (text) => (letters.test(text) ? LONG : text),
  "large numbers": (text) => (digits.test(text) ? text.replace(/[\d\s.,]*\d/, "\u22129\u00a0876\u00a0543\u00a0210,99") : text),
  "signs and other scripts": (text) => (letters.test(text) ? "&lt;b&gt;Å&amp;\"'&lt;/b&gt; 👩‍👩‍👧‍👦 שלום עולם مرحبا بالعالم 漢字かな交じり文" : text),
  "empty values": (text, tag) => (/^(td|dd|p|span|output|strong)\b/.test(tag) ? "" : text),
};

/* Elements for a number, which never have a sentence. */
const numbers = /hm-number|hm-disc__fact|hm-badge|hm-table__number|hm-list-item__time|hm-choice__done/;

function changeTexts(html, change, name) {
  return html.replace(/<([a-z][^>]*)>([^<>]*\S[^<>]*)(?=<)/g, (all, tag, text) =>
    /^(script|style|title|use|path|svg)\b|hm-visually-hidden|hm-skip-link/.test(tag) || (name !== "large numbers" && numbers.test(tag)) ? all : `<${tag}>${change(text, tag)}`);
}

/* Rows, list items and options many times over, or only the first of them. */
function changeCount(html, times) {
  return html.replace(/(<(tbody|ul|ol|select)\b[^>]*>)([\s\S]*?)(<\/\2>)/g, (all, start, name, inner, end) => {
    const child = name === "tbody" ? "tr" : name === "select" ? "option" : "li";
    const rows = inner.match(new RegExp(`<${child}\\b[\\s\\S]*?</${child}>`, "g"));
    if (!rows || /<(ul|ol|select|tbody)\b/.test(inner) || /hm-step-list"|hm-segmented/.test(start) || inner.includes("hm-tab-bar")) return all;
    return start + (times ? Array.from({ length: times }, (_, i) => rows[i % rows.length].replace(/ (id|for|aria-\w+by)="[^"]*"/g, "")).join("\n") : rows[0]) + end;
  });
}

export const changes = {
  ...Object.fromEntries(Object.entries(contents).map(([name, change]) => [name, (html) => {
    const changed = changeTexts(html, change, name);
    return name === "large numbers" ? changed.replace(/data-hm-value="[^"]*"/g, 'data-hm-value="-9876543210.99"') : changed;
  }])),
  "one item": (html) => changeCount(html, 0),
  "hundreds of items": (html) => changeCount(html, 300),
};

/** Changes only the examples of a catalogue page, or the body of a page that is one example. */
export function changeExamples(html, change) {
  const preview = /(<div class="cat-example__preview[^>]*>\n)([\s\S]*?)(\n<\/div>\n<(?:details|pre|div|p|\/section))/g;
  if (html.includes("cat-example__preview")) return html.replace(preview, (_, start, inner, end) => start + change(inner) + end);
  return html.replace(/(<body[^>]*>)([\s\S]*)(<\/body>)/, (_, start, inner, end) => start + change(inner) + end);
}

/** Runs in the page. Opens what the examples keep closed: rows that expand, and then one menu or dialog at a time. */
export function openNext(index) {
  const inside = [...(document.querySelector(".cat-example__preview") ? document.querySelectorAll(".cat-example__preview *") : document.body.querySelectorAll("*"))];
  for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
  for (const menu of document.querySelectorAll(".hm-menu[open]")) menu.open = false;
  for (const element of inside) if (element.matches("details:not(.hm-menu, .cat-code)")) element.open = true;
  const next = inside.filter((element) => element.matches("dialog, .hm-menu") && (element.matches("dialog") || element.checkVisibility()))[index];
  if (!next) return false;
  if (next.matches("dialog")) next.showModal();
  else next.open = true;
  return true;
}

/** Runs in the page. Finds texts that stick out, are cut off or lie on each other. */
export function findProblems() {
  const found = new Set();
  const describe = (element) => {
    const name = (node) => node.tagName.toLowerCase() + [...node.classList].filter((item) => item.startsWith("hm-")).map((item) => `.${item}`).join("");
    return `${element.parentElement ? `${name(element.parentElement)} > ` : ""}${name(element)}`;
  };
  if (document.documentElement.scrollWidth > innerWidth) found.add(`the page is ${document.documentElement.scrollWidth - innerWidth} px too wide`);
  const roots = document.querySelectorAll(".cat-example__preview");
  const texts = [];
  for (const root of roots.length ? roots : [document.body]) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const element = walker.currentNode.parentElement;
      if (!walker.currentNode.data.trim() || element.closest(".hm-visually-hidden, .hm-skip-link, option, script, dialog:not([open]), title")) continue;
      if (!element.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })) continue;
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const box = range.getBoundingClientRect();
      if (!box.width || !box.height) continue;
      const lines = [...range.getClientRects()].filter((r) => r.width);
      const size = parseFloat(getComputedStyle(element).fontSize);
      if (lines.length > 3 && !element.closest("svg") && Math.max(...lines.map((r) => r.width)) < size * 2.6) found.add(`a column of letters: ${describe(element)}`);
      let seen = { left: box.left, right: box.right, top: box.top, bottom: box.bottom };
      let layer = root;
      for (let parent = element; parent && parent !== root; parent = parent.parentElement) {
        if (/fixed|sticky|absolute/.test(getComputedStyle(parent).position)) { layer = parent; break; }
      }
      for (let parent = element; parent && parent !== root.parentElement; parent = parent.parentElement) {
        const style = getComputedStyle(parent);
        if (style.display === "inline") continue;
        if (style.clipPath !== "none") { seen.right = seen.left; break; }
        const frame = parent.getBoundingClientRect();
        if (/auto|scroll/.test(style.overflowX + style.overflowY)) {
          seen = { left: Math.max(seen.left, frame.left), right: Math.min(seen.right, frame.right), top: Math.max(seen.top, frame.top), bottom: Math.min(seen.bottom, frame.bottom) };
          break;
        }
        const loose = Math.max(4, parseFloat(style.fontSize) * 0.3);
        const out = Math.max(frame.left - seen.left, seen.right - frame.right, parent.closest("svg") ? 0 : frame.top - seen.top - loose, parent.closest("svg") ? 0 : seen.bottom - frame.bottom - loose);
        if (out > (parent.closest("svg") ? 3 : 1.5) && seen.right > seen.left) {
          if (/hidden|clip/.test(style.overflowX)) {
            seen = { left: Math.max(seen.left, frame.left), right: Math.min(seen.right, frame.right), top: Math.max(seen.top, frame.top), bottom: Math.min(seen.bottom, frame.bottom) };
            if (style.textOverflow !== "ellipsis" && style.webkitLineClamp === "none") found.add(`cut off: ${describe(element)} in ${describe(parent)}`);
          } else found.add(`sticks out ${Math.round(out)} px: ${describe(element)} from ${describe(parent)}`);
          break;
        }
        if (/hidden|clip/.test(style.overflowX)) {
          seen = { left: Math.max(seen.left, frame.left), right: Math.min(seen.right, frame.right), top: Math.max(seen.top, frame.top), bottom: Math.min(seen.bottom, frame.bottom) };
          break;
        }
      }
      if (seen.right > seen.left && seen.bottom > seen.top) texts.push({ element, layer, rects: [...range.getClientRects()].map((r) => ({ left: Math.max(r.left, seen.left), right: Math.min(r.right, seen.right), top: Math.max(r.top + r.height * 0.2, seen.top), bottom: Math.min(r.bottom - r.height * 0.2, seen.bottom) })) });
    }
  }
  for (let i = 0; i < texts.length; i += 1) {
    for (let j = i + 1; j < Math.min(texts.length, i + 25); j += 1) {
      if (texts[i].layer !== texts[j].layer || texts[i].element === texts[j].element) continue;
      const pairs = texts[i].rects.flatMap((a) => texts[j].rects.map((b) => [Math.min(a.right, b.right) - Math.max(a.left, b.left), Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)]));
      const hit = pairs.find(([across, down]) => across > 1 && down > 1);
      if (hit) found.add(`on each other, ${hit.map(Math.round).join(" by ")} px: ${describe(texts[i].element)} and ${describe(texts[j].element)}`);
    }
  }
  return [...found];
}
