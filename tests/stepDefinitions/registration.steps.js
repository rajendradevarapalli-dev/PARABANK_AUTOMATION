const { expect } = require('@playwright/test');
const { Given, When, Then } = require('@cucumber/cucumber');
const { faker } = require('@faker-js/faker')


 const username = faker.person.firstName+Date.now()
Given('User Launch the Application', async function () {
    await page.goto('https://parabank.parasoft.com/parabank/register.htm')
});


When('User enter firstname {string} and lastname {string} and address {string} and city {string}', async function (firstname, lastname, address, city) {
    await page.locator('//input[@id = "customer.firstName"]').fill(firstname)
    await page.locator('//input[@id = "customer.lastName"]').fill(lastname)
    await page.locator('//input[@id="customer.address.street"]').fill(address)
    await page.locator('//input[@id="customer.address.city"]').fill(city)
});

When('state {string} and zipcode {string} and phone {string} and SSN {string}', async function (state, zipcode, phone, SSN) {
    await page.locator('//input[@id="customer.address.state"]').fill(state)
    await page.locator('//input[@id="customer.address.zipCode"]').fill(zipcode)
    await page.locator('//input[@id="customer.phoneNumber"]').fill(phone)
    await page.locator('//input[@id="customer.ssn"]').fill(SSN)
});

When('Username {string} and Password {string} and confirm {string}',async function (username, password, confirm) {

 await   page.locator('//input[@id="customer.username"]').fill(username)
 await   page.locator('//input[@id="customer.password"]').fill(password)
 await   page.locator('//input[@id="repeatedPassword"]').fill(confirm)
});

When('User clicks on Registration button',async function () {
    await page.locator('//input[@value="Register"]').click()
});

Then('User should be navigated to dashboard',async function () {
    await expect(page).toHaveURL('https://parabank.parasoft.com/parabank/overview.htm');
});