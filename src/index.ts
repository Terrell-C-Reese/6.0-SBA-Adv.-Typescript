import { Product } from "./models/Product";
import { getProducts, getProductsByCategory } from "./services/apiService";
import { handleError } from "./utils/errorHandler";

async function runEcommerceSystem(): Promise<void> {
  console.log("Fetching product catalog...\n");

  try {
    // 1. Fetch standard products (4.75% tax)
    const generalData = await getProducts(3);
    const generalProducts: Product[] = generalData.map((item) => new Product(item));

    console.log("=== STANDARD PRODUCTS (4.75% Tax) ===");
    generalProducts.forEach((product) => {
      console.log(product.displayDetails());
      console.log("-".repeat(55));
    });

    // 2. Fetch grocery products (3% tax)
    const groceryData = await getProductsByCategory("groceries");
    const groceryProducts: Product[] = groceryData.slice(0, 3).map((item) => new Product(item));

    console.log("\n=== GROCERY PRODUCTS (3% Tax) ===");
    groceryProducts.forEach((product) => {
      console.log(product.displayDetails());
      console.log("-".repeat(55));
    });
  } catch (error) {
    handleError(error);
  } finally {
    console.log("\nProduct processing complete.");
  }
}

runEcommerceSystem();

