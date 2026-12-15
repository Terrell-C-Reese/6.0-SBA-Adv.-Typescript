import { APIError } from "../utils/errorHandler.js";

export interface RawProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
}

interface DummyJsonResponse {
  products: RawProduct[];
}

const databaseAPI = "https://dummyjson.com/products";

export async function getProducts(limit: number = 3): Promise<RawProduct[]> {
  try {
    const response = await fetch(`${databaseAPI}?limit=${limit}`);
    if (!response.ok) {
      throw new APIError("Failed to fetch products", response.status);
    }
    const data: DummyJsonResponse = await response.json();
    return data.products;
  } catch (error) {
    if (error instanceof APIError) throw error;
    throw new APIError(`Network error: ${(error as Error).message}`);
  }
}