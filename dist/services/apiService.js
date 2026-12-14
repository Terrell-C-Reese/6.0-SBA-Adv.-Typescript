import { APIError } from "../utils/errorHandler.js";
const databaseAPI = "https://dummyjson.com/products";
export async function getProducts(limit = 3) {
    try {
        const response = await fetch(`${databaseAPI}?limit=${limit}`);
        if (!response.ok) {
            throw new APIError("Failed to fetch products", response.status);
        }
        const data = await response.json();
        return data.products;
    }
    catch (error) {
        if (error instanceof APIError)
            throw error;
        throw new APIError(`Network error: ${error.message}`);
    }
}
//# sourceMappingURL=apiService.js.map