import { expect } from "@playwright/test";

export class accountOverViewPage{

    constructor(page){
        this.page = page
        this.accountDashboard = page.locator('//h1[@class="title"]')
        this.totalAmount = page.locator('//table[@id="accountTable"]/tbody/tr[2]/td[2]')

    }

    async totalAccountBalance(){
        const Total_Account_Balance = await this.totalAmount.textContent()
        
        console.log(Total_Account_Balance)
    }


}