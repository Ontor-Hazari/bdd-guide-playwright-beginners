# Behavior-Driven Development (BDD) Guide: Getting Started with Playwright-BDD

This document provides a beginner-friendly guide on practicing Behavior-Driven Development (BDD) and running the test automation project in this repository.

## Table of Contents
1. [What is BDD?](#what-is-bdd)
2. [Project Structure](#project-structure)
3. [Setting Up the Environment](#setting-up-the-environment)
4. [Understanding BDD Files](#understanding-bdd-files)
5. [Running BDD Tests](#running-bdd-tests)
6. [Creating New BDD Tests](#creating-new-bdd-tests)
7. [Best Practices](#best-practices)

## What is BDD?

Behavior-Driven Development (BDD) is a software development approach that encourages collaboration between developers, QA, and non-technical stakeholders in software projects. BDD focuses on:

- **Readable tests**: Tests written in plain English (Gherkin syntax) that both technical and non-technical people can understand
- **User-focused**: Tests describe the behavior from the user's perspective
- **Collaboration**: Promotes communication between team members

### Gherkin Language Elements
- **Feature**: A high-level description of functionality
- **Scenario**: A specific use case or behavior
- **Given**: The initial context or state
- **When**: The action or event that triggers behavior
- **Then**: The expected outcome or result
- **And**: Additional steps in the same category

Example:
```
Feature: Login Functionality
  Scenario: Successful login
    Given I open the application
    When I enter valid credentials
    Then I should see the dashboard
```

## Project Structure

```
saucdemo2/
├── features/                 # Gherkin feature files
│   ├── checkout.feature      # Checkout scenarios
│   └── login_and_cart.feature # Login and cart scenarios
├── steps/                    # Step definition files
│   ├── checkout.steps.ts     # Checkout step implementations
│   ├── common.steps.ts       # Common step implementations
│   └── login.steps.ts        # Login/cart step implementations
├── pages/                    # Page Object Model files
│   ├── CartPage.ts           # Cart page interactions
│   ├── CheckoutPage.ts       # Checkout page interactions
│   ├── LoginPage.ts          # Login page interactions
│   └── ProductsPage.ts       # Product page interactions
├── playwright.bdd.config.ts  # BDD configuration
├── playwright.config.ts      # Playwright configuration
├── package.json             # Project dependencies
└── tests/generated/         # Generated test files (auto-created)
```

## Setting Up the Environment

### Prerequisites
- Node.js (version 16 or higher)
- npm (comes with Node.js) or yarn

### Installation Steps

1. **Clone or download the project** to your local machine

2. **Navigate to the project directory**:
   ```bash
   cd saucdemo2
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Install Playwright browsers** (if not already installed):
   ```bash
   npx playwright install
   ```

### Verify Installation
Run `npm install` to ensure all dependencies are properly installed. The project uses:
- `@playwright/test`: Playwright test runner
- `playwright-bdd`: BDD integration for Playwright
- `typescript`: TypeScript support

## Understanding BDD Files

### Feature Files (`.feature`)
Located in the `features/` directory, these files describe test scenarios in plain English using Gherkin syntax.

**Example: `features/login_and_cart.feature`**
```gherkin
Feature: Login and Cart Functionality
  Scenario: User logs in and adds product to cart
    Given I open saucedemo
    When I login with standard user
    And I add a product to cart
    Then the cart shows 1 item
```

### Step Definition Files (`.ts`)
Located in the `steps/` directory, these files contain the actual implementation for each step in feature files.

**Example: `steps/common.steps.ts`**
```typescript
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
```

### Page Object Files (`.ts`)
Located in the `pages/` directory, these files implement the Page Object Model pattern, abstracting UI element selectors and interactions.

**Example: `pages/LoginPage.ts`**
```typescript
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#user-name');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login-button');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

## Running BDD Tests

### Method 1: Using npm scripts (Recommended for beginners)
```bash
# Run all BDD tests
npm run test:bdd

# This command does two things:
# 1. Generates test files from feature files
# 2. Runs the generated tests using Playwright
```

### Method 2: Manual approach
```bash
# Step 1: Generate test files from feature files
npm run bddgen

# Step 2: Run the generated tests
npx playwright test tests/generated
```

### Configuration Files
- `playwright.bdd.config.ts`: Specifies where to find feature files, step definitions, and where to output generated tests
- `playwright.config.ts`: Contains Playwright-specific configurations like browser settings, timeouts, etc.

### Test Execution Modes
- **Headed mode**: Tests run with visible browser window (current configuration)
- **Headless mode**: Tests run without visible browser window (for CI/CD)

To change to headless mode, modify `playwright.config.ts`:
```typescript
export default defineConfig({
  // ... other configurations
  use: {
    headless: true,  // Change to true for headless mode
  },
});
```

## Creating New BDD Tests

### Step 1: Write a Feature File
Create a new `.feature` file in the `features/` directory:

**Example: `features/product_search.feature`**
```gherkin
Feature: Product Search Functionality
  Scenario: User searches for a product
    Given I open saucedemo
    When I search for "backpack"
    Then I should see products related to "backpack"
```

### Step 2: Create Step Definitions
Add the step definitions in the appropriate file in the `steps/` directory:

**In `steps/search.steps.ts`**:
```typescript
import { createBdd } from 'playwright-bdd';
import { ProductsPage } from '../pages/ProductsPage';
import { expect } from '@playwright/test';

const { When, Then } = createBdd();

When('I search for {string}', async ({ page }, searchTerm) => {
  const productsPage = new ProductsPage(page);
  await productsPage.searchFor(searchTerm);
});

Then('I should see products related to {string}', async ({ page }, searchTerm) => {
  const productsPage = new ProductsPage(page);
  const products = await productsPage.getProducts();
  const hasRelevantProducts = products.some(product => 
    product.toLowerCase().includes(searchTerm.toLowerCase())
  );
  expect(hasRelevantProducts).toBe(true);
});
```

### Step 3: Update Page Object (if needed)
Add any new methods to the appropriate page object file:

**In `pages/ProductsPage.ts`**:
```typescript
async searchFor(searchTerm: string) {
  // Add search functionality here
}
```

### Step 4: Run the New Tests
```bash
npm run test:bdd
```

## Best Practices

### Writing Feature Files
- Keep scenarios focused on a single behavior
- Use clear, descriptive feature and scenario names
- Start with "Given" to set the stage
- Use "When" for actions
- End with "Then" for expected outcomes
- Make scenarios independent of each other

### Writing Step Definitions
- Keep step implementations simple and focused
- Use meaningful variable names
- Reuse step definitions when possible
- Handle errors gracefully
- Use Page Object Model to maintain clean separation

### Page Object Model
- Represent each page or component as a class
- Expose methods that represent user actions
- Keep locators as private or readonly properties
- Use descriptive method names that reflect user actions

### Debugging Tips
- Run tests in headed mode to see what's happening
- Use `console.log()` statements in step definitions
- Check the generated test files in `tests/generated/`
- Look at test reports for detailed failure information

### Continuous Integration
- In CI/CD environments, run tests in headless mode
- Set proper timeouts based on your application's performance
- Use environment variables for different test environments
- Generate test reports for monitoring test results

## Troubleshooting Common Issues

### Issue: Tests fail to run after adding new steps
**Solution**: Make sure the step definition matches exactly with the text in the feature file, including the correct format (e.g., `{string}` parameters)

### Issue: Element not found errors
**Solution**: Update locators in page objects if the UI has changed

### Issue: Tests running too fast and failing
**Solution**: Add appropriate waits or use Playwright's auto-waiting features

### Issue: Generated tests not reflecting latest feature files
**Solution**: Run `npm run bddgen` again to regenerate test files

## Conclusion

This guide provides a foundation for practicing BDD with Playwright. The project demonstrates how to:
- Write user-focused scenarios in Gherkin
- Implement step definitions that connect to page objects
- Maintain clean separation of concerns
- Run and debug BDD tests effectively

As you practice more, you'll find that BDD helps improve collaboration, creates better test documentation, and makes test maintenance easier.