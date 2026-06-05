import { test as base } from "@playwright/test";
import { Loginpage } from "../pages/login.js";
import { Addcartpage } from "../pages/addcart.js";
import { cartcheckout } from "../pages/cartcheckout.js";
import { BillSummary } from "../pages/billsumary.js";
import { Logout } from "../pages/logout.js";

export const test = base.extend({

    loginpage: async ({ page }, use) => {
        const loginpg = new Loginpage(page);
        await use(loginpg);
    },
    addtocart: async ({ page }, use) => {
        const addCart = new Addcartpage(page);
        await use(addCart);
    },
    cartcheckout: async ({ page }, use) => {
        const cartcheckpg = new cartcheckout(page);
        await use(cartcheckpg);
    },
    billsummary: async ({ page }, use) => {
        const billpg = new BillSummary(page);
        await use(billpg);
    },
    logout: async ({ page }, use) => {
        const logoutpg = new Logout(page);
        await use(logoutpg);
    }

})