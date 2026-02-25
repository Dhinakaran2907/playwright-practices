const {test,expect} = require('@playwright/test')
const testdata = JSON.parse(JSON.stringify(require('../testdata.json')))

test("signUp page", async ({page}) => {
    
   await page.goto(testdata.website)

   await page.locator("//a[normalize-space()='New user? Signup']").click()

   await page.locator("//input[@id='name']").fill(testdata.name)

   await page.locator("//input[@id='email']").fill(testdata.Email)

   await page.locator("//input[@id='password']").fill(testdata.password)

   await page.locator("//label[normalize-space()='Playwright']").click()
   await page.locator("//label[normalize-space()='test']").click()

   await page.locator("#gender1").click()

   await page.locator("//select[@id='state']").selectOption({value: testdata.state})

   await page.locator("//option[@value='Playing']").click();

   await page.waitForTimeout(5000)
})