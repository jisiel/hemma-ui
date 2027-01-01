/* Builds the catalogue and serves it on this computer with a strict policy. */
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, sep } from "node:path";
import { buildCatalogue, site } from "./catalogue.mjs";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};
const POLICY = [
  "default-src 'none'",
  "style-src 'self'",
  "script-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "frame-src 'self'",
  "form-action 'self'",
  "base-uri 'none'",
  "frame-ancestors 'self'",
].join("; ");

const port = Number(process.env.PORT ?? 4173);
await buildCatalogue();
// The preview as on the site, to look at and to test.
if (process.argv.includes("--preview")) await buildCatalogue({ preview: true });

createServer(async (request, response) => {
  response.setHeader("Content-Security-Policy", POLICY);
  response.setHeader("X-Content-Type-Options", "nosniff");
  try {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const file = normalize(join(site, path.endsWith("/") ? `${path}index.html` : path));
    if (!file.startsWith(site + sep)) throw new Error("Outside the site");
    const body = await readFile(file);
    // Fonts are kept. The rest is asked for again, and fetched only when it has changed.
    const tag = `"${createHash("sha256").update(body).digest("base64url")}"`;
    response.setHeader("Cache-Control", extname(file) === ".woff2" ? "max-age=86400" : "no-cache");
    response.setHeader("ETag", tag);
    if (request.headers["if-none-match"] === tag) {
      response.statusCode = 304;
      return response.end();
    }
    response.setHeader("Content-Type", TYPES[extname(file)] ?? "application/octet-stream");
    response.end(body);
  } catch {
    response.statusCode = 404;
    response.end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log(`Catalogue: http://localhost:${port}`));
