const {test,expect} = require('@playwright/test')


test ("Verify Application Title", async function ({page}) {

    await page.goto("https://Meta.com")
    const url=await page.url()
    console.log("Title is " + url)
    
    const title=await page.title()
    console.log("Title is "+title)
   await expect(page).toHaveTitle("Meta - Shop AI glasses and VR headsets | Meta Store")

})