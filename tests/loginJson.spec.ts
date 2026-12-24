import {test , expect} from '../fixtures/customfixtures'

import LoginTestData from './../Test-Data/loginData.json' with {type :  'json'};


for (const data of LoginTestData) {

    test(data.testCase, async ({ page, loginPage }) => {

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
