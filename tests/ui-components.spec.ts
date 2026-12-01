import { expect, test } from "@playwright/test";
import { NavigationPage } from "../page-objects/navigation-page";

test.beforeEach(async ({ page }) => {
  await page.goto(
    "https://playground.bondaracademy.com/pages/extra-components/drag-drop",
  );
  // await page.goto("https://playground.bondaracademy.com/pages/ios-dashboard");
});

test.describe.only("Form Layouts Page", () => {
  test.describe.configure({ retries: 2 });


  test.beforeEach(async ({ page }) => {
    await page.getByText("Forms").click();
    await page.getByText("Form Layouts").click();
  });

  test("Input fields", async ({ page },testInfo) => {
    if (testInfo.retry){
      // clean test data
    }
    const usingTheGridEmailInput = page
      .locator("nb-card", { hasText: "Using the grid" })
      .getByRole("textbox", { name: "Email" });
    await usingTheGridEmailInput.fill("test@test.com");
    await usingTheGridEmailInput.clear();
    await usingTheGridEmailInput.pressSequentially("test@test.com", {
      delay: 500,
    });

    //extravt the value
    const inputValue = await usingTheGridEmailInput.inputValue();

    //assertions

    await expect(usingTheGridEmailInput).toHaveValue("test@test.com");

    await expect(usingTheGridEmailInput).toHaveValue(/test.com/);
  });

  test("radio buttons", async ({ page }) => {
    const usingTheGridForm = page.locator("nb-card", {
      hasText: "Using the grid",
    });
    await usingTheGridForm.getByLabel("Option 1").check({ force: true });

    await usingTheGridForm
      .getByRole("radio", { name: "Option 2" })
      .check({ force: true });

    // const radioStatus = await usingTheGridForm.getByRole('radio', { name: 'Option 2' }).isChecked();

    // expect(radioStatus).toBeTruthy();

    await expect(
      usingTheGridForm.getByRole("radio", { name: "Option 2" }),
    ).toBeChecked();
    await expect(
      usingTheGridForm.getByRole("radio", { name: "Option 1" }),
    ).not.toBeChecked();
  });
});

test("checkboxes", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.toastrPage();

  await page
    .getByRole("checkbox", { name: "Hide on Click" })
    .check({ force: true });

  const allBoxes = page.getByRole("checkbox");

  for (const box of await allBoxes.all()) {
    await box.uncheck({ force: true });

    await expect(box).not.toBeChecked();
  }
});

test("Lists and Dropdowns", async ({ page }) => {
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Toaster").click();

  // standard dropdown
  //  await page.getByRole('combobox').selectOption('danger');
  await page
    .locator(".form-group", { hasText: "Toast Type" })
    .getByRole("combobox")
    .selectOption("danger");
  await expect(page.getByRole("combobox")).toHaveValue("danger");

  //  custom dropdown
  await page
    .locator(".form-group", { hasText: "Position" })
    .locator("nb-select")
    .click();
  // option 1
  // await page.getByRole('list').getByText('bottom-end').click();

  //option 2
  await page.locator("nb-option", { hasText: "top-right" }).click();

  await expect(
    page.locator(".form-group", { hasText: "Position" }).locator("nb-select"),
  ).toHaveText("top-right");

  // Looping through the list

  const positionDropdownField = page
    .locator(".form-group", { hasText: "Position" })
    .locator("nb-select");
  await positionDropdownField.click();

  const allListValues = page.locator("nb-option").allTextContents();

  for (const listvalue of await allListValues) {
    await page.locator("nb-option", { hasText: listvalue }).click();

    await expect(positionDropdownField).toHaveText(listvalue);

    await positionDropdownField.click();
  }
});

// tooltip
test("tooltip", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.tooltipPage();

  await page.getByRole("button", { name: "Top" }).hover();
  await expect(page.getByRole("tooltip")).toHaveText("This is a tooltip");
});

//dialog Boxes

test("dialog Boxes", async ({ page }) => {
  await page.goto(
    "https://playground.bondaracademy.com/pages/tables/smart-table",
  );

  page.on("dialog", (dialog) => {
    expect(dialog.message()).toContain("Are you sure you want to delete?");
    dialog.accept();
  });

  await page
    .locator("tr", { hasText: "mdo@gmail.com" })
    .locator(".nb-trash")
    .click();
  await expect(
    page.locator("tr", { hasText: "mdo@gmail.com" }),
  ).not.toBeVisible();
});

test("web tables", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.smartTablePage();

  // how to select row by any visible text
  const tableRowByEmail = page.getByRole("row", {
    name: "twitter@outlook.com",
  });
  await tableRowByEmail.locator(".nb-edit").click();
  await tableRowByEmail.getByPlaceholder("Age").fill("100");
  await tableRowByEmail.locator(".nb-checkmark").click();
  await expect(tableRowByEmail.locator("td").last()).toHaveText("100");

  // get row by a specific column value
  const tableRowByID = page
    .getByRole("row")
    .filter({ has: page.getByRole("cell").nth(1).getByText("10") });
  await tableRowByID.locator(".nb-edit").click();
  await page.locator("tbody").getByPlaceholder("E-mail").fill("test@test.com");
  await page.locator("tbody").locator(".nb-checkmark").click();
  await expect(tableRowByID.locator("td").nth(5)).toHaveText("test@test.com");

  //3 Loop through table rows
  const ages = ["20", "30", "40", "50", "60", "70", "80", "90", "100", "200"];
  for (let age of ages) {
    await page.getByPlaceholder("Age").fill(age);

    if (age === "200") {
      await expect(page.locator("tbody")).toContainText("No Data Found");
    } else {
      await expect(
        page.locator("tbody tr").first().locator("td").last(),
      ).toHaveText(age);

      const allTableRows = await page.locator("tbody tr").all();
      for (let row of allTableRows) {
        await expect(row.locator("td").last()).toHaveText(age);
      }
    }
  }
});

test("datepicker", async ({ page }) => {
  const navigateTo = new NavigationPage(page);
  await navigateTo.datePickerPage();

  const calendarInputField = page.getByPlaceholder("Form Picker");
  await calendarInputField.click();

  const date = new Date();
  date.setDate(date.getDate() + 100);
  const expectedDay = date.getDate().toString();
  const expectedMonth = date.toLocaleString("En-Us", { month: "short" });
  const expectedMonthLong = date.toLocaleString("En-Us", { month: "long" });
  const expectedYear = date.getFullYear();
  const expectedDate = `${expectedMonth} ${expectedDay}, ${expectedYear}`;

  // await expect(calendarInputField).toHaveValue(`${expectedMonth} ${expectedDay}, ${expectedYear}`)
  let currentMonthAndYear = await page
    .locator("nb-calendar-view-mode")
    .textContent();
  const expectedMonthAndYear = `${expectedMonthLong} ${expectedYear}`;

  while (!currentMonthAndYear?.includes(expectedMonthAndYear)) {
    await page.locator(".next-month").click();
    currentMonthAndYear = await page
      .locator("nb-calendar-view-mode")
      .textContent();
  }

  await page
    .locator(".day-cell:not(.bounding-month)")
    .getByText(expectedDay, { exact: true })
    .click();
  await expect(calendarInputField).toHaveValue(expectedDate);
});

test("slider", async ({ page }) => {
  //1 setting attribute values
  // const tempGuage = page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle');
  // await tempGuage.evaluate(el => {
  //   el.setAttribute('cx', '232.630');
  //   el.setAttribute('cy', '232.630');
  // });

  // await tempGuage.click()

  // 2 mouse movement
  const tempBox = page.locator(
    '[tabtitle="Temperature"] ngx-temperature-dragger',
  );
  await tempBox.scrollIntoViewIfNeeded();

  const box = await tempBox.boundingBox();
  const x = box?.x + box?.width / 2;
  const y = box?.y + box?.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 100, y);
  await page.mouse.move(x + 100, y + 100);
  await page.mouse.up();

  await expect(tempBox).toContainText("30");
});

test("iframes", async ({ page }) => {
  await page.getByText("Modal & Overlays").click();
  await page.getByText("Dialog").first().click();
  const frameLocator = page.frameLocator('[data-cy="esc-close-iframe"]');

  await frameLocator
    .getByRole("button", { name: "Open Dialog with esc close" })
    .click();
  // await expect(frameLocator.getByText('This is a title passed to the dialog component')).toBeVisible();
  await page.getByRole("button", { name: "Dismiss Dialog" }).click();
});

test("Drag & Drop", async ({ page }) => {
  await page.getByText("Extra Components").click();
  await page.getByText("Drag & Drop").first().click();

  //1
  // await page.getByText('Clean my room').dragTo(page.locator('#drop-list'));

  //2
  await page.getByText("Get groceries").hover();
  await page.mouse.down();
  await page.locator("#drop-list").hover();
  await page.mouse.up();
});
