import axios from "axios";
import type { Product } from "../../../shared/types/Product";
import type { FilterState } from "../types/Filter";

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
    } else if (filters?.category) {
      url = `https://dummyjson.com/products/category/${filters.category}`;
    }

    const separator = url.includes("?") ? "&" : "?";
    url += `${separator}limit=${limit}&skip=${skip}`;

    const response = await axios.get<Product>(url);
    return response.data;
  } catch (error) {
    console.error("Ürünler alınırken hata oluştu:", error);
    return { products: [], total: 0, skip: 0, limit: 0 };
  }
}
