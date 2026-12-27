/*
 * Copies dist/ into an app:
 *   npm run vendor -- ../my-app/static/vendor/hemma-ui
 * Replaces the files of an earlier copy. Other files in the folder are kept.
 */
import { cp, readFile, readdir, rm } from "node:fs/promises";
import { isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const dist = fileURLToPath(new URL("../dist", import.meta.url));
const inside = (folder, path) => {
  const way = relative(folder, path);
  return !isAbsolute(way) && way.split(sep)[0] !== "..";
};
const readManifest = async (folder) => JSON.parse(await readFile(join(folder, "manifest.json"), "utf8"));

if (!process.argv[2]) {
  console.error("Give the folder to copy to, for example ../my-app/static/vendor/hemma-ui");
  process.exit(1);
}
const target = resolve(process.argv[2]);
if (inside(dist, target) || inside(target, dist)) {
  console.error("The folder must be outside dist/. Nothing was changed.");
  process.exit(1);
}
const { name, version } = await readManifest(dist);
const existing = await readdir(target).catch(() => []);
let previous;

if (existing.length > 0) {
  previous = await readManifest(target).catch(() => null);
  if (previous?.name !== name) {
    console.error(`${target} is not empty and holds no copy of ${name}. Nothing was changed.`);
    process.exit(1);
  }
  for (const file of [...Object.keys(previous.files), "manifest.json"]) {
    const path = join(target, file);
    if (inside(target, path)) await rm(path, { force: true });
  }
}
await cp(dist, target, { recursive: true });
console.log(`${name} ${version} copied to ${target}${previous ? `, replacing ${previous.version}` : ""}`);
