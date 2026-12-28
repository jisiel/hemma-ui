import { test, expect, appNames, pages } from "./helpers.mjs";

for (const width of [320, 1280]) {
  test(`the preview says what it is and leads to the released version at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/preview/button.html");
    const bar = page.getByRole("complementary", { name: "About this version" });
    await expect(bar.getByText(/^Preview/)).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    await bar.getByRole("link", { name: /^Go to version \d+\.\d+\.\d+$/ }).click();
    await expect(page).toHaveURL(/:\d+\/$/);
    await expect(bar).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

  test(`the example app in the preview says so and stays there at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/preview/app/budget.html");
    const bar = page.getByRole("complementary", { name: "About this app" });
    await expect(bar.getByText(/^Example app\. Preview/)).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    await bar.getByRole("link", { name: "Back to the catalogue" }).click();
    await expect(page).toHaveURL(/\/preview\/$/);
  });
}

test("everything in the preview is in the preview, and search engines leave it out", async ({ request }) => {
  const seen = new Set();
  for (const name of [...pages, ...appNames.map((name) => `app/${name}`)]) {
    const html = await (await request.get(`/preview/${name}.html`)).text();
    expect.soft(html, name).toContain('<meta name="robots" content="noindex">');
    const addresses = [...html.matchAll(/ (?:href|src)="(\/[^"#]*)/g)].map(([, address]) => address);
    expect.soft(addresses.filter((address) => address !== "/" && !address.startsWith("/preview/")), name).toEqual([]);
    for (const address of addresses) seen.add(address);
  }
  // Addresses such as /tasks/2/delete are examples of what an app has.
  for (const address of [...seen].filter((one) => /(\/|\.\w+)$/.test(one))) expect.soft((await request.get(address)).status(), address).toBe(200);
});

test("search in the preview leads to pages in the preview", async ({ page }) => {
  await page.goto("/preview/");
  for (const text of ["dialog", "hm-dialog"]) {
    await page.getByRole("searchbox", { name: "Search the catalogue" }).fill(text);
    await expect(page.locator("[data-cat-search] li a:visible").first()).toHaveAttribute("href", "/preview/dialog.html");
  }
});
