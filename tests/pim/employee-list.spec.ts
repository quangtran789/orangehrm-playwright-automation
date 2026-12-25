import { EmployeeListPage } from "./../../pages/EmployeeListPage";
import { EmployeeApi } from "./../../api/EmployeeApi";
import { test, expect } from "../../fixtures/pages.fixture";
import { uniqueEmployeeId } from "../../utils/data";

test.describe("PIM - Employee List", () => {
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
  test("EL08: Lọc theo Employment Status", async ({
    employeeApi,
    employeeListPage,
    employeesToDelete,
    employmentStatusApi,
    statusesToDelete,
  }) => {
    const statusName = `Status${Date.now()}`;
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    const statusId =
      await employmentStatusApi.createEmploymentStatus(statusName);
    statusesToDelete.push(statusId);

    const empNumber = await employeeApi.createEmployee(firstName, lastName);
    employeesToDelete.push(empNumber);

    await employeeApi.setEmploymentStatus(empNumber, statusId);

    await employeeListPage.goto();

    await employeeListPage.selectFilterOption("Employment Status", statusName);
    await employeeListPage.searchButton.click();

    const row = employeeListPage.tableRows.filter({ hasText: firstName });
    await expect(row).toHaveCount(1);
    await expect(row).toContainText(statusName);
  });
  test("EL09: Lọc theo Job Title.", async ({
    employeeApi,
    employeeListPage,
    employeesToDelete,
    jobTitleApi,
    jobTitlesToDelete,
  }) => {
    const titleName = `Tester${Date.now()}`;
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    const jobTitleId = await jobTitleApi.createJobTitle(titleName);
    jobTitlesToDelete.push(jobTitleId);

    const empNumber = await employeeApi.createEmployee(firstName, lastName);
    employeesToDelete.push(empNumber);

    await employeeApi.setJobTitle(empNumber, jobTitleId);
    await employeeListPage.goto();

    await employeeListPage.selectFilterOption("Job Title", titleName);
    await employeeListPage.searchButton.click();
    const row = employeeListPage.tableRows.filter({ hasText: firstName });
    await expect(row).toHaveCount(1);
    await expect(row).toContainText(titleName);
  });
  test("EL10: Lọc theo Include: Past Employees Only", async ({
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;

    const currentEmp = await employeeApi.createEmployee(firstName, "Current");
    employeesToDelete.push(currentEmp);

    const pastEmp = await employeeApi.createEmployee(firstName, "Past");
    employeesToDelete.push(pastEmp);
    await employeeApi.terminateEmployee(pastEmp);

    await employeeListPage.selectFilterOption("Include", "Past Employees Only");
    await employeeListPage.employeeNameInput.fill(firstName);
    await employeeListPage.searchButton.click();

    const rows = employeeListPage.tableRows;
    await expect(rows.filter({ hasText: "Past" })).toHaveCount(1);
    await expect(rows.filter({ hasText: "Current" })).toHaveCount(0);
  });
  test("EL20: Phân trang khi có hơn 50 bản ghi", async ({
    page,
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    test.setTimeout(90_000); // tạo 51 người mất thời gian hơn bình thường

    const firstName = `Page${Date.now()}`;

    // Tạo 51 nhân viên
    for (let i = 1; i <= 51; i++) {
      const lastName = `P${String(i).padStart(2, "0")}`; // P01, P02, ... P51
      const empNumber = await employeeApi.createEmployee(firstName, lastName);
      employeesToDelete.push(empNumber);
    }

    // Tìm theo tên chung
    await employeeListPage.employeeNameInput.fill(firstName);
    await employeeListPage.searchButton.click();

    // Trang 1: 50 dòng
    await expect(employeeListPage.tableRows).toHaveCount(50);

    // Sang trang 2: 1 dòng
    await page.getByRole("button", { name: "2" }).click();
    await expect(employeeListPage.tableRows).toHaveCount(1);
  });
  test("EL13: Xóa 1 nhân viên, chọn Yes: biến mất khỏi danh sách", async ({
    page,
    employeeListPage,
    employeeApi,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    await employeeApi.createEmployee(firstName, lastName);

    await employeeListPage.employeeNameInput.fill(firstName);
    await employeeListPage.searchButton.click();

    await employeeListPage.clickDeleteInRow(firstName);

    await employeeListPage.confirmDeleteButton.click();
    await expect(page.getByText("Successfully Deleted")).toBeVisible();

    const row = employeeListPage.tableRows.filter({ hasText: firstName });
    await expect(row).toHaveCount(0);
  });
  test("EL14: Bấm xóa, chọn No, Cancel: nhân viên vẫn còn", async ({
    employeeListPage,
    employeeApi,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    const empNumber = await employeeApi.createEmployee(firstName, lastName);
    employeesToDelete.push(empNumber);

    await employeeListPage.employeeNameInput.fill(firstName);
    await employeeListPage.searchButton.click();

    await employeeListPage.clickDeleteInRow(firstName);

    await employeeListPage.cancelDeleteButton.click();

    const row = employeeListPage.tableRows.filter({ hasText: firstName });
    await expect(row).toHaveCount(1);
  });
  test('EL15: Xóa nhiều nhân viên bằng checkbox + "Delete Selected"', async ({
    page,
    employeeListPage,
    employeeApi,
  }) => {
    const firstName = `Auto${Date.now()}`;
    await employeeApi.createEmployee(firstName, "one");
    await employeeApi.createEmployee(firstName, "two");
    
    await employeeListPage.employeeNameInput.fill(firstName);
    await employeeListPage.searchButton.click();

    await employeeListPage.checkRow("one");
    await employeeListPage.checkRow("two");
    await expect(page.getByText("(2) Records Selected")).toBeVisible();
    await employeeListPage.deleteSelectedButton.click();
    await employeeListPage.confirmDeleteButton.click();

    await expect(page.getByText("Successfully Deleted")).toBeVisible();
    await expect(
      employeeListPage.tableRows.filter({ hasText: firstName }),
    ).toHaveCount(0);
  });
});
