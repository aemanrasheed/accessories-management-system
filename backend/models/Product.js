// 1. IMPORT
const mongoose = require("mongoose");

// 2. SCHEMA (blueprint)
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },
    stock: { type: Number, required: true },
    description: { type: String, required: false },
    image: { type: String, required: false },
    material: { type: String },
    // handmade: { type: Boolean, default: true },
  },
  { timestamps: true },
);

// 3. EXPORT
module.exports = mongoose.model("Product", productSchema);
