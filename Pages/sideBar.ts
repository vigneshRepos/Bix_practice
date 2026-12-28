
import { Page, Locator, expect } from '@playwright/test';

export class SidebarPage {

    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // Sidebar menu locator
    getMenu(menuName: string): Locator {
  return this.page
    .getByRole('navigation')
    .getByRole('link', { name: menuName, exact: true });
}

    // Click sidebar menu
    async navigateToPage(menuName: string) {
        await this.getMenu(menuName).click();
    }

    // Verify URL
    async verifyPageURL(expectedURL: string) {

        await expect(this.page).toHaveURL(expectedURL);

    }

}
