const { expect } = require('@playwright/test');
const { Given, When, Then } = require('@cucumber/cucumber');

Given('User Launch Application', async function () {
  await global.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC');
});

When('User enter username {string} and password {string}', async function (username, password) {
  await global.page.fill('input[name="username"]', username);
  await global.page.fill('input[name="password"]', password);
});

When('User clicks on login button', async function () {
  await global.page.click('input[value="Log In"]');
});

Then('User should be navigated to dashboard page', async function () {
  await expect(global.page).toHaveTitle(/Accounts Overview/);
});

Then('User should get login error message', async function () {
  const err = global.page.locator('text=The username and password could not be verified.');
  await expect(err).toBeVisible();
});