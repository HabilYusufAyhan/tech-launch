import { useEffect, useState } from "react";
import { useProductsQuery } from "../hooks/useProductsQuery";
import ProductCard from "./ProductCard";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SearchBar from "./SearchBar";
import Pagination from "./Pagination";
import { useProductsStore } from "../store/useProductsStore";
import { useStore } from "@nanostores/react";
import { $filters } from "../store/filterStore";

const queryClient = new QueryClient();

function ProductsContent() {
  const { setSkip, setTotal } = useProductsStore();
  const filters = useStore($filters);
  const { data, isLoading } = useProductsQuery(filters);
  useEffect(() => {
    if (data) {
      setSkip(data.skip);
      setTotal(data.total);
    }
  }, [data, setSkip, setTotal]);

  const products = data?.products || [];

  return (
    <div>
      <SearchBar />

      {isLoading ? (
        <p className="text-center text-gray-400">Yükleniyor...</p>
      ) : products.length === 0 ? (
        <p className="text-center text-gray-400">Ürün bulunamadı.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      )}
      <Pagination />
    </div>
  );
}

// 3. DIŞ BİLEŞEN (Export edilen): Sadece Provider sağlar
export default function ProductsWrapper() {
  return (
    <QueryClientProvider client={queryClient}>
      <ProductsContent />
    </QueryClientProvider>
  );
}
