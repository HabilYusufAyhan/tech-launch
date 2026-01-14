export interface FilterState {
  categories: string[]; // Vue'da: selectedCategories (Array)
  brands: string[]; // Vue'da: selectedBrands (Array)
  priceMin: number; // Vue'da: priceRange.min
  priceMax: number; // Vue'da: priceRange.max
  rating: number | null; // Vue'da: minRating (Seçilmediyse null)
  inStock: boolean; // Vue'da: inStock
  search?: string; // SearchBar'dan gelebilecek opsiyonel arama metni
}
