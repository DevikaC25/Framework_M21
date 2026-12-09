import { Page, Locator, expect } from '@playwright/test';

class Leave {

    page: Page;
    leaveLink: Locator;
    configure: Locator;
    leaveTypes: Locator;
    leaveHeading: Locator;
    addButton: Locator;
    leaveName: Locator;
    saveButton: Locator;
    confirmDelete: Locator;

constructor(page: Page) {
this.page = page;
this.leaveLink = page.getByRole('link', { name: 'Leave', exact: true});
this.configure = page.getByText('Configure', {exact: true});
this.leaveTypes = page.getByRole('menuitem', {name: 'Leave Types'});
this.leaveHeading = page.getByRole('heading', {name: 'Leave Types', exact: true});
this.addButton = page.getByRole('button', {name: 'Add'});
this.leaveName = page.locator("//label[text()='Name']/../..//input");
this.saveButton = page.getByRole('button', {name: 'Save', exact: true});
this.confirmDelete = page.getByRole('button', { name: 'Yes, Delete'});
    }
// Navigate to Leave Types

    async navigateToLeaveTypes() {
    await this.leaveLink.click();
    await this.configure.click();
    await this.leaveTypes.click();
        
    }
    // Verify Leave Types page
    async verifyLeaveTypes() {
    await expect(this.leaveHeading).toBeVisible();
    }

    // Click Add

async clickAdd() {
await this.addButton.click();
await expect(this.leaveName).toBeVisible();
}

// Add Leave Type

async addLeaveType(name: string) {
await this.leaveName.fill(name);
await this.saveButton.click();
    }
// Identify Leave Type row
getLeaveRow(name: string) {
return this.page.getByRole('row').filter({has: this.page.getByRole('cell', {name: name, exact: true})});
    }

    // Verify Leave Type

async verifyLeaveType(name: string) {
const row = this.getLeaveRow(name);
await expect(row).toHaveCount(1);
await expect(row).toBeVisible();
    }

// Delete Leave Type
async deleteLeaveType(name: string) {
const row = this.getLeaveRow(name);
await expect(row).toHaveCount(1);
await row.locator('button').filter({has: this.page.locator('.bi-trash')}).click();
await this.confirmDelete.click();
    }
// Verify Leave Type deleted
async verifyLeaveDeleted(name: string) {
const row = this.getLeaveRow(name);
await expect(row).toHaveCount(0);
    }
}

export default Leave;