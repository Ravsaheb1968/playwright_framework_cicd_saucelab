import { Basepage } from './base.js';

export class cartcheckout extends Basepage {
    constructor(page) {
        super(page);
        this.cartLink = this.page.locator(".shopping_cart_link");
        this.cartProductVerify = this.page.locator(".inventory_item_name");
        this.checkoutbtn = this.page.getByRole("button", { name: "checkout" });
        this.firstname = this.page.getByPlaceholder("First Name");
        this.lastname = this.page.getByPlaceholder("Last Name");
        this.postcode = this.page.getByPlaceholder("Zip/Postal Code");
        this.continuebtn = this.page.getByRole("button", { name: "continue" });
    }

    async cartcheckout(productlist) {
        await this.click(this.cartLink);
        await this.screenshot("cartlinkNavigate");

        for (const product of productlist) {
            console.log(await this.cartProductVerify.filter({ hasText: product }).textContent());

            await this.toBeVisible(this.cartProductVerify.filter({ hasText: product }));
        }
        await this.click(this.checkoutbtn);
        await this.toBeVisible(this.firstname);
        await this.fill(this.firstname, "om");
        await this.fill(this.lastname, "korde");
        await this.fill(this.postcode, "411045");
        await this.click(this.continuebtn);


    }
}