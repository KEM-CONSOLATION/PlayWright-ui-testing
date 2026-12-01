import { test } from "../fixture";
import { PageManager } from "../page-objects/page-manager";
import { faker } from "@faker-js/faker";

// let pageManager: PageManager;

// test.beforeEach(async ({ page }) => {
//   await page.goto("/");
//   pageManager = new PageManager(page);
// });

test("Navigate to form Layouts Page", async ({ pageManager }) => {
  // const pageManager = new PageManager(page);
  await pageManager.navigateTo.formLayoutsPage();
});

test("Navigate to Charts Page", async ({ pageManager }) => {
  // const pageManager = new PageManager(page);
  await pageManager.navigateTo.chartsPage();
});

test("Navigate to Auth Page", async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.navigateTo.authPage();
});

test("Navigate to Date Picker Page", async ({ pageManager }) => {
  // const pageManager = new PageManager(page);
  await pageManager.navigateTo.datePickerPage();
});

test("Navigate to form layouts page", async ({ pageManager }) => {
  // const pageManager = new PageManager(page);
  await pageManager.navigateTo.formLayoutsPage();
  await pageManager.datepickerPage.selectCommonDatePickerDateFromToday(100);
  await pageManager.datepickerPage.selectDatePickerWithDateRangeFromToday(
    7,
    20,
  );
});

test.only("Parametrized page objects method", async ({page, pageManager }) => {
  // const pageManager = new PageManager(page);

  const randomFullName = faker.person.fullName();
  const randomEmail = faker.internet.email({provider: "test.com"});
  const randomPassword = faker.internet.password();
  const randomOption = faker.helpers.arrayElement(["Option 1", "Option 2", "Option 3"]);


  await pageManager.navigateTo.formLayoutsPage(); 
  await pageManager.formLayoutsPage.submitUsingTheGridForm(randomEmail, randomPassword, randomOption);
  await page.waitForTimeout(500);
  await page.screenshot({ path: "screenshots/form-layouts-page.png" });
  const formlayoutPageBuffer = await page.screenshot();
  // console.log(formlayoutPageBuffer.toString("base64"));
  await pageManager.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, true);
  await page.locator("nb-card", { hasText: "Inline Form" }).screenshot({ path: "screenshots/form-layouts-page-after-submit-inline-form.png" });
  await pageManager.navigateTo.datePickerPage();
  await pageManager.datepickerPage.selectCommonDatePickerDateFromToday(100);
  await pageManager.datepickerPage.selectDatePickerWithDateRangeFromToday(
    7,
    20,
  );
  await pageManager.navigateTo.smartTablePage();
});
