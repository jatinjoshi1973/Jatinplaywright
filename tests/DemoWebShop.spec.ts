import { expect, test } from '@playwright/test';

const homeUrl = 'https://demowebshop.tricentis.com/';
const productUrl = 'https://demowebshop.tricentis.com/141-inch-laptop';
const productName = '14.1-inch Laptop';

test.describe('Demo Web Shop', () => {
  test('opens the home page and displays the header links', async ({ page }) => {
    await page.goto(homeUrl);

    await expect(page).toHaveTitle(/Demo Web Shop/);
    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    await expect(page.locator('span:has-text("Shopping cart")')).toBeVisible();
    await expect(page.locator('span:has-text("Wishlist")')).toBeVisible();
  });

  test('searches for a product', async ({ page }) => {
    await page.goto(homeUrl);
    await page.locator('#small-searchterms').fill(productName);
    await page.getByRole('button', { name: 'Search' }).click();

    await expect(page).toHaveURL(/\/search/);
    await expect(page.getByRole('heading', { name: 'Search' })).toBeVisible();
    await expect(page.getByText(productName).first()).toBeVisible();
    await page.waitForTimeout(3000);
  });

  test('opens the login page', async ({ page }) => {
    await page.goto(homeUrl);
    await page.getByRole('link', { name: 'Log in' }).click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByLabel('Email:')).toBeVisible();
    await expect(page.getByLabel('Password:')).toBeVisible();
    await page.waitForTimeout(3000);
  });

  test('logs in with valid credentials', async ({ page }) => {
    await page.goto(homeUrl);
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByLabel('Email:').fill('jatinhari@yahoo.com');
    await page.getByLabel('Password:').fill('123456');
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'jatinhari@yahoo.com' })).toBeVisible();
    await page.waitForTimeout(3000)
  });

  test('rejects invalid login credentials', async ({ page }) => {
    await page.goto(homeUrl);
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByLabel('Email:').fill('invalid@example.com');
    await page.getByLabel('Password:').fill('1245');
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(
      page.getByText('Login was unsuccessful. Please correct the errors and try again.',{ exact: true }),
    ).toBeVisible();
    await expect(page.getByText('The credentials provided are incorrect',{exact: true})).toBeVisible();
    await page.waitForTimeout(3000)
  });

  test('adds a laptop to the shopping cart', async ({ page }) => {
    await page.goto(productUrl);

    await expect(page.getByRole('heading', { name: productName })).toBeVisible();
    await page.locator('#add-to-cart-button-31').click();
    await page.locator('span:has-text("Shopping cart")').first().click();

    await expect(page.locator('tr').filter({ hasText: productName })).toBeVisible();
    await page.waitForTimeout(3000)
  });

  test('removes a laptop from the shopping cart', async ({ page }) => {
    await page.goto(productUrl);
    await page.locator('#add-to-cart-button-31').click();
    await page.locator('span:has-text("Shopping cart")').first().click();

    const productRow = page.locator('tr').filter({ hasText: productName });
    await expect(productRow).toBeVisible();
    await productRow.locator('input[name="removefromcart"]').check();
    await page.getByRole('button', { name: 'Update shopping cart' }).click();

    await expect(page.locator('tr').filter({ hasText: productName })).toHaveCount(0);
    await page.waitForTimeout(3000)
  });
});
