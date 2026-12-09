import { test, expect } from '@playwright/test';
import Loginpage from '../Pages/Loginpage';
import Dashboard from '../Pages/Dashboard';
import Leave from '../Pages/Leave';
import fs from 'fs';

let login: Loginpage;
let dashboard: Dashboard;
let leave: Leave;
let data: any;

test.beforeAll(() => {
data = JSON.parse(
fs.readFileSync('testdata/data.json', 'utf-8'));
console.log("Execution started");
});

test.beforeEach(async ({page}) => {
login = new Loginpage(page);
dashboard = new Dashboard(page);
leave = new Leave(page);
await page.goto(data.url);
await login.loginmethod(data.url,data.username, data.password);
await dashboard.verifyDashboard();
});

test('Add, verify and delete a Leave Type', async () => {
let leaveName = String(data.leaveName) + Date.now();
await leave.navigateToLeaveTypes();
await leave.verifyLeaveTypes();
await leave.clickAdd();
await leave.addLeaveType(leaveName);
await leave.verifyLeaveTypes();
await leave.verifyLeaveType(leaveName);
await leave.deleteLeaveType(leaveName);
await leave.verifyLeaveDeleted(leaveName);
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