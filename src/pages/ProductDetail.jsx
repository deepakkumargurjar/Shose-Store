import React from "react";
import { useParams } from "react-router-dom";
import data from "../db/data";
import { AiFillStar } from "react-icons/ai";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = data.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <h1 className="text-center text-2xl font-bold mt-20">
        Product Not Found
      </h1>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 mt-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

       
        <img
          src={product.img}
          alt={product.title}
          className="w-full h-auto rounded-lg shadow-lg bg-white p-4"
        />

        
        <div>
          <h1 className="text-3xl font-bold mb-3">{product.title}</h1>

          <p className="flex items-center text-yellow-500 text-lg mb-2">
            <AiFillStar className="mr-2" /> {product.reviews}
          </p>

          <p className="text-gray-500 line-through">{product.prevPrice}</p>

          <p className="text-4xl font-bold text-green-600 mt-1">
            ${product.newPrice}
          </p>

          <div className="mt-6 space-y-2 text-lg">
            <p><b>Brand:</b> {product.company}</p>
            <p><b>Color:</b> {product.color}</p>
            <p><b>Category:</b> {product.category}</p>
          </div>

        
          <button
            onClick={() => addToCart(product)}
            className="mt-6 px-6 py-2 bg-blue-600 text-white font-medium 
             rounded-md text-base hover:bg-blue-700 transition shadow-sm"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
