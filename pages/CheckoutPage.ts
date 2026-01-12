import { Page, expect, Locator } from '@playwright/test';

/**
 * Page Object Model for Checkout Pages
 * Handles Checkout Information, Overview, and Complete pages
 */
export class CheckoutPage {
  readonly page: Page;
  // Checkout Information Page Locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  
  // Checkout Overview Page Locators
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly paymentInfo: Locator;
  readonly shippingInfo: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;
  
  // Checkout Complete Page Locators
  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Checkout Information Page Locators
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    
    // Checkout Overview Page Locators
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.paymentInfo = page.locator('.summary_info_label').filter({ hasText: 'Payment Information' }).locator('..');
    this.shippingInfo = page.locator('.summary_info_label').filter({ hasText: 'Shipping Information' }).locator('..');
    this.subtotal = page.locator('.summary_subtotal_label');
    this.tax = page.locator('.summary_tax_label');
    this.total = page.locator('.summary_total_label');
    this.finishButton = page.locator('[data-test="finish"]');
    
    // Checkout Complete Page Locators
    this.completeHeader = page.locator('.complete-header');
    this.completeText = page.locator('.complete-text');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  /**
   * Fill checkout information form
   * @param firstName - First name
   * @param lastName - Last name
   * @param postalCode - Postal code
   */
  async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  /**
   * Click continue button on checkout information page
   */
  async continueToOverview(): Promise<void> {
    await this.continueButton.click();
  }

  /**
   * Verify on checkout information page
   */
  async verifyOnCheckoutInformationPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*checkout-step-one.html/);
    await expect(this.firstNameInput).toBeVisible();
  }

  /**
   * Verify on checkout overview page
   */
  async verifyOnCheckoutOverviewPage(): Promise<void> {
    await expect(this.page).toHaveURL(/.*checkout-step-two.html/);
    await expect(this.pageTitle).toContainText('Checkout: Overview');
  }

  /**
   * Verify error message on checkout information page
   * @param expectedMessage - Expected error message
   */
  async verifyErrorMessage(expectedMessage: string): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  /**
   * Get cart item count on overview page
   * @returns Number of items
   */
  async getCartItemCount(): Promise<number> {
    return await this.cartItems.count();
  }

  /**
   * Get subtotal amount
   * @returns Subtotal text
   */
  async getSubtotal(): Promise<string | null> {
    return await this.subtotal.textContent();
  }

  /**
   * Get tax amount
   * @returns Tax text
   */
  async getTax(): Promise<string | null> {
    return await this.tax.textContent();
  }

  /**
   * Get total amount
   * @returns Total text
   */
  async getTotal(): Promise<string | null> {
    return await this.total.textContent();
  }

  /**
   * Click finish button to complete checkout
   */
  async finishCheckout(): Promise<void> {
    await this.finishButton.click();
  }

  /**
   * Verify checkout is complete
   */
  async verifyCheckoutComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/.*checkout-complete.html/);
    await expect(this.completeHeader).toContainText('Thank you for your order!');
  }

  /**
   * Click back home button
   */
  async backToProducts(): Promise<void> {
    await this.backHomeButton.click();
  }

  /**
   * Cancel checkout and return to cart
   */
  async cancelCheckout(): Promise<void> {
    await this.cancelButton.click();
  }
}

