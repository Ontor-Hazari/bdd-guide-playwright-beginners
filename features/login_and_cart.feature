Feature: Login and Cart Functionality

Scenario: User logs in and adds product to cart
    Given I open saucedemo
    When I login with standard user
    And I add a product to cart
    Then the cart shows 1 item