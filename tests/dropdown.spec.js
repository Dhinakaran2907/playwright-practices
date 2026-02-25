const {test,expect} = require('@playwright/test')

test("dropDown function",async function ({page}) {
    await page.goto("https://freelance-learn-automation.vercel.app/signup")
     /* 
     label
     value
     index     
     */
    await page.locator("#state").selectOption({label:"Puducherry"})
    await page.waitForTimeout(2000)
    await page.locator("#state").selectOption({value:"Himachal Pradesh"})
    await page.locator("#state").selectOption({index:5})
    await page.waitForTimeout(3000)
})