export function calculateDiscount(price, discountPercentage) {
    const discountAmount = price * (discountPercentage / 100);
    return Number(discountAmount.toFixed(2));
}
//# sourceMappingURL=discountCalculator.js.map