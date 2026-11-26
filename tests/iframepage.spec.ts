import{test, expect}from '@playwright/test';
test('iframe page', async({page})=>{
await page.goto('https://jqueryui.com/autocomplete/');
const frme=await page.frameLocator('.demo-frame');
await frme.locator('id=tags').fill('java');
await page.waitForTimeout(2000);
});
