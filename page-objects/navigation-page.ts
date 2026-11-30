import { Locator, Page } from "@playwright/test";

export class NavigationPage {
  private readonly page: Page;
  readonly formLayoutsMenu:Locator
  readonly toasterMenu:Locator
  readonly tooltipMenu:Locator
  readonly smartTableMenu:Locator

  constructor(page: Page) {
    this.page = page;
    this.smartTableMenu = page.getByText("Smart Table");
    this.toasterMenu = page.getByText("Toastr");
    this.tooltipMenu = page.getByText("Tooltip");
    this.formLayoutsMenu = page.getByText("Form Layouts");
  }

  async formLayoutsPage() {
    await this.selectGroupMenuItem("Forms");
    await this.formLayoutsMenu.click();
  }

  async chartsPage() {
    await this.selectGroupMenuItem("Charts");
    await this.page.getByText("Echarts").click();
  }

  async authPage() {
    await this.selectGroupMenuItem("Auth");
    await this.page.getByText("Login").click();
  }

  async datePickerPage() {
    await this.selectGroupMenuItem("Forms");
    await this.page.getByText("Datepicker").first().click();
  }

  async toastrPage() {
    await this.selectGroupMenuItem("Forms");
    await this.toasterMenu.click();
  }

  async tooltipPage() {
    await this.selectGroupMenuItem("Modal & Overlays");
    await this.tooltipMenu.click();
  }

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
