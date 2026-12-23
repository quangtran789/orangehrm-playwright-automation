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
  test("EL02: Tìm theo Employee Name đầy đủ: ra đúng nhân viên", async ({
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";
    const employeeId = uniqueEmployeeId();
    const empNumber = await employeeApi.createEmployee(
      firstName,
      lastName,
      employeeId,
    );
    employeesToDelete.push(empNumber);

    await employeeListPage.searchByEmployeeName(`${firstName} ${lastName}`);
    await expect(employeeListPage.tableRows).toHaveCount(1);
    await expect(employeeListPage.tableRows.first()).toContainText(firstName);
    await expect(employeeListPage.tableRows.first()).toContainText(lastName);
  });
  test("EL03: Tìm theo một phần tên", async ({
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";
    const employeeId = uniqueEmployeeId();
    const empNumber = await employeeApi.createEmployee(
      firstName,
      lastName,
      employeeId,
    );
    employeesToDelete.push(empNumber);
    const partialName = firstName.slice(0, -3);
    await employeeListPage.searchByPartialName(partialName);
    await expect(
      employeeListPage.tableRows.filter({ hasText: firstName }),
    ).toHaveCount(1);
  });
  test("EL04: Tìm theo Employee Id ra đúng nhân viên", async ({
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Search";
    const employeeId = uniqueEmployeeId();
    const empNumber = await employeeApi.createEmployee(
      firstName,
      lastName,
      employeeId,
    );
    employeesToDelete.push(empNumber);

    await employeeListPage.searchByEmployeeId(employeeId);
    await expect(employeeListPage.tableRows).toHaveCount(1);
    await expect(employeeListPage.tableRows.first()).toContainText(firstName);
    await expect(employeeListPage.tableRows.first()).toContainText(lastName);
  });
  test('EL05: Tìm tên không tồn tại hiện "No Records Found"', async ({
    employeeListPage,
  }) => {
    const nonExistentName = `NotExist${Date.now()}`;
    await employeeListPage.searchByPartialName(nonExistentName);
    await expect(employeeListPage.noRecordsMessage).toBeVisible();
    await expect(employeeListPage.tableRows).toHaveCount(0);
  });
  test("EL06: Ô gợi ý tự động hiện đúng tên khi gõ", async ({
    page,
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    const empNumber = await employeeApi.createEmployee(firstName, lastName);
    employeesToDelete.push(empNumber);

    await employeeListPage.employeeNameInput.fill(firstName);

    await expect(page.getByRole("option", { name: firstName })).toBeVisible();
  });
  test("EL07: Tìm kiếm có mã script không bị thực thi (XSS)", async ({
    page,
    employeeListPage,
  }) => {
    const xssPayload = "<script>alert('xss')</script>";

    let dialogAppeared = false; // Tờ giấy ghi: "chưa thấy hộp nào"

    page.on("dialog", async (dialog) => {
      // Nếu có hộp bật lên thì:
      dialogAppeared = true; //   sửa tờ giấy thành: "có thấy hộp"
      await dialog.dismiss(); //   rồi đóng hộp lại
    });
    await employeeListPage.employeeNameInput.fill(xssPayload);
    await employeeListPage.searchButton.click();

    await expect(employeeListPage.heading).toBeVisible();
    await expect(employeeListPage.tableRows).toHaveCount(0);
    expect(dialogAppeared).toBe(false);
  });
});
