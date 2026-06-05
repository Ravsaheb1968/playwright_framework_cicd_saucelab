# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addcart.spec.js >> add to cart
- Location: tests\addcart.spec.js:6:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Swag Labs')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Swag Labs')

```

# Test source

```ts
  1  | import { expect } from "@playwright/test";
  2  | 
  3  | export class Basepage {
  4  | 
  5  |     constructor(page) {
  6  |         this.page = page;
  7  |     }
  8  | 
  9  |     async navigateTo(){
  10 |         await this.page.goto("/");
  11 |     }
  12 | 
  13 |     async waitForTimeout(time){
  14 |         await this.page.waitForTimeout(time);
  15 |     }
  16 |     async click(selector){
  17 |         await selector.click();
  18 |     }
  19 |     async fill(selector, value){
  20 |         await selector.fill(value);
  21 |     }
  22 | 
  23 |     async toBeVisible(selector){
> 24 |         await expect(selector).toBeVisible();
     |                                ^ Error: expect(locator).toBeVisible() failed
  25 |     }
  26 |     async selectOption(selector,value){
  27 |         await selector.selectOption(value);
  28 |     }
  29 |     async screenshot(name){
  30 |         await this.page.screenshot({path:`./screenshots/${Date.now()}${name}.png`},);                              
  31 |     }
  32 | 
  33 | }
```