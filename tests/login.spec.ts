
import { test, expect, Page } from '@playwright/test';

import { LoginPage } from './../Pages/loginPage';

import { loginTestData } from './../Test-Data/loginData';

for (const data of loginTestData) {

    test(data.testName, async ({ page }) => {


    // Create LoginPage Object
    const loginPage = new LoginPage(page);
    await test.step ('perform Login' , async () => {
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

} )
        
    });

}
