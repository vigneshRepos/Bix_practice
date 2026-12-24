import {test , expect} from '../fixtures/customfixtures'
import XLSX from 'xlsx';


const workbook =  XLSX.readFile('./Test-Data/dataexcel.xlsx');

const workSheet = workbook.Sheets['login'];

const logindata = XLSX.utils.sheet_to_json<any>(workSheet)

for (const data of logindata) {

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
