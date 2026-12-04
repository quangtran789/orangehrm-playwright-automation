import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;
    readonly requiredMessages: Locator;
    readonly forgotPasswordLink: Locator;
    readonly heading: Locator;
    readonly accountDisabledMessage: Locator;

    constructor(page : Page){
        this.page = page;
        this.usernameInput = page.getByPlaceholder('Username');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.getByText('Invalid credentials');
        this.requiredMessages = page.getByText('Required');
        this.forgotPasswordLink = page.getByText('Forgot your password?');
        this.heading = page.getByRole('heading', { name: 'Login' });
        this.accountDisabledMessage = page.getByText('Account disabled');
    }

    async goto(){
        await this.page.goto('/web/index.php/auth/login');
    }

    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    
}   