const { test, expect } = require('@playwright/test');

test('Working with multiple tabs', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://freelance-learn-automation.vercel.app/login');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator("//a[contains(@href,'facebook')]").first().click(),
  ]);

  await newPage.waitForLoadState();
  console.log(await newPage.title());

  await context.close();
});