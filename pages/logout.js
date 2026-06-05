import { Basepage } from "./base.js";

export class Logout extends Basepage {
    constructor(page) {
        super(page);
        this.menu = this.page.getByRole("button", { name: "Open Menu" });
        this.logoutbtn = this.page.locator("#logout_sidebar_link");
    }

    async userLogout() {
        await this.click(this.menu);
        await this.click(this.logoutbtn);
    }
}