import { Page, Locator, expect } from '@playwright/test';

class PIM {

    page: Page;
    employeeList: Locator;
    addButton: Locator;
    firstName: Locator;
    lastName: Locator;
    saveButton: Locator;
    personalDetails: Locator;
    employeeName: Locator;
    searchButton: Locator;
    confirmDelete: Locator;

    constructor(page: Page) {
    this.page = page;
    this.employeeList = page.getByRole('link', {name: 'Employee List'});
    this.addButton = page.getByRole('button', {name: 'Add'});
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.saveButton = page.getByRole('button', {name: 'Save',exact: true});
    this.personalDetails = page.getByRole('heading', {name: 'Personal Details'});
    this.employeeName = page.locator("//label[text()='Employee Name']/../..//input");
    this.searchButton = page.getByRole('button', {name: 'Search',exact: true});
    this.confirmDelete = page.getByRole('button', {name: 'Yes, Delete'});
    }

    async verifyEmployeeList() {
    await expect(this.employeeList).toBeVisible();
    await expect(this.page).toHaveURL(/viewEmployeeList/);
    }

async clickAdd() {
await this.addButton.click();
await expect(this.firstName).toBeVisible();

}
    async addEmployee(firstName: string, lastName: string) {
     await this.firstName.fill(firstName);
     await this.lastName.fill(lastName);
     await this.saveButton.click();
    }

    async verifyPersonalDetails() {
    await expect(this.personalDetails).toBeVisible();
    }

    async searchEmployee(lastName: string) {
    await this.employeeName.fill(lastName);
    await this.searchButton.click();
    }

    getEmployeeRow(firstName: string, lastName: string) {
     return this.page.locator('.oxd-table-card')
            .filter({ hasText: firstName })
            .filter({ hasText: lastName });
    }

async verifyEmployee(firstName: string, lastName: string) {
const row = this.getEmployeeRow(firstName, lastName);
await expect(row).toHaveCount(1);
await expect(row).toBeVisible();
}
async clickEdit(firstName: string, lastName: string) {
const row = this.getEmployeeRow(firstName, lastName);
await expect(row).toHaveCount(1);
await row.locator('button').filter({has: this.page.locator('.bi-pencil-fill')}).click();
}

async editEmployee(oldName: string, newName: string) {
await expect(this.firstName).toHaveValue(oldName);
await this.firstName.fill(newName);
await this.personalDetails.locator('..').getByRole('button', {name: 'Save', exact: true}).click();
await expect(this.page.getByText('Successfully Updated', {exact: true})).toBeVisible();
    }

async deleteEmployee(firstName: string, lastName: string) {
const row = this.getEmployeeRow(firstName, lastName);
await expect(row).toHaveCount(1);
await row.locator('button').filter({has: this.page.locator('.bi-trash')}).click();
await this.confirmDelete.click();
    }

async verifyEmployeeDeleted(firstName: string,lastName: string)
    {
const row = this.getEmployeeRow(firstName, lastName);
await expect(row).toHaveCount(0);
    }
}
export default PIM