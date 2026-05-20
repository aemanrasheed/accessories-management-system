// 1. IMPORT
const mongoose = require("mongoose");

// 2. SCHEMA
const reviewSchema = new mongoose.Schema(
  {
    // Reference to Product
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    // Product Info
    productName: { type: String, required: true },
    productCategory: { type: String, required: true },

    // Customer Info
    name: { type: String, required: true },
    comment: { type: String, required: true },
    stars: { type: Number, required: true },
  },
  { timestamps: true },
);

// 3. EXPORT
module.exports = mongoose.model("Review", reviewSchema);
