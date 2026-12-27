import { test, expect, appNames } from "./helpers.mjs";

test("every link in the example app leads to a page and every icon exists", async ({ page, request }) => {
  const symbols = await (await request.get("/static/vendor/hemma-ui/icons.svg")).text();
  const links = new Set();
  for (const name of appNames) {
    await page.goto(`/app/${name}.html`);
    for (const href of await page.locator("a[href]").evaluateAll((all) => all.map((a) => a.getAttribute("href")))) links.add(href);
    const icons = await page.locator("svg.hm-icon use").evaluateAll((all) => all.map((use) => use.getAttribute("href").split("#")[1]));
    for (const icon of new Set(icons)) expect(symbols, `${name}: ${icon}`).toContain(`id="${icon}"`);
    const ids = await page.locator("[id]").evaluateAll((all) => all.map(({ id }) => id));
    expect(ids.length, name).toBe(new Set(ids).size);
  }
  for (const href of links) {
    if (!href.startsWith("#")) expect((await request.get(href)).status(), href).toBe(200);
  }
});

test("a form says that nothing is saved and sends nothing", async ({ page }) => {
  await page.goto("/app/chore.html");
  await page.getByLabel("Chore", { exact: true }).fill("Wash the car");
  await page.getByLabel("Person").selectOption("Kim");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toContainText("Nothing is saved in the demo");
  await expect(page.getByRole("status")).toBeFocused();
  await expect(page).toHaveURL(/\/app\/chore\.html$/);
});

test("a chore is deleted through the shared dialog", async ({ page }) => {
  await page.goto("/app/cleaning.html");
  await page.getByRole("table").locator("summary", { hasText: "Actions for Clean the oven" }).click();
  await page.getByRole("button", { name: "Delete" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Clean the oven will be removed");
  await dialog.getByRole("button", { name: "Delete" }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByRole("status")).toBeFocused();
});

test("chores are filtered by person and ticks move the progress bar", async ({ page }) => {
  await page.goto("/app/cleaning.html");
  await page.getByText("Leo", { exact: true }).first().click();
  await expect(page.locator("tbody tr:visible")).toHaveCount(2);
  await page.goto("/app/shopping.html");
  await page.getByLabel("Potatoes").check();
  await expect(page.locator("progress")).toHaveJSProperty("value", 4);
  await expect(page.getByText("4 of 9")).toBeVisible();
});

test.describe("without script", () => {
  test.use({ javaScriptEnabled: false });

  test("the pages can be read and nothing useless is shown", async ({ page }) => {
    await page.goto("/app/budget.html");
    await page.getByRole("link", { name: "Previous month" }).click();
    await expect(page.getByRole("heading", { name: "Spent by category in November" })).toBeVisible();
    await expect(page.locator("table").first()).toBeVisible();
    for (const name of ["cleaning", "activities", "meals"]) {
      await page.goto(`/app/${name}.html`);
      await expect(page.locator("[data-hm-dialog-open]:visible")).toHaveCount(0);
    }
  });
});
