/*
 * Writes the guides that follow the library into every app. The examples come
 * from the catalogue, so both show the same HTML.
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { GROUPS, expandIcons, names, parse } from "./catalogue.mjs";

// These pages have text about the library itself, or lists that are generated.
const SKIP = ["index.html", "icons.html", "names.html", "theming.html"];
const EXAMPLE = /<!-- example: (.+?)(?: \| \w+)? -->\n([\s\S]*?)\n<!-- \/example -->/g;

const toMarkdown = (html) =>
  html
    .replace(/<h2>(.*?)<\/h2>/g, "\n### $1\n")
    .replace(/<li>(.*?)<\/li>/g, "- $1")
    .replace(/<\/?ul>\n?/g, "")
    .replace(/<p>(.*?)<\/p>/g, "\n$1\n")
    .replace(/<\/?code>/g, "`")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&amp;", "&");

function component({ title, summary, apple, google, naming, body }) {
  let text = "";
  let end = 0;
  for (const match of body.matchAll(EXAMPLE)) {
    text += toMarkdown(body.slice(end, match.index));
    text += `\n### ${match[1]}\n\n\`\`\`html\n${expandIcons(match[2])}\n\`\`\`\n`;
    end = match.index + match[0].length;
  }
  return `## ${title}\n\n${summary}\n${apple ? `\nApple: ${apple}. Google: ${google}.${naming ? ` ${naming}` : ""}\n` : ""}${text}${toMarkdown(body.slice(end))}`;
}

export async function writeGuides(root, version) {
  const folder = join(root, "catalogue/components");
  const read = async (path) => (await readFile(join(root, path), "utf8")).replaceAll("\r\n", "\n");
  const files = (await readdir(folder)).filter((file) => !SKIP.includes(file));
  const pages = await Promise.all(files.map(async (file) => parse(file, await read(`catalogue/components/${file}`))));
  pages.sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group) || a.order - b.order || (a.title < b.title ? -1 : 1));

  const icons = (await readdir(join(root, "src/icons"))).map((file) => file.replace(".svg", "")).sort();
  const components = [
    `# Hemma UI ${version}: components`,
    `The HTML of every component. Addresses assume that the library is in \`/static/vendor/hemma-ui/\`. See [GUIDE.md](GUIDE.md) for the rules.`,
    pages.map(({ title }) => `- [${title}](#${title.toLowerCase().replaceAll(" ", "-")})`).join("\n"),
    ...pages.map(component),
    `## Icons\n\n${icons.map((name) => `\`${name}\``).join(", ")}`,
  ];
  await writeFile(join(root, "dist/COMPONENTS.md"), `${components.join("\n\n").replace(/\n{3,}/g, "\n\n").trim()}\n`);

  const table = names(pages).map(({ title, apple, google, naming }) => `| ${title} | ${apple} | ${google} | ${naming} |`);
  await writeFile(
    join(root, "docs/names.md"),
    `# Names\n\nThe names follow the [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/components) from Apple and [Material Design](https://m3.material.io/components) from Google. A class has the name of its component. This table is written by \`npm run build\` from the pages in \`catalogue/components/\`.\n\n| Hemma UI | Apple | Google | Why |\n| --- | --- | --- | --- |\n${table.join("\n")}\n`,
  );

  const guide = (await read("src/GUIDE.md"))
    .replaceAll("{{version}}", version)
    .replace("{{theme-large}}", `:root {\n  ${(await read("catalogue/assets/theme-example.css")).split(/\n\n(?=  --hm-font-size-body)/)[1].trim()}`)
    .replace("{{theme-compact}}", (await read("catalogue/assets/theme-compact.css")).trim())
    .replace("{{theme-table}}", (await read("src/theme-table.md")).trim());
  await writeFile(join(root, "dist/GUIDE.md"), guide);
}
