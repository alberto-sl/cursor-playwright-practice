import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { TEST_USERS, INVALID_CREDENTIALS } from '../utils/test-data';

test.describe('Login Flow', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    await loginPage.login(
      TEST_USERS.standard.username,
      TEST_USERS.standard.password
    );
    await loginPage.verifyLoggedIn();
  });

  test('should display error message for invalid username', async ({ page }) => {
    await loginPage.login(
      INVALID_CREDENTIALS.invalidUsername.username,
      INVALID_CREDENTIALS.invalidUsername.password
    );
    await loginPage.verifyErrorMessage('Username and password do not match any user in this service');
  });

  test('should display error message for invalid password', async ({ page }) => {
    await loginPage.login(
      INVALID_CREDENTIALS.invalidPassword.username,
      INVALID_CREDENTIALS.invalidPassword.password
    );
    await loginPage.verifyErrorMessage('Username and password do not match any user in this service');
  });

  test('should display error message for locked out user', async ({ page }) => {
    await loginPage.login(
      TEST_USERS.lockedOut.username,
      TEST_USERS.lockedOut.password
    );
    await loginPage.verifyErrorMessage('Sorry, this user has been locked out.');
  });

  test('should display error message for empty credentials', async ({ page }) => {
    await loginPage.login(
      INVALID_CREDENTIALS.emptyCredentials.username,
      INVALID_CREDENTIALS.emptyCredentials.password
    );
    await loginPage.verifyErrorMessage('Username is required');
  });

  test('should remain on login page after failed login', async ({ page }) => {
    await loginPage.login(
      INVALID_CREDENTIALS.invalidUsername.username,
      INVALID_CREDENTIALS.invalidUsername.password
    );
    await loginPage.verifyOnLoginPage();
  });
});

