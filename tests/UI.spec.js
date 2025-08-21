import { test, expect } from '@playwright/test'

test("Purchase Sauce Labs Onesie", async ({ page }) => {

  // Given I am on the SauceDemo login page
  await page.goto("https://www.saucedemo.com/")

  // When I enter username and password
  await page.fill("#user-name", "standard_user")
  await page.fill("#password", "secret_sauce")

  // And I click the login button
  await page.click("#login-button")

  // And I sort products by price low to high
  await page.selectOption(".product_sort_container", { value: "lohi" })

  // And I select "Sauce Labs Onesie"
  await page.click("text=Sauce Labs Onesie")

  // And I add it to the cart
  await page.click("#add-to-cart")

  // And I go to the shopping cart
  await page.click(".shopping_cart_link")

  // And I proceed to checkout
  await page.click("#checkout")

  // And I fill in my first name, last name, and postal code
  await page.fill("#first-name", "Sandheep")
  await page.fill("#last-name", "Babu")
  await page.fill("#postal-code", "641107")

  // And I continue to the next step
  await page.click("#continue")

  // Then I finish the purchase
  await page.click("#finish")

})