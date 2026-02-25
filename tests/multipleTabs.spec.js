const {test,expect} = require('@playwright/test')

test.skip("FaceBook",async ({browser}) => {
    
    const context = await browser.newContext()

    const page = await context.newPage();

    await page.goto("https://freelance-learn-automation.vercel.app/login")
    //await page.locator("//div[@class='container-child']//a[4]//*[name()='svg']").click()

  const [newPage] =  await Promise.all([


                 context.waitForEvent("page"),
                 page.locator("//div[@class='container-child']//a[4]//*[name()='svg']").click()
    ])

    await newPage.waitForTimeout(3000)

    await newPage.locator("(//input[[@name='email']])[2]").fill("dhina8600@gmail.com")
})

test("LinkedIn",async ({browser}) => {
    const Context = await browser.newContext()
    const page =    await Context.newPage()

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newPage] = await Promise.all([

         Context.waitForEvent("page"),
         newPage.locator("//div[@class='container-child']//a[3]//*[name()='svg']//*[name()='path' and contains(@fill,'#0A66C2')]").click()
    ])
})

