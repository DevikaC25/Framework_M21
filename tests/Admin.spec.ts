import { test, expect } from '@playwright/test';
import Loginpage from '../Pages/Loginpage';
import Dashboard from '../Pages/Dashboard';
import Admin from '../Pages/Admin';
import fs from 'fs';

let login: Loginpage;
let dashboard: Dashboard;
let admin: Admin;
let data: any;

test.beforeAll(() => {
data = JSON.parse(fs.readFileSync('testdata/data.json', 'utf-8'));
console.log("Execution started");
});

test.beforeEach(async ({page}) => {

login = new Loginpage(page);
dashboard = new Dashboard(page);
admin = new Admin(page);
 await page.goto(data.url);
 await login.loginmethod(data.url,data.username, data.password);
 await dashboard.verifyDashboard();
});

test('Add, verify and delete a Job Title', async () => {
let jobName = data.jobName + Date.now();
await admin.navigateToJobTitles();
await admin.verifyJobTitles();
await admin.clickAdd();
await admin.addJobTitle(jobName);
await admin.verifyJobTitles();
await admin.verifyJobTitle(jobName);
await admin.deleteJobTitle(jobName);
await admin.verifyJobDeleted(jobName);
});

test.afterEach(async () => {
if (await dashboard.userDropdown.isVisible()) {
await dashboard.logout();
await expect(login.loginButton).toBeVisible();
}
});

test.afterAll(() => {
console.log("Execution completed");
});