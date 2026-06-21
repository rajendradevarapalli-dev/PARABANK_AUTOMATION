import { expect } from "@playwright/test";

export class loginPage{

    constructor(page){
        this.page = page
        this.usernameInput = page.locator('//input[@name="username"]')
        this.passwordInput = page.locator('//input[@name="password"]')
        this.loginBtn = page.locator('//input[@value="Log In"]')

    }

    async launchURL(){
        await this.page.goto('https://parabank.parasoft.com/parabank/index.htm?ConnType=JDBC')

    }

    async enterLoginCredentials(username,password){
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginBtn.click()
    }

    async loginSuccess(){
        await expect(this.page).toHaveTitle(/Accounts Overview/)
    }



}