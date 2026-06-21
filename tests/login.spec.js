import { test } from '@playwright/test'
import { loginPage } from '../Pages/Login.PO'

test('User login with valid credentials', async ({ page }) => {
    const login = new loginPage(page)
    await login.launchURL()
    await login.enterLoginCredentials('rajendrad', 'Test@123')
    await login.loginSuccess()
})
