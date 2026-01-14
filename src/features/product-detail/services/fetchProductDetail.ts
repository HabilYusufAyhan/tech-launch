import axios from "axios";
import type { Product } from "../../../shared/types/Product";

// Define the type for a single product detail
type ProductDetail = Product["products"][0];

export default async function fetchProductDetail(
  id: string
): Promise<ProductDetail | null> {
  try {
    const response = await axios.get<ProductDetail>(
      "https://dummyjson.com/products/" + encodeURIComponent(id)
    );
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("Ürün detayı alınırken hata oluştu:", error);
    return null;
  }
}
