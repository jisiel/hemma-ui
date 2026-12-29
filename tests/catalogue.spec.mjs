import { readFileSync } from "node:fs";
import { test, expect, pages } from "./helpers.mjs";

const search = (page, text) => page.getByRole("searchbox", { name: "Search the catalogue" }).fill(text);
const results = (page) => page.locator("[data-cat-search] li a:visible");

/* What a search has to give, in order. Nothing else may come up. */
const SEARCHES = {
  dropdown: ["Select", "Menu"],
  "drop down": ["Select", "Menu"],
  modal: ["Dialog"],
  popup: ["Select"],
  alert: ["Dialog"],
  date: ["Date picker"],
  calendar: [],
  error: ["Error summary", "Error", "Error"],
  button: ["Button", "Radio button", "Button group"],
  menu: ["Menu"],
  checkboxes: ["Checkbox"],
  search: ["Search field", "Searchable option list"],
  switch: ["Switch"],
  navigation: ["Sidebar", "Tab bar"],
  pagination: ["Table"],
  "progress bar": ["Progress indicator"],
  "hm-toolbar": ["Table"],
  "hm-tab-bar": ["Tab bar"],
};

test("search gives the components with that name and nothing else", async ({ page }) => {
  await page.goto("/");
  for (const [text, titles] of Object.entries(SEARCHES)) {
    await search(page, text);
    const found = await results(page).evaluateAll((links) => links.map((link) => link.firstChild.textContent));
    expect.soft(found, text).toEqual(titles);
  }
});

test("search says why something is found and is used with the keyboard", async ({ page }) => {
  await page.goto("/");
  await search(page, "exposed");
  await expect(results(page)).toHaveText(["SelectGoogle: Exposed dropdown menu"]);
  await search(page, "zzz");
  await expect(page.locator(".cat-search__status:visible")).toHaveText("Nothing here is called “zzz”.");
  await expect(page.locator("[data-cat-names]:visible")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator(".cat-sidebar nav")).toBeVisible();
  await search(page, "dropdown");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("ArrowDown");
  await expect(results(page).nth(1)).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await page.keyboard.press("ArrowUp");
  await expect(page.getByRole("searchbox", { name: "Search the catalogue" })).toBeFocused();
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
    await page.setViewportSize({ width: 1280, height: library ? 300 : 500 });
    await page.goto(library ? "/app/budget.html" : "/badge.html");
    const top = () => page.locator(library ? ".hm-sidebar" : ".cat-sidebar .cat-nav").evaluate((element) => element.scrollTop);
    const link = page.locator(`${selector} nav a`).filter({ hasText: library ? "Import" : "Dialog" });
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

test("the menu, the version and the theme toggle are in reach on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 700 });
  await page.goto("/table.html");
  await page.evaluate(() => window.scrollTo(0, 1500));
  const menu = page.locator(".cat-mobile-nav > summary");
  await expect(menu).toBeInViewport();
  const bar = page.locator(".cat-bar");
  await bar.getByRole("button", { name: "dark theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await menu.click();
  const version = page.locator(".cat-mobile-nav .cat-version");
  await version.scrollIntoViewIfNeeded();
  await expect(version).toHaveText(/\d+\.\d+\.\d+/);
});

test("the theme setting is the same everywhere", async ({ page }) => {
  for (const address of ["/theme-setting.html", "/app/settings.html"]) {
    await page.goto(address);
    for (const setting of await page.locator(".hm-theme-setting").all()) {
      const words = await setting.locator(".hm-segmented-control__item").allTextContents();
      expect(words.map((text) => text.trim())).toEqual(["System", "Light", "Dark"]);
      await expect(setting.locator(".hm-icon")).toHaveCount(3);
    }
  }
});

test("the whole card can be pressed", async ({ page }) => {
  await page.goto("/card.html");
  await page.locator(".hm-card--link").first().click({ position: { x: 60, y: 60 } });
  await expect(page.locator(".cat-answer")).toContainText("“Tomato pasta” opens a page");
});

test("the menu on a phone opens where it was left", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 600 });
  await page.goto("/select.html");
  const menu = page.locator(".cat-mobile-nav");
  const summary = menu.locator("> summary");
  const current = menu.locator(".cat-nav [aria-current]");
  await summary.click();
  await menu.locator(".cat-nav a").filter({ hasText: "Text field" }).click();
  await expect(page).toHaveURL(/text-field/);
  await summary.click();
  await expect(current).toBeInViewport({ ratio: 1 });

  await menu.evaluate((element) => element.scrollBy(0, -40));
  await page.waitForTimeout(200);
  const place = await menu.evaluate((element) => element.scrollTop);
  expect(place).toBeGreaterThan(40);
  await summary.click();
  await expect(menu).not.toHaveAttribute("open");
  await summary.click();
  await expect.poll(async () => Math.abs((await menu.evaluate((element) => element.scrollTop)) - place)).toBeLessThanOrEqual(1);
});

test("the menu on a phone is no higher than the screen, and the current page is never cut off in it", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 600 });
  await page.goto("/text-field.html");
  const menu = page.locator(".cat-mobile-nav");
  const current = menu.locator(".cat-nav [aria-current]");
  await menu.locator("> summary").click();
  expect(await menu.evaluate((element) => element.getBoundingClientRect().bottom)).toBeLessThanOrEqual(600);
  // Left where the link is just below the edge, a few pixels at a time.
  const edge = await current.evaluate((link) => link.getBoundingClientRect().top + link.closest(".cat-mobile-nav").scrollTop - 600);
  for (const seen of [5, 15, 30, 40]) {
    await page.evaluate((place) => sessionStorage.setItem("catalogue-menu", place), Math.round(edge + seen));
    await page.reload();
    await menu.locator("> summary").click();
    await expect(current).toBeInViewport({ ratio: 1 });
  }
});

test("the menu on a phone stands still until the next page is there", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 600 });
  await page.goto("/select.html");
  const menu = page.locator(".cat-mobile-nav");
  await menu.locator("> summary").click();
  // What the menu looks like when it is tapped, and when the page is about to be left.
  await page.evaluate(() => {
    const look = () => {
      const menu = document.querySelector(".cat-mobile-nav");
      return JSON.stringify([menu.open, menu.scrollTop, [...menu.querySelectorAll("details[open]")].map((one) => one.dataset.catGroup)]);
    };
    document.addEventListener("click", () => sessionStorage.setItem("before", look()), { capture: true, once: true });
    window.addEventListener("beforeunload", () => sessionStorage.setItem("after", look()));
  });
  await menu.locator(".cat-nav a").filter({ hasText: "Text field" }).click();
  await expect(page).toHaveURL(/text-field/);
  const [before, after] = await page.evaluate(() => ["before", "after"].map((key) => sessionStorage.getItem(key)));
  expect(before).toContain("forms");
  expect(after).toBe(before);
  await expect(menu).not.toHaveAttribute("open");
});

for (const width of [320, 1280]) {
  test(`the link to GitHub is in reach at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/table.html");
    await page.evaluate(() => window.scrollTo(0, 1200));
    const link = page.getByRole("link", { name: "Hemma UI on GitHub" });
    await expect(link).toHaveCount(1);
    await expect(link).toBeInViewport({ ratio: 1 });
    await expect(link).toHaveAttribute("href", "https://github.com/sirenelwing/hemma-ui");
  });
}

test("the sidebar collapses, stays so on the next page and opens again", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const [address, next] of [["/app/", "/app/budget.html"], ["/", "/table.html"]]) {
    await page.goto(address);
    const sidebar = page.locator(".hm-sidebar");
    const width = async () => (await sidebar.boundingBox()).width;
    const toggle = sidebar.getByRole("button", { name: "Sidebar" });
    const wide = await width();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toBeFocused();
    expect(await width()).toBeLessThan(wide / 2);
    if (address === "/app/") {
      await expect(sidebar.locator(".hm-nav__link:visible")).toHaveText(["Home", "Cleaning", "Activities", "Meals", "Budget", "Settings"]);
      for (const link of await sidebar.locator(".hm-nav__link:visible").all()) expect(await link.evaluate((one) => one.scrollWidth - one.clientWidth)).toBeLessThanOrEqual(0);
    }
    await page.goto(next);
    expect(await width()).toBeLessThan(wide / 2);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await toggle.click();
    expect(await width()).toBe(wide);
  }
});

test("a collapsed sidebar changes nothing on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/app/");
  await page.evaluate(() => localStorage.setItem("hemma-ui-sidebar", "collapsed"));
  await page.reload();
  await expect(page.locator(".hm-sidebar")).toBeHidden();
  await expect(page.locator(".hm-tab-bar")).toBeVisible();
  expect((await page.locator(".hm-main").boundingBox()).width).toBe(390);
});

test("a preview is as high as the page in it", async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/theming.html");
    for (const frame of await page.locator(".cat-frame").all()) {
      await frame.scrollIntoViewIfNeeded();
      await expect
        .poll(() => frame.evaluate((element) => {
          const main = element.contentDocument?.querySelector(".hm-main");
          return main ? element.clientHeight - Math.ceil(main.getBoundingClientRect().bottom) : 999;
        }))
        .toBeLessThanOrEqual(1);
      expect(await frame.evaluate((element) => element.contentDocument.documentElement.scrollHeight - element.clientHeight)).toBeLessThanOrEqual(1);
    }
  }
});

for (const width of [390, 800, 1280]) {
  test(`nothing in the menu moves when a category opens and a scrollbar appears at ${width} px`, async ({ browserName, baseURL, playwright }) => {
    test.skip(browserName !== "chromium", "Only Chromium can be told to show scrollbars that take room");
    const browser = await playwright.chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] });
    const page = await browser.newPage({ baseURL, viewport: { width, height: 700 } });
    await page.goto("/");
    if (width < 1024) await page.getByText("Menu and search").click();
    const nav = page.locator(".cat-nav:visible");
    const look = () => nav.evaluate((element) => {
      const scroller = element.closest(".cat-mobile-nav") ?? element;
      return {
        scrolls: scroller.scrollHeight > scroller.clientHeight,
        rows: [...element.querySelectorAll("summary")].map((row) => [row.offsetWidth, row.offsetHeight, row.lastElementChild.getBoundingClientRect().left]),
      };
    });
    const open = (yes) => nav.locator("details").evaluateAll((groups, yes) => groups.forEach((group) => { group.open = yes; }), yes);
    // As high as the closed menu needs, so that the scrollbar comes when the categories open.
    await open(false);
    await page.setViewportSize({ width, height: 1000 });
    const before = await look();
    await open(true);
    const after = await look();
    expect([before.scrolls, after.scrolls]).toEqual([false, true]);
    expect(after.rows).toEqual(before.rows);
    expect(new Set(after.rows.map(([, height]) => height)).size).toBe(1);
    await browser.close();
  });
}

for (const width of [390, 1280]) {
  test(`the categories stay as they were left at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const nav = page.locator(".cat-nav:visible");
    const opened = () => nav.locator("details[open] > summary").allInnerTexts();
    const show = async () => width < 1024 && page.getByText("Menu and search").click();
    await page.goto("/");
    await show();
    await expect.poll(opened).toEqual([]);
    await nav.getByText("Forms", { exact: true }).click();
    await nav.getByRole("link", { name: "Switch" }).click();
    await expect(page).toHaveURL(/switch/);
    await show();
    await nav.getByText("Data", { exact: true }).click();
    await nav.getByRole("link", { name: "Table" }).click();
    await expect(page).toHaveURL(/table/);
    await show();
    await expect.poll(opened).toEqual(["Forms", "Data"]);
    await nav.getByText("Forms", { exact: true }).click();
    await page.goto("/chart.html");
    await show();
    await expect.poll(opened).toEqual(["Data"]);
  });
}

test("the overview has every page, and the example app is not in the menu", async ({ page }) => {
  await page.goto("/");
  const addresses = (links) => links.evaluateAll((all) => all.map((link) => link.getAttribute("href")));
  const menu = await addresses(page.locator(".cat-sidebar .cat-nav details a"));
  expect(await addresses(page.locator(".cat-overview a"))).toEqual(menu);
  await expect(page.locator('.cat-nav a[href^="/app/"]')).toHaveCount(0);
  await page.locator(".cat-sidebar").getByRole("link", { name: "Example app" }).click();
  await expect(page).toHaveURL(/\/app\/$/);
});

test("the button for copying never lies on the code, and says that it is done", async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    for (const address of ["/getting-started.html", "/theming.html", "/table.html"]) {
      await page.goto(address);
      await page.evaluate(() => document.querySelectorAll(".cat-code").forEach((one) => (one.open = true)));
      expect(await page.locator(".cat-main pre").count()).toBe(await page.locator("[data-copy]").count());
      const covered = await page.evaluate(() =>
        [...document.querySelectorAll(".cat-block")].filter((block) => {
          const [code, button] = [block.querySelector("pre"), block.querySelector("[data-copy]")].map((one) => one.getBoundingClientRect());
          return button.width < 44 || button.height < 44 || (button.bottom > code.top + 1 && button.left < code.right - 1 && button.top < code.bottom);
        }).length,
      );
      expect(covered).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
  }
  // The same without access to the clipboard, as without https.
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  const button = page.getByRole("button", { name: "Copy code" }).first();
  await button.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: "Copied" })).toHaveCount(1);
  await expect(button).toHaveAttribute("data-copied");
  await expect(button).not.toHaveAttribute("data-copied");
});

test("a form in an example stays on its page, and a link in an error summary leads to its field", async ({ page }) => {
  await page.goto("/frames/board-board.html");
  await page.getByRole("button", { name: "Start" }).first().click();
  await expect(page).toHaveURL(/board-board/);
  await expect(page.getByRole("button", { name: "Start" }).first()).toBeVisible();

  await page.goto("/error-summary.html");
  await page.getByRole("link", { name: "Enter a quantity greater than 0." }).click();
  await expect(page.getByLabel("Quantity")).toBeFocused();
});

/* How the parts of a page are placed: beside or below each other, and in how many columns. */
const placing = (frame) =>
  frame.locator("body").evaluate((body) =>
    [...body.querySelectorAll('[class*="hm-"]:not(.hm-icon)')].map((element) => {
      const { display, flexDirection, gridTemplateColumns, gridAutoFlow } = getComputedStyle(element);
      const columns = display === "grid" && element.checkVisibility() ? gridTemplateColumns.split(" ").length : "";
      return `${element.className} ${display} ${flexDirection} ${gridAutoFlow} ${columns}`;
    }),
  );

for (const width of [390, 768]) {
  test(`examples look the same in the catalogue as on their own page at ${width} px`, async ({ page, context }) => {
    await page.setViewportSize({ width, height: 900 });
    const alone = await context.newPage();
    await alone.setViewportSize({ width, height: 900 });
    let count = 0;
    for (const name of pages.filter((one) => /<!-- example: .+ \| (frame|wide|narrow) -->/.test(readFileSync(`catalogue/components/${one}.html`, "utf8")))) {
      await page.goto(`/${name}.html`);
      // The sidebar is only for computers, and a narrow example is as wide as a phone at every width.
      const skip = width === 390 ? ".cat-frame--computer" : ".cat-frame--computer, .cat-frame--narrow";
      for (const preview of await page.locator(`.cat-frame:not(${skip})`).all()) {
        await preview.scrollIntoViewIfNeeded();
        const frame = preview.contentFrame();
        await expect(frame.locator("main")).toBeVisible();
        const box = await preview.boundingBox();
        expect(box.x + box.width, name).toBeLessThanOrEqual(width);
        await alone.goto(await preview.getAttribute("src"));
        expect(await placing(frame), await preview.getAttribute("title")).toEqual(await placing(alone));
        count += 1;
      }
    }
    expect(count).toBeGreaterThan(5);
  });
}

for (const colorScheme of ["light", "dark"]) {
  test(`the examples have the colours of an app, and the catalogue has its own, in the ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    const colours = (selector) => page.locator(selector).first().evaluate((element) => {
      const { backgroundColor, color } = getComputedStyle(element);
      const probe = element.appendChild(document.createElement("i"));
      const tokens = ["surface", "surface-raised", "sidebar", "border", "control-border", "text-muted", "heading", "selected", "on-selected"].map((name) => {
        probe.style.color = `var(--hm-color-${name})`;
        return getComputedStyle(probe).color;
      });
      probe.remove();
      return { backgroundColor, color, tokens };
    });
    await page.goto("/app/");
    const app = await colours("body");
    await page.goto("/banner.html");
    expect(await colours(".cat-example__preview")).toEqual(app);
    const own = await colours("body");
    expect(own.backgroundColor).not.toBe(app.backgroundColor);
    expect(own.tokens).not.toEqual(app.tokens);
    await page.goto("/");
    expect(await colours(".cat-overview__preview")).toEqual(app);
  });
}

test("the whole sidebar is in sight in its example", async ({ page }) => {
  await page.goto("/sidebar.html");
  const hidden = await page.frameLocator("iframe").first().locator(".hm-sidebar").evaluate((sidebar) => sidebar.scrollHeight - sidebar.clientHeight);
  expect(hidden).toBeLessThanOrEqual(0);
});
