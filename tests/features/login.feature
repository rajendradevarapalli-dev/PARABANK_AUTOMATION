Feature: Verify login functionality

Scenario: verify login with valid credentials 

Given User Launch Application
When User enter username "rajendradev" and password "Test@123"
And User clicks on login button
Then User should be navigated to dashboard page 


Scenario: verify login with valid username invalid password 

Given User Launch Application
When User enter username "rajendradev" and password "Test@123124"
And User clicks on login button
Then User should get login error message 


Scenario: verify login with invalid username valid password 

Given User Launch Application
When User enter username "rajendradkfal" and password "Test@123"
And User clicks on login button
Then User should get login error message 


Scenario: verify login with invalid username invalid password 

Given User Launch Application
When User enter username "rajendradjlfjasdlf" and password "Test@12312466366"
And User clicks on login button
Then User should get login error message 