import{test, expect}from 'playwright/test';
test('multple window handle',async({page, context})=>{
      await page.goto('https://the-internet.herokuapp.com/windows');
    const newtabpromise=context.waitForEvent('page');
    await page.getByText('Click Here').click();
    const newtab=newtabpromise;
    console.log((await newtab).title());
    await page.bringToFront();
    console.log(await page.title());
    await page.waitForTimeout(2000)
})