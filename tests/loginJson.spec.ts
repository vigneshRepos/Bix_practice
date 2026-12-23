import { test, expect, Page } from '@playwright/test';

import { loginTestData } from './../Test-Data/loginData';

import LoginTestData from './../Test-Data/loginData.json' with {type :  'json'};

for (const data of LoginTestData) {

    test(data.testCase, async ({ page }) => {

        // Create LoginPage Object
        const loginPage = new LoginPage(page);

        // Navigate to Login Page
        await loginPage.navigate();

        // Perform Login
        await loginPage.login(data.username,data.password);

        // Validate Login Result
        if (data.expectedResult === 'success') {

            await expect(page).toHaveURL('/student-portal' );

        } 
        else {
            await loginPage.verifyLoginError()
        }

    });

}
