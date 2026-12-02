import { type Page, type Locator } from '@playwright/test';

export class AddEmployeePage {
    readonly page: Page;
    readonly heading: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly middleNameInput: Locator;
    readonly saveButton: Locator;
    readonly cancelButton: Locator;
    readonly successToast: Locator;
    readonly requireMessage: Locator;
    readonly employeeIdInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.heading = page.getByRole('heading', { name: 'Add Employee' });
        this.firstNameInput = page.getByPlaceholder('First Name');
        this.lastNameInput = page.getByPlaceholder('Last Name');
        this.middleNameInput = page.getByPlaceholder('Middle Name');
        this.saveButton = page.getByRole('button', { name: 'Save' });
        this.cancelButton = page.getByRole('button', { name: 'Cancel' });
        this.successToast = page.getByText('Successfully Saved');
        this.requireMessage = page.getByText('Required', { exact: true });
        this.employeeIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
    }  
    async goto(){
        await this.page.goto('/web/index.php/pim/addEmployee');
    }
    async addEmployee(firstName: string, lastName: string, middleName?: string, employeeId?: string) {
        await this.firstNameInput.fill(firstName);
        if (middleName) {
            await this.middleNameInput.fill(middleName);
        }
        await this.lastNameInput.fill(lastName);
        if (employeeId) {
            await this.employeeIdInput.fill(employeeId);
        }
        await this.saveButton.click();
    }
}
