import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../services/fetchProducts";
import { useProductsStore } from "../store/useProductsStore";
import type { FilterState } from "../types/Filter";

export const useProductsQuery = (filters: FilterState) => {
  const { searchQuery: search, limit, skip } = useProductsStore();

  return useQuery({
    queryKey: ["products", search || "", skip, filters],
    queryFn: () => fetchProducts(search, limit, skip, filters),
    staleTime: 1000 * 60 * 5,
  });
};
