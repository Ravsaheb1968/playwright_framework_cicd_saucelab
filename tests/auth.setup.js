import {test as setup} from "@playwright/test";
import { Loginpage } from "../pages/login";

setup("Storage State", async({page})=>{
    const loginpage = new Loginpage(page);
    await loginpage.userlogin(process.env.USERNAME_APP, process.env.PASSWORD_APP);
    await page.context().storageState({
        path:"playwright/.auth/user.json"
    })
})