import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();


  const total = cart.reduce((sum, item) => sum + Number(item.newPrice), 0);

  return (
    <div className="max-w-4xl mx-auto p-6">

      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 && <p>No items in cart.</p>}

      {cart.map((item, index) => (
        <div
          key={index}
          className="bg-white p-4 shadow rounded mb-4 flex justify-between"
        >
          <div className="flex gap-4">
            <img src={item.img} alt="" className="w-20 h-20 object-contain" />
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="font-bold">${item.newPrice}</p>
            </div>
          </div>

        
          <button
            onClick={() => removeFromCart(index)}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Remove
          </button>
        </div>
      ))}

     
      {cart.length > 0 && (
        <p className="text-xl font-semibold mt-6 border-t pt-4">
          Total Price: ${total}
        </p>
      )}
    </div>
  );
}
