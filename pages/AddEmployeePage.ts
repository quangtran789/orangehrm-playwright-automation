import { type Page, type Locator } from '@playwright/test';
import { uniqueEmployeeId } from '../utils/data';

type UploadFile = string | { name: string; mimeType: string; buffer: Buffer };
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
    readonly duplicateIdError: Locator;
    readonly profileImageInput: Locator;
    readonly profileImage: Locator;
    
    readonly createLoginToggle: Locator;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly confirmPasswordInput: Locator;
    readonly disabledRadio: Locator;

    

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
        this.duplicateIdError = page.getByText('Employee Id already exists');
        this.profileImageInput = page.locator('input[type="file"]');
        this.profileImage = page.locator('form').getByAltText('profile picture');
        this.createLoginToggle = page.locator('.oxd-switch-input');
        this.usernameInput = page.locator('.oxd-input-group').filter({ hasText:'Username'}).locator('input');
        this.passwordInput = page.locator('input[type="password"]').nth(0);
        this.confirmPasswordInput = page.locator('input[type="password"]').nth(1);
        this.disabledRadio = page.getByText('Disabled', {exact: true});
        
    }  
    async goto(){
        await this.page.goto('/web/index.php/pim/addEmployee');
    }
    async addEmployee(firstName: string, lastName: string, middleName?: string,  employeeId: string = uniqueEmployeeId()) {
        await this.firstNameInput.fill(firstName);
        if (middleName) {
            await this.middleNameInput.fill(middleName);
        }
        await this.lastNameInput.fill(lastName);
        await this.employeeIdInput.fill(employeeId);
        await this.saveButton.click();
    }
    async uploadProfileImage(file: UploadFile){
        await this.profileImageInput.setInputFiles(file);
    }

    async fillLoginDetails(username: string, password: string, status: 'Enabled' | 'Disabled'='Enabled', confirmPassword: string= password){
        await this.createLoginToggle.click();
        await this.usernameInput.fill(username);
        if(status ==='Disabled'){
            await this.disabledRadio.click();
        }
        await this.passwordInput.fill(password);
        await this.confirmPasswordInput.fill(confirmPassword);
    }


}
