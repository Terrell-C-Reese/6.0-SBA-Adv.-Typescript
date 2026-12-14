import { calculateDiscount } from "../utils/discountCalculator.ts";
import { calculateTax } from "../utils/taxCalculator.ts";

export interface ProductData {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
}

export class Product {
  public id: number;
  public title: string;
  public description: string;
  public category: string;
  public price: number;
  public discountPercentage: number;

  constructor(data: ProductData) {
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.category = data.category;
    this.price = data.price;
    this.discountPercentage = data.discountPercentage;
  }

  public getPriceWithDiscount(): number {
    const discountAmount = calculateDiscount(this.price, this.discountPercentage);
    return Number((this.price - discountAmount).toFixed(2));
  }

  public getTaxAmount(): number {
    // Calculates tax on the discounted price (or use this.price if taxing pre-discount)
    return calculateTax(this.getPriceWithDiscount(), this.category);
  }

  public displayDetails(): string {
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
