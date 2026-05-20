const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    description: {
  type: String,
  required: false,  // CHANGED
},
image: {
  type: String,
  required: false,  // CHANGED
},
    stock: {
      type: Number,
      required: true,
    },
    material: {
      type: String,
    },
    handmade: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productSchema);
