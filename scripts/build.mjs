/* Builds dist/ from src/. The result depends only on the sources. */
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { writeGuides } from "./guide.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const src = join(root, "src");
const dist = join(root, "dist");
const { name, version } = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
const banner = `/*! ${name} ${version} */`;

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

const common = {
  bundle: true,
  charset: "utf8",
  legalComments: "none",
  logLevel: "warning",
  banner: { js: banner, css: banner },
};
const bundles = [false, true].flatMap((minify) => {
  const suffix = minify ? ".min" : "";
  return [
    build({
      ...common,
      minify,
      entryPoints: [join(src, "css/index.css")],
      external: ["./fonts/*", "./images/*"],
      outfile: join(dist, `${name}${suffix}.css`),
    }),
    build({
      ...common,
      minify,
      entryPoints: [join(src, "js/index.js")],
      format: "iife",
      globalName: "Hemma",
      target: "es2022",
      define: { __VERSION__: JSON.stringify(version) },
      outfile: join(dist, `${name}${suffix}.js`),
    }),
  ];
});
await Promise.all([
  ...bundles,
  build({
    ...common,
    minify: true,
    entryPoints: [join(src, "js/theme-boot.js")],
    format: "iife",
    target: "es2022",
    outfile: join(dist, `${name}-theme.min.js`),
  }),
  ...["fonts", "images", "licenses"].map((folder) =>
    cp(join(src, folder), join(dist, folder), { recursive: true }),
  ),
  cp(join(root, "LICENSE"), join(dist, "LICENSE")),
]);

/* One file with every icon, used as <use href="icons.svg#name">. */
const symbols = [];
for (const file of (await readdir(join(src, "icons"))).sort()) {
  const source = (await readFile(join(src, "icons", file), "utf8")).replace(/\s+/g, " ");
  const [, body] = source.match(/<svg[^>]*>(.*)<\/svg>/);
  const id = file.replace(/\.svg$/, "");
  symbols.push(
    `<symbol id="${id}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body.trim()}</symbol>`,
  );
}
await writeFile(join(dist, "icons.svg"), `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols.join("\n")}\n</svg>\n`);

await writeGuides(root, version);

/* Lets an app check which version it has and that no file was changed. */
const files = {};
const entries = await readdir(dist, { recursive: true, withFileTypes: true });
const paths = entries
  .filter((entry) => entry.isFile())
  .map((entry) => relative(dist, join(entry.parentPath, entry.name)).replaceAll("\\", "/"))
  .sort();
for (const path of paths) {
  files[path] = createHash("sha256").update(await readFile(join(dist, path))).digest("hex");
}
await writeFile(join(dist, "manifest.json"), `${JSON.stringify({ name, version, files }, null, 2)}\n`);
console.log(`Built ${name} ${version}: ${paths.length} files`);
