import { test, expect } from "../../fixtures/pages.fixture";
import { DashboardPage } from "../../pages/DashboardPage";
import {
  invalidLoginCases,
  requiredFieldCases,
} from "../../test-data/login-data";

import { ADMIN_USERNAME, ADMIN_PASSWORD } from "../../utils/env";

test.use({ storageState: { cookies: [], origins: [] } });

test.describe("Login", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });
  test("TC01: Đăng nhập thành công với tài khoản Admin", async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
  });

  test.describe("Đăng nhập thất bại với thông tin không hợp lệ", () => {
    for (const data of invalidLoginCases) {
      test(`${data.id}: Đăng nhập thất bại khi ${data.description}`, async ({
        page,
        loginPage,
      }) => {
        await loginPage.login(data.username, data.password);

        await expect(loginPage.errorMessage).toBeVisible();
        await expect(page).not.toHaveURL(/dashboard/);
      });
    }
  });

  test.describe("Validation các trường bắt buộc", () => {
    for (const data of requiredFieldCases) {
      test(`${data.id}: Hiển thị lỗi Required khi ${data.description}`, async ({
        page,
        loginPage,
      }) => {
        await loginPage.login(data.username, data.password);
        await expect(loginPage.requiredMessages).toHaveCount(
          data.expectedCount,
        );
      });
    }
  });

  test("TC09: Đăng nhập với username không phân biệt hoa thường", async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ADMIN_USERNAME.toLowerCase(), ADMIN_PASSWORD);
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
  });

  test("TC10: Đăng nhập thất bại khi username có khoảng trắng ở đầu hoặc cuối.", async ({
    page,
    loginPage,
  }) => {
    await loginPage.login(` ${ADMIN_USERNAME} `, ADMIN_PASSWORD);
    await expect(loginPage.errorMessage).toBeVisible();
  });

  test("TC13: Ô password được che ký tự", async ({ loginPage }) => {
    await loginPage.passwordInput.fill(ADMIN_PASSWORD);
    await expect(loginPage.passwordInput).toHaveAttribute("type", "password");
  });
  test(
    "TC14: Đăng nhập thất bại khi username có ký tự unicode.",
    {
      tag: "@bug",
      annotation: {
        type: "issue",
        description:
          "https://github.com/quangtran789/orangehrm-playwright-automation/issues/3",
      },
    },
    async ({ loginPage }) => {
      test.fail(
        true,
        "Known bug #3: username không phân biệt dấu (admìn = Admin)",
      );
      await loginPage.login("admìn", ADMIN_PASSWORD);
      await expect(loginPage.errorMessage).toBeVisible();
    },
  );

  test("TC15: Đăng nhập bằng phím Enter", async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.usernameInput.fill(ADMIN_USERNAME);
    await loginPage.passwordInput.fill(ADMIN_PASSWORD);
    await loginPage.passwordInput.press("Enter");
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
  });

  test("TC16: Đăng nhập bằng phím Tab", async ({ page, loginPage }) => {
    await loginPage.usernameInput.fill(ADMIN_USERNAME);
    await page.keyboard.press("Tab");
    await expect(loginPage.passwordInput).toBeFocused(); // Tab phải chuyển sang ô password

    await page.keyboard.type(ADMIN_PASSWORD);
    await page.keyboard.press("Tab");
    await expect(loginPage.loginButton).toBeFocused(); // Tab tiếp phải đến nút Login

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/dashboard/);
  });

  test('TC19: Bấm "Forgot your password?"', async ({ page, loginPage }) => {
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/requestPasswordResetCode/);
    await expect(
      page.getByRole("heading", { name: "Reset Password" }),
    ).toBeVisible();
  });

  test("TC20: Đăng nhập sai rồi nhập lại đúng thì đăng nhập thành công", async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ADMIN_USERNAME, "WrongPassword");
    await expect(loginPage.errorMessage).toBeVisible();

    await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
  });

  test("TC21: Mở thẳng /web/index.php/dashboard/index mà chưa đăng nhập", async ({
    page,
  }) => {
    await page.goto("/web/index.php/dashboard/index");
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByRole("heading", { name: "Login" })).toBeVisible();
  });

  test("TC23: Đăng nhập thất bại khi sử dụng XSS Attack", async ({
    page,
    loginPage,
  }) => {
    let dialogAppeared = false;
    page.on("dialog", async (dialog) => {
      dialogAppeared = true;
      await dialog.dismiss();
    });

    await loginPage.login("<script>alert('XSS')</script>", ADMIN_PASSWORD);

    await expect(loginPage.errorMessage).toBeVisible();
    expect(dialogAppeared).toBe(false);
  });

  test("TC26: Đã đăng nhập mà vào lại /auth/login thì được chuyển về Dashboard", async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    await expect(dashboardPage.heading).toBeVisible();
    await page.goto("/web/index.php/auth/login");
    await expect(page).toHaveURL(/dashboard/);
    await expect(page).toHaveURL(/dashboard/);
  });

  test("TC30: Tải lại trang (F5) sau khi đăng nhập vẫn giữ đăng nhập", async ({
    page,
    loginPage,
    dashboardPage,
  }) => {
    await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    await expect(dashboardPage.heading).toBeVisible();

    await page.reload();

    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
  });
});
