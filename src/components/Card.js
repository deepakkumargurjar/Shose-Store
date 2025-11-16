import React from "react";
import { AiFillStar } from "react-icons/ai";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Card({ product }) {
  const { addToCart } = useCart();

  return (
    <Link to={`/product/${product.id}`} className="block">
      <div className="bg-white p-4 shadow-sm hover:shadow-lg rounded-xl border transition flex flex-col">

        <div className="w-full h-40 flex items-center justify-center">
          <img src={product.img} alt={product.title} className="max-h-36 object-contain" />
        </div>

        <h3 className="mt-3 font-semibold text-sm line-clamp-2">{product.title}</h3>

        <div className="flex items-center text-xs text-gray-500 mt-1">
          <AiFillStar className="text-yellow-500 mr-1" />
          {product.reviews}
        </div>

        <div className="mt-3 flex justify-between items-center">
          <div>
            <div className="text-gray-500 line-through text-xs">{product.prevPrice}</div>
            <div className="text-lg font-bold">${product.newPrice}</div>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            className="px-4 py-2 bg-blue-600 text-white rounded-full text-sm hover:bg-blue-700 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Link>
  );
}
