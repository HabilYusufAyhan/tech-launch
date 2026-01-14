import { MoveLeft, MoveRight } from "lucide-react";
import { useProductsStore } from "../store/useProductsStore";

export default function Pagination() {
  const { limit, skip, total, setSkip } = useProductsStore();

  const totalPages = Math.ceil(total / limit);
  const currentPage = Math.floor(skip / limit) + 1;

  const lastSkip = Math.floor((total - 1) / limit) * limit;

  const goToPage = (newSkip: number) => {
    setSkip(newSkip);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full flex items-center justify-center gap-4 mt-8">
      <button
        onClick={() => goToPage(Math.max(skip - limit, 0))}
        disabled={skip === 0}
        className="rounded-full border-2 border-orange-500 p-1 cursor-pointer disabled:opacity-50"
      >
        <MoveLeft />
      </button>

      <p>
        {currentPage} / {totalPages}
      </p>

      <button
        onClick={() => goToPage(Math.min(skip + limit, lastSkip))}
        disabled={skip >= lastSkip}
        className="rounded-full border-2 border-orange-500 p-1 cursor-pointer disabled:opacity-50"
      >
        <MoveRight />
      </button>
    </div>
  );
}
