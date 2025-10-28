import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';

const { When, Then } = createBdd();

When('I proceed to checkout', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.proceedToCheckout();
});

Then('I see the checkout complete page', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  const isComplete = await checkout.isCheckoutComplete();
  expect(isComplete).toBe(true);
});