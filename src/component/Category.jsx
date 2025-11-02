import React, { useState } from "react";
import { Trash2, Upload, Search } from "lucide-react";

const Category = () => {
  const [categories, setCategories] = useState([
    { name: "Headphones", items: 1, color: "#00FFFF" },
    { name: "Mouses", items: 1, color: "#A0522D" },
    { name: "Ear phones", items: 1, color: "#FFA500" },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "#000000",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name.trim() === "") return;

    const newCategory = {
      name: formData.name,
      items: 1,
      color: formData.color,
    };

    setCategories([...categories, newCategory]);
    setFormData({ name: "", description: "", color: "#000000" });
  };

  const handleDelete = (index) => {
    const updated = categories.filter((_, i) => i !== index);
    setCategories(updated);
  };

  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#1f1f1f] text-white p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Left Section - Form */}
        <div className="bg-white rounded-2xl p-6 shadow-lg text-black">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Upload className="text-blue-500" size={30} />
            </div>
          </div>
          <h2 className="text-xl font-semibold text-center mb-6 text-gray-800">
            Add New Category
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Name
              </label>
              <input
                type="text"
                name="name"
                placeholder="Category Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Description
              </label>
              <textarea
                name="description"
                placeholder="Write content here.."
                value={formData.description}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-yellow-400"
                rows={4}
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Background Color
              </label>
              <input
                type="color"
                name="color"
                value={formData.color}
                onChange={handleChange}
                className="w-16 h-10 border rounded cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-400 hover:bg-yellow-500 text-white py-2 rounded-lg font-semibold transition"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right Section - Categories List */}
        <div className="bg-[#2c2c2c] rounded-2xl p-6 shadow-lg">
          <div className="flex items-center mb-4 bg-white rounded-lg px-3 py-2">
            <Search className="text-yellow-500 mr-2" />
            <input
              type="text"
              placeholder="Search by keyword"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full outline-none text-black"
            />
          </div>

          <div className="space-y-3">
            {filteredCategories.map((cat, index) => (
              <div
                key={index}
                className="flex justify-between items-center p-3 rounded-lg text-white shadow-md"
                style={{ backgroundColor: cat.color }}
              >
                <div>
                  <h3 className="font-semibold">{cat.name}</h3>
                  <p className="text-sm">{cat.items} Items</p>
                </div>
                <button
                  onClick={() => handleDelete(index)}
                  className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-md"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <p className="text-gray-400 text-center italic mt-6">
                No categories found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
