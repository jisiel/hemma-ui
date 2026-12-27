/* Prints the changelog of one version: node scripts/notes.mjs 1.1.0 */
import { readFile } from "node:fs/promises";

const version = process.argv[2];
const changelog = await readFile(new URL("../CHANGELOG.md", import.meta.url), "utf8");
const section = changelog.split(/^## /m).find((part) => part.startsWith(`${version} `));
if (!section) {
  console.error(`CHANGELOG.md has nothing about ${version}`);
  process.exit(1);
}
console.log(section.slice(section.indexOf("\n")).trim());
