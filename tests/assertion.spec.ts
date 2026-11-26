import{test,expect}from'@playwright/test';
test('assertion',async({page})=>{
    await page.goto('https://practicetestautomation.com/practice-test-login/');
    const dd=await page.getByLabel('username');
    await expect(dd).toBeVisible();
    await expect.soft(dd).not.toBeEnabled();
    
    await page.getByLabel('username').fill('student');
    await page.getByLabel('password').fill('Password123');
    await page.getByRole('button',{name:'submit'}).click();
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');
    await expect(page).toHaveTitle('Logged In Successfully | Practice Test Automation');

    await page.waitForTimeout(4000);
} )