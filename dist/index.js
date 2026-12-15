import { Product } from "./models/Product.js";
import { getProducts } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";
async function getProductsByCategory(category) {
    // Fetch at least 30 items so groceries (starting at ID 16) are included
    const items = await getProducts(30);
    return items.filter((item) => item.category.toLowerCase() === category.toLowerCase());
}
async function runEcommerceSystem() {
    console.log("Fetching product catalog...\n");
    try {
        // 1. Fetch standard products (4.75% tax)
        const generalData = await getProducts(3);
        const generalProducts = generalData.map((item) => new Product(item));
        console.log("=== STANDARD PRODUCTS (4.75% Tax) ===");
        generalProducts.forEach((product) => {
            console.log(product.displayDetails());
            console.log("-".repeat(55));
        });
        // 2. Fetch grocery products (3% tax)
        const groceryData = await getProductsByCategory("groceries");
        const groceryProducts = groceryData.slice(0, 3).map((item) => new Product(item));
        console.log("\n=== GROCERY PRODUCTS (3% Tax) ===");
        groceryProducts.forEach((product) => {
            console.log(product.displayDetails());
            console.log("-".repeat(55));
        });
    }
    catch (error) {
        handleError(error);
    }
    finally {
        console.log("\nProduct processing complete.");
    }
}
runEcommerceSystem();
//# sourceMappingURL=index.js.map