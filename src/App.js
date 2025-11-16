import React, { useState } from "react";
import Nav from "./Navigation/Nav";
import Sidebar from "./components/Sidebar";
import Card from "./components/Card";
import data from "./db/data";
import { Routes, Route } from "react-router-dom";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetail"; 

export default function App() {
  const [products, setProducts] = useState(data);
  const [searchValue, setSearchValue] = useState("");

  const searchProducts = (value) => {
    setSearchValue(value);

    const filtered = data.filter((item) =>
      item.title.toLowerCase().includes(value.toLowerCase())
    );

    setProducts(filtered);
  };

  const filterProducts = (name, value) => {
    let filtered = data;

    if (name === "category" && value !== "All") {
      filtered = filtered.filter(
        (item) => item.category.toLowerCase() === value.toLowerCase()
      );
    }

    if (name === "color" && value !== "all") {
      filtered = filtered.filter(
        (item) => item.color.toLowerCase() === value.toLowerCase()
      );
    }

    if (name === "price") {
      if (value === "0-50") filtered = filtered.filter((p) => p.newPrice <= 50);
      if (value === "50-100")
        filtered = filtered.filter((p) => p.newPrice > 50 && p.newPrice <= 100);
      if (value === "100-150")
        filtered = filtered.filter((p) => p.newPrice > 100 && p.newPrice <= 150);
      if (value === "150+") filtered = filtered.filter((p) => p.newPrice > 150);
    }

    setProducts(filtered);
  };

  const sortLowToHigh = () => {
    setProducts([...products].sort((a, b) => a.newPrice - b.newPrice));
  };

  const sortHighToLow = () => {
    setProducts([...products].sort((a, b) => b.newPrice - a.newPrice));
  };

  return (
    <div className="min-h-screen bg-gray-100 w-full">
      <Nav searchValue={searchValue} onSearch={searchProducts} />

      <Routes>

        <Route
          path="/"
          element={
            <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">

              <div className="w-64 lg:block">
                <Sidebar onFilter={filterProducts} />
              </div>

              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">
                  Recommended
                </h2>

                <div className="w-full flex justify-end mb-4">
                  <select
                    onChange={(e) => {
                    if (e.target.value === "low") {
                    sortLowToHigh();
                    } else {
                    sortHighToLow();
                    }
                   }}

                    className="px-4 py-2 bg-white shadow rounded border cursor-pointer"
                  >
                    <option value="">Sort </option>
                    <option value="low">Price: Low → High</option>
                    <option value="high">Price: High → Low</option>
                  </select>
                </div>

                <div
                  className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    gap-6
                  "
                >
                  {products.map((product, index) => (
                    <Card key={index} product={product} />
                  ))}
                </div>

              </div>
            </div>
          }
        />

       
        <Route path="/product/:id" element={<ProductDetail />} />

        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </div>
  );
}
