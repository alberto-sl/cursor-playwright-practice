import { Page, expect, Locator } from '@playwright/test';

/**
 * Page Object Model for Products/Inventory Page
 * Sauce Demo Products Page: https://www.saucedemo.com/inventory.html
 */
export class ProductsPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly productItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly addToCartButtons: Locator;
  readonly removeButtons: Locator;
  readonly shoppingCartBadge: Locator;
  readonly shoppingCartLink: Locator;
  readonly sortDropdown: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;

  constructor(page: Page) {
    this.page = page;
    // Locators
    this.pageTitle = page.locator('.title');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.addToCartButtons = page.locator('button[data-test*="add-to-cart"]');
    this.removeButtons = page.locator('button[data-test*="remove"]');
    this.shoppingCartBadge = page.locator('.shopping_cart_badge');
    this.shoppingCartLink = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('#logout_sidebar_link');
  }

  /**
   * Verify user is on products page
   */
  async verifyOnProductsPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*inventory.html/);
    await expect(this.pageTitle).toContainText('Products');
  }

  /**
   * Get product count
   * @returns Number of products displayed
   */
  async getProductCount(): Promise<number> {
    return await this.productItems.count();
  }

  /**
   * Add product to cart by product name
   * @param productName - Name of the product to add
   */
  async addProductToCart(productName: string): Promise<void> {
    const productItem = this.productItems.filter({ hasText: productName });
    const addToCartButton = productItem.locator('button[data-test*="add-to-cart"]');
    await addToCartButton.click();
  }

  /**
   * Add product to cart by index
   * @param index - Index of the product (0-based)
   */
  async addProductToCartByIndex(index: number): Promise<void> {
    await this.addToCartButtons.nth(index).click();
  }

  /**
   * Remove product from cart by product name
   * @param productName - Name of the product to remove
   */
  async removeProductFromCart(productName: string): Promise<void> {
    const productItem = this.productItems.filter({ hasText: productName });
    const removeButton = productItem.locator('button[data-test*="remove"]');
    await removeButton.click();
  }

  /**
   * Get cart item count from badge
   * @returns Number of items in cart
   */
  async getCartItemCount(): Promise<number> {
    const badgeVisible = await this.shoppingCartBadge.isVisible();
    if (!badgeVisible) {
      return 0;
    }
    const text = await this.shoppingCartBadge.textContent();
    return parseInt(text || '0', 10);
  }

  /**
   * Verify cart badge shows correct count
   * @param expectedCount - Expected number of items
   */
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    if (expectedCount === 0) {
      await expect(this.shoppingCartBadge).not.toBeVisible();
    } else {
      await expect(this.shoppingCartBadge).toHaveText(expectedCount.toString());
    }
  }

  /**
   * Click shopping cart icon
   */
  async goToCart(): Promise<void> {
    await this.shoppingCartLink.click();
  }

  /**
   * Sort products by option
   * @param option - Sort option (az, za, lohi, hilo)
   */
  async sortProducts(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  /**
   * Get all product names
   * @returns Array of product names
   */
  async getAllProductNames(): Promise<string[]> {
    const count = await this.productNames.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const name = await this.productNames.nth(i).textContent();
      if (name) names.push(name);
    }
    return names;
  }

  /**
   * Get product price by name
   * @param productName - Name of the product
   * @returns Product price
   */
  async getProductPrice(productName: string): Promise<string | null> {
    const productItem = this.productItems.filter({ hasText: productName });
    return await productItem.locator('.inventory_item_price').textContent();
  }

  /**
   * Logout from the application
   */
  async logout(): Promise<void> {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
}

