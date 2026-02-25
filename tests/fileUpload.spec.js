const {test,expect} = require('@playwright/test')
//const path = require('node:path')

test("file Upload",async function({page}){

    await page.goto("https://the-internet.herokuapp.com/upload")

    await page.locator("#file-upload").setInputFiles("C:\Users\Dhina\OneDrive\Desktop\JavaScript\playwrightA\files\image1.jpg");
})