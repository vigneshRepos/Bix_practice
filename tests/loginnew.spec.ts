import { test, expect } from '@playwright/test';

test.skip('Login using environment variables', async ({ page }) => {

   // await page.goto(process.env.BASE_URL!+'/student-portal/login');

   await page.goto(`${process.env.BASE_URL}/student-portal/login`);

    await page.getByPlaceholder('you@example.com or BIX-2026-0001')
        .fill(process.env.USERNAME!);

    await page.locator('input[type="password"]')
        .fill(process.env.PASSWORD!);

    await page.getByRole('button',{ name: 'Sign In' }).click();

    // await expect(page).toHaveURL(//);
    console.log('verified')

});

test('Login with jenkins credentails', async ({ page }) => {

   // await page.goto(process.env.BASE_URL!+'/student-portal/login');

   const user = process.env.APP_USERNAME!
   const pass = process.env.APP_PASSWORD!
   console.log(user)
   console.log(pass)

   await page.goto(`${process.env.BASE_URL}/student-portal/login`);

    await page.getByPlaceholder('you@example.com or BIX-2026-0001')
        .fill(user);

    await page.locator('input[type="password"]')
        .fill(pass);
console.log(pass.length)


    await page.getByRole('button',{ name: 'Sign In' }).click();

    await expect(page).toHaveURL('/student-portal');
    console.log('verified')

});