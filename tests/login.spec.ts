import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

test.describe('Login', ()=>{
  let loginPage: LoginPage;

  test.beforeEach(async ({ page })=>{
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });
  test('TC01: Đăng nhập thành công với tài khoản Admin', async ({ page })=> {
    await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  });

  test('TC02: Đăng nhập thất bại khi sai mật khẩu', async ({ page }) => {
    await loginPage.login(ADMIN_USERNAME, 'wrongpassword');

    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });

  test('TC03: Hiển thị lỗi "Required" khi để trống username và password.',async ({ page})=>{
    await loginPage.login('', '');
    await expect(loginPage.requiredMessages).toHaveCount(2);
  })

  test('TC04: Đăng nhập thất bại khi sai username', async ({page})=>{
    await loginPage.login('wrongusername', 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC05: Đăng nhập thật bại khi sai cả username và password.', async ({page})=>{
    await loginPage.login('wrongusername', 'wrongpassword');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC06: Đăng nhập thất bại khi bỏ trống username.', async ({page})=>{
    await loginPage.login('', 'Admin@1234');
    await expect(loginPage.requiredMessages).toHaveCount(1);
  })

  test('TC07: Đăng nhập thất bại khi bỏ trống password.', async ({page})=>{
    await loginPage.login('admin', '');
    await expect(loginPage.requiredMessages).toHaveCount(1);
  })

  test('TC08: Đăng nhập với mật khẩu không phân biệt hoa thường', async ({page})=>{
    await loginPage.login('admin', 'admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC09: Đăng nhập với username không phân biệt hoa thường', async ({page})=>{
    await loginPage.login('Admin', 'Admin@1234');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  })

  test('TC10: Đăng nhập thất bại khi username có khoảng trắng ở đầu hoặc cuối.', async ({page})=>{
    await loginPage.login(' admin ', 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC11: Đăng nhập thất bại khi password có khoảng trắng ở đầu hoặc cuối.', async ({page})=>{
    await loginPage.login('admin', ' Admin@1234 ');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC12: Đăng nhập thất bại khi username có ký tự đặc biệt.', async ({page})=>{
    await loginPage.login('adm!n', 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC13: Ô password được che ký tự', async () => {
    await loginPage.passwordInput.fill('Admin@1234');
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  })
  test('TC14: Đăng nhập thất bại khi username có ký tự unicode.', async ({page})=>{
    await loginPage.login('admìn', 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC15: Đăng nhập bằng phím Enter', async ({ page }) => {
    await loginPage.usernameInput.fill('admin');
    await loginPage.passwordInput.fill('Admin@1234');
    await loginPage.passwordInput.press('Enter');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  })

  test('TC16: Đăng nhập bằng phím Tab', async ({ page }) => {
    await loginPage.usernameInput.fill('admin');
    await loginPage.usernameInput.press('Tab');
    await loginPage.passwordInput.fill('Admin@1234');
    await loginPage.passwordInput.press('Tab');
    await loginPage.loginButton.press('Enter');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
  })

  test('TC17: Đăng nhập thất bại khi username có khoảng trắng ở giữa.', async ({page})=>{
    await loginPage.login('ad min', 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC18: Đăng nhập thất bại khi password có khoảng trắng ở giữa.', async ({page})=>{
    await loginPage.login('admin', 'Admin @1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })
  test('TC19: Bấm "Forgot your password?"', async ({page})=>{
    await loginPage.forgotPasswordLink.click();
    await expect(page).toHaveURL(/requestPasswordResetCode/);
    await expect(page.getByRole('heading', { name: 'Reset Password' })).toBeVisible();
  })

  test('TC20: Đăng nhập thất bại khi username có ký tự đặc biệt và unicode.', async ({page})=>{
    await loginPage.login('adm!nì', 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })

  test('TC21: Mở thẳng /web/index.php/dashboard/index mà chưa đăng nhập', async ({page})=>{
    await page.goto('/web/index.php/dashboard/index');
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  })
  test('TC22: Đăng nhập thất bại khi sử dụng SQL Injection', async ({ page }) => {
    await loginPage.login("' OR '1'='1", 'Admin@1234');
    await expect(loginPage.errorMessage).toBeVisible();
  })
});
