const {test,expect} = require('@playwright/test');

test("Verify Application",async function({page}){
    await page.goto("http://Google.com")
    const URL =  page.url()
    console.log("title is"+ URL);
    
    const title = await page.title()
    console.log("this is title"+ title)

    await expect(page).toHaveTitle("Google")
})