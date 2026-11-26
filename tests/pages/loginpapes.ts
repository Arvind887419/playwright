import{Page,Locator}from '@playwright/test'
export class LoginPage{
    page:Page;
    usernameField:Locator;
    passwordField:Locator;
    submitButton:Locator;


    constructor(page:Page){
        this.page=page;
        this.usernameField=page.getByLabel('username');
        this.passwordField=page.getByLabel('password');
       this.submitButton=page.getByRole('button',{name:'Login'});
      //this.submitButton=page.locator('#login-button');

    }
    async openLoginPage(){
        await this.page.goto('https://www.saucedemo.com/');
    }
    async doLogin(){
        await this.usernameField.fill('standard_user');
        await this.passwordField.fill('secret_sauce');
       
        await this.submitButton.click();

    }
}
