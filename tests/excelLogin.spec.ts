import {test , expect} from '../fixtures/customfixtures'
import XLSX from 'xlsx';
import { WorkSheet } from './../node_modules/xlsx/types/index.d';

const workbook =  XLSX.readFile('/Test-Data/dataexcel.xlsx');

const WorkSheet = workbook.Sheets['login'];

const logindata = XLSX.utils.sheet_to_json<any>(WorkSheet)

for (const data of logindata) {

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
