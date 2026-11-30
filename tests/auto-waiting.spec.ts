import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }, testInfo) => {
  await page.goto("https://playground.bondaracademy.com/");
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Dialog").click();

  testInfo.setTimeout(testInfo.timeout + 3000);
});

test("Auto waiting", async ({ page }) => {
  const dialogWithDelayForm = page.locator("nb-card", {
    hasText: "Open Dialog with Delay",
  });
  await dialogWithDelayForm.getByRole("button", { name: "3 Seconds" }).click();

  const dialogContainer = page.locator("nb-dialog-container");
  // await dialogContainer.getByRole('button', {name: 'Ok'}).click();

  // const dialogHeaderText= await dialogContainer.locator('nb-card-header').textContent();
  const dialogHeaderText = await dialogContainer
    .locator("nb-card-header")
    .textContent();

  expect(dialogHeaderText).toEqual("Friendly reminder");
});

test("Alternative waits", async ({ page }) => {
  const dialogWithDelayForm = page.locator("nb-card", {
    hasText: "Open Dialog with Delay",
  });
  await dialogWithDelayForm.getByRole("button", { name: "3 Seconds" }).click();
  const dialogContainer = page.locator("nb-dialog-container");

  //wait for the element
  // await dialogContainer.waitFor()
  // await page.waitForSelector('nb-dialog-container');

  //wait for api response

  // await page.waitForResponse(response => response.url().includes('https://playground.bondaracademy.com/api/dialogs') && response.status() === 200);
  // await page.waitForResponse('**/delay/*');

  // wait for load state (NOT RECOMMENDED)
  // await page.waitForLoadState('networkidle');

  // hardcoded wait  NEVER EVER USER THIS, JUST NEVER
  // await page.waitForTimeout(3500);

  // const dialogHeaderText= await dialogContainer.locator('nb-card-header').allTextContents();
  // expect(dialogHeaderText).toContain('Friendly reminder');

  await expect(dialogContainer.locator("nb-card-header")).toHaveText(
    "Friendly reminder",
  );
});

test("Timeouts", async ({ page }) => {
  // test.setTimeout(10000);
  test.slow();

  const dialogWithDelayForm = page.locator("nb-card", {
    hasText: "Open Dialog with Delay",
  });
  await dialogWithDelayForm.getByRole("button", { name: "3 Seconds" }).click();
  const dialogContainer = page.locator("nb-dialog-container");

  // await expect(dialogContainer.locator('nb-card-header')).toHaveText('Friendly reminder');
  await dialogContainer.getByRole("button", { name: "Ok" }).click();
});
