export function calculateTax(price, category) {
    const taxRate = category.toLowerCase() === "groceries" ? 0.03 : 0.0475;
    const taxAmount = price * taxRate;
    return Number(taxAmount.toFixed(2));
}
//# sourceMappingURL=taxCalculator.js.map