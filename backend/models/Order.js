// 1. IMPORT
const mongoose = require("mongoose");

// 2. SCHEMA
const orderSchema = new mongoose.Schema(
  {
    // Customer Information (required)
    customerName: { type: String, required: true },
    city: { type: String, required: true },
    address: { type: String, required: true },
    whatsapp: { type: String, required: true },

    // Order Details (optional)
    notes: { type: String, default: "" },
    orderType: { type: String, default: "Standard" },
    category: { type: String, default: "" },
    color: { type: String, default: "" },
    material: { type: String, default: "" },
    description: { type: String, default: "" },

    // Files
    photos: [{ type: String }],

    // Cart Items
    items: [
      {
        productId: String,
        name: String,
        price: Number,
        quantity: Number,
        image: String,
      },
    ],

    // Summary
    total: { type: Number, default: 0 },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true },
);

// 3. EXPORT
module.exports = mongoose.model("Order", orderSchema);
