
import{test, expect}from'@playwright/test';
test('check locator',async({page})=>{
  await page.goto('https://www.saucedemo.com/');
  await page.waitForTimeout(2000);
  await page.getByPlaceholder('Username').fill('standard_user');

  await page.getByPlaceholder('Password').fill('secret_sauce');
 // await page.getByRole('button',{name:'login'}).click();
  
 const ele = page.locator("#login-button");

// Take screenshot of Login button
await ele.screenshot({ path: 'loginbutton.png' });

// Now click Login
await ele.click();

  
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await page.waitForTimeout(2000);
  await page.getByRole('button', {
    name: 'Add to cart',
    exact: true
}).first().click();
  await page.locator("//a[@class='shopping_cart_link']").click();
  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  await page.getByPlaceholder('First Name').fill('John');
  await page.getByPlaceholder('Last Name').fill('Doe');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.locator("//input[@class='submit-button btn btn_primary cart_button btn_action']").click();
  await page.getByRole('button', { name: 'Finish' }).click();
  await page.getByRole('button',{name:'Back Home'}).click();
  await page.screenshot({path:'screenshot.png'});
  await page.screenshot({path:'fullpage.png',fullPage:true});
  
});
