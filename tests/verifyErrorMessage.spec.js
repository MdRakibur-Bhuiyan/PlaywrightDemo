const {test,expect} = require('@playwright/test')



test("Verify Error Message", async ({ page }) =>

{


   await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

   await page.getByPlaceholder("Username").type("Admin",{delay:200})
   await page.getByPlaceholder("Password").type("Admin123",{delay:200});
   
   

   await page.locator("//button[@type='submit']").click()

})