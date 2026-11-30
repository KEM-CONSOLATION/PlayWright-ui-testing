import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://playground.bondaracademy.com/");
  await page.goto("https://playground.bondaracademy.com/pages/iot-dashboard");
  await page.getByRole("link", { name: "Forms" }).click();
  await page.getByRole("link", { name: "Form Layouts" }).click();
  await page.getByRole("textbox", { name: "Jane Doe" }).fill("Consolation");
  await page
    .locator("form")
    .filter({ hasText: "Remember me" })
    .getByPlaceholder("Email")
    .fill("consoalrion@gmail.com");
});
