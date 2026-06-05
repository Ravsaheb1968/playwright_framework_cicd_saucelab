# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addcart.spec.js >> add to cart
- Location: tests\addcart.spec.js:6:5

# Error details

```
TypeError: loginpage.navigateTO is not a function
```

# Test source

```ts
  1  | import {test} from "../fixtures/fixtures.js";
  2  | import { expect } from "@playwright/test";
  3  | import { Timeouts } from "../constants/timeouts.js";
  4  | import {Messages} from "../constants/messages.js";
  5  | 
  6  | test("add to cart", async({loginpage, addtocart,cartcheckout,billsummary,logout})=>{
  7  |    const productList = ["Sauce Labs Backpack", "Test.allTheThings() T-Shirt (Red)"]
  8  | 
  9  |    //Here check purpose to value comes or not from the messages 
  10 |    console.log(Messages.loginMessage);
> 11 |    await loginpage.navigateTO("/inventory.html");
     |                    ^ TypeError: loginpage.navigateTO is not a function
  12 |    // await loginpage.navigateTo();
  13 |    await loginpage.screenshot("Homepage");
  14 |    // await loginpage.userlogin(process.env.USERNAME_APP, process.env.PASSWORD_APP);
  15 |    await loginpage.screenshot("Login Successfully");
  16 |    await addtocart.addCart();
  17 |    await addtocart.addProducts(productList);
  18 |    await addtocart.screenshot("add cart successfully");
  19 | 
  20 |    await cartcheckout.cartcheckout(productList);
  21 |    await cartcheckout.screenshot("CartProductList");
  22 |    await billsummary.cartBillSummary();
  23 |    await cartcheckout.screenshot("BillSummary");
  24 | 
  25 |    await logout.userLogout();
  26 |    await logout.screenshot("logoutapplication");
  27 | })
```