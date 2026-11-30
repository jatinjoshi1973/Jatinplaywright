import { Page, Locator } from "@playwright/test";

export class Loginpage {
    readonly page:Page;
    readonly login_link:Locator;
    readonly usernameTextfield:Locator;
    readonly passwordTextfield:Locator;
    readonly loginbutton:Locator;
    readonly logoutbutton:Locator;

constructor(page:Page){
    this.page=page;
    this.login_link= page.getByRole('link', { name: 'Log in' });
    this.usernameTextfield= page.getByRole('textbox', { name: 'Email:' });
    this.passwordTextfield= page.getByLabel('Password:');
    this.loginbutton=  page.locator('input.button-1.login-button');
    this.logoutbutton= page.getByRole('link', { name: 'Log out' });

}
async performlogin(username:string, password:string){
    await this.login_link.click();
    await this.usernameTextfield.fill(username);
    await this.passwordTextfield.fill(password);
    await this.loginbutton.click();
}

}