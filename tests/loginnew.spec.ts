import { test, expect } from '@playwright/test';

test('Login using environment variables', async ({ page }) => {

   // await page.goto(process.env.BASE_URL!+'/student-portal/login');

   await page.goto(`${process.env.BASE_URL}/student-portal/login`);

    await page.getByPlaceholder('you@example.com or BIX-2026-0001')
        .fill(process.env.USERNAME!);

    await page.locator('input[type="password"]')
        .fill(process.env.PASSWORD!);

    await page.getByRole('button',{ name: 'Sign In' }).click();

    // await expect(page).toHaveURL(//);

});