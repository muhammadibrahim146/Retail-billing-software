import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";

// Dummy categories
const categories = [
  { id: "all", name: "All Items", color: "bg-gray-600", items: 3 },
  { id: "headphones", name: "Head phones", color: "bg-cyan-400", items: 1 },
  { id: "mouses", name: "Mouses", color: "bg-amber-800", items: 1 },
  { id: "earphones", name: "Ear phones", color: "bg-orange-500", items: 1 },
];

// Dummy products
const products = [
  { id: 1, name: "Boat ear phone", price: 599, img: "https://via.placeholder.com/80", category: "earphones" },
  { id: 2, name: "Sony headset", price: 1900, img: "https://via.placeholder.com/80", category: "headphones" },
  { id: 3, name: "HP basic mouse", price: 199, img: "https://via.placeholder.com/80", category: "mouses" },
];

export default function Explore() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState([]);
  const location = useLocation();

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const tax = total * 0.01;

  const navLinks = [
    { name: "Dashboard", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Manage Items", path: "/item" },
    { name: "Manage Categories", path: "/category" },
    { name: "Manage Users", path: "/users" },
    { name: "Order History", path: "/orders" },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Navbar */}
      <header className="flex justify-between items-center bg-gray-800 px-8 py-4 shadow-lg">
        <nav className="flex gap-6">
          {navLinks.map((link, i) => (
            <Link
              key={i}
              to={link.path}
              className={`cursor-pointer hover:text-yellow-400 ${
                location.pathname === link.path ? "text-yellow-400 font-semibold" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="bg-gray-700 p-2 rounded-full">
          <User size={20} />
        </div>
      </header>

      {/* Main Section */}
      <div className="flex flex-1">
        {/* Left Section */}
        <div className="flex-1 p-6">
          {/* Category Filters */}
          <div className="flex gap-4 mb-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className={`px-6 py-4 rounded-lg cursor-pointer ${
                  selectedCategory === cat.id ? cat.color : "bg-gray-700"
                }`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <p className="text-sm font-semibold">{cat.name}</p>
                <p className="text-xs opacity-80">{cat.items} Items</p>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center bg-gray-800 px-4 py-2 rounded-md mb-6 w-1/2">
            <input
              type="text"
              placeholder="Search items.."
              className="bg-transparent outline-none flex-1 text-sm"
            />
            <Search size={18} />
          </div>

          {/* Products */}
          <div className="grid grid-cols-3 gap-6">
            {filteredProducts.map((item) => (
              <div
                key={item.id}
                className="bg-gray-800 p-4 rounded-xl shadow-md flex flex-col items-center"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-20 h-20 object-contain mb-3"
                />
                <p className="font-semibold">{item.name}</p>
                <p className="text-yellow-400 mb-2">₹{item.price}</p>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded-md flex items-center gap-1 text-sm"
                >
                  <ShoppingCart size={14} /> Add
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right Cart Section */}
        <div className="w-80 bg-gray-800 p-6 flex flex-col justify-between">
          <div>
            <div className="mb-4">
              <label className="text-sm block">Customer name</label>
              <input
                type="text"
                className="w-full bg-gray-700 rounded-md p-2 mt-1 text-sm outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="text-sm block">Mobile number</label>
              <input
                type="text"
                className="w-full bg-gray-700 rounded-md p-2 mt-1 text-sm outline-none"
              />
            </div>

            <h3 className="font-semibold mb-2">Cart Items</h3>
            {cart.length === 0 ? (
              <p className="text-gray-400 text-sm">Your cart is empty.</p>
            ) : (
              <ul className="text-sm space-y-2">
                {cart.map((item, i) => (
                  <li
                    key={i}
                    className="flex justify-between border-b border-gray-600 pb-1"
                  >
                    <span>{item.name}</span>
                    <span>₹{item.price}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Totals */}
          <div className="mt-4 border-t border-gray-700 pt-4 text-sm">
            <p>Item: ₹{total.toFixed(2)}</p>
            <p>Tax (1%): ₹{tax.toFixed(2)}</p>
            <p className="font-semibold text-lg mt-2">
              Total: ₹{(total + tax).toFixed(2)}
            </p>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-md">
                Cash
              </button>
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-md">
                UPI
              </button>
            </div>
            <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold mt-3 py-2 rounded-md">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
