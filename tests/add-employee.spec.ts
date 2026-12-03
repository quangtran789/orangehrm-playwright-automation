import { AddEmployeePage } from "./../pages/AddEmployeePage";
import { test, expect } from "../fixtures/pages.fixture";
import { uniqueEmployeeId } from "../utils/data";
import path from 'path';

test.describe("PIM - Add Employee", () => {
  test.beforeEach(async ({ addEmployeePage }) => {
    await addEmployeePage.goto();
    await expect(addEmployeePage.heading).toBeVisible();
  });
  test("PIM01: Thêm nhân viên thành công với First Name và Last Name", async ({
    page,
    addEmployeePage,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    await addEmployeePage.addEmployee(firstName, lastName);

    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
    await expect(
      page.getByRole("heading", { name: `${firstName} ${lastName}` }),
    ).toBeVisible();
  });
  test("PIM02: Thêm nhân viên có Middle Name", async ({
    page,
    addEmployeePage,
  }) => {
    await addEmployeePage.addEmployee(
      `Auto${Date.now()}`,
      "Tester",
      "Middle",
      uniqueEmployeeId(),
    );
    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
  });
  test("PIM03: Hiển thị lỗi Required khi để trống First Name và Last Name", async ({
    page,
    addEmployeePage,
  }) => {
    await addEmployeePage.saveButton.click();
    await expect(addEmployeePage.requireMessage).toHaveCount(2);
    await expect(page).toHaveURL(/addEmployee/);
  });
  test("PIM04: Employee Id được tự sinh ra khi thêm nhân viên", async ({
    page,
    addEmployeePage,
  }) => {
    await expect(addEmployeePage.employeeIdInput).toHaveValue(/^\d+$/);
  });
  test("PIM05: Thêm nhân viên với Employee Id tự nhập", async ({
    page,
    addEmployeePage,
    personalDetailsPage,
  }) => {
    const customId = uniqueEmployeeId();
    await addEmployeePage.addEmployee(
      `Auto${Date.now()}`,
      "Tester",
      undefined,
      customId,
    );

    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
    await expect(personalDetailsPage.employeeIdInput).toHaveValue(customId);
  });

  test("PIM06: Tên tiếng Việt có dấu", async ({ page, addEmployeePage }) => {
    await addEmployeePage.addEmployee(
      "Nguyễn",
      "Thị Ánh",
      "Middle",
      uniqueEmployeeId(),
    );
    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
  });
  test("PIM07: Tên đúng 30 ký tự (biên trên)", async ({
    page,
    addEmployeePage,
  }) => {
    await addEmployeePage.addEmployee(
      "a".repeat(30),
      "Thị Ánh",
      "Middle",
      uniqueEmployeeId(),
    );
    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
  });
  test("PM08: Nhân viên mới xuất hiện trong danh sách", async ({
    page,
    addEmployeePage,
    employeeListPage,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";
    const employeeId = uniqueEmployeeId();

    await addEmployeePage.addEmployee(
      firstName,
      lastName,
      undefined,
      employeeId,
    );
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await employeeListPage.goto();
    await employeeListPage.searchByEmployeeId(employeeId);

    const employeeRow = employeeListPage.rowByEmployeeId(employeeId);

    await expect(employeeRow).toBeVisible();
    await expect(employeeRow).toContainText(firstName);
    await expect(employeeRow).toContainText(lastName);
    await expect(employeeListPage.tableRows).toHaveCount(1);
  });

  test('PIM09: Thêm nhân viên kèm ảnh đại diện hợp lệ', async ({ page, addEmployeePage }) => {
    const filePath = path.join(__dirname, '../test-data/files/avatar.jpg');

    await addEmployeePage.uploadProfileImage(filePath);
    await expect(addEmployeePage.profileImage).toHaveAttribute('src',/^data:image/);
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, 'Tester');
    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
  })
test('PIM10: Thêm nhân viên kèm tài khoản đăng nhập', async ({ page, addEmployeePage }) => {
  const username = `user${Date.now()}`;
  const password = `Pw@${Date.now()}xY`;

  await addEmployeePage.fillLoginDetails(username, password);        // ① điền tài khoản
  await addEmployeePage.addEmployee(`Auto${Date.now()}`, 'Tester');  // ② điền tên + BẤM SAVE
  
  await expect(addEmployeePage.successToast).toBeVisible();          // ③ kiểm tra
  await expect(page).toHaveURL(/viewPersonalDetails/);
});

  
  test("PIM19: Không cho lưu khi Employee Id đã tồn tại", async ({
    page,
    addEmployeePage,
  }) => {
    const duplicateId = uniqueEmployeeId();
    await addEmployeePage.addEmployee(
      `Auto${Date.now()}`,
      "Tester",
      undefined,
      duplicateId,
    );
    await expect(page).toHaveURL(/viewPersonalDetails/);

    await addEmployeePage.goto();
    await addEmployeePage.addEmployee(
      `Auto${Date.now()}`,
      "Second",
      undefined,
      duplicateId,
    );

    await expect(addEmployeePage.duplicateIdError).toBeVisible();
    await expect(page).toHaveURL(/addEmployee/);
  });
});
