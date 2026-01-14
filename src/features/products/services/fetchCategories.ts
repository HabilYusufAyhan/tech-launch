import axios from "axios";

export default async function fetchCategories(): Promise<string[]> {
  try {
    const response = await axios.get(
      "https://dummyjson.com/products/categories"
    );
    return response.data;
  } catch (error) {
    console.error("Kategoriler alınırken hata oluştu:", error);
    return [];
  }
}
