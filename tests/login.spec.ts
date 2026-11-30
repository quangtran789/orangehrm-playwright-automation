import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', ()=>{
  let loginPage: LoginPage;

  test.beforeEach(async ({ page })=>{
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });
  test('Đăng nhập thành công với tài khoản Admin', async ({ page })=> {
    await loginPage.login('admin', 'Admin@1234');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('Đăng nhập thất bại khi sai mật khẩu', async ({ page }) => {
    await loginPage.login('admin', 'wrongpassword');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });

  test('hiển thị lỗi "Required" khi để trống username và password.',async ({ page})=>{
    await loginPage.login('', '');
    await expect(loginPage.requiredMessages).toHaveCount(2);
  })
});

