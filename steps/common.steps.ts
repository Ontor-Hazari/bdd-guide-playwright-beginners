import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';

const { Given, When } = createBdd();

Given('I open saucedemo', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
});

When('I login with standard user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.login('standard_user', 'secret_sauce');
});