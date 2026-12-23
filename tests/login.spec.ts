
import { test, expect,  } from '../fixtures/customfixtures';



import { loginTestData } from './../Test-Data/loginData';

for (const data of loginTestData) {

    test(data.testName, async ({ page ,loginPage }) => {


    // Create LoginPage Object
   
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
