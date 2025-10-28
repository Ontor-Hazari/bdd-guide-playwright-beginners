import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly checkoutButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkoutButton = page.locator('#checkout');
    this.firstNameInput = page.locator('#first-name');
    this.lastNameInput = page.locator('#last-name');
    this.postalCodeInput = page.locator('#postal-code');
    this.continueButton = page.locator('#continue');
    this.finishButton = page.locator('#finish');
    this.completeHeader = page.locator('.complete-header');
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
    await this.firstNameInput.fill('John');
    await this.lastNameInput.fill('Doe');
    await this.postalCodeInput.fill('12345');
    await this.continueButton.click();
    await this.finishButton.click();
  }

  async isCheckoutComplete() {
    return await this.completeHeader.isVisible();
  }
}