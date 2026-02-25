const {test,expect} = require('@playwright/test')

test("handle alerts", async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

   page.on('dialog',async (d) => {

    expect(d.type()).toContain("alert")
    expect(d.message()).toContain("I am a JS Alert")
    await d.accept()

   })

   // Any operation which cause alerts please do page.on before click operation 

    await page.locator("//button[text()='Click for JS Alert']").click()
})

test("handle Confirm",async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

   page.on("dialog",async (d) => {
       expect(d.type()).toContain("confirm")
       expect(d.message()).toContain("I am a JS Confirm")
       await d.accept()
   })

    await page.locator("//button[normalize-space()='Click for JS Confirm']").click()
})

test("Handle prompt",async ({page}) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    page.on("dialog",async (prompt) => {
        expect(prompt.type()).toContain("prompt")
        expect(prompt.message()).toContain("I am a JS prompt")

        await prompt.accept("Dhina")
    })


  


    await page.locator("//button[normalize-space()='Click for JS Prompt']").click()

    await page.waitForTimeout(5000)
})