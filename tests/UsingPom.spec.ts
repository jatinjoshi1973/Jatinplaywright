import {test, expect, Locator} from '@playwright/test'
import { Loginpage } from '../Pompages/LoginPom.spec'
import { Homepage } from '../Pompages/Homepage.spec';

test('Loginpage', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
    const log = new Loginpage(page);
    await log.performlogin('jatinhari@yahoo.com','123456');
    //await page.waitForTimeout(5000);
    expect(log.logoutbutton).toBeVisible({timeout:5000});
})

test.only('Homepage', async ({page}) => {
    await page.goto('https://demowebshop.tricentis.com/');
    const Home = new Homepage(page);
    await Home.Homepageurl();
    await page.waitForTimeout(3000);
    expect(Home.Register).toBeVisible();
    expect(Home.Log_in).toBeVisible();
    expect(Home.Shopping_cart).toBeVisible();
    expect(Home.Wishlist).toBeVisible();
    expect(Home.Facebook).toBeVisible();
    expect(Home.Twitter).toBeVisible();
    //expect(Home.YouTube).toBeVisible();
    expect(Home.Google).toBeVisible();
})