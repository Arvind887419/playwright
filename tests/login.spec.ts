import{test,expect}from '@playwright/test';
import logindata from './testdata/logindata.json'
test('login page',async({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    await page.getByLabel('username').fill(logindata.username);
    await page.getByLabel('password').fill(logindata.password);
    await page.getByRole('button',{name:'submit'}).click();
})