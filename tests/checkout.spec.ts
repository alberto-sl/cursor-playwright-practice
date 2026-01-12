import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TEST_USERS, PRODUCTS, CHECKOUT_DATA } from '../utils/test-data';

test.describe('Checkout Process', () => {
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    
    // Login and add product to cart
    await loginPage.goto();
    await loginPage.login(
      TEST_USERS.standard.username,
      TEST_USERS.standard.password
    );
    await productsPage.addProductToCart(PRODUCTS.backpack.name);
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
  });

  test('should display checkout information page', async ({ page }) => {
    await checkoutPage.verifyOnCheckoutInformationPage();
  });

  test('should display error for empty checkout information', async ({ page }) => {
    await checkoutPage.continueToOverview();
    await checkoutPage.verifyErrorMessage('First Name is required');
  });

  test('should fill checkout information and proceed to overview', async ({ page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_DATA.valid.firstName,
      CHECKOUT_DATA.valid.lastName,
      CHECKOUT_DATA.valid.postalCode
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.verifyOnCheckoutOverviewPage();
  });

  test('should display cart items on overview page', async ({ page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_DATA.valid.firstName,
      CHECKOUT_DATA.valid.lastName,
      CHECKOUT_DATA.valid.postalCode
    );
    await checkoutPage.continueToOverview();
    const itemCount = await checkoutPage.getCartItemCount();
    expect(itemCount).toBeGreaterThan(0);
  });

  test('should display payment and shipping information', async ({ page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_DATA.valid.firstName,
      CHECKOUT_DATA.valid.lastName,
      CHECKOUT_DATA.valid.postalCode
    );
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.paymentInfo).toBeVisible();
    await expect(checkoutPage.shippingInfo).toBeVisible();
  });

  test('should display total price on overview page', async ({ page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_DATA.valid.firstName,
      CHECKOUT_DATA.valid.lastName,
      CHECKOUT_DATA.valid.postalCode
    );
    await checkoutPage.continueToOverview();
    
    const subtotal = await checkoutPage.getSubtotal();
    const tax = await checkoutPage.getTax();
    const total = await checkoutPage.getTotal();
    
    expect(subtotal).toContain('$');
    expect(tax).toContain('$');
    expect(total).toContain('$');
  });

  test('should complete checkout successfully', async ({ page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_DATA.valid.firstName,
      CHECKOUT_DATA.valid.lastName,
      CHECKOUT_DATA.valid.postalCode
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();
    await checkoutPage.verifyCheckoutComplete();
  });

  test('should return to products page after completing checkout', async ({ page }) => {
    await checkoutPage.fillCheckoutInformation(
      CHECKOUT_DATA.valid.firstName,
      CHECKOUT_DATA.valid.lastName,
      CHECKOUT_DATA.valid.postalCode
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.finishCheckout();
    await checkoutPage.backToProducts();
    await productsPage.verifyOnProductsPage();
  });

  test('should cancel checkout and return to cart', async ({ page }) => {
    await checkoutPage.cancelCheckout();
    await cartPage.verifyOnCartPage();
  });
});

