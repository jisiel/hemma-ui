/* Prints the text of a release, which file to download and the changelog: node scripts/notes.mjs 1.1.0 */
import { readFile } from "node:fs/promises";

const version = process.argv[2];
const changelog = await readFile(new URL("../CHANGELOG.md", import.meta.url), "utf8");
const section = changelog.split(/^## /m).find((part) => part.startsWith(`${version} `));
if (!section) {
  console.error(`CHANGELOG.md has nothing about ${version}`);
  process.exit(1);
}
// GitHub adds the source code to every release, and that cannot be turned off.
console.log(`**To use Hemma UI in an app, download \`hemma-ui-${version}.zip\` below.** "Source code" is for developing Hemma UI. [Getting started](https://hemma-ui.sirenelwing.se/getting-started.html) has the steps.\n`);
console.log(section.slice(section.indexOf("\n")).trim());
