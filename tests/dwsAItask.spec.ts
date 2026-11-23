import { expect, Page, test } from '@playwright/test';

const homeUrl = 'https://demowebshop.tricentis.com/';
const productUrl = 'https://demowebshop.tricentis.com/141-inch-laptop';
const productName = '14.1-inch Laptop';

function getCredentials(): { email: "jatinhari@yahoo.com"; password: "123456" } {
  const { DWS_EMAIL, DWS_PASSWORD } = process.env;

  if (!DWS_EMAIL || !DWS_PASSWORD) {
    throw new Error('Set DWS_EMAIL and DWS_PASSWORD to run tests that require a valid account.');
  }

  return { email: DWS_EMAIL, password: DWS_PASSWORD };
}

async function login(page: Page): Promise<void> {
  const { email, password } = getCredentials();

  await page.getByRole('link', { name: 'Log in' }).click();
  await page.getByLabel('Email:').fill(email);
  await page.getByLabel('Password:').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
}

async function logout(page: Page): Promise<void> {
  await page.getByRole('link', { name: 'Log out' }).click();
  await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
}

test.describe('TC_01 Demo Web Shop', () => {
  test('loads the home page', async ({ page }) => {
    await page.goto(homeUrl);

    await expect(page).toHaveURL(homeUrl);
    await expect(page).toHaveTitle(/Demo Web Shop/);
  });

  test('TC_02 shows the Register link in the header', async ({ page }) => {
    await page.goto(homeUrl);

    await expect(page.getByRole('link', { name: 'Register' })).toBeVisible();
  });

  test('TC_03 shows the Login link in the header', async ({ page }) => {
    await page.goto(homeUrl);

    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
  });

  test('TC_04 shows the Shopping cart link in the header', async ({ page }) => {
    await page.goto(homeUrl);

    await expect(page.getByRole('link', { name: /Shopping cart/ })).toBeVisible();
  });

  test('TC_05 shows the Wishlist link in the header', async ({ page }) => {
    await page.goto(homeUrl);

    await expect(page.getByRole('link', { name: /Wishlist/ })).toBeVisible();
  });

  test('TC_06 allows the Login link to be opened', async ({ page }) => {
    await page.goto(homeUrl);
    const loginLink = page.getByRole('link', { name: 'Log in' });
    await expect(loginLink).toBeEnabled();
    await loginLink.click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByLabel('Email:')).toBeVisible();
  });

  test('TC_07 rejects invalid login credentials', async ({ page }) => {
    await page.goto(homeUrl);
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByLabel('Email:').fill('j@s.com');
    await page.getByLabel('Password:').fill('12345');
    await page.getByRole('button', { name: 'Log in' }).click();

    await expect(
      page.getByText('Login was unsuccessful. Please correct the errors and try again.'),
    ).toBeVisible();
    await expect(page.getByText('The credentials provided are incorrect')).toBeVisible();
  });

  test('TC_08 logs in with valid credentials', async ({ page }) => {
    await page.goto(homeUrl);

    await login(page);
  });

});

test.describe('TC_09 Shopping cart', () => {
  test.describe.configure({ mode: 'serial' });

  test('adds the laptop to the shopping cart', async ({ page }) => {
    await page.goto(homeUrl);
    await login(page);

    await page.goto(productUrl);
    await expect(page.getByRole('heading', { name: productName })).toBeVisible();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('link', { name: /Shopping cart/ }).first().click();
    await expect(page.locator('tr').filter({ hasText: productName })).toBeVisible();

    await logout(page);
  });

  test('TC_10 removes the laptop from the shopping cart', async ({ page }) => {
    await page.goto(homeUrl);
    await login(page);

    await page.goto(productUrl);
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('link', { name: /Shopping cart/ }).first().click();

    const productRow = page.locator('tr').filter({ hasText: productName });
    await expect(productRow).toBeVisible();
    await productRow.locator('input[name="removefromcart"]').check();
    await page.getByRole('button', { name: 'Update shopping cart' }).click();
    await expect(page.locator('tr').filter({ hasText: productName })).toHaveCount(0);

    await logout(page);
  });
});
