import { expect, test } from "@playwright/test";
import { NavigationPage } from "../page-objects/navigation-page";
import { FormLayoutsPage } from "../page-objects/form-layouts-page";
import { DatepickerPage } from "../page-objects/datepicker-page";

test.beforeEach(async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/");
});

test("Navigate to form Layouts Page", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.formLayoutsPage();
});

test("Navigate to Charts Page", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.chartsPage();
});

test("Navigate to Auth Page", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.authPage();
});

test("Navigate to Date Picker Page", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.datePickerPage();
});

test ('Navigate to form layouts page', async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.formLayoutsPage();
  await navigateTo.datePickerPage();
  await navigateTo.tooltipPage();
  await navigateTo.smartTablePage();
  await navigateTo.toastrPage();
});


test('Parametrized page objects method', async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  const formLayoutsPage = new FormLayoutsPage(page);
  const datepickerPage = new DatepickerPage(page);

  await navigateTo.formLayoutsPage();
  await formLayoutsPage.submitUsingTheGridForm('test@test.com', 'password', 'Option 1');
  await formLayoutsPage.submitInlineForm('CONSOLATION ', 'test@test.com', true);
  await navigateTo.datePickerPage();
  await datepickerPage.selectCommonDatePickerDateFromToday(100);
  await datepickerPage.selectDatePickerWithDateRangeFromToday(7, 20);
});
