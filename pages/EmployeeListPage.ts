import { type Page, type Locator } from '@playwright/test';

export class EmployeeListPage {
    readonly page: Page;
    readonly employeeIdInput: Locator;
    readonly searchButton: Locator;
    readonly tableRows: Locator;

    constructor(page:Page){
        this.page = page;
        this.employeeIdInput = page
            .locator('.oxd-input-group')
            .filter({ hasText: 'Employee Id' })
            .locator('input');
        this.searchButton = page.getByRole('button', { name: 'Search' });
        this.tableRows = page.locator('.oxd-table-card');
    }
    async goto() {
        await this.page.goto('/web/index.php/pim/viewEmployeeList');
    }
    async searchByEmployeeId(employeeId: string) {
        await this.employeeIdInput.fill(employeeId);
        await this.searchButton.click();
    }
    rowByEmployeeId(employeeId: string): Locator {
        return this.tableRows.filter({ hasText: employeeId });
    }
}