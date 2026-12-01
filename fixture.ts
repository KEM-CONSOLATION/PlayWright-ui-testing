import { test as base } from "@playwright/test";
import { PageManager } from "./page-objects/page-manager";

type FixtureTYpes = {
  pageManager: PageManager;
};

export const test = base.extend<FixtureTYpes>({
  pageManager: async ({ page }, use) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    const pageManagerInstance = new PageManager(page);
    await use(pageManagerInstance);
  },
});
