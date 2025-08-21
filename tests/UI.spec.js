import {test, expect} from '@playwright/test'

test("Playwright", async({page})=>{
await page.goto("https://www.saucedemo.com/")
await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.locator("#login-button").click()
await page.locator("//select[@class='product_sort_container']").selectOption({value:"lohi"})
await page.locator("//div[text()='Sauce Labs Onesie']").click()
await page.locator("#add-to-cart").click()
await page.locator("//a[@class='shopping_cart_link']").click()
await page.locator("#checkout").click()
await page.locator("#first-name").fill("Sandheep")
await page.locator("#last-name").fill("Babu")
await page.locator("#postal-code").fill("641107")
await page.locator("#continue").click()


})