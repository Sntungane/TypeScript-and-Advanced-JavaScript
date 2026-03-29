import { AppError } from "../utils/errorHandler.js";

export interface ProductData {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  category: string;
}

interface ProductsApiResponse {
  products: ProductData[];
}

export async function fetchProducts(): Promise<ProductData[]> {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) {
      throw new AppError("Failed to fetch products from API");
    }

    const data: ProductsApiResponse = await response.json();
    return data.products;
  } catch (error) {
    throw error;
  }
}