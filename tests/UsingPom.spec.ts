import { test, expect } from '@playwright/test';
import { Loginpage } from '../Pompages/LoginPom.spec';
import { Homepage } from '../Pompages/Homepage.spec';
import { productpage } from '../Pompages/Productpage.spec';

test('Loginpage', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    const log = new Loginpage(page);
    await log.performlogin('jatinhari@yahoo.com','123456');
    await expect(log.logoutbutton).toBeVisible();
});

test.only('Homepage', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/');
    const Home = new Homepage(page);
    await Home.Homepageurl();
    await page.waitForTimeout(5000);
    await expect(Home.Register).toBeVisible();
    await expect(Home.Log_in).toBeVisible();
    await expect(Home.Shopping_cart).toBeVisible();
    await expect(Home.Wishlist).toBeVisible();
    await expect(Home.Facebook).toBeVisible();
    await expect(Home.Twitter).toBeVisible();
    await expect(Home.Google).toBeVisible();
});

test('product page adds and removes a product from the cart', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/');
    const prod = new productpage(page);
    const productName = '14.1-inch Laptop';

    await prod.searchProduct(productName);
    await expect(page.getByText(productName).first()).toBeVisible();
    await prod.addToCart();
    await page.waitForTimeout(3000);
    await prod.openShoppingCart();
    await page.waitForTimeout(3000);

    const productRow = page.locator('tr').filter({ hasText: productName });
    await expect(productRow).toBeVisible();
    await prod.removeFromCart();
    await expect(productRow).toHaveCount(0);
    await page.waitForTimeout(3000);
});