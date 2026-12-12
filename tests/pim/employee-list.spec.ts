import { test, expect } from "../../fixtures/pages.fixture";
import { uniqueEmployeeId } from "../../utils/data";

test.describe("PIM - Employee List", async () => {
  test.beforeEach(async ({ employeeListPage }) => {
    await employeeListPage.goto();
  });
  test("EL01: Trang Employee List hiển thị đúng các thành phần", async ({
    employeeListPage,
  }) => {
    await expect(employeeListPage.heading).toBeVisible();
    await expect(employeeListPage.table).toBeVisible();

    await expect(employeeListPage.searchButton).toBeVisible();
    await expect(employeeListPage.resetButton).toBeVisible();
    await expect(employeeListPage.addButton).toBeVisible();

    const filterLabels = [
      "Employee Name",
      "Employee Id",
      "Employment Status",
      "Include",
      "Supervisor Name",
      "Job Title",
      "Sub Unit",
    ];
    for (const label of filterLabels) {
      await expect(employeeListPage.filterByLabel(label)).toBeVisible();
    }
  });
  test("EL02: Tìm theo Employee Name đầy đủ ra đúng nhân viên", async ({
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Search";
    const employeeId = uniqueEmployeeId();
    const empNumber = await employeeApi.createEmployee(firstName, lastName, employeeId);
    employeesToDelete.push(empNumber);

    await employeeListPage.searchByEmployeeId(employeeId);
    await expect(employeeListPage.tableRows).toHaveCount(1);
    await expect(employeeListPage.tableRows.first()).toContainText(firstName);
    await expect(employeeListPage.tableRows.first()).toContainText(lastName);
  });
});
