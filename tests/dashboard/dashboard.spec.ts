import { test, expect } from "../../fixtures/pages.fixture";

test.describe("Dashboard", () => {
  test("DB01: Admin đã đăng nhập mở được Dashboard", async ({
    page,
    dashboardPage,
  }) => {
    await dashboardPage.goto();

    await expect(page).toHaveURL(/dashboard/);
    await expect(dashboardPage.heading).toBeVisible();
  });
});
