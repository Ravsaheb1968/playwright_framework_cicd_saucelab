import { test } from "../fixtures/fixtures.js";
import { expect } from "@playwright/test";
import { getData } from "../utilities/getexceldata.js";
import fs from 'fs';
import { Loginpage } from "../pages/login.js";

test.describe("User Authentication", () => {

    test("Login user", async ({ loginpage }) => {
        await loginpage.navigateTo(process.env.BASEURL);
        await loginpage.userlogin(process.env.USERNAME_APP, process.env.PASSWORD_APP);
        // it bydefault take the machine username om.korde take care of it while using the process.env.USERNAME
        console.log(process.env.USERNAME);
        console.log(process.env.ENV);
    })
})
