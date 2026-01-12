import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { TEST_USERS } from '../utils/test-data';

test.describe('Logout Flow', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    
    // Login before each test
    await loginPage.goto();
    await loginPage.login(
      TEST_USERS.standard.username,
      TEST_USERS.standard.password
    );
    await productsPage.verifyOnProductsPage();
  });

  test('should successfully logout from products page', async ({ page }) => {
    await productsPage.logout();
    await loginPage.verifyOnLoginPage();
  });

  test('should not access products page after logout', async ({ page }) => {
    await productsPage.logout();
    await page.goto('/inventory.html');
    // Should redirect to login page
    await loginPage.verifyOnLoginPage();
  });
});

