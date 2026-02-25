const {test,expect} = require('@playwright/test')

test("Wait for the load state", async ({page}) => {
    
     await page.goto("https://freelance-learn-automation.vercel.app/signup")

})