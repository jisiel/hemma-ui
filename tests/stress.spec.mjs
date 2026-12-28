import { readdirSync } from "node:fs";
import { test, expect } from "./helpers.mjs";
import { changes, changeExamples, findProblems, openNext } from "./stress.mjs";

/* Every component with content that nobody planned for. The pages without components are left out. */
const names = (folder) => readdirSync(new URL(`../catalogue/${folder}`, import.meta.url)).map((file) => file.replace(".html", ""));
const pages = [
  ...names("components").filter((name) => !["index", "names", "icons", "getting-started", "typography", "theming"].includes(name)),
  ...names("site/frames").map((name) => `frames/${name}`),
];

/** What is wrong on the page as it opens, and with each part of it open. */
async function problemsOf(page) {
  await page.evaluate(() => document.fonts.ready);
  const found = await page.evaluate(findProblems);
  for (let index = 0, more = true; more; index += 1) {
    more = index < 5 && (await page.evaluate(openNext, index));
    found.push(...(await page.evaluate(findProblems)));
  }
  return [...new Set(found)];
}

for (const name of pages) {
  test(`${name} holds any content`, async ({ page }) => {
    test.slow();
    await page.emulateMedia({ reducedMotion: "reduce" });
    const problems = [];
    for (const [kind, change] of Object.entries(changes)) {
      await page.route(`**/${name}.html`, async (route) => {
        const response = await route.fetch();
        await route.fulfill({ response, body: changeExamples(await response.text(), change) });
      });
      for (const width of [320, 768, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/${name}.html`);
        problems.push(...(await problemsOf(page)).map((problem) => `${kind}, ${width} px: ${problem}`));
      }
      await page.unroute(`**/${name}.html`);
    }
    expect(problems).toEqual([]);
  });

  test(`${name} holds text of twice the size`, async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Only Chromium lets a test change the text size of the browser");
    const session = await page.context().newCDPSession(page);
    await session.send("Page.setFontSizes", { fontSizes: { standard: 32 } });
    const problems = [];
    for (const width of [320, 390, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`/${name}.html`);
      problems.push(...(await problemsOf(page)).map((problem) => `${width} px: ${problem}`));
    }
    expect(problems).toEqual([]);
  });
}
