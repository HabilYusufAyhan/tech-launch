import type { Product } from "../../../shared/types/Product";

export default function ProductCard(data: Product["products"][0]) {
  const oldPrice = (data.price / (1 - data.discountPercentage / 100)).toFixed(
    2
  );

  return (
    <div className="bg-white text-slate-900 p-6 rounded-xl shadow-2xl max-w-sm mx-auto mt-10 border-4 border-orange-500 w-full flex flex-col justify-between transition-transform hover:-translate-y-1">
      <img
        src={data.thumbnail}
        alt={data.title}
        className="h-48 w-full object-contain mb-4 rounded-md"
      />
      <div>
        <h3 className="text-xl font-bold mb-1 truncate">{data.title}</h3>

        <div className="flex items-center mb-3">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className={`w-4 h-4 ${
                star <= Math.round(data.rating)
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            >
              <path
                fillRule="evenodd"
                d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                clipRule="evenodd"
              />
            </svg>
          ))}
          <span className="text-xs text-gray-500 ml-2 font-medium">
            ({data.rating})
          </span>
        </div>

        <p className="text-gray-600 text-sm line-clamp-3">{data.description}</p>
      </div>

      <div className="mt-2 pt-4 border-t border-gray-200">
        <div className="flex justify-between items-center mb-2">
          <div>
            <span className="text-gray-600 text-sm block">Stok:</span>
            <span className="font-bold text-gray-800">{data.stock} adet</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="line-through text-gray-400 text-sm">
              {oldPrice}$
            </span>
            <span className="font-bold text-xl text-orange-600">
              {data.price}$
            </span>
          </div>
        </div>
        <a
          href={`/products/${data.id}`}
          className="block text-center w-full mt-4 bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition duration-300"
        >
          Hemen Satın Al
        </a>
      </div>
    </div>
  );
}
