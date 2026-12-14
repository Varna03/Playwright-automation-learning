const { test, expect } = require('@playwright/test');

test('Wikipedia navigation test', async ({ page }) => {

    await page.goto('https://www.wikipedia.org');

    console.log(await page.title());

    console.log(page.url());

    await expect(page).toHaveTitle(/Wikipedia/);
    await expect(page).toHaveUR(/wikipedia.org/);

});