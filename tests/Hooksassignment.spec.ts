import {test, Expect, Page, expect, TestInfo} from "@playwright/test"

let page:Page
test.beforeAll('Hooks Before All', async({browser})=> {
    page = await browser.newPage();
    await page.goto('https://demowebshop.tricentis.com/')
    await page.waitForTimeout(3000)
    console.log('BeforeAll');   

})

test.beforeEach('before', async({},testInfo:TestInfo)=> {
    if(testInfo.title=="TC_08"&&"TC_09"&&"TC_10"){
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByRole('textbox', { name: 'Email:' }).fill('jatinhari@yahoo.com')
    await page.getByLabel('Password:').fill('123456');
    await page.locator('input.button-1.login-button').click();
    console.log('BeforeEach');

    }   


})

test.afterEach('after', async({},testInfo:TestInfo)=>{
    if(testInfo.title=="TC_08"&&"TC_09"&&"TC_10"){
      await page.getByRole('link', {name: 'Log out'}).click();
    console.log('AfterEach');  
    } 
    

})


test.afterAll('Afterall', async()=>{
    await page.close();
    console.log('AfterAll');
    
})

test('TC_01', async({})=> {
    await expect(page).toHaveURL("https://demowebshop.tricentis.com/");
    await expect(page).toHaveTitle(/Demo Web Shop/);  
    console.log('TC_01 is passed: Open the demo web page');
    
})

test('TC_02', async({})=> {
    expect(await page.getByRole('link', { name: 'Register' })).toBeVisible();
    console.log('TC_02 is passed: On home page Register link display');
    
})

test('TC_03', async({})=> {
    expect(await page.getByRole('link', { name: 'Log in' })).toBeVisible();
    console.log('TC_03 is passed: On home page Login link display');
    
})

test('TC_04', async({})=> {
    expect(await page.locator('span:has-text("Shopping cart")')).toBeVisible();
    console.log('TC_04 is passed: On home page Shopping cart link display');
    
})

test('TC_05', async({})=> {
    expect(await page.locator('span:has-text("Wishlist")')).toBeVisible();
    console.log('TC_05 is passed: On home page Whishlist link display');
    
})

test('TC_06', async({})=> {
    expect(await page.getByRole('link', { name: 'Log in' })).toBeEnabled();
    expect(await page.getByLabel('Email:')).toBeVisible();
    console.log('TC_06 is passed: On home page Login link display and clickable');
    
})

test('TC_07', async({})=> {
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.getByLabel('Email:').fill('j@t.com');
    await page.getByLabel('Password:').fill('1234');
    await page.locator('input.button-1.login-button').click();
    expect(await page.getByText('Login was unsuccessful. Please correct the errors and try again.',{ exact: true })).toBeVisible();
    expect(await page.getByText('The credentials provided are incorrect',{exact: true})).toBeVisible();
    console.log('TC_07 is passed: Enter Login credentials are invalid');
    
})

test('TC_08', async({})=> {
    expect(await page.getByRole('link', { name: 'Log out' })).toBeVisible();
    console.log('TC_08 is passed: Login is successful and Logout link display');
    
})

test('TC_09', async({})=> {

    await page.locator('#small-searchterms').fill('14.1 - INCH Laptop')
    await page.locator('input[type="submit"]').click
    await page.goto('https://demowebshop.tricentis.com/141-inch-laptop')
    expect(await page.getByRole('link', { name: '14.1-inch Laptop' })).toBeVisible();
    await page.waitForTimeout(3000);
    await page.locator('#add-to-cart-button-31').click();
    await page.locator('span').filter({ hasText: 'Shopping cart' }).click();
    expect(await page.locator(`//tr[td[contains(., 'Remove:')]]//input[@type='checkbox']`)).toHaveCount(1);
    console.log('TC_09 : Is passed');
    
})

test('TC_10', async({})=> {
 

    await page.locator('.search-box-text.ui-autocomplete-input').fill('14.1 - INCH Laptop')
    await page.locator('input.button-1.search-box-button').click
    await page.goto('https://demowebshop.tricentis.com/141-inch-laptop')
    await page.waitForTimeout(3000);
    await page.locator('#add-to-cart-button-31').first().click();
    await page.locator('span').filter({ hasText: 'Shopping cart' }).click();
    await page.waitForTimeout(3000);
    await page.locator(`//tr[td[contains(., 'Remove:')]]//input[@type='checkbox']`).click();
    await page.waitForTimeout(2000);
    await page.locator('input[name="updatecart"]').click();
    expect(await page.locator(`//tr[td[contains(., 'Remove:')]]//input[@type='checkbox']`)).toHaveCount(0);
    console.log('TC_10 : Is passed with shopping cart clear');
    

})