import{Page,Locator}from '@playwright/test'
import { TESTDATA } from './data/testdata';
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
        await this.page.goto('/');
    }
    async doLogin(){
        await this.usernameField.fill(TESTDATA.user.username);
        await this.passwordField.fill(TESTDATA.user.password);
       
        await this.submitButton.click();

    }
}
