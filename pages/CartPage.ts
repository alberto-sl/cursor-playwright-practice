import { Page, expect, Locator } from '@playwright/test';

/**
 * Page Object Model for Shopping Cart Page
 * Sauce Demo Cart Page: https://www.saucedemo.com/cart.html
 */
export class CartPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartItemPrices: Locator;
  readonly removeButtons: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locators
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartItemPrices = page.locator('.inventory_item_price');
    this.removeButtons = page.locator('button[data-test*="remove"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
  }

  /**
   * Verify user is on cart page
   */
  async verifyOnCartPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*cart.html/);
    await expect(this.pageTitle).toContainText('Your Cart');
  }

  /**
   * Get cart item count
   * @returns Number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Get all cart item names
   * @returns Array of product names in cart
   */
  async getAllCartItemNames(): Promise<string[]> {
    const count = await this.cartItemNames.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const name = await this.cartItemNames.nth(i).textContent();
      if (name) names.push(name);
    }
    return names;
  }

  /**
   * Verify product is in cart
   * @param productName - Name of the product to verify
   */
  async verifyProductInCart(productName: string): Promise<void> {
    const productNames = await this.getAllCartItemNames();
    expect(productNames).toContain(productName);
  }

  /**
   * Remove product from cart by name
   * @param productName - Name of the product to remove
   */
  async removeProduct(productName: string): Promise<void> {
    const cartItem = this.cartItems.filter({ hasText: productName });
    const removeButton = cartItem.locator('button[data-test*="remove"]');
    await removeButton.click();
  }

  /**
   * Remove product from cart by index
   * @param index - Index of the product (0-based)
   */
  async removeProductByIndex(index: number): Promise<void> {
    await this.removeButtons.nth(index).click();
  }

  /**
   * Click continue shopping button
   */
  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  /**
   * Click checkout button
   */
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }

  /**
   * Verify cart is empty
   */
  async verifyCartIsEmpty(): Promise<void> {
    await expect(this.cartItems).toHaveCount(0);
  }
}

