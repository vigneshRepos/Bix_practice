
import { Page, Locator , expect} from '@playwright/test';

export class LoginPage {

    // Page Object
    readonly page: Page;

    // Locators
    readonly username: Locator;
    readonly password: Locator;
    readonly signInButton: Locator;
    readonly errorMessage: Locator;

    // Constructor
    constructor(page: Page) {

        this.page = page;

        this.username = page.getByPlaceholder('you@example.com or BIX-2026-0001');

        this.password = page.locator('input[type="password"]');

        this.signInButton = page.getByRole('button',{ name: 'Sign In' });

        this.errorMessage = page.getByText('Invalid credentials');
    }

    // Navigate to Login Page
    async navigate() {

        await this.page.goto('/student-portal/login');
    }

    // Enter Username
    async enterUsername(username: string) {

        await this.username.fill(username);
    }

    // Enter Password
    async enterPassword(password: string) {

        await this.password.fill(password);
    }

    // Click Sign In Button
    async clickSignIn() {

        await this.signInButton.click();
    }

    // Login Method
    async login(username: string, password: string) {

        await this.enterUsername(username);

        await this.enterPassword(password);

        await this.clickSignIn();
    }

    async verifyLoginError() {

        await expect(this.errorMessage).toBeVisible();
    }
}
