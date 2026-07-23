import { Basepage } from "./base";

export class Addcartpage extends Basepage {

    constructor(page) {
        super(page);
        this.addCartPageLogo = this.page.getByText("Swag Labs");
        this.productfilter = this.page.locator(".product_sort_container");
        this.addCartProduct = this.page.locator(".inventory_item_name");
        this.addCartButton = this.page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.cartLink = this.page.locator(".shopping_cart_link");
    }

    async addCart() {
        // await this.page.goto("https://www.saucedemo.com/inventory.html");
        // await this.page.pause();
        await this.toBeVisible(this.addCartPageLogo);
        await this.selectOption(this.productfilter, "Price (low to high)");
        // await this.click(this.addCartButton);
        // await this.click(this.cartLink);
    }
    async addProducts(productList) {
        
        for (const product of productList) {

            await this.page.locator('.inventory_item')
                .filter({ hasText: product })
                .getByRole('button', { name: 'Add to cart' })
                .click();
        // await this.page.pause();

        }

    }
}