import { Basepage } from "./base";

export class BillSummary extends Basepage{
    constructor(page){
        super(page);
        this.checkoutOverview = this.page.getByText("Checkout: Overview");
        this.pricetotal = this.page.getByText("Price Total");
        this.cartBillTotal = this.page.locator(".summary_total_label");
        this.finishbtn = this.page.getByRole("button", {name:"finish"});
        this.ordermsg = this.page.getByText("Thank you for your order!");
    }

    async cartBillSummary(){
        await this.toBeVisible(this.checkoutOverview);
        await this.toBeVisible(this.pricetotal);
        const BillTotal = await this.cartBillTotal.textContent();
        const BillValue = BillTotal.split(" ");
        console.log(BillValue[1]);
        await this.click(this.finishbtn);
        await this.toBeVisible(this.ordermsg);

    }

}