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
    page.on("console", (message) => {
      if (message.type() === "error") problems.push(message.text());
    });
    page.on("pageerror", (error) => problems.push(error.message));
    await use(page);
    expect(problems).toEqual([]);
  },
});

export { expect };
