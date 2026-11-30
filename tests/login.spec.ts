import { test, expect } from '@playwright/test';

test('Đăng nhập thành công với tài khoản Admin', async ({ page })=> {

    await page.goto('/web/index.php/auth/login');

    await page.getByPlaceholder('Username').fill('admin');
    await page.getByPlaceholder('Password').fill('Admin@1234');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});


test('Đăng nhập thất bại khi sai mật khẩu', async ({ page }) => {
  await page.goto('/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('SaiMatKhau');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page.getByText('Invalid credentials')).toBeVisible();
});
