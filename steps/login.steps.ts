import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';

const { When, Then } = createBdd();

When('I add a product to cart', async ({ page }) => {
  const products = new ProductsPage(page);
  await products.addFirstProductToCart();
  await products.openCart();
});

Then('the cart shows 1 item', async ({ page }) => {
  const cart = new CartPage(page);
  const count = await cart.getItemCount();
  expect(count).toBe(1);
});