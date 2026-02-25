const {test,expect} = require('@playwright/test')

// test = is function helps us to write test cases.
// expect = it is helps us to write assertion.
// assertion = An assertion in Playwright is a statement that verifies 
//             whether the actual result of a test meets the expected conditions.


test.skip("My First Test",async function({page}){

     expect(12).toBe(12)

})

test.skip("My Second Test", async function({page}){
      
    expect(100).toBe(100)

})

test.skip("My third case", async function({page}) {
    expect(12).toBe(12)
})

test.skip("my fouth test", async function({page}) {
    expect("Dhinak").toContain("Dhina")
})

test.skip("my fifith test",async function({}){
    expect("Dhinakaran".includes("karan")).toBeTruthy()
})