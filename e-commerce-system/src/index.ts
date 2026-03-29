import { Product } from "./models/Product.js";
import { fetchProducts } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";

async function main(): Promise<void> {
  try {
    const productsData = await fetchProducts();

    const products = productsData.slice(0, 5).map((item) => {
      return new Product(
        item.id,
        item.title,
        item.description,
        item.price,
        item.discountPercentage,
        item.category
      );
    });

    products.forEach((product) => product.displayDetails());
  } catch (error) {
    handleError(error);
  }
}

main();