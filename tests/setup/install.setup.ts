import { test as setup, expect } from "@playwright/test";
import { ADMIN_PASSWORD, ADMIN_USERNAME } from "../../utils/env";

setup("Cài đặt OrangeHRM mới", async ({ page }) => {
  setup.setTimeout(5 * 60 * 1000);

  const nextButton = page.getByRole("button", { name: "Next" });
  const inputByLabel = (label: string | RegExp) =>
    page
      .locator(".oxd-input-group")
      .filter({ hasText: label })
      .locator("input");
  const selectOption = async (label: string, option: string) => {
    await page
      .locator(".oxd-grid-item")
      .filter({ hasText: label })
      .locator(".oxd-select-text")
      .click();
    await page.getByRole("option", { name: option }).click();
  };

  // Màn hình 1: Welcome
  await page.goto("/");
  await expect(page).toHaveURL(/installer/);
  await page.getByText("Fresh Installation").click();
  await nextButton.click();

  // Màn hình 2: License
  await expect(page).toHaveURL(/licence-acceptance/);
  await page.getByText("I accept the terms in the License Agreement").click();
  await expect(page.getByRole("checkbox")).toBeChecked();
  await nextButton.click();

  // Màn hình 3: Database Configuration
  await expect(page).toHaveURL(/database-config/);
  await page.getByText("Existing Empty Database").click();
  await inputByLabel("Database Host Name").fill("mariadb");
  await inputByLabel("Database Host Port").fill("3306");
  await inputByLabel("Database Name").fill("orangehrm");
  await inputByLabel("OrangeHRM Database Username").fill("root");
  await inputByLabel("OrangeHRM Database User Password").fill("root123");
  await nextButton.click();

  // Màn hình 4: System Check
  await expect(page).toHaveURL(/system-check/);
  await nextButton.click();

  // Màn hình 5: Instance Creation
  await expect(page).toHaveURL(/instance-creation/);
  await selectOption("Country", "Viet Nam");
  await selectOption("Language", "English (United States)");
  await selectOption("Timezone", "Asia/Ho_Chi_Minh");
  // Điền tên tổ chức SAU CÙNG, khi form đã tải xong dữ liệu
  await inputByLabel("Organization Name").fill("Automation Lab");
  await expect(inputByLabel("Organization Name")).toHaveValue("Automation Lab");
  await nextButton.click();

  // Màn hình 6: Admin User Creation
  await expect(page).toHaveURL(/admin-user-creation/);
  await page.getByPlaceholder("First Name").fill("Test");
  await page.getByPlaceholder("Last Name").fill("Admin");
  await inputByLabel(/^Email/).fill("admin@automationlab.com");
  await inputByLabel("Admin Username").fill(ADMIN_USERNAME);
  await page.locator('input[type="password"]').nth(0).fill(ADMIN_PASSWORD);
  await page.locator('input[type="password"]').nth(1).fill(ADMIN_PASSWORD);
  const registerCheckbox = page.getByRole("checkbox");
  await registerCheckbox.uncheck({ force: true });
  await expect(registerCheckbox).not.toBeChecked();
  await nextButton.click();

  // Màn hình 7: Confirmation
  await expect(page).toHaveURL(/confirmation/);
  await page.getByRole("button", { name: "Install" }).click();

  // Màn hình 8: Installation (chờ cài xong)
  await expect(page).toHaveURL(/process/);
  await expect(page.getByText("100%")).toBeVisible({ timeout: 3 * 60 * 1000 });
  await nextButton.click();

  // Màn hình 9: Installation Complete
  await expect(page).toHaveURL(/complete/);
  await expect(page.getByText("has been successfully installed")).toBeVisible();
});
