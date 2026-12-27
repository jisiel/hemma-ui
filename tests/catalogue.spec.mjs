import { test, expect } from "./helpers.mjs";

const search = (page, text) => page.getByRole("searchbox", { name: "Search the catalogue" }).fill(text);
const results = (page) => page.locator("[data-cat-search] li a:visible");

test("search finds components by other names, classes and examples", async ({ page }) => {
  await page.goto("/");
  for (const [text, titles] of [
    ["dropdown", ["Select", "Menu"]],
    ["modal", ["Dialog"]],
    ["hm-toolbar", ["Table"]],
    ["empty state", ["Empty state"]],
  ]) {
    await search(page, text);
    for (const title of titles) await expect(results(page).filter({ hasText: title }).first(), text).toBeVisible();
  }
  await search(page, "dropdown");
  await expect(results(page).filter({ hasText: "Select" })).toContainText("Also called dropdown");
  await search(page, "zzz");
  await expect(page.locator("[role=status]:visible")).toHaveText(/Nothing matches/);
  await page.keyboard.press("Escape");
  await expect(page.locator(".cat-sidebar nav")).toBeVisible();
  await search(page, "row menu");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/menu\.html#example-row-menu$/);
});

test("search works on a small screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.getByText("Menu and search").click();
  await search(page, "dropdown");
  await results(page).filter({ hasText: "Menu" }).first().click();
  await expect(page).toHaveURL(/\/menu\.html$/);
});

for (const selector of [".cat-sidebar", ".hm-sidebar"]) {
  test(`${selector} stays where it was on the next page`, async ({ page }) => {
    const library = selector === ".hm-sidebar";
    await page.setViewportSize({ width: 1280, height: library ? 300 : 600 });
    await page.goto(library ? "/app/" : "/");
    const top = () => page.locator(library ? ".hm-sidebar" : ".cat-sidebar .cat-nav").evaluate((element) => element.scrollTop);
    const link = page.locator(`${selector} nav a`).filter({ hasText: library ? "Budget" : "Dialog" });
    await link.scrollIntoViewIfNeeded();
    const before = await top();
    expect(before).toBeGreaterThan(0);
    await link.click();
    await expect(link).toHaveAttribute("aria-current", "page");
    await expect.poll(async () => Math.abs((await top()) - before)).toBeLessThanOrEqual(1);
    await page.evaluate(() => sessionStorage.clear());
    await page.goto(library ? "/app/settings.html" : "/app-layout.html");
    await expect(page.locator(`${selector} [aria-current]`)).toBeInViewport({ ratio: 1 });
  });
}
