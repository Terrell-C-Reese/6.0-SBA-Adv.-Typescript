export interface ProductData {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
}
export declare class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    constructor(data: ProductData);
    getPriceWithDiscount(): number;
    getTaxAmount(): number;
    displayDetails(): string;
}
//# sourceMappingURL=Product.d.ts.map