import AxeBuilder from "@axe-core/playwright";
import { test, expect, appNames, pages as names } from "./helpers.mjs";

const pages = [...names, "frames/filter-bar-on-a-small-screen", "frames/app-layout-start-page", "frames/page-header-overview", "frames/page-header-working-page", "frames/disc-disc-with-a-donut", "frames/tool-list-start-page", "frames/app-layout-board", "frames/theming-theme-with-large-controls", "frames/theming-compact-theme", ...appNames.map((name) => `app/${name}`)];

const WIDTHS = [320, 390, 768, 1024, 1440];

for (const name of pages) {
  for (const theme of ["default", "large"]) {
    test(`${name} fits every width with the ${theme} theme`, async ({ page }) => {
      await page.goto(`/${name}.html`);
      if (theme === "large") await page.addStyleTag({ url: "/theme-example.css" });
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 800 });
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${width} px`).toBeLessThanOrEqual(0);
      }
    });
  }

  for (const colorScheme of ["light", "dark"]) {
    // The theme that the guide tells apps to start from.
    test(`${name} has enough contrast in the compact ${colorScheme} theme`, async ({ page }) => {
      test.skip(name.includes("large-controls"), "The page has a theme already");
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(`/${name}.html`);
      await page.addStyleTag({ url: "/theme-compact.css" });
      const { violations } = await new AxeBuilder({ page }).exclude("iframe").withRules(["color-contrast"]).analyze();
      expect(violations.flatMap(({ nodes }) => nodes.map((node) => `${node.target} ${node.failureSummary}`))).toEqual([]);
    });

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
