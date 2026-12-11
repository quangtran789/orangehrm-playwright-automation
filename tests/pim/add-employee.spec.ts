import { AddEmployeePage } from "../../pages/AddEmployeePage";
import { test, expect } from "../../fixtures/pages.fixture";
import { uniqueEmployeeId } from "../../utils/data";
import path from "path";
import { LoginPage } from "../../pages/LoginPage";
import { DashboardPage } from "../../pages/DashboardPage";
import { getEmpNumberFromUrl } from "../../utils/data";
import {
  requiredNameCases,
  maxLengthCases,
  loginDetailsCases,
} from "../../test-data/add-employee-data";
import { ADMIN_USERNAME } from "../../utils/env";

test.describe("PIM - Add Employee", () => {
  test.beforeEach(async ({ addEmployeePage }) => {
    await addEmployeePage.goto();
    await expect(addEmployeePage.heading).toBeVisible();
  });
  test("PIM01: Thêm nhân viên thành công với First Name và Last Name", async ({
    page,
    addEmployeePage,
    employeesToDelete,
  }) => {
    const firstName = `Auto${Date.now()}`;
    const lastName = "Tester";

    await addEmployeePage.addEmployee(firstName, lastName);

    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);
    employeesToDelete.push(getEmpNumberFromUrl(page.url()));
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
  test.describe("Validation trường bắt buộc", () => {
    for (const data of requiredNameCases) {
      test(`${data.id}:  Hiển thị lỗi Required khi ${data.description}`, async ({
        addEmployeePage,
        page,
      }) => {
        await addEmployeePage.addEmployee(data.firstName, data.lastName);

        await expect(addEmployeePage.requireMessage).toHaveCount(
          data.expectedCount,
        );
        await expect(page).toHaveURL(/addEmployee/);
      });
    }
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

  test("PIM09: Thêm nhân viên kèm ảnh đại diện hợp lệ", async ({
    page,
    addEmployeePage,
  }) => {
    const filePath = path.join(__dirname, "../../test-data/files/avatar.jpg");

    await addEmployeePage.uploadProfileImage(filePath);
    await expect(addEmployeePage.profileImage).toHaveAttribute(
      "src",
      /^data:image/,
    );
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester");
    await expect(addEmployeePage.successToast).toBeVisible();
    await expect(page).toHaveURL(/viewPersonalDetails/);
  });
  test("PIM10: Thêm nhân viên kèm tài khoản đăng nhập", async ({
    page,
    addEmployeePage,
  }) => {
    const username = `user${Date.now()}`;
    const password = `Pw@${Date.now()}xY`;

    await addEmployeePage.fillLoginDetails(username, password);
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester");

    await expect(addEmployeePage.successToast).toBeVisible({ timeout: 15_000 });
    await expect(page).toHaveURL(/viewPersonalDetails/);
  });
  test("PIM11: Tài khoản vừa tạo đăng nhập được", async ({
    page,
    addEmployeePage,
    guestPage,
  }) => {
    const username = `user${Date.now()}`;
    const password = `Pw@${Date.now()}xY`;

    await addEmployeePage.fillLoginDetails(username, password);
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester@1234");
    await expect(addEmployeePage.successToast).toBeVisible({ timeout: 15_000 });
    await expect(page).toHaveURL(/viewPersonalDetails/);

    const guestLoginPage = new LoginPage(guestPage);
    const guestDashboardPage = new DashboardPage(guestPage);

    await guestLoginPage.goto();
    await guestLoginPage.login(username, password);

    await expect(guestPage).toHaveURL(/dashboard/);
    await expect(guestDashboardPage.heading).toBeVisible();
  });

  test("PIM12: Tài khoản trạng thái Disabled không đăng nhập được", async ({
    page,
    addEmployeePage,
    guestPage,
  }) => {
    const username = `user${Date.now()}`;
    const password = `Pw@${Date.now()}xY`;

    await addEmployeePage.fillLoginDetails(username, password, "Disabled");
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester@1234");
    await expect(addEmployeePage.successToast).toBeVisible({ timeout: 15_000 });
    await expect(page).toHaveURL(/viewPersonalDetails/);

    const guestLoginPage = new LoginPage(guestPage);
    await guestLoginPage.goto();
    await guestLoginPage.login(username, password);

    await expect(guestLoginPage.accountDisabledMessage).toBeVisible();
    await expect(guestPage).not.toHaveURL(/dashboard/);
  });

  test.describe("Validation giới hạn ký tự", () => {
    for (const data of maxLengthCases) {
      test(`${data.id}: Báo lỗi khi ${data.description}`, async ({
        page,
        addEmployeePage,
      }) => {
        await addEmployeePage.addEmployee(
          data.firstName,
          data.lastName,
          data.middleName,
          data.employeeId,
        );

        await expect(page.getByText(data.expectedError)).toBeVisible();

        await expect(page).toHaveURL(/addEmployee/);
      });
    }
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

  test("PIM21: Báo lỗi khi upload file sai định dạng", async ({
    page,
    addEmployeePage,
  }) => {
    await addEmployeePage.uploadProfileImage({
      name: "note.txt",
      mimeType: "Text/plain",
      buffer: Buffer.from("day khong phai file anh"),
    });

    await expect(
      addEmployeePage.page.getByText("File type not allowed"),
    ).toBeVisible();
    await expect(addEmployeePage.profileImage).not.toHaveAttribute(
      "src",
      /^data:image/,
    );
  });

  test("PIM22: Báo lỗi khi upload ảnh quá 1MB", async ({
    page,
    addEmployeePage,
  }) => {
    const filePath = path.join(__dirname, "../../test-data/files/avatar2.jpg");
    await addEmployeePage.uploadProfileImage(filePath);
    await expect(
      addEmployeePage.page.getByText("Attachment Size Exceeded"),
    ).toBeVisible();
    await expect(page).toHaveURL(/addEmployee/);
  });

  test("PIM23: Bật Create Login Details thì hiện các ô tài khoản", async ({
    addEmployeePage,
    page,
  }) => {
    await expect(addEmployeePage.usernameInput).toBeHidden();
    await expect(addEmployeePage.passwordInput).toBeHidden();

    await addEmployeePage.createLoginToggle.click();

    await expect(addEmployeePage.usernameInput).toBeVisible();
    await expect(addEmployeePage.passwordInput).toBeVisible();
    await expect(addEmployeePage.confirmPasswordInput).toBeVisible();
    await expect(addEmployeePage.disabledRadio).toBeVisible();
  });
  test(
    "PIM24: Báo Required khi bật Create Login Details mà để trống Username và Password",
    {
      tag: "@bug",
      annotation: {
        type: "issue",
        description:
          "https://github.com/quangtran789/orangehrm-playwright-automation/issues/1",
      },
    },
    async ({ page, addEmployeePage }) => {
      test.fail(
        true,
        'Known bug #1: Confirm Password báo "Passwords do not match" thay vì "Required" khi để trống',
      );
      await addEmployeePage.fillLoginDetails("", "", "Disabled", "");
      await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester");

      await expect(addEmployeePage.requireMessage).toHaveCount(3);
      await expect(page).toHaveURL(/addEmployee/);
    },
  );

  test.describe("Validation tài khoản đăng nhập", () => {
    for (const data of loginDetailsCases) {
      test(`${data.id}:  Báo lỗi khi ${data.description}`, async ({
        page,
        addEmployeePage,
      }) => {
        await addEmployeePage.fillLoginDetails(
          data.username,
          data.password,
          "Enabled",
          data.confirmPassword,
        );
        await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester");

        await expect(page.getByText(data.expectedError)).toBeVisible();
        await expect(page).toHaveURL(/addEmployee/);
      });
    }
  });
  test("PIM26: Báo lỗi khi Username đã tồn tại", async ({
    page,
    addEmployeePage,
  }) => {
    await addEmployeePage.fillLoginDetails(ADMIN_USERNAME, "Pw@Strong2026xY");
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester@1234");

    await expect(page.getByText("Username already exists")).toBeVisible();
    await expect(page).toHaveURL(/addEmployee/);
  });
  test("PIM29: bấm nút Cancel.", async ({
    page,
    addEmployeePage,
    employeeListPage,
  }) => {
    const employeeId = uniqueEmployeeId();

    await addEmployeePage.firstNameInput.fill("Quang");
    await addEmployeePage.lastNameInput.fill("Tester");
    await addEmployeePage.employeeIdInput.fill(employeeId);
    await addEmployeePage.cancelButton.click();
    await expect(page).toHaveURL(/viewEmployeeList/);
    await employeeListPage.searchByEmployeeId(employeeId);

    await expect(
      page.locator("span").filter({ hasText: "No Records Found" }),
    ).toBeVisible();

    await expect(employeeListPage.rowByEmployeeId(employeeId)).toHaveCount(0);
  });
  test(
    "PIM30 - Tên có khoảng trắng đầu/cuối phải được cắt bỏ @bug", // thêm @bug vào tên
    {
      annotation: {
        // thêm khối này
        type: "issue",
        description:
          "https://github.com/quangtran789/orangehrm-playwright-automation/issues/2",
      },
    },
    async ({
      page,
      addEmployeePage,
      personalDetailsPage,
      employeesToDelete,
    }) => {
      test.fail();
      const trimmedName = `Auto${Date.now()}`;
      const nameWithSpaces = ` ${trimmedName}   `;

      await addEmployeePage.addEmployee(nameWithSpaces, "Tester");

      await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);

      employeesToDelete.push(getEmpNumberFromUrl(page.url()));

      await expect(personalDetailsPage.firstNameInput).toHaveValue(trimmedName);
    },
  );
  test("PIM31: Tên nhân viên chứa mã script không bị thực thi (XSS)", async ({
    page,
    addEmployeePage,
    employeeListPage,
    employeesToDelete,
  }) => {
    const xssName = "<img src=x onerror=alert(1)>";
    const employeeId = uniqueEmployeeId();

    let dialogAppeared = false;
    page.on("dialog", async (dialog) => {
      dialogAppeared = true;
      await dialog.dismiss();
    });
    await addEmployeePage.addEmployee(xssName, "Tester", undefined, employeeId);
    await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);

    employeesToDelete.push(getEmpNumberFromUrl(page.url()));

    await employeeListPage.goto();
    await employeeListPage.searchByEmployeeId(employeeId);

    const employeeRow = employeeListPage.rowByEmployeeId(employeeId);
    await expect(employeeRow).toBeVisible();

    expect(dialogAppeared).toBe(false);

    await expect(employeeRow).toContainText(xssName);
  });
  test("PIM32: Nhân viên ESS không vào được trang Add Employee", async ({
    page,
    addEmployeePage,
    guestPage,
    employeesToDelete,
  }) => {
    const username = `user${Date.now()}`;
    const password = `Pw@${Date.now()}xY`;

    // Phần 1: Admin tạo nhân viên kèm tài khoản ESS (cửa sổ page)
    await addEmployeePage.fillLoginDetails(username, password);
    await addEmployeePage.addEmployee(`Auto${Date.now()}`, "Tester");
    await expect(page).toHaveURL(/viewPersonalDetails\/empNumber\/\d+/);
    employeesToDelete.push(getEmpNumberFromUrl(page.url()));

    // Phần 2: Nhân viên đăng nhập (cửa sổ guestPage)
    const guestLoginPage = new LoginPage(guestPage);
    const guestDashboardPage = new DashboardPage(guestPage);
    const guestAddEmployeePage = new AddEmployeePage(guestPage);

    await guestLoginPage.goto();
    await guestLoginPage.login(username, password);
    await expect(guestDashboardPage.heading).toBeVisible();

    // Phần 3: Nhân viên gõ thẳng URL trang Add Employee
    await guestAddEmployeePage.goto();

    // Phần 4: Kiểm tra bị chặn
    await expect(guestPage.getByText("Credential Required")).toBeVisible();
    await expect(guestAddEmployeePage.heading).toBeHidden();
  });
});
