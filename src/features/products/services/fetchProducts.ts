import axios from "axios";
import type { Product } from "../../../shared/types/Product"; // Senin Product response tipin
import type { FilterState } from "../types/Filter"; // Filtre tipin

export async function fetchProducts(
  search: string,
  limit: number,
  skip: number,
  filters?: FilterState
): Promise<Product> {
  try {
    let url = "https://dummyjson.com/products";

    if (search) {
      url = `https://dummyjson.com/products/search?q=${encodeURIComponent(
        search
      )}`;
    } else if (filters?.categories && filters.categories.length > 0) {
      url = `https://dummyjson.com/products/category/${filters.categories[0]}`;
    }

    const separator = url.includes("?") ? "&" : "?";
    url += `${separator}limit=${limit}&skip=${skip}`;

    const response = await axios.get<Product>(url);
    let data = response.data;

    if (filters) {
      const filteredProducts = data.products.filter((product: any) => {
        if (
          filters.brands.length > 0 &&
          !filters.brands.includes(product.brand)
        ) {
          return false;
        }

        const min = filters.priceMin ?? 0;
        const max = filters.priceMax ?? 10000;
        if (product.price < min || product.price > max) {
          return false;
        }

        if (filters.inStock && product.stock <= 0) {
          return false;
        }

        if (filters.rating !== null && product.rating < filters.rating) {
          return false;
        }

        return true;
      });

      data.products = filteredProducts;
    }

    return data;
  } catch (error) {
    console.error("Ürünler alınırken hata oluştu:", error);
    return { products: [], total: 0, skip: 0, limit: 0 };
  }
}
