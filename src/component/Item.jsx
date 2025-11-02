import React, { useEffect, useState } from "react";
import axios from "axios";

const Item = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");

  // ✅ Load categories from backend
  useEffect(() => {
    axios.get("http://localhost:5000/api/categories").then((res) => {
      setCategories(res.data);
    });
  }, []);

  // ✅ Load all items
  useEffect(() => {
    axios.get("http://localhost:5000/api/items").then((res) => {
      setItems(res.data);
    });
  }, []);

  // ✅ Add item
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !category || !price) return alert("All fields required");

    const newItem = { name, category, price, description };
    await axios.post("http://localhost:5000/api/items", newItem);

    setName("");
    setCategory("");
    setPrice("");
    setDescription("");
    const res = await axios.get("http://localhost:5000/api/items");
    setItems(res.data);
  };

  // ✅ Delete item
  const deleteItem = async (id) => {
    await axios.delete(`http://localhost:5000/api/items/${id}`);
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <div className="p-8 bg-gray-900 min-h-screen text-white flex gap-6">
      {/* Left Form */}
      <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg text-gray-800">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">
          Manage Items
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-semibold">Name</label>
            <input
              type="text"
              placeholder="Item Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-semibold">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            >
              <option value="">--SELECT CATEGORY--</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-semibold">Price</label>
            <input
              type="number"
              placeholder="₹200.00"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
          </div>

          <div>
            <label className="block font-semibold">Description</label>
            <textarea
              placeholder="Write content here.."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600"
          >
            Save
          </button>
        </form>
      </div>

      {/* Right Sidebar */}
      <div className="w-1/3 bg-gray-800 rounded-2xl p-6">
        <div className="flex items-center mb-4">
          <input
            type="text"
            placeholder="Search by keyword"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg text-black"
          />
        </div>

        <div className="space-y-4">
          {items
            .filter((item) =>
              item.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center bg-gray-700 p-3 rounded-lg"
              >
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-300">
                    Category: {item.category}
                  </p>
                  <p className="text-yellow-400 font-semibold">
                    ₹{item.price}
                  </p>
                </div>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded"
                >
                  🗑
                </button>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Item;

