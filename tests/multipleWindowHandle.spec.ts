import{test,expect}from '@playwright/test'
test('multple window handle ',async({browser})=>{
    
    const conss=await browser.newContext();
    const page1=await conss.newPage();
    await page1.goto('https://www.saucedemo.com/');
    const page2=await conss.newPage();
    await page2.goto('https://www.google.com/');
    const page3=await conss.newPage();
    await page3.goto('https://www.amazon.in/');
    
;})