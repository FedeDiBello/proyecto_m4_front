import React from "react";
import { IProduct } from "@/interfaces/IProduct";

interface ProductCardProps {
  product: IProduct;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover rounded-t-lg"
      />
      <h3 className="text-xl text-violet-500">{product.name}</h3>
      <p className="text-lg text-blue-500">${product.price}</p>
    </div>
  );
};

export default ProductCard;