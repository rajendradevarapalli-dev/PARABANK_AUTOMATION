import { expect } from "@playwright/test";

export class registrationPage{

    constructor(page){
        this.page = page
        this.registrationLink = page.locator("//a[text()='Register']")
        this.firstNameInput = page.locator('//input[@id = "customer.firstName"]')
        this.lastNameInput = page.locator('//input[@id = "customer.lastName"]')
        this.addressInput = page.locator('//input[@id="customer.address.street"]')
        this.cityInput = page.locator('//input[@id="customer.address.city"]')
        this.stateInput = page.locator('//input[@id="customer.address.state"]')
        this.zipcodeInput = page.locator('//input[@id="customer.address.zipCode"]')
        this.phoneNumberInput = page.locator('//input[@id="customer.phoneNumber"]')
        this.ssnInput = page.locator('//input[@id="customer.ssn"]')
        this.userNameInput = page.locator('//input[@id="customer.username"]')
        this.passwordInput = page.locator('//input[@id="customer.password"]')
        this.cnfmPasswordInput = page.locator('//input[@id="repeatedPassword"]')
        this.registrationBtn = page.locator('//input[@value="Register"]')
        this.NavigateToDashborad = page.locator('//h1[contains(.,"Welcome")]')

    }  

    async launchURL(){
        await this.page.goto('https://parabank.parasoft.com/parabank/register.htm')

    }
    async navigateToRegistrationPage(){
        await this.registrationLink.click()
    }
    async enterRegistrationDetails(firstname,lastname,address,city,state,zipcode,phone,SSN,username,password,confirmpassword){
        await this.firstNameInput.fill(firstname)
        await this.lastNameInput.fill(lastname)
        await this.addressInput.fill(address)
        await this.cityInput.fill(city)
        await this.stateInput.fill(state)
        await this.zipcodeInput.fill(zipcode)
        await this.phoneNumberInput.fill(phone)
        await this.ssnInput.fill(SSN)
        await this.userNameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.cnfmPasswordInput.fill(confirmpassword)
    }

    async successRegistration(){
        await this.registrationBtn.click()
        await expect(this.NavigateToDashborad).toBeVisible()
    }


}