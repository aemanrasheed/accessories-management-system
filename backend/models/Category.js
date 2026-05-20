// 1. IMPORT
const mongoose = require("mongoose");

// 2. SCHEMA
const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    icon: { type: String, required: true },
  },
  { timestamps: true }
);

// 3. EXPORT
module.exports = mongoose.model("Category", categorySchema);