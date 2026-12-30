import { memo } from "react";
import { formatPrice } from "../utils/productUtils";

const ProductCard = memo(function ProductCard({
  title,
  category,
  price,
  image,
}) {
  return (
    <div className="item flex flex-col h-full w-full border-0 rounded-lg shadow px-2 py-1">
      <img
        src={image}
        alt={title}
        width={200}
        height={200}
        loading="lazy"
        decoding="async"
        className="w-50 aspect-square object-contain"
      />
      <div className="description flex flex-col flex-1">
        <p className="text-xl font-semibold line-clamp-2">{title}</p>
        <p className="text-gray-400">{category}</p>
        <p className="text-xl font-bold mt-auto">{formatPrice(price)}</p>
      </div>
    </div>
  );
});

export default ProductCard;
