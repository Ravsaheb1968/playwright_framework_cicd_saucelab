# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: addcart.spec.js >> add to cart
- Location: tests\addcart.spec.js:6:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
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
> 14 |         await this.page.waitForTimeout(time);
     |                         ^ Error: page.waitForTimeout: Test timeout of 30000ms exceeded.
  15 |     }
  16 |     async click(selector){
  17 |         await selector.click();
  18 |     }
  19 |     async fill(selector, value){
  20 |         await selector.fill(value);
  21 |     }
  22 | 
  23 |     async toBeVisible(selector){
  24 |         await expect(selector).toBeVisible();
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