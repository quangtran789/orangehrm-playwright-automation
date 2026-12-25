import { type Page, type Locator } from "@playwright/test";

export class EmployeeListPage {
  readonly page: Page;
  readonly employeeIdInput: Locator;
  readonly employeeNameInput: Locator;
  readonly searchButton: Locator;
  readonly tableRows: Locator;
  readonly heading: Locator;
  readonly resetButton: Locator;
  readonly addButton: Locator;
  readonly table: Locator;
  readonly noRecordsMessage: Locator;
  readonly confirmDeleteButton: Locator;
  readonly cancelDeleteButton: Locator;
  readonly deleteSelectedButton: Locator;
  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole("heading", { name: "Employee Information" });
    this.employeeIdInput = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Id" })
      .locator("input");
    // trong constructor
    this.employeeNameInput = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Name" })
      .locator("input");
    this.searchButton = page.getByRole("button", { name: "Search" });
    this.tableRows = page.locator(".oxd-table-card");
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.addButton = page.getByRole("button", { name: "Add" });
    this.table = page.locator(".oxd-table");
    this.noRecordsMessage = page.locator('span').filter({hasText:'No Records Found'});
    this.confirmDeleteButton= page.getByRole('button', {name:'Yes, Delete'});
    this.cancelDeleteButton= page.getByRole('button', {name:"No, Cancel"});
    this.deleteSelectedButton = page.getByRole("button", { name: "Delete Selected" });
  }
  async goto() {
    await this.page.goto("/web/index.php/pim/viewEmployeeList");
  }
  async searchByEmployeeId(employeeId: string) {
    await this.employeeIdInput.fill(employeeId);
    await this.searchButton.click();
  }
  async searchByEmployeeName(name: string) {
    await this.employeeNameInput.fill(name);
    // Chờ danh sách gợi ý hiện ra rồi chọn đúng tên
    await this.page.getByRole("option", { name }).first().click();
    await this.searchButton.click();
  }
  // Gõ tên rồi bấm Search luôn, KHÔNG chọn gợi ý
  async searchByPartialName(partialName: string) {
    await this.employeeNameInput.fill(partialName);
    await this.searchButton.click();
  }
  rowByEmployeeId(employeeId: string): Locator {
    return this.tableRows.filter({ hasText: employeeId });
  }
  filterByLabel(label: string): Locator {
    return this.page.locator(".oxd-input-group").filter({ hasText: label });
  }
  async selectFilterOption(label: string, option: string){
    await this.filterByLabel(label).locator('.oxd-select-text').click();
    await this.page.getByRole("option", { name: option }).click();
  }
  async clickDeleteInRow(name: string){
    const row = this.tableRows.filter({hasText:name});
    await row.locator(".bi-trash").click();
  }

  async checkRow(name:string){
    const row = this.tableRows.filter({hasText: name});
    await row.locator(".oxd-checkbox-input").click();
  }
}
