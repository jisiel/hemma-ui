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
  await expect(page.getByRole("status")).toContainText("Nothing is saved in the example app");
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

test("chores are filtered by person and ticks move the progress indicator", async ({ page }) => {
  await page.goto("/app/cleaning.html");
  await page.getByText("Leo", { exact: true }).first().click();
  await expect(page.locator("tbody tr:visible")).toHaveCount(2);
  await page.goto("/app/shopping.html");
  await page.getByLabel("Potatoes").check();
  await expect(page.locator("main progress")).toHaveJSProperty("value", 4);
  await expect(page.getByText("4 of 9")).toBeVisible();
  await expect(page.getByRole("heading", { name: "5 to buy" })).toBeVisible();
});

test("what is done is marked and keeps its place at every width", async ({ page }) => {
  for (const [width, row] of [[390, ".hm-list-item"], [1280, "tbody tr"]]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/app/cleaning.html");
    const states = await page.locator(`${row}:visible`).evaluateAll((all) => all.map((one) => [one.innerText.includes("Done"), Boolean(one.querySelector(".hm-status-mark--done")), one.matches(".hm-list-item--done, .hm-table__row--done")]));
    expect(states.map(([word]) => word), String(width)).toEqual([true, true, false, true, true, true, false, false, false, false]);
    for (const state of states) expect(new Set(state).size).toBe(1);
  }
});

test("the start page leads to every app, and the frame stands still", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/app/");
  await expect(page.locator(".hm-tool-list a")).toHaveCount(4);
  const place = () => page.locator("h1").evaluate((element) => element.getBoundingClientRect().y);
  const before = await place();
  for (const name of ["Cleaning", "Activities", "Meals", "Budget"]) {
    await page.goto("/app/");
    await page.locator(".hm-tool-list a", { hasText: name }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    expect(await place()).toBe(before);
    await expect(page.locator(".hm-nav [aria-current]")).toHaveCount(1);
  }
});

test("the sidebar has the same rows on every page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  const apps = () => page.locator(".hm-nav a").allInnerTexts();
  await page.goto("/app/");
  const before = await apps();
  await page.locator(".hm-nav a", { hasText: "Budget" }).click();
  await page.waitForURL("**/budget.html");
  expect(await apps()).toEqual(before);
  await page.locator(".hm-nav__sub a", { hasText: "Import" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Import from the bank");
  expect(await apps()).toEqual(before);
  await expect(page.locator(".hm-nav [aria-current]")).toHaveText("Import");
});

test("the history of the budget is filtered and explains an amount", async ({ page }) => {
  await page.goto("/app/budget-expenses.html");
  await page.getByText("Food", { exact: true }).and(page.locator("label")).click();
  await expect(page.getByRole("heading", { name: "Yesterday" })).toBeHidden();
  await page.locator("summary", { hasText: "Groceries" }).click();
  await expect(page.getByText("Counts towards Food in December")).toBeVisible();
});

test("every view has at most one primary button, and every progress indicator has a text", async ({ page }) => {
  for (const name of appNames) {
    await page.goto(`/app/${name}.html`);
    expect(await page.locator("main .hm-button--primary").count(), name).toBeLessThanOrEqual(1);
    for (const dialog of await page.locator("dialog").all()) expect(await dialog.locator(".hm-button--primary").count()).toBeLessThanOrEqual(1);
    for (const row of await page.locator(".hm-progress-row").all()) await expect(row.locator(".hm-progress-row__value")).toHaveText(/\d/);
  }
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

test("the pages of an app are at the top when the sidebar does not show them", async ({ page }) => {
  const pages = page.locator(".hm-segmented-control--pages");
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/app/budget.html");
  await expect(pages).toBeHidden();
  await page.getByRole("button", { name: "Sidebar" }).click();
  await pages.getByRole("link", { name: "Import" }).click();
  await expect(pages.locator("[aria-current]")).toHaveText("Import");
  const colour = (name) => page.locator(".hm-nav > li > a", { hasText: name }).evaluate((link) => getComputedStyle(link).backgroundColor);
  expect(await colour("Budget")).not.toBe(await colour("Meals"));
  // WebKit and Firefox can stop when the window changes size near a transition between pages.
  await page.waitForTimeout(500);
  await page.goto("about:blank");
  await page.setViewportSize({ width: 320, height: 700 });
  const tabs = page.locator(".hm-tab-bar a");
  for (const name of ["index", "budget", "budget-import", "chore", "settings"]) {
    await page.goto(`/app/${name}.html`);
    await expect(tabs).toHaveText(["Home", "Cleaning", "Activities", "Meals", "Budget"]);
    await expect(pages).toHaveCount(name.startsWith("budget") ? 1 : 0);
  }
});

for (const width of [320, 1280]) {
  test(`the bar at the top says that it is an example and leads back at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/app/budget.html");
    const bar = page.getByRole("complementary", { name: "About this app" });
    await expect(bar.getByText("Example app", { exact: true })).toBeInViewport();
    await bar.getByRole("link", { name: "Back to the catalogue" }).click();
    await expect(page).toHaveURL(/:\d+\/$/);
  });
}
