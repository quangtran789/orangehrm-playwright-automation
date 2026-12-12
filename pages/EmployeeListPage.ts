import { type Page, type Locator } from "@playwright/test";

export class EmployeeListPage {
  readonly page: Page;
  readonly employeeIdInput: Locator;
  readonly searchButton: Locator;
  readonly tableRows: Locator;
  readonly heading: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;
  readonly table: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Employee Information" });
    this.employeeIdInput = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Id" })
      .locator("input");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.tableRows = page.locator(".oxd-table-card");
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.addButton = page.getByRole("button", { name: "Add" });
    this.table = page.locator(".oxd-table");
  }
  async goto() {
    await this.page.goto("/web/index.php/pim/viewEmployeeList");
  }
  async searchByEmployeeId(employeeId: string) {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }
  rowByEmployeeId(employeeId: string): Locator {
    return this.tableRows.filter({ hasText: employeeId });
  }
  filterByLabel(label: string): Locator {
    return this.page.locator(".oxd-input-group").filter({ hasText: label });
  }
}
