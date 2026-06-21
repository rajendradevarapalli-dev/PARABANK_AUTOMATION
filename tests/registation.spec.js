import{test} from '@playwright/test'
import { registrationPage } from '../Pages/RegistrationPage.PO'
import { faker, Faker } from '@faker-js/faker'
let random = (Math.random() + 1).toString(36).substring(7);

test('Succesfull User Registration with valid credentials',async({page})=>{


    const registraton = new registrationPage(page)
    await registraton.launchURL()
    await registraton.navigateToRegistrationPage()
    await registraton.enterRegistrationDetails(faker.person.firstName(),faker.person.lastName(),faker.location.postalAddress(),faker.location.city(),faker.location.state(),faker.location.zipCode(),faker.phone.number(),'NA',faker.person.firstName()+`${random}`+Date.now(),'Test@123','Test@123')
    await registraton.successRegistration()
    


})