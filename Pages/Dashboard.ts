import { Page, Locator, expect } from '@playwright/test';
class Dashboard {
page: Page;
dashboardHeading: Locator;
pimMenu: Locator;
userDropdown: Locator;
logoutButton: Locator;

constructor(page: Page) {
this.page = page;
this.dashboardHeading = page.getByRole('heading', {name: 'Dashboard'});
this.pimMenu = page.getByRole('link', {name: 'PIM',exact: true});
this.userDropdown = page.locator('.oxd-userdropdown-tab');
this.logoutButton = page.getByRole('menuitem', {name: 'Logout'});
}

async verifyDashboard() {
await expect(this.dashboardHeading).toBeVisible();
}

async clickPIM() {
await this.pimMenu.click();
}

async logout() {
await this.userDropdown.click();
await this.logoutButton.click();
}
}
export default Dashboard