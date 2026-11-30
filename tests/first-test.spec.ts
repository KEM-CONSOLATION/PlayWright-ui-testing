import { expect, test } from "@playwright/test";

test.describe("playwright.dev docs", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("https://playwright.dev/docs/best-practices");
  });

  test.describe("suite 1", () => {
    test("opens Testing philosophy section", async ({ page }) => {
      await page
        .getByRole("link", { name: "Testing philosophy", exact: true })
        .click();
      await expect(
        page.getByRole("heading", { name: "Testing philosophy" }),
      ).toBeVisible();
    });

    test("opens Use locators section", async ({ page }) => {
      await page
        .getByRole("link", { name: "Use locators", exact: true })
        .click();
      await expect(
        page.getByRole("heading", { name: "Use locators" }),
      ).toBeVisible();
    });
  });

  test.describe("suite 2", () => {
    test("opens Test user-visible behavior section", async ({ page }) => {
      await page
        .getByRole("link", { name: "Test user-visible behavior", exact: true })
        .click();
      await expect(
        page.getByRole("heading", { name: "Test user-visible behavior" }),
      ).toBeVisible();
    });
  });

  test("Locator Syntax Rules", async ({ page }) => {
    // Prefer user-facing locators
    await expect(
      page.getByRole("heading", { name: "Best Practices", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Use locators", exact: true }),
    ).toBeVisible();

    // CSS / attribute locator examples against real page content
    await expect(page.locator("article")).toBeVisible();
    await expect(page.locator("h1")).toContainText("Best Practices");
    await expect(page.locator('[href="#use-locators"]').first()).toBeVisible();

    // Text locators
    await expect(
      page.locator('h2:has-text("Testing philosophy")'),
    ).toBeVisible();
    await expect(
      page.locator(':text-is("Use locators")').first(),
    ).toBeVisible();
  });
});

test("User-visible locators", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");
  await page.getByRole("button", { name: "Sign in" }).first().click();

  await page
    .getByRole("textbox", { name: "Email" })
    .first()
    .fill("test@test.com");

  await page.getByLabel("Password").first().fill("passwordss");

  await page.getByPlaceholder("Jane Doe").fill("Consolation");

  await page.getByText("Submit").first().click();

  await page.getByTestId("inputEmail1").fill("testers@test.com");

  await page.getByTitle("IoT Dashboard").click();
});

test("Locating child elements", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");
  await page
    .locator("nb-card")
    .filter({ hasText: "Using the Grid" })
    .locator("nb-radio-group")
    .locator(':text-is("Option 2")')
    .click();

  await page
    .locator("nb-card")
    .getByRole("button", { name: "Sign In" })
    .first()
    .click();

  await page.locator("nb-card").nth(3).getByRole("button").click();
});

test("Locating Parent Elements", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");
  await page
    .locator("nb-card", { hasText: "Using the Grid" })
    .getByRole("button")
    .click();

  await page
    .locator("nb-card", { has: page.locator("#inputEmail1") })
    .getByRole("button")
    .click();

  await page
    .locator("nb-card")
    .filter({ hasText: "Using the Grid" })
    .getByRole("button")
    .click();

  await page
    .locator("nb-card")
    .filter({ has: page.locator("nb-checkbox") })
    .filter({ hasText: "Sign in" })
    .getByLabel("Email")
    .fill("testconsolation@test.com");

  await page
    .getByText("Using the Grid")
    .locator("..")
    .getByRole("button")
    .click();
});

test("Reusing Locators", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");
  const basicForm = page.locator("nb-card", { hasText: "Basic form" });
  const emailInputField = basicForm.getByLabel("Email");
  const passwordInputField = basicForm.getByLabel("Password");
  const checkbox = basicForm.locator("nb-checkbox").first();
  const submitButton = basicForm.getByRole("button");
  await emailInputField.fill("testconsolation@test.com");
  await passwordInputField.fill("passwordssplaywright");
  await checkbox.click();
  await submitButton.click();

  await expect(emailInputField).toHaveValue("testconsolation@test.com");
});

test("Extracting Values", async ({ page }) => {
  //extracting text from a button
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");
  const basicFormSection = page.locator("nb-card", { hasText: "Basic form" });
  const submitButtonText = await basicFormSection
    .getByRole("button")
    .textContent();
  console.log(submitButtonText);

  expect(submitButtonText).toEqual("Submit");

  //Extracting multiple text values

  const allRadioButtonValues = await page.locator("nb-radio").allTextContents();

  console.log(allRadioButtonValues);

  expect(allRadioButtonValues).toContain("Option 1");

  //Extract Input field Values
  const emailField = basicFormSection.getByRole("textbox", { name: "Email" });
  await emailField.fill("consolationlotachi@gmail.com");

  const emailFieldValue = await emailField.inputValue();

  console.log(emailFieldValue);

  //  extract attribute value
  const emailPlaceholder = await emailField.getAttribute("placeholder");
  console.log(emailPlaceholder);
});

test("Assertions", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");

  const basicFormSectionButton = page
    .locator("nb-card", { hasText: "Basic form" })
    .getByRole("button");

  //generic assertions
  const value = 5;
  expect(value).toEqual(5);

  const submitButtonText = await basicFormSectionButton.textContent();
  expect(submitButtonText).toEqual("Submit");

  // Locator assertions
  await expect(basicFormSectionButton).toHaveText("Submit");

  //Soft Assertions
  await expect.soft(basicFormSectionButton).toHaveText("Submit");
  await basicFormSectionButton.click();
});

test("Generated test", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/pages/forms/layouts");
  await page
    .getByRole("textbox", { name: "Email address" })
    .fill("consoalrion@gmail.com");
  await page.getByRole("textbox", { name: "Email address" }).press("Tab");

  await page.locator("#exampleInputPassword1").fill("Develoer123456");
  await page.getByText("Check me out").click();
  await page.getByRole("checkbox", { name: "Check me out" }).check();
  await page
    .locator("nb-card")
    .filter({ hasText: "Basic formEmail" })
    .getByRole("button")
    .click();
});
