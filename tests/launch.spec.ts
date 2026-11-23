import { test, expect } from '@playwright/test';

test.use({ channel: 'chrome' });

test('search for computers and display the results', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await page.locator('#small-searchterms').fill('computer');
  await page.getByRole('button', { name: 'Search' }).click();

  const resultTitles = page.locator('.product-item .product-title a');
  await expect(resultTitles.first()).toBeVisible();
  console.log('Search results:', await resultTitles.allTextContents());
});
