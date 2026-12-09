import { Page, Locator, expect } from '@playwright/test';

class Admin {

    page: Page;
    adminLink: Locator;
    jobMenu: Locator;
    jobTitles: Locator;
    jobHeading: Locator;
    addButton: Locator;
    jobTitle: Locator;
    saveButton: Locator;
    confirmDelete: Locator;

    constructor(page: Page) {

this.page = page;
this.adminLink = page.getByRole('link', {name: 'Admin', exact: true});
this.jobMenu = page.getByText('Job', {exact: true});
this.jobTitles = page.getByRole('menuitem', {name: 'Job Titles'});
this.jobHeading = page.getByRole('heading', {name: 'Job Titles', exact: true});
this.addButton = page.getByRole('button', {name: 'Add'});
this.jobTitle = page.locator("//label[text()='Job Title']/../..//input");
this.saveButton = page.getByRole('button', {name: 'Save', exact: true});
this.confirmDelete = page.getByRole('button', {name: 'Yes, Delete'});
}
    // Navigate to Job Titles

    async navigateToJobTitles() {
     await this.adminLink.click();
    await this.jobMenu.click();
    await this.jobTitles.click();
    }

    // Verify Job Titles page

    async verifyJobTitles() {
    await expect(this.page).toHaveURL(/viewJobTitleList/);
    await expect(this.jobHeading).toBeVisible({
        timeout: 15000
    });
}

    // Click Add

    async clickAdd() {
    await this.addButton.click();
    await expect(this.jobTitle).toBeVisible();
    }

    // Add Job Title

    async addJobTitle(name: string) {
    await this.jobTitle.fill(name);
    await this.saveButton.click();
    await expect(this.page).toHaveURL(/viewJobTitleList/, {
        timeout: 15000
    });
}

// Identify Job Title row

getJobRow(name: string) {
return this.page.getByRole('row').filter({has: this.page.getByRole('cell', {name: name, exact: true})});
    }

// Verify Job Title
async verifyJobTitle(name: string) {
const row = this.getJobRow(name);
await expect(row).toHaveCount(1);
await expect(row).toBeVisible();
    }


    // Delete Job Title

async deleteJobTitle(name: string) {
const row = this.getJobRow(name);
await expect(row).toHaveCount(1);
await row.locator('button').filter({has: this.page.locator('.bi-trash')}).click();
await this.confirmDelete.click();
    }

// Verify Job Title deleted

async verifyJobDeleted(name: string) {
const row = this.getJobRow(name);
await expect(row).toHaveCount(0);
    }
}

export default Admin;