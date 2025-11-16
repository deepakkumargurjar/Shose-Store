import React from "react";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Nav({ searchValue, onSearch }) {
  const { cart } = useCart();

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
      
        <Link
          to="/"
          className="text-3xl font-bold text-gray-900 whitespace-nowrap"
        >
          MyStore
        </Link>

    
        <div className="flex-1 flex justify-center px-8">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Enter your search shoes..."
            className="w-full max-w-xl bg-gray-100 px-5 py-3 rounded-full text-gray-700 shadow-sm outline-none 
                       focus:ring-2 focus:ring-blue-400"
          />
        </div>

        
        <Link to="/cart" className="relative">
          <AiOutlineShoppingCart size={30} className="text-gray-700 hover:text-black" />

          {cart.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>

      </div>
    </header>
  );
}
