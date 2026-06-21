import{test} from '@playwright/test'
import { accountOverViewPage } from '../Pages/AccountOverViewPage.PO'
import { loginPage } from '../Pages/Login.PO'


test('Account Overview',async({page})=>{

    const login = new loginPage(page)
    const account =new accountOverViewPage(page)

    await login.launchURL()
    await login.enterLoginCredentials('rajendrad', 'Test@123')
    await login.loginSuccess()
    await account.totalAccountBalance()

        

})