import { Locator, Page } from "@playwright/test";
import { step } from "../helpers/test-step-decorator";
import { HelperBase } from "./helper-base";

export class NavigationPage extends HelperBase {
  // private readonly page: Page;
  readonly formLayoutsMenu: Locator;
  readonly toasterMenu: Locator;
  readonly tooltipMenu: Locator;
  readonly smartTableMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.smartTableMenu = page.getByText("Smart Table");
    this.toasterMenu = page.getByText("Toastr");
    this.tooltipMenu = page.getByText("Tooltip");
    this.formLayoutsMenu = page.getByText("Form Layouts");
  }

  @step
  async formLayoutsPage() {
    await this.selectGroupMenuItem("Forms");
    await this.formLayoutsMenu.click();
    const toastMessgae = await this.getToastrMessage();
    console.log(toastMessgae);
  }

  @step
  async chartsPage() {
    await this.selectGroupMenuItem("Charts");
    await this.page.getByText("Echarts").click();
  }

  @step
  async authPage() {
    await this.selectGroupMenuItem("Auth");
    await this.page.getByText("Login").click();
  }

  @step
  async datePickerPage() {
    await this.selectGroupMenuItem("Forms");
    await this.page.getByText("Datepicker").first().click();
  }

  @step
  async toastrPage() {
    await this.selectGroupMenuItem("Forms");
    await this.toasterMenu.click();
  }

  @step
  async tooltipPage() {
    await this.selectGroupMenuItem("Modal & Overlays");
    await this.tooltipMenu.click();
  }

  @step
  async smartTablePage() {
    await this.selectGroupMenuItem("Tables & Data");
    await this.smartTableMenu.click();
  }

  private async selectGroupMenuItem(groupMenuTitle: string) {
    const groupMenuItem = this.page.getByTitle(groupMenuTitle);
    const expandedState = await groupMenuItem.getAttribute("aria-expanded");
    if (expandedState == "false") {
      await groupMenuItem.click();
    }
  }
}
