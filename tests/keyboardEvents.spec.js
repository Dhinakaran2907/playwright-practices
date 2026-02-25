const {test,expect} = require('@playwright/test')

test.skip("Keyboard Events", async function({page}) {

    await page.goto("https://www.google.com/")

    await page.locator("//textarea[@id='APjFqb']").type("tomcruise")

    await page.keyboard.press("Control+A")
    await page.keyboard.press("Control+C")
    await page.keyboard.press("Backspace")
    await page.keyboard.press("Control+V")
    //await page.keyboard.press("Enter")
})

// handle AutoSuggestions

test("AutoSuggestions",async ({page}) => {
    await page.goto("https://www.google.com/")

    await page.locator("//textarea[@id='APjFqb']").type("tomcruise")

    //await page.waitForSelector("//li[@role='presentation']")

    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.waitForTimeout(3000)
    await page.keyboard.press("ArrowDown")

await page.waitForTimeout(3000)

    await page.keyboard.press("Enter")
})