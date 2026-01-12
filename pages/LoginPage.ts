import { Page, expect } from '@playwright/test';

/**
 * Page Object Model for Login Page
 * Sauce Demo Login Page: https://www.saucedemo.com/
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput;
  readonly passwordInput;
  readonly loginButton;
  readonly errorMessage;

  constructor(page: Page) {
    this.page = page;
    // Locators
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
    this.errorMessage = page.locator('[data-test="error"]');
  }

  /**
   * Navigate to the login page
   */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /**
   * Perform login with credentials
   * @param username - Username
   * @param password - Password
   */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Check if error message is displayed
   * @param expectedMessage - Expected error message text
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Verify user is on login page
   */
  async verifyOnLoginPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*saucedemo.com\/$/);
    await expect(this.loginButton).toBeVisible();
  }

  /**
   * Verify user is logged in (redirected from login page)
   */
  async verifyLoggedIn(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.loginButton).not.toBeVisible();
  }
}

