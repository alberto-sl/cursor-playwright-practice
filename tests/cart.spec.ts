import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { TEST_USERS, PRODUCTS } from '../utils/test-data';

test.describe('Shopping Cart', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    
    // Login and navigate to products page
    await loginPage.goto();
    await loginPage.login(
      TEST_USERS.standard.username,
      TEST_USERS.standard.password
    );
    await productsPage.verifyOnProductsPage();
  });

  test('should display empty cart', async ({ page }) => {
    await productsPage.goToCart();
    await cartPage.verifyOnCartPage();
    await cartPage.verifyCartIsEmpty();
  });

  test('should add product to cart and verify in cart page', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.goToCart();
    await cartPage.verifyOnCartPage();
    await cartPage.verifyProductInCart(PRODUCTS.backpack.name);
  });

  test('should add multiple products and verify all in cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.addProductToCart(PRODUCTS.bikeLight.name);
    await productsPage.goToCart();
    
    await cartPage.verifyProductInCart(PRODUCTS.backpack.name);
    await cartPage.verifyProductInCart(PRODUCTS.bikeLight.name);
    expect(await cartPage.getCartItemCount()).toBe(2);
  });

  test('should remove product from cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.addProductToCart(PRODUCTS.bikeLight.name);
    await productsPage.goToCart();
    
    await cartPage.removeProduct(PRODUCTS.backpack.name);
    await cartPage.verifyProductInCart(PRODUCTS.bikeLight.name);
    expect(await cartPage.getCartItemCount()).toBe(1);
  });

  test('should continue shopping from cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.goToCart();
    await cartPage.continueShopping();
    await productsPage.verifyOnProductsPage();
  });

  test('should proceed to checkout from cart', async ({ page }) => {
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one.html/);
  });
});

