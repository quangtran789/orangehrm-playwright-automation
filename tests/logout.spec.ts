import { test, expect } from '../fixtures/pages.fixture';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME!;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD!;

test.describe('Logout',()=>{
    test.beforeEach(async ({ loginPage, dashboardPage })=>{
        await loginPage.goto();
        await loginPage.login(ADMIN_USERNAME, ADMIN_PASSWORD);
        await expect(dashboardPage.heading).toBeVisible();
    });
    test('TC24:  Đăng xuất thành công', async ({page, loginPage, dashboardPage})=>{
   
    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);
    await expect(loginPage.heading).toBeVisible();
  })

  test('TC25: Sau khi đăng xuất không quay lại Dashboard được', async ({page, loginPage, dashboardPage})=>{

    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);

    await page.goto('/web/index.php/dashboard/index');

    await expect(page).toHaveURL(/auth\/login/);
  })
 
  test('TC29: Bấm Back sau khi logout', async ({page, loginPage, dashboardPage})=>{
    await dashboardPage.logout();
    await expect(page).toHaveURL(/auth\/login/);
    await page.goBack();
    await expect(page).toHaveURL(/auth\/login/); 
    await expect(loginPage.heading).toBeVisible();
    await expect(dashboardPage.heading).not.toBeVisible();  
  })
})