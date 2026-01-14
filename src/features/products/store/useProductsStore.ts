import { create } from "zustand";

interface ProductsState {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  limit: number;
  setLimit: (limit: number) => void;
  skip: number;
  setSkip: (skip: number) => void;
  total: number;
  setTotal: (total: number) => void;
}
export const useProductsStore = create<ProductsState>((set) => ({
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query, skip: 0 }),
  limit: 30,
  setLimit: (limit) => set({ limit: limit }),
  skip: 0,
  setSkip: (skip) => set({ skip: skip }),
  total: 0,
  setTotal: (total) => set({ total: total }),
}));
