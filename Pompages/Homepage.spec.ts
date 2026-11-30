import {Page, Locator} from "@playwright/test"

export class Homepage {
       readonly page:Page;
       readonly Register:Locator;
       readonly Log_in:Locator;
       readonly Shopping_cart:Locator;
       readonly Wishlist:Locator;
       readonly Facebook:Locator;
       readonly Twitter:Locator;
       //readonly YouTube:Locator;
       readonly Google:Locator;

       constructor(page:Page){
        this.page=page;
        this.Register= page.getByRole('link', { name: 'Register' });
        this.Log_in= page.getByRole('link', { name: 'Log in' });
        this.Shopping_cart= page.locator('span:has-text("Shopping cart")');
        this.Wishlist= page.locator('span:has-text("Wishlist")');
        this.Facebook= page.getByRole('link', { name: 'Facebook' });
        this.Twitter= page.getByRole('link', { name: 'Twitter' });
        //this.YouTube= page.getByRole('link', { name: 'YouTube' });
        this.Google=  page.getByRole('link', { name: 'Google+' })


       }
       async Homepageurl(){
        await this.Register.click();
        await this.Log_in.click();
        await this.Shopping_cart.click();
        await this.Wishlist.click();
        await this.Facebook.click();
        await this.Twitter.click();
        //await this.YouTube.click();
        await this.Google.click();
       }
}