// import{test,expect} from'@playwright/test'
// import{LoginPage} from '../pages/loginpapes'
// import { ProductListPage } from '../pages/productListpagename'
import { test, expect } from './fixture/pageObjectFixture';
test('Validation',async({page,loginPage,productListPage})=>{
   // const loginPage1=new LoginPage(page);
    await loginPage.openLoginPage();
    await loginPage.doLogin();
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
     await page.waitForTimeout(2000);
})

test('Validation pro',async({page,loginPage,productListPage})=>{
    //const loginPage1=new LoginPage(page);
    await loginPage.openLoginPage();
    await loginPage.doLogin();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
   // const log1=new ProductListPage(page);
    await productListPage.clickAddToCartButton();
   
   expect(await productListPage.addTobedge).toHaveText('1');
   await productListPage.clickAddToCartIcon();
  
    await productListPage.clickCheckoutButton();
     await page.waitForTimeout(5000);
})
