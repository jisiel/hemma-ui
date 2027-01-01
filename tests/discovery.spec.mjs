import { readFileSync } from "node:fs";
import { test, expect, pages } from "./helpers.mjs";

const { homepage } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const everyPage = [...pages.map((name) => (name === "index" ? "/" : `/${name}.html`)), "/app/"].sort();

/* The addresses on the site that a file leads to. Each one has to be there. */
async function addressesIn(request, file, pattern) {
  const text = await (await request.get(file)).text();
  const paths = [...text.matchAll(pattern)].map(([, address]) => address).filter((address) => address.startsWith(homepage)).map((address) => address.slice(homepage.length));
  for (const path of paths) expect.soft((await request.get(path)).status(), path).toBe(200);
  return paths.sort();
}

test("robots.txt lets everyone in and leads to the sitemap", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();
  expect(text).toContain("User-agent: *\nAllow: /\n");
  expect(text).not.toContain("Disallow");
  expect(await addressesIn(request, "/robots.txt", /^Sitemap: (.+)$/gm)).toEqual(["/sitemap.xml"]);
});

test("the sitemap has every page once and nothing from the preview", async ({ page, request }) => {
  expect(await addressesIn(request, "/sitemap.xml", /<loc>(.+?)<\/loc>/g)).toEqual(everyPage);
  const xml = await (await request.get("/sitemap.xml")).text();
  const faults = await page.evaluate((text) => new DOMParser().parseFromString(text, "application/xml").querySelectorAll("parsererror").length, xml);
  expect(faults).toBe(0);
});

test("llms.txt leads to the guides and to every page", async ({ request }) => {
  const guides = ["/static/vendor/hemma-ui/COMPONENTS.md", "/static/vendor/hemma-ui/GUIDE.md"];
  expect(await addressesIn(request, "/llms.txt", /\]\((.+?)\)/g)).toEqual([...everyPage, ...guides].sort());
});
