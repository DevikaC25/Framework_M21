import { test, expect } from "@playwright/test";
import Loginpage from "../Pages/Loginpage";
import Dashboard from "../Pages/Dashboard";
import PIM from "../Pages/PIM";
import fs from "fs";

let login: Loginpage;
let dashboard: Dashboard;
let pim: PIM;
let data: any;

test.beforeAll(() => {
data = JSON.parse(fs.readFileSync('testdata/data.json', 'utf-8'));
console.log("Execution started");
});
test.beforeEach(async ({page}) => {
login = new Loginpage(page);
dashboard = new Dashboard(page);
pim = new PIM(page);
await page.goto('https://opensource-demo.orangehrmlive.com/');
await login.loginmethod(data.url,data.username, data.password);
await dashboard.verifyDashboard();
});

test('Add, Search, Verify and Delete Employee', async () => {

    let lastName = data.lastName + Date.now();
    await dashboard.clickPIM();
    await pim.verifyEmployeeList();
    await pim.clickAdd();
    await pim.addEmployee(data.firstName, lastName);
    await pim.verifyPersonalDetails();
    await dashboard.clickPIM();
    await pim.verifyEmployeeList();
    await pim.searchEmployee(lastName);
    await pim.verifyEmployee(data.firstName, lastName);
    await pim.clickEdit(data.firstName, lastName);
    await pim.verifyPersonalDetails();
    await pim.editEmployee(data.firstName,data.updatedFirstName);
    await dashboard.clickPIM();
    await pim.verifyEmployeeList();
    await pim.searchEmployee(lastName);
    await pim.verifyEmployee(data.updatedFirstName,lastName);
    await pim.deleteEmployee(data.updatedFirstName, lastName);
    await pim.verifyEmployeeDeleted(data.updatedFirstName, lastName);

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