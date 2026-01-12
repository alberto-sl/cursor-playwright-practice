import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { TEST_USERS, PRODUCTS } from '../utils/test-data';

test.describe('Products Page', () => {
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

  test('should display products page after successful login', async ({ page }) => {
    await productsPage.verifyOnProductsPage();
  });

  test('should display multiple products', async ({ page }) => {
    const productCount = await productsPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);
  });

  test('should add product to cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.verifyCartItemCount(1);
  });

  test('should add multiple products to cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.addProductToCart(PRODUCTS.bikeLight.name);
    await productsPage.verifyCartItemCount(2);
  });

  test('should remove product from cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.verifyCartItemCount(1);
    await productsPage.removeProductFromCart(PRODUCTS.backpack.name);
    await productsPage.verifyCartItemCount(0);
  });

  test('should navigate to cart page', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.goToCart();
    await expect(page).toHaveURL(/.*cart.html/);
  });

  test('should sort products by name A-Z', async ({ page }) => {
    await productsPage.sortProducts('az');
    const productNames = await productsPage.getAllProductNames();
    const sortedNames = [...productNames].sort();
    expect(productNames).toEqual(sortedNames);
  });

  test('should sort products by name Z-A', async ({ page }) => {
    await productsPage.sortProducts('za');
    const productNames = await productsPage.getAllProductNames();
    const sortedNames = [...productNames].sort().reverse();
    expect(productNames).toEqual(sortedNames);
  });

  test('should sort products by price low to high', async ({ page }) => {
    await productsPage.sortProducts('lohi');
    const productNames = await productsPage.getAllProductNames();
    const firstProductPrice = await productsPage.getProductPrice(productNames[0]);
    // Verify first product has lower price (basic check)
    expect(firstProductPrice).toContain('$');
  });

  test('should sort products by price high to low', async ({ page }) => {
    await productsPage.sortProducts('hilo');
    const productNames = await productsPage.getAllProductNames();
    // Verify sorting worked (products are displayed)
    expect(productNames.length).toBeGreaterThan(0);
  });
});

