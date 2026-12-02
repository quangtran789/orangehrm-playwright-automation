import { test, expect } from '../fixtures/pages.fixture';
import { uniqueEmployeeId } from '../utils/data';

test.describe('PIM - Add Employee', () => {
    test.beforeEach(async ({ addEmployeePage }) => {
        await addEmployeePage.goto();
        await expect(addEmployeePage.heading).toBeVisible();
    });
    test('PIM01: Thêm nhân viên thành công với First Name và Last Name', async ({ page,addEmployeePage }) => {
        const firstName = `Auto${Date.now()}`;
        const lastName = 'Tester';

        await addEmployeePage.addEmployee(firstName, lastName);

        await expect(addEmployeePage.successToast).toBeVisible();
        await expect(page).toHaveURL(/viewPersonalDetails/);
        await expect(page.getByRole('heading', { name: `${firstName} ${lastName}` })).toBeVisible();
    });
    test("PIM02: Thêm nhân viên có Middle Name", async ({page, addEmployeePage})=>{
        await addEmployeePage.addEmployee(`Auto${Date.now()}`, 'Tester', 'Middle', uniqueEmployeeId());
        await expect(addEmployeePage.successToast).toBeVisible();
        await expect(page).toHaveURL(/viewPersonalDetails/);
    })
    test('PIM03: Hiển thị lỗi Required khi để trống First Name và Last Name', async ({page, addEmployeePage})=>{
        await addEmployeePage.saveButton.click();
        await expect(addEmployeePage.requireMessage).toHaveCount(2);
        await expect(page).toHaveURL(/addEmployee/);
    })
    test('PIM04: Employee Id được tự sinh ra khi thêm nhân viên', async ({page, addEmployeePage})=>{
        await expect(addEmployeePage.employeeIdInput).toHaveValue(/^\d+$/);
    })
})