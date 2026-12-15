import { Product } from "./models/Product.js";
import { getProducts } from "./services/apiService.js";
import type { RawProduct } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";

async function getProductsByCategory(category: string): Promise<RawProduct[]> {

  const items = await getProducts(30);

  return items.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );
}

async function runEcommerceSystem(): Promise<void> {
  console.log("Fetching product catalog...\n");

  try {
    
    const generalData = await getProducts(30);
    const generalProducts: Product[] = generalData.map((item) => new Product(item));

    console.log("=== STANDARD PRODUCTS (4.75% Tax) ===");
    generalProducts.forEach((product) => {
      console.log(product.displayDetails());
      console.log("-".repeat(55));
    });

   
    const groceryData = await getProductsByCategory("groceries");
    const groceryProducts: Product[] = groceryData.slice(0, 3).map((item) => new Product(item));

    console.log("\n=== GROCERY PRODUCTS (3% Tax) ===");
    groceryProducts.forEach((product) => {
      console.log(product.displayDetails());
      console.log("-".repeat(55));
    });
  } catch (error: unknown) {
    handleError(error);
  } finally {
    console.log("\nProduct processing complete.");
  }
}

runEcommerceSystem();


