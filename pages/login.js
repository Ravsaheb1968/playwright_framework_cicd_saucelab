import { Basepage } from "./base.js";
import { Timeouts } from "../constants/timeouts.js";
export class Loginpage extends Basepage {
    constructor(page) {
        super(page);
        this.usernamefield = this.page.locator("#user-name");
        this.passwordfield = this.page.locator("#password");
        this.logbtn = this.page.locator("#login-button");
    }

    async userlogin(username, password) {
        await this.navigateTo("/");
        await this.waitForTimeout(Timeouts.Short);
        await this.fill(this.usernamefield, username);
        await this.fill(this.passwordfield, password);
        await this.click(this.logbtn);

    }
}