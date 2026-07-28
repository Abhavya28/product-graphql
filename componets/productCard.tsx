import { ProductCardProps } from "@/utils/types";


const ProductCard = ({ data }: ProductCardProps) => {
  return (
    <div className="border rounded-xl p-5 shadow-md">
      <h2 className="text-xl font-bold">
        {data.id}
      </h2>

      <h2 className="text-xl font-bold">
        {data.title}
      </h2>

      <p className="text-gray-600">
        Category: {data.category}
      </p>

      <p className="font-semibold">
        Price: ${data.price}
      </p>

      <p>
        Stock: {data.stock}
      </p>
    </div>
  );
};

export default ProductCard;