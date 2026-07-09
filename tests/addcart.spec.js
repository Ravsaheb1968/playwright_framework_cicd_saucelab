import { test } from "../fixtures/fixtures.js";
import { expect } from "@playwright/test";
import { Timeouts } from "../constants/timeouts.js";
import { Messages } from "../constants/messages.js";
test.describe("Add to cart", () => {
   test("add to cart", async ({ loginpage, addtocart, cartcheckout, billsummary, logout }) => {
      const productList = ["Sauce Labs Backpack", "Test.allTheThings() T-Shirt (Red)"]

      //Here check purpose to value comes or not from the messages 
      console.log(Messages.loginMessage);
      await loginpage.navigateTo("/inventory.html");
      await loginpage.screenshot("Homepage");
      // await loginpage.userlogin(process.env.USERNAME_APP, process.env.PASSWORD_APP);
      await loginpage.screenshot("Login Successfully");
      await addtocart.addCart();
      await addtocart.addProducts(productList);
      await addtocart.screenshot("add cart successfully");

      await cartcheckout.cartcheckout(productList);
      await cartcheckout.screenshot("CartProductList");
      await billsummary.cartBillSummary();
      await cartcheckout.screenshot("BillSummary");

      await logout.userLogout();
      await logout.screenshot("logoutapplication");
   });
   test("");
})