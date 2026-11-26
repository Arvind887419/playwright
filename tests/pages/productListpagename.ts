import{Page,Locator} from '@playwright/test'
export class ProductListPage{

    page:Page;
    addToCartButton:Locator;
    addTobedge:Locator;
    addToCartIcon:Locator;
    checkoutButton:Locator
    

    constructor(page:Page){
        this.page=page;
        this.addToCartButton=page.locator('#add-to-cart-sauce-labs-backpack');
        this.addTobedge=page.locator('.shopping_cart_badge');
        this.addToCartIcon=page.locator('.shopping_cart_link');
        this.checkoutButton=page.locator('#checkout');
        

}
   async clickAddToCartButton(){
    await this.addToCartButton.click();
}
// async clickAddToCartBadge(){
//     await this.addTobedge.click();
//   }
  async clickAddToCartIcon(){
    await this.addToCartIcon.click();
  }
  async clickCheckoutButton(){
    await this.checkoutButton.click();
}}