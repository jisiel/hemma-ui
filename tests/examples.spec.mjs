import { readFileSync } from "node:fs";
import { test, expect, pages } from "./helpers.mjs";

/* Whatever looks as if it can be pressed answers: something on the page changes, or a message says what an app does. */
const CONTROLS = "a[href], button, summary, input:is([type=checkbox], [type=radio], [type=file])";
const RESTING = ":disabled, [aria-disabled=true], [aria-busy=true], [aria-current], [aria-hidden=true], [type=radio]:checked, .cat-answer *, .hm-skip-link";

/* Everything that someone could notice, on the page and in the example. */
const state = (page) =>
  Promise.all(
    page.frames().map((frame) =>
      frame.evaluate(() => [
        location.href,
        scrollY,
        document.documentElement.outerHTML,
        ...[...document.querySelectorAll("input, select, details, dialog")].map((one) => `${one.checked} ${one.value} ${one.open}`),
        document.activeElement.id,
      ].join("\n")),
    ),
  ).then((parts) => parts.join("\n"));

const withExamples = pages.filter((name) => readFileSync(`catalogue/components/${name}.html`, "utf8").includes("<!-- example: "));

for (const name of withExamples) {
  test(`every control in the examples of ${name} answers`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 1280, height: 1400 }); // The whole of the highest example is in sight.
    const silent = [];
    const missing = [];
    page.on("response", (response) => response.status() >= 400 && missing.push(response.url()));
    const open = async () => {
      await page.goto(`/${name}.html`);
      for (const frame of await page.locator(".cat-example__preview iframe").all()) {
        await frame.scrollIntoViewIfNeeded();
        await frame.contentFrame().locator("body").waitFor();
      }
      return [page.locator(".cat-example__preview"), ...(await page.locator(".cat-example__preview iframe").all()).map((frame) => frame.contentFrame().locator("body"))];
    };
    let places = await open();
    for (const index of places.keys()) {
      const count = await places[index].locator(CONTROLS).count();
      for (let number = 0; number < count; number += 1) {
        const control = places[index].locator(CONTROLS).nth(number);
        const text = await control.evaluate((element, resting) => {
          if (element.matches(resting)) return null;
          (window.frameElement ?? element.closest("details") ?? element).scrollIntoView({ block: "center" });
          const dialog = element.closest("dialog");
          if (dialog && !dialog.open) dialog.showModal();
          for (let menu = element.parentElement.closest("details:not([open])"); menu; menu = menu.parentElement.closest("details:not([open])")) {
            if (element.parentElement !== menu) menu.open = true;
          }
          return (element.getAttribute("aria-label") ?? element.textContent).trim().replace(/\s+/g, " ") || element.name || element.type;
        }, RESTING);
        if (text === null || !(await control.isVisible())) continue;
        let chooser = false;
        page.once("filechooser", () => { chooser = true; });
        const before = await state(page);
        await control.click({ timeout: 3000 }).catch(() => silent.push(`${text} (cannot be pressed)`));
        await expect.poll(async () => chooser || (await state(page)) !== before, { timeout: 1500 }).toBe(true).catch(() => silent.push(text));
        places = await open();
      }
    }
    expect(silent).toEqual([]);
    expect(missing).toEqual([]);
  });
}
