import path from "path";
import { test as setup, expect } from "../../fixtures/pages.fixture";
import { ADMIN_USERNAME, ADMIN_PASSWORD } from "../../utils/env";

const adminAuthFile = path.join(__dirname, "../../playwright/.auth/admin.json");

setup(
  "Đăng nhập Admin và lưu phiên đăng nhập",
  async ({ page, loginPage, dashboardPage }) => {
    await loginPage.goto();
    await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    await expect(dashboardPage.heading).toBeVisible();
    await page.context().storageState({ path: adminAuthFile });
  },
);
