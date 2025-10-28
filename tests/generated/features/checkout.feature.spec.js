// Generated from: features\checkout.feature
import { test } from "playwright-bdd";

test.describe('Checkout Functionality', () => {

  test('User completes checkout process', async ({ Given, When, Then, And, page }) => { 
    await Given('I open saucedemo', null, { page }); 
    await When('I login with standard user', null, { page }); 
    await And('I add a product to cart', null, { page }); 
    await And('I proceed to checkout', null, { page }); 
    await Then('I see the checkout complete page', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\checkout.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I open saucedemo","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I login with standard user","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And I add a product to cart","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And I proceed to checkout","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":8,"keywordType":"Outcome","textWithKeyword":"Then I see the checkout complete page","stepMatchArguments":[]}]},
]; // bdd-data-end