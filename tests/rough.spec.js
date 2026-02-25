const {test,expect} = require('@playwright/test')

test.skip("login page",async function({page}){
  await page.goto("https://freelance-learn-automation.vercel.app/signup")

  await page.locator("//select[@id='state']").selectOption("Maharashtra")

  await page.waitForTimeout(4000)
})

test("mouse over",async ({page}) => {
  await page.goto("https://freelance-learn-automation.vercel.app/signup")

  await page.locator("//img[@alt='menu']").click()
  await page.locator("//div[normalize-space()='Practise']").hover()

  await page.waitForTimeout(4000)

  await page.locator("//div[normalize-space()='Practise']").click()
 
await expect(page).toHaveURL("https://freelance-learn-automation.vercel.app/practise")

  await page.waitForTimeout(4000)
})

