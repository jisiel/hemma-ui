import AxeBuilder from "@axe-core/playwright";
import { test, expect, pages as names } from "./helpers.mjs";

const pages = [...names, "frames/filter-bar-on-a-small-screen", "frames/shell-overview-page"];

const WIDTHS = [320, 390, 768, 1024, 1440];

for (const name of pages) {
  test(`${name} fits every width`, async ({ page }) => {
    await page.goto(`/${name}.html`);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${width} px`).toBeLessThanOrEqual(0);
    }
  });

  for (const colorScheme of ["light", "dark"]) {
    test(`${name} passes the accessibility rules in the ${colorScheme} theme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(`/${name}.html`);
      const { violations } = await new AxeBuilder({ page })
        // Framed examples are checked as pages of their own.
        .exclude("iframe")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
        .analyze();
      const found = violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => `${node.target} ${node.failureSummary}`).join("; ")}`);
      expect(found).toEqual([]);
    });
  }
}
