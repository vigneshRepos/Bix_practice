
import { test } from '@playwright/test';
import { SidebarPage } from '../Pages/sideBar';
import { navigationData } from '../Test-Data/navigationData';
import { LoginPage } from '../Pages/loginPage';

test('Login and verify all sidebar navigation', async ({ page }) => {

    // Login only once
    const loginpage = new LoginPage(page);

    await loginpage.navigate();
    //await loginpage.login('STU-00015', 'Gunavicky@223');
    //await loginpage.login(process.env.USERNAME , process.env.PASSWORD)

    // Sidebar navigation
    const sidebar = new SidebarPage(page);

    for (const data of navigationData) {

        await sidebar.navigateToPage(data.menu);

        await sidebar.verifyPageURL(data.url);

        console.log(`${data.menu} navigation verified`);

        console.log('verification done')

    }

});
