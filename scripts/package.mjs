/*
 * Puts together what an app needs from a release, in release/:
 *   hemma-ui/   dist/, for static/vendor/ in the app
 *   flask/      the files for a Flask app, in the folders they have there
 *   django/     the same for a Django project
 *   and the guides FLASK.md, DJANGO.md and MACROS.md, and LICENSE
 */
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const release = join(root, "release");
const copies = [
  ["dist", "hemma-ui"],
  ["jinja/hemma_ui.py", "flask/hemma_ui.py"],
  ["jinja/hemma_ui_django.py", "django/hemma_ui_django.py"],
  ...["flask", "django"].flatMap((folder) => ["templates", "static"].map((name) => [`jinja/${name}`, `${folder}/${name}`])),
  ["LICENSE", "LICENSE"],
];
const guides = { "README.md": "MACROS.md", "flask.md": "FLASK.md", "django.md": "DJANGO.md" };

await rm(release, { recursive: true, force: true });
await mkdir(release);
for (const [from, to] of copies) await cp(join(root, from), join(release, to), { recursive: true });
for (const [from, to] of Object.entries(guides)) {
  let text = await readFile(join(root, "jinja", from), "utf8");
  for (const [name, renamed] of Object.entries(guides)) text = text.replaceAll(`](${name})`, `](${renamed})`);
  await writeFile(join(release, to), text);
}
console.log("Put the files of a release in release/");
