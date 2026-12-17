
import { test, expect } from '@playwright/test';


test('launch chrome', async ({page}) => {
  await page.goto('https://www.saucedemo.com/')
  await expect(page.getByRole('button' , {name : 'login'})).toBeVisible()
  await page.getByRole('button' , {name : "login"}).click()
  await expect(page.getByRole('alert')).toHaveText("Epic sadface: Username is required")
  
})