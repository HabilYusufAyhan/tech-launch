import { map } from "nanostores";

// Başlangıç değerleri
export const $filters = map({
  categories: [],
  brands: [],
  priceMin: 0,
  priceMax: 10000,
  rating: null,
  inStock: false,
});
