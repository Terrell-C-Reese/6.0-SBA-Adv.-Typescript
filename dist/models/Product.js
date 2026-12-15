import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";
export class Product {
    id;
    title;
    description;
    category;
    price;
    discountPercentage;
    constructor(data) {
        this.id = data.id;
        this.title = data.title;
        this.description = data.description;
        this.category = data.category;
        this.price = data.price;
        this.discountPercentage = data.discountPercentage;
    }
    getPriceWithDiscount() {
        const discountAmount = calculateDiscount(this.price, this.discountPercentage);
        return Number((this.price - discountAmount).toFixed(2));
    }
    getTaxAmount() {
        // Calculates tax on the discounted price (or use this.price if taxing pre-discount)
        return calculateTax(this.getPriceWithDiscount(), this.category);
    }
    displayDetails() {
        const discountDollar = calculateDiscount(this.price, this.discountPercentage);
        const discountedPrice = this.getPriceWithDiscount();
        const taxDollar = this.getTaxAmount();
        const finalTotal = (discountedPrice + taxDollar).toFixed(2);
        return [
            `ID: ${this.id} | ${this.title} (${this.category})`,
            `  Original Price: $${this.price.toFixed(2)}`,
            `  Discount (${this.discountPercentage}%): -$${discountDollar.toFixed(2)} -> Sale Price: $${discountedPrice.toFixed(2)}`,
            `  Tax: +$${taxDollar.toFixed(2)} | Final Total: $${finalTotal}`,
        ].join("\n");
    }
}
//# sourceMappingURL=Product.js.map