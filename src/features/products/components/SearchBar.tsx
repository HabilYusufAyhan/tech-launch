import { useProductsStore } from "../store/useProductsStore";

export default function SearchBar() {
  const { searchQuery, setSearchQuery } = useProductsStore();
  return (
    <div className="mb-8 text-center">
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="border p-2 rounded w-full max-w-md bg-slate-800 text-white border-slate-600 focus:border-orange-500 outline-none"
        placeholder="Ürün ara..."
      />
    </div>
  );
}
