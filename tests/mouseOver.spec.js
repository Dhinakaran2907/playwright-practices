const {test,expect} = require('@playwright/test')

test("Mouse Over ", async function({page}) {
    await page.goto("https://freelance-learn-automation.vercel.app/signup")

    await page.locator("//img[@alt='menu']").click()
    await page.locator("//div[normalize-space()='Practise']").hover()
})