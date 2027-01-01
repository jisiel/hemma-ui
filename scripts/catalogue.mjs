/*
 * Generates the catalogue in catalogue/site/ from catalogue/components/,
 * catalogue/app/ and dist/. Needs only Node.js, so it runs without installing any packages.
 * With --preview it goes to catalogue/site/preview/ instead, for the address /preview/ beside the released version.
 */
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { appPages } from "../catalogue/app/pages.mjs";
import { progress } from "../catalogue/app/parts.mjs";
import { previews } from "../catalogue/previews.mjs";
import { markdownSection } from "./markdown.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const source = join(root, "catalogue");
export const site = join(source, "site");
const PREVIEW = "/preview";
const LIBRARY = "/static/vendor/hemma-ui";
export const GROUPS = ["Start", "Foundations", "Layout and navigation", "Actions", "Forms", "Content", "Data", "Feedback"];

const escape = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* {{icon name}}, {{icon name class}} and {{progress value max}} keep the sources readable. */
export const expandIcons = (html) =>
  html
    .replace(
      /\{\{icon ([\w-]+)(?: ([\w -]+))?\}\}/g,
      (_, name, extra) =>
        `<svg class="hm-icon${extra ? ` ${extra}` : ""}" aria-hidden="true"><use href="${LIBRARY}/icons.svg#${name}"/></svg>`,
    )
    .replace(/\{\{progress (\d+) (\d+)\}\}/g, (_, value, max) => progress(Number(value), Number(max)));

export function parse(file, text) {
  const [, header, body] = text.match(/^<!--\n([\s\S]*?)\n-->\n([\s\S]*)$/) ?? [];
  if (!header) throw new Error(`${file} has no header`);
  const page = Object.fromEntries(header.split("\n").map((line) => line.split(/:\s*(.*)/).slice(0, 2)));
  for (const key of ["title", "group", "summary"]) {
    if (!page[key]) throw new Error(`${file} has no ${key}`);
  }
  if (!GROUPS.includes(page.group)) throw new Error(`${file} has an unknown group: ${page.group}`);
  return { ...page, name: file.replace(/\.html$/, ""), body };
}

/* The stylesheets of a page come before the scripts, which measure what it says. */
const head = (title, ...stylesheets) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${escape(title)}</title>
<link rel="icon" href="${LIBRARY}/images/logo-mark.svg" type="image/svg+xml">
<link rel="preload" href="${LIBRARY}/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${LIBRARY}/fonts/familjen-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${LIBRARY}/hemma-ui.min.css">${stylesheets.map((address) => `\n<link rel="stylesheet" href="${address}">`).join("")}
<script src="${LIBRARY}/hemma-ui-theme.min.js"></script>
<script src="${LIBRARY}/hemma-ui.min.js" defer blocking="render"></script>`;

/* By category, and then by name so that a component is quick to find. The overview is the start page. */
export const byPlace = (a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || (b.name === "index") - (a.name === "index") || (a.title < b.title ? -1 : 1);

const address = (page) => (page.name === "index" ? "/" : `/${page.name}.html`);

const inWords = (names) => names.join(", ").replace(/, ([^,]+)$/, " and $1");

/* Every page with a small picture, made of the component itself, and the parts that have no page of their own. */
const overview = (pages) =>
  GROUPS.slice(1)
    .map((group) => `<section class="cat-overview" aria-labelledby="${slug(group)}">
<h2 class="hm-section-title" id="${slug(group)}">${group}</h2>
<ul>
${pages
  .filter((page) => page.group === group)
  .map((page) => {
    if (!previews[page.name]) throw new Error(`${page.name} has no preview in catalogue/previews.mjs`);
    return `<li class="hm-card hm-card--link">
<div class="cat-overview__preview" aria-hidden="true" inert><div>${previews[page.name]}</div></div>
<h3 class="hm-card-title"><a class="hm-link" href="${address(page)}">${escape(page.title)}</a></h3>
<p>${escape(page.summary)}${page.parts ? ` Includes ${escape(inWords(listOf(page.parts)))}.` : ""}</p>
</li>`;
  })
  .join("\n")}
</ul>
</section>`)
    .join("\n");

const LANGUAGES = { html: "HTML", css: "CSS", python: "Python", powershell: "PowerShell", sh: "Shell" };
const copyButton = `<button class="hm-button hm-button--tertiary hm-button--icon hm-js-only cat-copy" type="button" data-copy>{{icon copy}}{{icon check}}<span class="hm-visually-hidden">Copy code</span></button>`;

/* The button never lies on the code. It is on the line that opens the code, in a row with the language, or beside the code when that is short. */
const addCopyButtons = (html) =>
  html.replace(/(<\/summary>\n)?<pre ([^>]*)>([\s\S]*?)<\/pre>/g, (pre, summary, attributes, code) => {
    const language = LANGUAGES[attributes.match(/data-language="(\w+)"/)?.[1]];
    const block = `<pre ${attributes}>${code}</pre>`;
    if (summary) return `${summary}<div class="cat-block cat-block--folded">${copyButton}${block}</div>`;
    if (language && code.includes("\n")) return `<div class="cat-block"><div class="cat-block__bar"><span>${language}</span>${copyButton}</div>${block}</div>`;
    return `<div class="cat-block cat-block--short">${block}${copyButton}</div>`;
  });

/* The code shows the addresses of an app. In the example itself they lead nowhere, and examples.js answers. */
const withoutAddresses = (html) => html.replace(/(<a\b[^>]*? href=")\/[^"]*"/g, '$1#"');

function renderBody(page, frames) {
  const pattern = /<!-- example: (.+?)(?: \| (frame|narrow|wide|computer))? -->\n([\s\S]*?)\n<!-- \/example -->/g;
  const body = page.body.replace(pattern, (_, title, kind, raw) => {
    const code = expandIcons(raw);
    const live = withoutAddresses(code);
    const id = `example-${slug(title)}`;
    let preview = `<div class="cat-example__preview">\n${live}\n</div>`;
    if (kind) {
      const name = `${page.name}-${slug(title)}.html`;
      frames.push([name, `${head(title, "/examples.css")}\n<script src="/examples.js" defer></script>\n</head>\n<body class="hm-body">\n${live}\n</body>\n</html>\n`]);
      preview = `<div class="cat-example__preview cat-example__preview--frame"${["wide", "computer"].includes(kind) ? ` tabindex="0" role="region" aria-label="${escape(title)}, preview"` : ""}><iframe class="cat-frame${kind === "frame" ? "" : ` cat-frame--${kind}`}" src="/frames/${name}" title="${escape(title)}" loading="lazy"></iframe></div>
<p class="cat-example__open"><a class="hm-link" href="/frames/${name}">Open on its own page</a>${kind === "computer" ? " Shown here as on a computer, at every width." : ""}</p>`;
    }
    return `<section class="cat-example" aria-labelledby="${id}">
<h2 class="hm-card-title" id="${id}">${escape(title)}</h2>
${preview}
<details class="cat-code"><summary>HTML</summary>
<pre tabindex="0" aria-label="HTML for ${escape(title)}"><code>${escape(code)}</code></pre></details>
</section>`;
  });
  return expandIcons(addCopyButtons(body));
}

/* The same table is in the guide that comes with Hemma UI. */
async function readThemeTable() {
  const lines = (await readFile(join(root, "src/theme-table.md"), "utf8")).trim().split(/\r?\n/);
  const cells = (line) => line.slice(1, -1).split("|").map((cell) => escape(cell.trim()).replace(/`(.+?)`/g, "<code>$1</code>"));
  const [head, , ...rows] = lines.map(cells);
  return `<thead><tr>${head.map((cell) => `<th scope="col">${cell}</th>`).join("")}</tr></thead><tbody>
${rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("\n")}
</tbody>`;
}

/* Reads the tokens from the stylesheet, so the reference is always complete. */
async function readTokens() {
  const css = await readFile(join(root, "src/css/tokens.css"), "utf8");
  const [block] = css.match(/:where\(:root\) \{[\s\S]*?\n\}/);
  const tokens = [...block.matchAll(/^ {2}(--hm-[\w-]+): (.+);$/gm)].map(([, name, value]) => ({ name, value }));
  const colours = tokens.filter(({ name }) => /^--hm-(color|hue|chart)-/.test(name));
  const spaces = tokens.filter(({ name }) => name.startsWith("--hm-space-"));
  return {
    colours: colours
      .map(({ name }) => `<li><span class="cat-swatch cat${name.slice(1)}"></span><code>${name.slice(5)}</code></li>`)
      .join("\n"),
    spaces: spaces
      .map(({ name, value }) => `<div><code>${name}</code> ${parseFloat(value) * 16} px<div class="cat-space cat${name.slice(1)}"></div></div>`)
      .join("\n"),
    table: tokens
      .map(({ name, value }) => `<tr><td><code>${name}</code></td><td><code>${escape(value)}</code></td></tr>`)
      .join("\n"),
    css: [
      ...colours.map(({ name }) => `.cat${name.slice(1)} { background: var(${name}); }`),
      ...spaces.map(({ name }) => `.cat${name.slice(1)} { width: var(${name}); }`),
    ].join("\n"),
  };
}

/* The first group is links of their own. The others fold, and the one with the current page is open. menu.js opens
   those that were left open. */
function renderNav(pages, current) {
  return GROUPS.map((group) => {
    const here = pages.filter((page) => page.group === group);
    const links = `<ul>
${here.map((page) => `<li><a class="cat-nav__link" href="${address(page)}"${page === current ? ' aria-current="page"' : ""}>${escape(page.title)}</a></li>`).join("\n")}
</ul>`;
    if (group === "Start") return links;
    return `<details class="cat-nav__group" data-cat-group="${slug(group)}"${here.includes(current) ? " open" : ""}>
<summary>${group}{{icon chevron-down hm-icon--small}}</summary>
${links}
</details>`;
  }).join("\n");
}

/* Outside the menu, since it is not a page about a component. */
const appLink = `<div class="cat-app"><a class="cat-nav__link" href="/app/">Example app{{icon arrow-up-right hm-icon--small}}</a></div>`;

const listOf = (text = "") => text.split(", ").filter((name) => name && name !== "none");

/*
 * What the search finds. Each page has its other names, with who uses them
 * (`also` in its header), the parts it describes (`parts`), its examples and
 * the classes and attributes in its HTML.
 */
function searchIndex(pages, folder) {
  const entries = pages.map(({ name, title, apple, google, also, parts, body }) => ({
    title,
    href: folder + address({ name }),
    names: [
      ...listOf(also).map((other) => ({ from: "Common name", name: other })),
      ...listOf(apple).slice(0, 1).map((other) => ({ from: "Apple", name: other })),
      ...listOf(google).slice(0, 1).map((other) => ({ from: "Google", name: other })),
    ],
    parts: listOf(parts),
    examples: [...body.matchAll(/<!-- example: (.+?)(?: \| \w+)? -->/g)].map(([, example]) => ({ title: example, id: `example-${slug(example)}` })),
    code: [...new Set(body.match(/\b(?:data-hm|hm)-[\w-]+/g))],
  }));
  entries.push({ title: "Example app", href: `${folder}/app/`, names: [{ from: "Common name", name: "demo" }], parts: [], examples: [], code: [] });
  return `window.catalogueIndex = ${JSON.stringify(entries)};\n`;
}

const search = (id) => `<div class="hm-js-only cat-search" data-cat-search>
<div class="hm-input-group">{{icon search}}<input class="hm-input" type="search" id="${id}" aria-label="Search the catalogue" placeholder="Search" autocomplete="off"></div>
<div hidden><p class="cat-search__status" role="status"></p>
<ul></ul>
<p class="cat-search__names" data-cat-names><a class="hm-link" href="/names.html">See all names</a></p></div>
</div>`;

/* For search engines and AI tools, which read these three files at the root of the site. They are made from the pages,
   so a new page is in them at once. The preview is not in robots.txt, since a page has to be read for its noindex to count. */
function discoveryFiles(pages, origin, description) {
  const link = (title, path, text) => `- [${title}](${origin}${path}): ${text}`;
  const addresses = [...pages.map(address), "/app/"];
  return {
    "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
    "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${addresses.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>
`,
    "llms.txt": `# Hemma UI

> ${description}

To build a page, read the guide first and then look up the HTML of each component. Both files are also in the copy of Hemma UI in an app, where they describe the version in use.

## Guides

${link("Guide for building pages", `${LIBRARY}/GUIDE.md`, "The rules, a whole page to start from, which component to use, and themes")}
${link("HTML of every component", `${LIBRARY}/COMPONENTS.md`, "Examples, attributes and what the server does, in one file")}

${GROUPS.map((group) => `## ${group}\n\n${pages.filter((page) => page.group === group).map((page) => link(page.title, address(page), page.summary)).join("\n")}`).join("\n\n")}

## More

${link("Example app", "/app/", "An app for a family, with invented data")}
- [Source code and releases](https://github.com/jisiel/hemma-ui): The files to download, and how Hemma UI is developed
`,
  };
}

const hasNames = ({ apple }) => apple;
const otherName = (name) => (name === "none" ? "–" : name);

/* What Apple and Google call each component. */
export const names = (pages) =>
  pages
    .filter(hasNames)
    .map(({ name, title, apple, google, naming = "" }) => ({ name, title, apple: otherName(apple), google: otherName(google), naming }));

const namesTable = (pages) => `<div class="hm-table-wrap" tabindex="0" role="region" aria-label="Names">
<table class="hm-table">
<caption>Names of the components</caption>
<thead><tr><th scope="col">Hemma UI</th><th scope="col">Apple</th><th scope="col">Google</th><th scope="col">Why</th></tr></thead>
<tbody>
${names(pages)
  .map(({ name, title, apple, google, naming }) => `<tr><th scope="row"><a class="hm-link" href="/${name}.html">${title}</a></th><td>${apple}</td><td>${google}</td><td>${naming}</td></tr>`)
  .join("\n")}
</tbody>
</table>
</div>`;

const nameNote = (page) =>
  [page].filter(hasNames).map(({ apple, google, naming }) => `<p class="hm-text hm-text--small hm-text--muted">Apple: ${apple}. Google: ${google}.${naming ? ` ${naming}` : ""}</p>`).join("");

/* The example on the page for the theme toggle, so that the catalogue uses what it shows. */
const themeToggle = (pages) => expandIcons(pages.find((page) => page.name === "theme-toggle").body.match(/<button.*?<\/button>/s)[0]);

/* The mark belongs to GitHub, which allows it unchanged in black or white as a link to a project. It is not one of our icons. */
const githubLink = `<a class="cat-github" href="https://github.com/jisiel/hemma-ui"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg><span class="hm-visually-hidden">Hemma UI on GitHub</span></a>`;

/* Every address in the preview gets its folder in front. The HTML that is shown as code is escaped, so it is left as it is. */
const inPreview = (html) =>
  html
    .replaceAll(/ (href|src)="\//g, ` $1="${PREVIEW}/`)
    .replace('<meta charset="utf-8">', '$&\n<meta name="robots" content="noindex">');

/* In the content and not above the menu, which then has the same place and height as in the released version. */
const previewBar = (text, released) => `<aside class="site-note hm-no-print" aria-label="About this version">
<p><strong>${escape(text)}</strong></p>
<a class="hm-link" href="/">Go to version ${escape(released)}</a>
</aside>
`;

function renderPage(page, pages, version, versionLabel, frames) {
  const nav = expandIcons(renderNav(pages, page));
  const tools = `<div class="cat-tools">${themeToggle(pages)}${githubLink}</div>`;
  return `${head(`${page.title} · Hemma UI`)}
<link rel="stylesheet" href="/catalogue.css">
<link rel="stylesheet" href="/examples.css">
<link rel="stylesheet" href="/note.css">
<link rel="stylesheet" href="/tokens.css">
<script src="/catalogue.js" defer></script>
<script src="/examples.js" defer></script>
<script src="/search-index.js" defer></script>
<script src="/search.js" defer></script>
</head>
<body class="hm-body">
<a class="hm-skip-link" href="#main">Skip to content</a>
<div class="hm-shell">
<aside class="hm-sidebar cat-sidebar">
<div class="hm-sidebar__header"><a class="hm-brand" href="/"><img src="${LIBRARY}/images/logo-mark.svg" alt="" width="32" height="32">Hemma UI</a><button class="hm-sidebar__toggle hm-js-only" type="button" data-hm-sidebar-toggle aria-expanded="true">${expandIcons("{{icon sidebar}}")}<span class="hm-visually-hidden">Sidebar</span></button></div>
${expandIcons(search("search"))}
<nav class="cat-nav" aria-label="Components">
${nav}
</nav>
<div class="hm-sidebar__footer">${expandIcons(appLink)}
<div class="cat-foot"><p class="cat-version">${escape(versionLabel)}</p>${tools}</div></div>
</aside>
<div>
{{note}}<header class="cat-bar">
<details class="cat-mobile-nav">
<summary>{{menu}} Menu and search</summary>
${expandIcons(search("search-small"))}
<nav class="cat-nav" aria-label="Components, small screens">
${nav}
</nav>
${expandIcons(appLink)}
<p class="cat-version">${escape(versionLabel)}</p>
</details>
${tools}
</header>
<script src="/menu.js"></script>
<main class="hm-main cat-main" id="main" tabindex="-1">
<header class="hm-page-header"><div class="hm-page-header__text">
<h1 class="hm-title">${escape(page.title)}</h1>
<p>${escape(page.summary)}</p>
${nameNote(page)}
</div></header>
${renderBody(page, frames).replaceAll("{{version}}", version).replace("{{names}}", () => namesTable(pages))}
</main>
</div>
</div>
</body>
</html>
`.replace("{{menu}}", expandIcons("{{icon menu}}"));
}

export async function buildCatalogue({ preview = false } = {}) {
  const folder = preview ? join(site, PREVIEW) : site;
  const { version } = JSON.parse(await readFile(join(root, "dist/manifest.json"), "utf8"));
  // Work after the last release is marked, so that nobody looks for a release that does not exist yet.
  const changes = await readFile(join(root, "CHANGELOG.md"), "utf8");
  const unreleased = changes.includes(`## ${version} – Unreleased`);
  const versionLabel = unreleased ? `${version} unreleased` : `Version ${version}`;
  const [, released] = changes.match(/^## (\S+) – \d{4}-/m);
  const previewLabel = unreleased ? `Preview of ${version}, not released yet` : `Preview, with nothing new since version ${released}`;
  const note = preview ? previewBar(previewLabel, released) : "";
  const save = (name, html) => writeFile(join(folder, name), (preview ? inPreview(html) : html).replace("{{note}}", () => note));
  const files = (await readdir(join(source, "components"))).filter((file) => file.endsWith(".html"));
  const pages = await Promise.all(
    files.map(async (file) =>
      parse(file, (await readFile(join(source, "components", file), "utf8")).replaceAll("\r\n", "\n")),
    ),
  );
  pages.sort(byPlace);

  await rm(folder, { recursive: true, force: true });
  await mkdir(join(folder, "frames"), { recursive: true });
  await mkdir(join(folder, "app"));
  await cp(join(root, "dist"), join(folder, LIBRARY), { recursive: true });
  await cp(join(source, "assets"), folder, { recursive: true });

  const icons = [...(await readFile(join(root, "dist/icons.svg"), "utf8")).matchAll(/<symbol id="([^"]+)"/g)];
  const iconList = icons.map(([, name]) => `<li>{{icon ${name}}}<code>${name}</code></li>`).join("\n");
  const tokens = await readTokens();
  const generated = {
    "{{icons}}": iconList,
    "{{colours}}": tokens.colours,
    "{{spaces}}": tokens.spaces,
    "{{tokens}}": tokens.table,
    "{{theme-table}}": await readThemeTable(),
    "{{theme-example}}": escape(await readFile(join(source, "assets/theme-example.css"), "utf8")),
  };
  generated["{{overview}}"] = overview(pages);
  for (const { body } of pages) {
    for (const [mark, file, heading] of body.matchAll(/\{\{markdown (\S+) \| (.+?)\}\}/g)) {
      generated[mark] = markdownSection(await readFile(join(root, file), "utf8"), file, heading);
    }
  }
  await writeFile(join(folder, "tokens.css"), tokens.css);

  await writeFile(join(folder, "search-index.js"), searchIndex(pages, preview ? PREVIEW : ""));

  if (!preview) {
    const { homepage, description } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
    for (const [name, text] of Object.entries(discoveryFiles(pages, homepage, description))) await writeFile(join(folder, name), text);
  }

  const frames = [];
  for (const page of pages) {
    for (const [mark, html] of Object.entries(generated)) page.body = page.body.replace(mark, () => html);
    await save(`${page.name}.html`, renderPage(page, pages, version, versionLabel, frames));
  }
  for (const [name, html] of frames) await save(join("frames", name), html);
  for (const { name, title, hue, body } of appPages(LIBRARY)) {
    const html = `${head(`${title} – Hemma`, "/example-app.css", "/note.css")}\n<script src="/example-app.js" defer></script>\n</head>\n<body class="hm-body hm-hue-${hue}">\n${expandIcons(body)}\n</body>\n</html>\n`;
    await save(join("app", `${name}.html`), preview ? html.replace("<strong>Example app</strong>", `<strong>Example app. ${escape(previewLabel)}</strong>`) : html);
  }
  return pages.map((page) => page.name);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const names = await buildCatalogue({ preview: process.argv.includes("--preview") });
  console.log(`Built the catalogue: ${names.length} pages`);
}
