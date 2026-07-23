import { expect } from "@playwright/test";

export class Basepage {

    constructor(page) {
        this.page = page;
    }

    async navigateTo(url){
        await this.page.goto(url);
    }

    async waitForTimeout(time){
        await this.page.waitForTimeout(time);
    }
    
    async click(selector){
        await selector.click();
    }

    async fill(selector, value){
        await selector.fill(value);
    }

    async toBeVisible(selector){
        await expect(selector).toBeVisible();
    }

    async selectOption(selector,value){
        await selector.selectOption(value);
    }

    async screenshot(name){
        await this.page.screenshot({path:`./screenshots/${Date.now()}${name}.png`},);                              
    }

}