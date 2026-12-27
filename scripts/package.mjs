/*
 * Puts together what an app needs from a release, in release/:
 *   hemma-ui/   dist/, for static/vendor/ in the app
 *   flask/      the files for a Flask app, in the folders they have there
 *   FLASK.md    how to use them, and LICENSE
 */
import { cp, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const release = join(root, "release");
const copies = {
  dist: "hemma-ui",
  "jinja/hemma_ui.py": "flask/hemma_ui.py",
  "jinja/templates": "flask/templates",
  "jinja/static": "flask/static",
  "jinja/README.md": "FLASK.md",
  LICENSE: "LICENSE",
};

await rm(release, { recursive: true, force: true });
await mkdir(release);
for (const [from, to] of Object.entries(copies)) await cp(join(root, from), join(release, to), { recursive: true });
console.log("Put the files of a release in release/");
