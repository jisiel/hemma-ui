import { test, expect } from "./helpers.mjs";

const focusIn = (page, selector) =>
  page.evaluate((target) => document.activeElement?.matches(target), selector);

test.describe("menu", () => {
  test("is used with the keyboard", async ({ page }) => {
    await page.goto("/menu.html");
    const trigger = page.locator("main .hm-menu > summary");
    const items = page.locator("main .hm-menu__item");
    await trigger.focus();
    await page.keyboard.press("ArrowDown");
    await expect(items.first()).toBeFocused();
    await page.keyboard.press("ArrowUp");
    await expect(items.last()).toBeFocused();
    await page.keyboard.press("Home");
    await expect(items.first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(items.first()).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("closes on a press outside and when another opens", async ({ page }) => {
    await page.goto("/table.html");
    const menus = page.locator("main .hm-menu");
    await menus.nth(1).locator("summary").click();
    await menus.nth(0).locator("summary").click();
    await expect(menus.nth(1)).not.toHaveAttribute("open");
    await expect(menus.nth(0)).toHaveAttribute("open", "");
    await page.locator("h1").click();
    await expect(menus.nth(0)).not.toHaveAttribute("open");
  });

  test("is not cut off by a scrolling table", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await page.goto("/table.html");
    const menu = page.locator("main .hm-menu").last();
    await menu.locator("summary").click();
    const item = menu.locator(".hm-menu__item").last();
    await expect(item).toBeInViewport({ ratio: 1 });
    const onTop = await item.evaluate((element) => {
      const box = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
    });
    expect(onTop).toBe(true);
  });
});

test.describe("dialog", () => {
  test("starts on Cancel, takes its texts from the opener and returns focus", async ({ page }) => {
    await page.goto("/dialog.html");
    const opener = page.locator('[data-hm-dialog-open="confirm-delete"]');
    const dialog = page.locator("#confirm-delete");
    await opener.focus();
    await page.keyboard.press("Enter");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("button", { name: "Cancel" })).toBeFocused();
    await expect(dialog.getByRole("heading")).toHaveText("Delete the task?");
    await expect(dialog.locator("form")).toHaveAttribute("action", "/tasks/2/delete");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
  });

  test("closes on the backdrop but not on its own surface", async ({ page }) => {
    await page.goto("/dialog.html");
    const dialog = page.locator("#confirm-delete");
    await page.locator('[data-hm-dialog-open="confirm-delete"]').click();
    await dialog.getByRole("heading").click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dialog).toBeHidden();
  });

  test("keeps nothing from the row that opened it before", async ({ page }) => {
    await page.goto("/dialog.html");
    const opener = page.locator('[data-hm-dialog-open="confirm-delete"]');
    await opener.click();
    await page.keyboard.press("Escape");
    await opener.evaluate((element) => {
      element.removeAttribute("data-hm-action");
      element.removeAttribute("data-hm-slot-item");
    });
    await opener.click();
    await expect(page.locator("#confirm-delete form")).not.toHaveAttribute("action");
    await expect(page.locator('#confirm-delete [data-hm-slot="item"]')).toHaveText("");
  });

  test("closing on the backdrop does not press what is below", async ({ page }) => {
    await page.goto("/dialog.html");
    await page.locator('[data-hm-dialog-open="confirm-delete"]').click();
    await page.evaluate(() => {
      document.addEventListener("click", (event) => (window.clickedId = event.target.id), { once: true });
    });
    await page.mouse.click(5, 5);
    expect(await page.evaluate(() => window.clickedId)).toBe("confirm-delete");
    await expect(page.locator("#confirm-delete")).toBeHidden();
  });

  test("treats slot texts as text", async ({ page }) => {
    await page.goto("/dialog.html");
    await page.locator('[data-hm-dialog-open="confirm-delete"]').evaluate((opener) => {
      opener.setAttribute("data-hm-slot-item", "<b>Store</b>");
      opener.click();
    });
    await expect(page.locator('#confirm-delete [data-hm-slot="item"]')).toHaveText("<b>Store</b>");
  });
});

test("filter fields move into the sheet and back", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/filter-bar.html");
  const form = page.locator("main form.hm-filter-bar");
  const open = form.getByRole("button", { name: "Filter (0)" });
  await expect(form.getByLabel("Status")).toBeHidden();
  await open.click();
  await form.getByLabel("Status").selectOption("Done");
  expect(await form.evaluate((element) => new FormData(element).getAll("status"))).toEqual(["Done"]);
  await page.keyboard.press("Escape");
  await expect(open).toBeFocused();
  await open.click();
  await page.setViewportSize({ width: 1280, height: 800 });
  await expect(page.locator("#filter-sheet")).toBeHidden();
  await expect(form.getByLabel("Status")).toHaveValue("Done");
  await expect(form.locator(":scope > .hm-filter-bar__fields")).toBeVisible();
});

test("month picker shows one year and moves by row", async ({ page }) => {
  await page.goto("/month-picker.html");
  await page.locator("main summary.hm-month-picker__trigger").focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByLabel("December 2026")).toBeFocused();
  await expect(page.getByLabel("December 2025")).toBeHidden();
  await page.keyboard.press("ArrowUp");
  await expect(page.getByLabel("August 2026")).toBeFocused();
  await page.locator(".hm-month-picker__year:visible").getByRole("button", { name: "Previous year" }).click();
  await expect(page.getByLabel("December 2025")).toBeVisible();
  await expect(page.getByLabel("August 2026")).toBeHidden();
});

test("month picker passes months without data and stays on screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 256 });
  await page.goto("/month-picker.html");
  await page.evaluate(() => {
    for (const name of ["August 2026", "April 2026"]) document.querySelector(`[aria-label="${name}"]`).removeAttribute("href");
  });
  await page.locator("main summary.hm-month-picker__trigger").focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByLabel("December 2026")).toBeInViewport({ ratio: 1 });
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("ArrowUp");
  await expect(page.getByLabel("July 2026")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByLabel("September 2026")).toBeFocused();
});

test("focused controls are not covered by the tab bar", async ({ page, browserName }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/frames/app-layout-start-page.html");
  await page.evaluate(() => {
    for (let index = 0; index < 30; index += 1) {
      const button = document.createElement("button");
      button.className = "hm-button hm-button--secondary";
      button.textContent = `Button ${index}`;
      document.querySelector("main").append(button);
    }
    document.querySelector("main button").focus();
  });
  for (let index = 1; index < 30; index += 1) {
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(page.locator("main button").nth(index)).toBeFocused();
    await expect
      .poll(() =>
        page.evaluate(() => {
          const nav = document.querySelector(".hm-tab-bar").getBoundingClientRect();
          return document.activeElement.getBoundingClientRect().bottom <= nav.top;
        }),
      )
      .toBe(true);
  }
});

test("table selection updates the count and the actions", async ({ page }) => {
  await page.goto("/table.html");
  const form = page.locator("form[data-hm-selection]").first();
  const all = form.getByLabel("Select all");
  const count = form.locator("[data-hm-selection-count]");
  const actions = form.locator("[data-hm-selection-actions]");
  await expect(count).toHaveText("1 selected");
  expect(await all.evaluate((box) => box.indeterminate)).toBe(true);
  await all.check();
  await expect(count).toHaveText("2 selected");
  await all.uncheck();
  await expect(count).toHaveText("0 selected");
  await expect(actions).toBeHidden();
});

test("table sorts numbers as numbers", async ({ page }) => {
  await page.goto("/table.html");
  const table = page.locator("table").last();
  const heading = table.locator("th", { hasText: "Tasks" });
  const cells = table.locator("tbody .hm-table__number");
  await heading.getByRole("button").click();
  await expect(cells).toHaveText(["6", "12", "42"]);
  await expect(heading).toHaveAttribute("aria-sort", "ascending");
  await heading.getByRole("button").click();
  await expect(cells).toHaveText(["42", "12", "6"]);
});

test("form is sent once and its button turns busy", async ({ page }) => {
  await page.goto("/button.html");
  const button = page.locator("form[data-hm-submit-once] button");
  await button.click();
  await expect(button).toHaveAttribute("aria-busy", "true");
  await expect(button).toHaveText("Saving…");
  const repeated = await button.evaluate((element) => {
    let prevented;
    document.addEventListener("submit", (event) => (prevented = event.defaultPrevented), { capture: false, once: true });
    element.form.requestSubmit(element);
    return prevented;
  });
  expect(repeated).toBe(true);
});

test("a switch sends its form at once", async ({ page }) => {
  await page.goto("/switch.html");
  const sent = page.evaluate(
    () => new Promise((resolve) => document.addEventListener("submit", ({ target }) => resolve(new URLSearchParams(new FormData(target)).toString()), { once: true })),
  );
  await page.getByLabel("Email the plan each morning").click();
  expect(await sent).toBe("late=1&morning=1");
});

test("a radio button and a select send a form that asks for it, and a text field does not", async ({ page }) => {
  await page.goto("/select.html");
  const sent = await page.evaluate(() => {
    const names = [];
    document.body.insertAdjacentHTML(
      "beforeend",
      `<form data-hm-submit-on-change><input name="text"><input name="place" type="radio" value="1"><select name="home"><option>1</option></select></form>`,
    );
    const form = document.body.lastElementChild;
    form.requestSubmit = () => names.push(form.dataset.now);
    for (const control of form.elements) {
      form.dataset.now = control.name;
      control.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return names;
  });
  expect(sent).toEqual(["place", "home"]);
});

test("a tick is saved at once and the page stands where it was", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto("/checkbox.html");
  const form = page.locator("form[data-hm-submit-on-change]");
  // The catalogue has no server and stops its forms, so this one leads back to the page itself.
  await form.evaluate((element) => {
    element.method = "get";
    element.action = "/checkbox.html";
    element.addEventListener("submit", () => element.submit());
  });
  const box = form.getByRole("checkbox", { name: "Read chapter 4" });
  await box.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => scrollY);
  expect(before).toBeGreaterThan(0);
  await box.click();
  await expect(page).toHaveURL(/done=1&done=2/);
  await expect(box).toBeFocused();
  expect(Math.abs((await page.evaluate(() => scrollY)) - before)).toBeLessThanOrEqual(1);
  await page.goto("/checkbox.html");
  expect(await page.evaluate(() => scrollY)).toBe(0);
});

test("chips for a choice are all in sight on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/chip.html");
  const last = await page.locator(".hm-chips--wrap > .hm-chip").last().boundingBox();
  expect(last.x + last.width).toBeLessThanOrEqual(320);
});

test("long content leaves a tick, a title and the other columns alone", async ({ page }) => {
  const long = "Rindfleischetikettierungsüberwachungsaufgabenübertragungsgesetz";
  await page.setViewportSize({ width: 340, height: 900 });
  await page.goto("/chip.html");
  const tick = await page.locator(".hm-chip[aria-current]").first().evaluate((chip, text) => {
    chip.textContent = `${text} ${text}`;
    return getComputedStyle(chip, "::before").width;
  }, long);
  expect(tick).toBe("16px");

  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/checkbox.html");
  const lines = await page.locator(".hm-choice--task > span").first().evaluate((label) => {
    label.firstChild.replaceWith(Object.assign(document.createElement("bdi"), { textContent: "Read chapter four and write down five words" }));
    return label.querySelector("bdi").getClientRects().length;
  });
  expect(lines).toBe(1);

  await page.goto("/table.html");
  const wide = await page.locator(".hm-table-wrap").first().evaluate((wrap, text) => {
    wrap.querySelector("tbody tr :is(th, td):nth-child(3)").textContent = text;
    return wrap.scrollWidth - wrap.clientWidth;
  }, long);
  expect(wide).toBeLessThanOrEqual(1);
});

test("banner is dismissed without losing focus", async ({ page }) => {
  await page.goto("/banner.html");
  await page.getByRole("button", { name: "Dismiss" }).click();
  await expect(page.locator("main .hm-banner", { hasText: "The task was saved." })).toHaveCount(0);
  expect(await focusIn(page, "main")).toBe(true);
});

test("an option list keeps its width when a search takes the scrollbar away", async ({ browserName, baseURL, playwright }) => {
  test.skip(browserName !== "chromium", "Only Chromium can be told to show scrollbars that take room");
  const browser = await playwright.chromium.launch({ ignoreDefaultArgs: ["--hide-scrollbars"] });
  const page = await browser.newPage({ baseURL });
  await page.goto("/radio-button.html");
  const [long, short] = await page.locator("#room-options").evaluate((list) => {
    const row = list.firstElementChild;
    const look = () => ({ scrolls: list.scrollHeight > list.clientHeight, width: row.offsetWidth });
    while (list.children.length < 12) list.append(row.cloneNode(true));
    const long = look();
    for (const other of [...list.children].slice(3)) other.hidden = true;
    return [long, look()];
  });
  expect([long.scrolls, short.scrolls]).toEqual([true, false]);
  expect(short.width).toBe(long.width);
  await browser.close();
});

test("option list is searched", async ({ page }) => {
  await page.goto("/radio-button.html");
  const search = page.getByLabel("Search room");
  await search.fill("gard");
  await expect(page.locator("#room-options li:visible")).toHaveText(["Garden"]);
  await search.fill("xyz");
  await expect(page.locator("[data-hm-filter-empty]")).toBeVisible();
});

for (const device of ["light", "dark"]) {
  test(`the theme toggle changes theme and goes back to following a ${device} device`, async ({ page }) => {
    const other = device === "dark" ? "light" : "dark";
    await page.emulateMedia({ colorScheme: device });
    await page.goto("/theme-toggle.html");
    const html = page.locator("html");
    const toggle = page.locator("main .hm-theme-toggle");
    await expect(html).not.toHaveAttribute("data-theme");
    await expect(toggle).toHaveAccessibleName(`Change to the ${other} theme`);
    await toggle.press("Enter");
    await expect(html).toHaveAttribute("data-theme", other);
    await expect(toggle).toHaveAccessibleName(`Change to the ${device} theme`);
    await page.goto("/theme-setting.html");
    await expect(page.locator(`main input[data-hm-theme][value="${other}"]`)).toBeChecked();
    await page.goto("/theme-toggle.html");
    await toggle.click();
    await expect(html).not.toHaveAttribute("data-theme");
    expect(await page.evaluate(() => localStorage.getItem("hemma-ui-theme"))).toBeNull();
  });
}

test("theme choice is kept on the next page", async ({ page }) => {
  await page.goto("/theme-setting.html");
  await page.locator('main input[data-hm-theme][value="dark"]').check();
  await expect(page.locator(".hm-sidebar .hm-theme-toggle")).toHaveAccessibleName("Change to the light theme");
  await page.goto("/button.html");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".cat-example__preview").first()).toHaveCSS("background-color", "rgb(31, 27, 26)");
});

test("app overrides win whatever the stylesheet order", async ({ page }) => {
  await page.goto("/button.html");
  await page.evaluate(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(":root { --hm-color-primary: rgb(1, 2, 3); }");
    document.adoptedStyleSheets.push(sheet);
  });
  await expect(page.locator("main .hm-button--primary").first()).toHaveCSS("background-color", "rgb(1, 2, 3)");
});

test("charts are drawn and keep their table", async ({ page }) => {
  await page.goto("/chart.html");
  await expect(page.locator('[data-hm-chart="bar"] .hm-chart__mark')).toHaveCount(12);
  await expect(page.locator('[aria-labelledby="donut-title"] .hm-chart__mark')).toHaveCount(5);
  await page.locator("summary", { hasText: "Figures as a table" }).first().click();
  await expect(page.getByRole("cell", { name: "640 kWh" })).toBeVisible();
});

test("chart leaves out cells without a number", async ({ page }) => {
  await page.route("**/chart.html", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace('data-hm-value="290">290 kWh', ">–").replace('data-hm-value="40">40 kWh', ">–");
    await route.fulfill({ response, body });
  });
  await page.goto("/chart.html");
  await expect(page.locator('[data-hm-chart="bar"] .hm-chart__mark')).toHaveCount(11);
  await expect(page.locator('[aria-labelledby="donut-title"] .hm-chart__mark')).toHaveCount(4);
});

test("a bar chart shows every label where it is narrow", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.route("**/chart.html", async (route) => {
    const response = await route.fetch();
    const names = ["Northern Harriers", "Riverside", "Old Town Runners", "Lakeside"];
    const body = (await response.text()).replace(/(data-hm-chart="bar"[\s\S]*?<tbody>)([\s\S]*?)(<\/tbody>)/, (_, start, rows, end) => {
      const first = rows.match(/<tr>[\s\S]*?<\/tr>/)[0];
      return start + names.map((name) => first.replace(/(<th[^>]*>)[^<]*/, `$1${name}`)).join("") + end;
    });
    await route.fulfill({ response, body });
  });
  await page.goto("/chart.html");
  const chart = page.locator('[data-hm-chart="bar"]').first().locator("svg");
  await expect(chart.locator("text", { hasText: /Northern|Riverside|Old Town|Lakeside/ })).toHaveCount(4);
  const outside = await chart.evaluate((svg) => {
    const frame = svg.getBoundingClientRect();
    const boxes = [...svg.querySelectorAll("text")].map((text) => text.getBoundingClientRect());
    const cut = boxes.some((box) => box.left < frame.left - 1 || box.right > frame.right + 1 || box.bottom > frame.bottom + 1);
    const hit = boxes.some((a, i) => boxes.some((b, j) => i < j && a.left < b.right && b.left < a.right && a.top + 2 < b.bottom - 2 && b.top + 2 < a.bottom - 2));
    return { cut, hit };
  });
  expect(outside).toEqual({ cut: false, hit: false });
});

test("dropped file ends up in the field", async ({ page }) => {
  await page.goto("/file-upload.html");
  const name = await page.locator(".hm-file-upload").first().evaluate((area) => {
    const data = new DataTransfer();
    data.items.add(new File(["a;b"], "list.csv", { type: "text/csv" }));
    area.dispatchEvent(new DragEvent("drop", { dataTransfer: data, bubbles: true, cancelable: true }));
    return area.querySelector("input").files[0]?.name;
  });
  expect(name).toBe("list.csv");
});

test("focus is clearly marked", async ({ page }) => {
  await page.goto("/button.html");
  const button = page.locator("main .hm-button--primary").first();
  await page.locator("main").focus();
  await button.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(button).toHaveCSS("outline-style", "solid");
  await expect(button).toHaveCSS("outline-width", "3px");
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("menus, cards and tables still work", async ({ page }) => {
    await page.goto("/menu.html");
    await page.locator("main .hm-menu > summary").click();
    await expect(page.locator("main .hm-menu__item").first()).toBeVisible();
    await page.goto("/chart.html");
    await expect(page.locator("table").first()).toBeVisible();
    await page.goto("/month-picker.html");
    await page.locator("main summary.hm-month-picker__trigger").click();
    await expect(page.getByLabel("December 2025")).toBeVisible();
    await page.goto("/dialog.html");
    await expect(page.locator("a[data-hm-dialog-open]")).toBeVisible();
    await expect(page.locator(".cat-code code").first()).toContainText('href="/tasks/2/delete" data-hm-dialog-open');
    await expect(page.locator("button[data-hm-dialog-open]")).toBeHidden();
  });

  test("filter fields stay visible on small screens", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto("/filter-bar.html");
    await expect(page.locator("main form.hm-filter-bar").getByLabel("Status")).toBeVisible();
  });
});

test("a long option does not make a select taller", async ({ page }) => {
  await page.goto("/filter-bar.html");
  const select = page.locator("#filter-room");
  const height = () => select.evaluate((element) => element.offsetHeight);
  const before = await height();
  await select.evaluate((element) => element.add(new Option("The room behind the kitchen", "x", true, true)));
  expect(await height()).toBe(before);
});

test("four key figures fit at every width", async ({ page }) => {
  await page.goto("/frames/app-layout-start-page.html");
  await page.locator("main").evaluate((main) => {
    const figure = '<div class="hm-key-figure"><span class="hm-key-figure__label">Photographed</span><span class="hm-key-figure__value">26 of 41</span></div>';
    main.innerHTML = `<div class="hm-key-figures">${figure.repeat(4)}</div>`;
  });
  for (let width = 320; width <= 1100; width += 30) {
    await page.setViewportSize({ width, height: 700 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), String(width)).toBeLessThanOrEqual(0);
  }
});

test("actions for selected items stay in sight", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 500 });
  await page.goto("/table.html");
  const list = page.locator("form[data-hm-selection]").nth(1);
  await list.evaluate((form) => {
    const item = form.querySelector("li");
    for (let count = 0; count < 20; count++) item.after(item.cloneNode(true));
  });
  await expect(list.getByRole("button")).toBeHidden();
  await list.getByRole("checkbox").nth(1).check();
  await expect(list.getByRole("button")).toBeInViewport({ ratio: 1 });
});

test("a long answer, its disc and a description list stay inside the page at 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/frames/page-header-overview.html");
  const spill = (element) => element.evaluate((node) => node.scrollWidth - node.clientWidth);
  expect(await spill(page.locator("h1"))).toBeLessThanOrEqual(0);
  await page.goto("/description-list.html");
  for (const term of await page.locator(".hm-description-list dt").all()) expect(await spill(term)).toBeLessThanOrEqual(0);
});

test("an option that cannot be chosen is muted", async ({ page }) => {
  await page.goto("/radio-button.html");
  const colour = (value) => page.locator(`.hm-option:has(input[value="${value}"]) .hm-option__label`).evaluate((node) => getComputedStyle(node).color);
  expect(await colour("11")).not.toBe(await colour("8"));
});

test("a line chart covers its values and breaks at an empty cell", async ({ page }) => {
  await page.route("**/chart.html", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, body: (await response.text()).replace('data-hm-value="-17.9">−17.9 °C', ">") });
  });
  await page.goto("/chart.html");
  const chart = page.locator('[data-hm-chart="line"]');
  const path = await chart.locator(".hm-chart__line").getAttribute("d");
  expect(path.match(/M/g)).toHaveLength(2);
  expect(path).not.toMatch(/NaN|undefined/);
  await expect(chart.locator(".hm-chart__point")).toHaveCount(7);
  const labels = await chart.locator('svg text[text-anchor="end"]').allTextContents();
  expect(labels.length).toBeGreaterThan(2);
  expect(labels).not.toContain("0");
});

test("a search has its button beside it", async ({ page }) => {
  for (const width of [390, 800, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/search-field.html");
    const field = await page.getByRole("searchbox", { name: "Search people" }).boundingBox();
    const button = await page.locator("main").getByRole("button", { name: "Search", exact: true }).boundingBox();
    expect(Math.abs(field.y - button.y), `${width} px`).toBeLessThan(4);
    expect(button.x, `${width} px`).toBeGreaterThan(field.x + field.width);
  }
});

test("a donut fits in a narrow card", async ({ page }) => {
  await page.goto("/chart.html");
  const donut = page.locator('[aria-labelledby="donut-title"][data-hm-chart]');
  for (const width of [240, 300, 420, 520]) {
    await donut.evaluate((figure, size) => { figure.style.width = `${size}px`; }, width);
    expect(await donut.evaluate((figure) => figure.scrollWidth - figure.clientWidth), `${width} px`).toBeLessThanOrEqual(0);
  }
});

test("the arrow of a list row stays beside the text at 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/list.html");
  const row = page.locator("a.hm-list-item .hm-list-item__row").first();
  const [text, arrow] = await Promise.all([row.locator(".hm-list-item__text").boundingBox(), row.locator("> .hm-icon:last-child").boundingBox()]);
  expect(arrow.x).toBeGreaterThanOrEqual(text.x + text.width);
  expect(arrow.y).toBeLessThan(text.y + text.height);
});

test("a wide page fills the paper when it is printed", async ({ page }) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/frames/app-layout-start-page.html");
  await page.emulateMedia({ media: "print" });
  expect((await page.locator("main").boundingBox()).width).toBeGreaterThan(900);
});

for (const width of [375, 1200]) {
  test(`a button in a card that opens a page can be pressed at ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/frames/board-board.html");
    await page.evaluate(() => document.addEventListener("submit", (event) => { event.preventDefault(); document.title = "sent"; }));
    await page.getByRole("button", { name: "Start" }).first().click();
    await expect(page).toHaveTitle("sent");
  });
}

test("paper is light in the dark theme", async ({ page }) => {
  await page.goto("/frames/board-board.html");
  const colour = () => page.locator("body").evaluate((body) => getComputedStyle(body).color);
  const light = await colour();
  await page.evaluate(() => { document.documentElement.dataset.theme = "dark"; });
  expect(await colour()).not.toBe(light);
  await page.emulateMedia({ media: "print" });
  expect(await colour()).toBe(light);
});

test("something that is ticked is marked as done and stays where it is", async ({ page }) => {
  await page.goto("/checkbox.html");
  const rows = page.locator("main .hm-list > li");
  const box = rows.first().getByLabel("Clean the oven");
  const before = await rows.first().boundingBox();
  const colour = () => rows.first().evaluate((row) => getComputedStyle(row).backgroundColor);
  const plain = await colour();
  // Safari does not give focus to a checkbox that is clicked, so the keyboard is used.
  await box.focus();
  await box.press("Space");
  await expect(rows.first().getByText("Done")).toBeVisible();
  await expect(box).toBeFocused();
  expect(await rows.first().boundingBox()).toEqual(before);
  expect(await colour()).not.toBe(plain);
  await box.uncheck();
  await expect(rows.first().getByText("Done")).toBeHidden();
});

test("a line below zero has a minus sign on the axis and the main colour", async ({ page }) => {
  await page.route("**/chart.html", async (route) => {
    const response = await route.fetch();
    const body = (await response.text()).replace(/(data-hm-chart="line"[\s\S]*?<th scope="col" class="hm-table__number") data-hm-hue="blue"/, "$1")
      .replace(/(data-hm-chart="line"[\s\S]*?<td class="hm-table__number")[^>]*>[^<]*/, '$1 data-hm-value="-15">\u221215');
    await route.fulfill({ response, body });
  });
  await page.goto("/chart.html");
  const chart = page.locator('[data-hm-chart="line"]').first().locator("svg");
  await expect(chart.locator("text", { hasText: /^\u2212\d/ }).first()).toBeAttached();
  await expect(chart.locator("text", { hasText: "-" })).toHaveCount(0);
  const [line, brand] = await chart.locator(".hm-chart__line").evaluate((path) => {
    const probe = document.body.appendChild(document.createElement("i"));
    probe.style.color = "var(--hm-color-brand)";
    return [getComputedStyle(path).stroke, getComputedStyle(probe).color];
  });
  expect(line).toBe(brand);
});

test("the figure in a disc keeps its distance from the line and the edge", async ({ page }) => {
  await page.goto("/summary.html");
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const gaps = await page.locator(".hm-disc:not(.hm-disc--chart)").evaluate((disc) => {
      const range = document.createRange();
      range.selectNodeContents(disc.querySelector(".hm-disc__fact"));
      const text = range.getBoundingClientRect();
      const circle = disc.getBoundingClientRect();
      return { line: (circle.top + circle.height / 2 - text.bottom) / circle.height, side: (text.left - circle.left) / circle.width };
    });
    expect(gaps.line, `${width} px`).toBeGreaterThan(0.025);
    expect(gaps.side, `${width} px`).toBeGreaterThan(0.15);
  }
});

test("a share is a ring with its figure inside", async ({ page }) => {
  await page.goto("/summary.html");
  const disc = page.locator(".hm-disc--share");
  await expect(disc.locator(".hm-disc__share")).toHaveAttribute("stroke-dasharray", "75 100");
  const inside = await disc.evaluate((node) => {
    const range = document.createRange();
    range.selectNodeContents(node.querySelector(".hm-disc__label"));
    return range.getBoundingClientRect().width < node.getBoundingClientRect().width * 0.8;
  });
  expect(inside).toBe(true);
});

test("sign-in has the whole window and stands in the middle", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/frames/app-layout-sign-in.html");
  const card = await page.locator("form").boundingBox();
  expect(card.width).toBeGreaterThan(350);
  expect(Math.abs(card.x + card.width / 2 - 720)).toBeLessThan(2);
  await expect(page.locator(".hm-brand")).toBeVisible();
});

test("a donut is drawn in the disc of the page", async ({ page }) => {
  await page.goto("/summary.html");
  await expect(page.locator("#energy-disc svg .hm-chart__mark")).toHaveCount(4);
  await expect(page.locator("#energy-disc .hm-disc__fact")).toHaveText("1 040");
  await expect(page.locator("figure svg")).toHaveCount(0);
});

test.describe("errors that the browser finds", () => {
  const errors = (page) => page.locator(".hm-field__error:visible");

  test("are shown at the fields and go away when corrected", async ({ page }) => {
    await page.goto("/app/chore.html");
    await page.getByRole("button", { name: "Save" }).click();
    const title = page.getByLabel("Chore", { exact: true });
    await expect(title).toBeFocused();
    await expect(errors(page)).toHaveText(["Write what to do", "Choose a person"]);
    await expect(title).toHaveAccessibleDescription("Write what to do");
    await expect(title).toHaveAttribute("aria-invalid", "true");
    await title.fill("Water the plants");
    await expect(errors(page)).toHaveText(["Choose a person"]);
    await expect(title).not.toHaveAttribute("aria-invalid");
    await page.getByLabel("Person").selectOption("Kim");
    await page.getByLabel("Time").fill("soon");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(errors(page)).toHaveText(["Write a whole number from 1 to 999"]);
    await expect(page.getByLabel("Time")).toHaveAccessibleDescription("About how long it takes, in minutes. Write a whole number from 1 to 999");
    await page.getByLabel("Time").fill("10");
    await page.getByRole("button", { name: "Save" }).click();
    await expect(page.locator("[role=status]").first()).toBeFocused();
  });

  test("have a text for an empty field and one for a wrong value", async ({ page }) => {
    await page.goto("/text-field.html");
    const form = page.locator("form", { has: page.getByLabel("Plant") });
    await form.getByRole("button").click();
    await expect(form.locator(".hm-field__error")).toHaveText(["Write the name of the plant", "Enter the number of days"]);
    await page.getByLabel("Days between watering").fill("x");
    await expect(form.locator(".hm-field__error").last()).toHaveText("Write a whole number from 1 to 99");
  });

  test("are one for a group of radio buttons, and are gone when the dialog opens again", async ({ page }) => {
    await page.goto("/app/meals.html");
    const open = page.getByRole("button", { name: /Change dinner/ }).first();
    await open.click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Save" }).click();
    await expect(errors(page)).toHaveText(["Choose a dish"]);
    await expect(dialog.getByRole("radio").first()).toBeFocused();
    await dialog.getByRole("button", { name: "Cancel" }).click();
    await open.click();
    await expect(errors(page)).toHaveCount(0);
    await dialog.getByRole("button", { name: "Save" }).click();
    await dialog.getByText("Tacos").click();
    await expect(errors(page)).toHaveCount(0);
  });

  test("tell at once when a file has the wrong type or size", async ({ page }) => {
    await page.goto("/app/budget-import.html");
    const file = page.getByLabel("File from the bank");
    await page.getByRole("button", { name: "Next" }).click();
    await expect(errors(page)).toHaveText(["Choose a file"]);
    await file.setInputFiles({ name: "photo.png", mimeType: "image/png", buffer: Buffer.from("x") });
    await expect(errors(page)).toHaveText(["Choose a CSV file of at most 5 MB"]);
    await file.setInputFiles({ name: "large.csv", mimeType: "text/csv", buffer: Buffer.alloc(5 * 1024 * 1024 + 1) });
    await expect(errors(page)).toHaveText(["Choose a CSV file of at most 5 MB"]);
    await file.setInputFiles({ name: "bank.csv", mimeType: "text/csv", buffer: Buffer.from("x") });
    await expect(errors(page)).toHaveCount(0);
  });
});

test("the text of a chart is as large as the browser asks for", async ({ page }) => {
  await page.goto("/chart.html");
  const size = () => page.locator(".hm-chart__graphic text").first().evaluate((text) => text.getBoundingClientRect().height);
  const usual = await size();
  await page.route("**/hemma-ui.min.css", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, body: `${await response.text()} html { font-size: 32px }` });
  });
  await page.reload();
  expect((await size()) / usual).toBeGreaterThan(1.8);
});

test("a banner on a phone has its button below a text that needs the room", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/banner.html");
  const below = (label) =>
    page.locator(".hm-banner").filter({ hasText: "Undo" }).first().evaluate((banner, text) => {
      const button = banner.querySelector(".hm-button");
      button.textContent = text;
      return button.getBoundingClientRect().top >= banner.querySelector(".hm-banner__body").getBoundingClientRect().bottom;
    }, label);
  expect(await below("Undo")).toBe(false);
  expect(await below("Show the itinerary")).toBe(true);
});

test("five pages of an app have room on a phone, and the open one is in sight on a smaller one", async ({ page }) => {
  const names = ["Overview", "Expenses", "Budget", "Savings", "Analysis"];
  const open = async (width, current) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto("/frames/segmented-control-pages-of-an-app.html");
    return page.locator(".hm-segmented-control--pages").evaluate(
      (nav, { names, current }) => {
        nav.innerHTML = names.map((name) => `<a class="hm-segmented-control__item" href="#"${name === current ? ' aria-current="page"' : ""}>${name}</a>`).join("");
        window.Hemma.init();
        const [outer, inner] = [nav, nav.querySelector("[aria-current]")].map((one) => one.getBoundingClientRect());
        const items = [...nav.children].map((one) => one.getBoundingClientRect());
        return {
          scrolls: nav.scrollWidth > nav.clientWidth,
          inSight: inner.left >= outer.left - 1 && inner.right <= outer.right + 1,
          narrowest: Math.min(...items.map(({ width }) => width)),
          height: outer.height,
          edges: [outer.top + 1, outer.bottom - 1].every((y) => document.elementFromPoint(inner.left + inner.width / 2, y) === nav.querySelector("[aria-current]")),
          overflows: nav.scrollHeight > nav.clientHeight,
          page: document.documentElement.scrollWidth <= innerWidth,
        };
      },
      { names, current },
    );
  };
  const phone = await open(390, "Analysis");
  expect(phone).toMatchObject({ scrolls: false, inSight: true, page: true, edges: true, overflows: false });
  expect(phone.narrowest).toBeGreaterThanOrEqual(44);
  expect(phone.height).toBeGreaterThanOrEqual(44);
  for (const current of names) expect(await open(280, current)).toMatchObject({ scrolls: true, inSight: true, page: true });
});

test("a banner with a text and a button puts the button below on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/banner.html");
  const below = (text, action) =>
    page.evaluate(
      ([text, action]) => {
        document.querySelector("main").innerHTML = `<div class="hm-banner"><span class="hm-icon"></span><div class="hm-banner__body"><p class="hm-banner__title">Rows to sort</p>${text}</div>${action}</div>`;
        const [body, button] = [".hm-banner__body", ".hm-button"].map((one) => document.querySelector(`main ${one}`).getBoundingClientRect());
        return button.top >= body.bottom;
      },
      [text, action],
    );
  const button = '<button class="hm-button hm-button--secondary">Sort</button>';
  const text = "<p>Twelve rows from the latest file have no category yet, so the amounts are not complete.</p>";
  expect(await below(text, button)).toBe(true);
  expect(await below(text, `<form>${button}</form>`)).toBe(true);
  expect(await below("", button)).toBe(false);
});

test("a banner with only a title has its button beside it on a phone when both fit on one line", async ({ page }) => {
  await page.goto("/banner.html");
  const look = (title, text = "") =>
    page.evaluate(
      ([title, text]) => {
        document.querySelector("main").innerHTML = `<div class="hm-banner"><svg class="hm-icon" aria-hidden="true"></svg><div class="hm-banner__body"><p class="hm-banner__title">${title}</p>${text}</div><a class="hm-button hm-button--primary" href="#">Categorise</a></div>`;
        const [banner, icon, body, button] = [".hm-banner", ".hm-icon", ".hm-banner__body", ".hm-button"].map((one) => document.querySelector(`main ${one}`).getBoundingClientRect());
        return {
          below: button.top >= body.bottom,
          // The icon is beside the words, and nothing leaves the banner.
          whole: icon.right <= body.left && icon.top < body.bottom && button.right <= banner.right && body.right <= banner.right,
        };
      },
      [title, text],
    );
  const long = "Twelve rows from the latest file have no category yet";
  for (const size of ["", "150%", "200%"]) {
    for (const width of [320, 390, 430]) {
      await page.setViewportSize({ width, height: 700 });
      await page.evaluate((size) => (document.documentElement.style.fontSize = size), size);
      const where = `${width} px, text ${size || "100%"}`;
      const short = await look("6 to sort");
      if (!size) expect(short.below, where).toBe(false);
      expect(short.whole, where).toBe(true);
      expect(await look(long), where).toEqual({ below: true, whole: true });
      expect(await look("6 to sort", `<p>${long}.</p>`), where).toEqual({ below: true, whole: true });
    }
  }
});

test("a banner on a small phone keeps its button and the one that closes it on the same line", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/banner.html");
  const [button, dismiss] = await page.evaluate(() => {
    document.querySelector("main").innerHTML = `<div class="hm-banner"><svg class="hm-icon" aria-hidden="true"></svg><div class="hm-banner__body"><p class="hm-banner__title">6 to sort</p></div><a class="hm-button hm-button--primary" href="#">Categorise</a><button class="hm-banner__dismiss" type="button"><svg class="hm-icon" aria-hidden="true"></svg></button></div>`;
    return [".hm-button", ".hm-banner__dismiss"].map((one) => document.querySelector(`main ${one}`).getBoundingClientRect().toJSON());
  });
  expect(dismiss.top).toBeLessThan(button.bottom);
  expect(dismiss.left).toBeGreaterThanOrEqual(button.right);
});

test("names in a legend are links where the table has them", async ({ page }) => {
  await page.goto("/chart.html");
  const linked = page.locator('figure[aria-labelledby="links-title"] .hm-chart__graphic');
  await expect(linked).not.toHaveAttribute("aria-hidden");
  await expect(linked.locator("svg")).toHaveAttribute("aria-hidden", "true");
  await expect(linked.getByRole("link")).toHaveText(["Water", "Tidy", "Repair"]);
  await expect(page.locator('figure[aria-labelledby="donut-title"] .hm-chart__graphic')).toHaveAttribute("aria-hidden", "true");

  // The number at the end of the row leads to the same place as the name.
  await linked.getByRole("link", { name: "Tidy" }).evaluate((link) => (link.href = "#tidy"));
  await linked.locator("li", { hasText: "Tidy" }).locator(".hm-chart__percent").click({ force: true });
  await expect(page).toHaveURL(/#tidy$/);
});

test("a link in the legend of a bar chart keeps its focus when the chart is drawn again", async ({ page }) => {
  await page.route("**/chart.html", async (route) => {
    const response = await route.fetch();
    await route.fulfill({ response, body: (await response.text()).replace(/(<th scope="col"[^>]*data-hm-hue="[^"]+"[^>]*>)([^<]+)/, '$1<a href="#series">$2</a>') });
  });
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto("/chart.html");
  const link = page.locator('[data-hm-chart="bar"] .hm-chart__legend a').first();
  await link.focus();
  const before = await page.locator('[data-hm-chart="bar"] svg').first().getAttribute("viewBox");
  await page.setViewportSize({ width: 600, height: 800 });
  await expect(page.locator('[data-hm-chart="bar"] svg').first()).not.toHaveAttribute("viewBox", before);
  await expect(link).toBeFocused();
});

test("the whole row of a progress indicator opens its page", async ({ page }) => {
  for (const width of [320, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/progress-indicator.html");
    const row = page.locator(".hm-progress-row--link").first();
    const link = row.getByRole("link", { name: "Groceries", exact: true });
    await link.evaluate((element) => (element.href = "#groceries"));
    await link.focus();
    const { x, y, width: wide, height } = await row.boundingBox();
    const hit = await row.evaluate((element) => {
      const { left, right, top, bottom } = element.getBoundingClientRect();
      return [[left + 20, top + 8], [right - 20, bottom - 8]].every(([a, b]) => document.elementFromPoint(a, b)?.closest("a") === element.querySelector("a"));
    });
    expect(hit).toBe(true);
    await page.mouse.click(x + wide - 20, y + height - 8);
    await expect(page).toHaveURL(/#groceries$/);
  }
});
