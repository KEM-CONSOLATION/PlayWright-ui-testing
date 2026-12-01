import { test } from "@playwright/test";
import { PageManager } from "../page-objects/page-manager";
import { faker } from "@faker-js/faker";

test.beforeEach(async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/");
});

test("Navigate to form Layouts Page", async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.navigateTo.formLayoutsPage();
});

test("Navigate to Charts Page", async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.navigateTo.chartsPage();
});

test("Navigate to Auth Page", async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.navigateTo.authPage();
});

test("Navigate to Date Picker Page", async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.navigateTo.datePickerPage();
});

test("Navigate to form layouts page", async ({ page }) => {
  const pageManager = new PageManager(page);
  await pageManager.navigateTo.formLayoutsPage();
  await pageManager.datepickerPage.selectCommonDatePickerDateFromToday(100);
  await pageManager.datepickerPage.selectDatePickerWithDateRangeFromToday(
    7,
    20,
  );
});

test("Parametrized page objects method", async ({ page }) => {
  const pageManager = new PageManager(page);

  const randomFullName = faker.person.fullName();
  const randomEmail = faker.internet.email({provider: "test.com"});
  const randomPassword = faker.internet.password();
  const randomOption = faker.helpers.arrayElement(["Option 1", "Option 2", "Option 3"]);

  await pageManager.navigateTo.formLayoutsPage(); 
  await pageManager.formLayoutsPage.submitUsingTheGridForm(randomEmail, randomPassword, randomOption);
  await pageManager.formLayoutsPage.submitInlineForm(randomFullName, randomEmail, true);
  // await pageManager.navigateTo.datePickerPage();
  // await pageManager.datepickerPage.selectCommonDatePickerDateFromToday(100);
  // await pageManager.datepickerPage.selectDatePickerWithDateRangeFromToday(
  //   7,
  //   20,
  // );
  // await pageManager.navigateTo.smartTablePage();
});
