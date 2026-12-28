import { readdirSync } from "node:fs";
import { appPages } from "../catalogue/app/pages.mjs";
import { test as base, expect } from "@playwright/test";

const folder = new URL("../catalogue/components/", import.meta.url);
export const pages = readdirSync(folder).map((file) => file.replace(".html", ""));
export const appNames = appPages("").map(({ name }) => name);

/* Every test fails on a request to another host and on errors in the console. */
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const problems = [];
    page.on("request", (request) => {
      const url = request.url();
      if (!url.startsWith(baseURL) && !url.startsWith("blob:")) problems.push(`External request: ${url}`);
    });
    // Chromium reports a transition to a page that is left at once, and Firefox one in a window that is hidden or changes size.
    const transition = /Transition was (aborted|skipped)|Skipped view ?transition/i;
    page.on("console", (message) => {
      if (message.type() === "error" && !transition.test(message.text())) problems.push(message.text());
    });
    page.on("pageerror", (error) => transition.test(error.message) || problems.push(error.message));
    await use(page);
    expect(problems).toEqual([]);
  },
});

export { expect };
