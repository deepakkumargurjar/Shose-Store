import React from "react";

export default function Sidebar({ onFilter }) {
  return (
    <div className="w-full bg-white shadow p-6 rounded-lg space-y-8">

      <div>
        <h2 className="text-lg font-semibold mb-3">Category</h2>
        {["All","Sneakers","Flats","Sandals","Heels","Running","Casual"]
          .map((c) => (
            <label key={c} className="flex items-center gap-2 mb-2 cursor-pointer">
              <input type="radio" name="category" onChange={() => onFilter("category", c)} />
              {c}
            </label>
          ))}
      </div>

   
      <div>
        <h2 className="text-lg font-semibold mb-3">Price</h2>
        {["All","0-50","50-100","100-150","150+"]
          .map((p) => (
            <label key={p} className="flex items-center gap-2 mb-2 cursor-pointer">
              <input type="radio" name="price" onChange={() => onFilter("price", p)} />
              {p}
            </label>
          ))}
      </div>

     
      <div>
        <h2 className="text-lg font-semibold mb-3">Colors</h2>
        {["All","Black","Blue","Red","Green","White"]
          .map((color) => (
            <label key={color} className="flex items-center gap-2 mb-2 cursor-pointer">
              <input type="radio" name="color" onChange={() => onFilter("color", color.toLowerCase())} />
              {color}
            </label>
          ))}
      </div>

    </div>
  );
}
