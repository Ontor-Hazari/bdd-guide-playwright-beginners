Feature: Checkout Functionality

Scenario: User completes checkout process
    Given I open saucedemo
    When I login with standard user
    And I add a product to cart
    And I proceed to checkout
    Then I see the checkout complete page