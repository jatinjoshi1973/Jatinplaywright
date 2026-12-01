import { Page, Locator } from "@playwright/test";

export class productpage {
      readonly page: Page;
      readonly Search_store: Locator;
      readonly Search: Locator;
      readonly Add_to_cart: Locator;
      readonly Shopping_cart: Locator;
      readonly removefromcart: Locator;
      readonly Update_shopping_cart: Locator;

      constructor(page: Page) {
        this.page=page;
        this.Search_store= page.locator('#small-searchterms');
        this.Search= page.locator('input[type="submit"]');
        this.Add_to_cart= page.getByRole('button', { name: 'Add to cart' });
        this.Shopping_cart= page.getByRole('link', { name: /Shopping cart/ }).first();
        this.removefromcart= page.locator('input[name="removefromcart"]');
        this.Update_shopping_cart= page.locator('[name="updatecart"]');
      }

      async searchProduct(searchTerm: string): Promise<void> {
        await this.Search_store.fill(searchTerm);
        await this.Search.click();
      }

      async addToCart(): Promise<void> {
        await this.Add_to_cart.click();
      }

      async openShoppingCart(): Promise<void> {
        await this.Shopping_cart.click();
      }

      async removeFromCart(): Promise<void> {
        await this.removefromcart.check();
        await this.Update_shopping_cart.click();
      }
}