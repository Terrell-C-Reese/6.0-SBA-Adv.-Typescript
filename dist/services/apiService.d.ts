export interface RawProduct {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
}
export declare function getProducts(limit?: number): Promise<RawProduct[]>;
//# sourceMappingURL=apiService.d.ts.map