const {test,expect} = require('@playwright/test')
const testData =  JSON.parse(JSON.stringify(require('../loginData.json')))   // JSON.stringify(require('../loginData.json'))     


test.describe("Data driven test ",  () => {
    for(const data of testData){

         test.describe(`login id is ${data.id}`, () => {

              test("valid login",async function({page}){

            await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
            await page.locator("//input[@placeholder='Username']").type(data.username);
            await page.locator("//input[@placeholder='Password']").type(data.password);

            await page.locator("//button[normalize-space()='Login']").click() 

            

            if (await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")) {
                console.log("test passed");
                
            } else {
                console.log("Invalid credentials");
                
            }
    
    
               })
          

         })

    }
})




