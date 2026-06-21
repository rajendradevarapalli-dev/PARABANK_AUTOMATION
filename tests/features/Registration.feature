
Feature: Verify user complete registration with valid data

Scenario: User completes registration

Given User Launch the Application
When User enter firstname "rajendra" and lastname "devarapalli" and address "marathahalli" and city "bengalore"
And state "karnataka" and zipcode "123456" and phone "9876543210" and SSN "NA"
And Username "rajendradevara" and Password "Test@123" and confirm "Test@123"
And User clicks on Registration button
Then User should be navigated to dashboard
