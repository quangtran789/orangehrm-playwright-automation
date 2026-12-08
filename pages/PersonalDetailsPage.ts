import { type Page, type Locator } from '@playwright/test';



export class PersonalDetailsPage {  
    readonly page: Page;
    readonly employeeIdInput: Locator;
    readonly firstNameInput: Locator;

    constructor(page: Page) {
        this.page = page;
        this.employeeIdInput = page.locator('.oxd-input-group').filter({ hasText: 'Employee Id' }).locator('input');
        this.firstNameInput = page.getByPlaceholder('First Name');
    }
}
