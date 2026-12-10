import { Page, Locator, expect } from '@playwright/test';
class LoginPage {
page: Page;
username: Locator;
password: Locator;
loginButton: Locator;
logo: Locator;
constructor(page: Page) 
{
this.page = page;
this.username = page.getByPlaceholder('Username');
this.password = page.getByPlaceholder('Password');
this.loginButton = page.getByRole('button', {name: 'Login'});
this.logo=page.locator("//img[@alt="client brand banner"]");
}

async loginmethod(url:string, username: string, password: string){
await this.page.goto(url)
await this.username.fill(username);
await this.password.fill(password);
await this.loginButton.click();
}
}
export default LoginPage