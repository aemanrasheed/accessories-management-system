// 1. IMPORT
const mongoose = require("mongoose");

// 2. SCHEMA
const customizationSchema = new mongoose.Schema(
  {
    // Customer Info
    name: { type: String, required: true },
    whatsapp: { type: String, required: true },

    // Customization Details
    category: { type: String, required: true },
    color: { type: String, required: true },
    material: { type: String },
    description: { type: String, required: true },

    // Status
    status: { type: String, default: "Pending" },
  },
  { timestamps: true },
);

// 3. EXPORT
module.exports = mongoose.model("Customization", customizationSchema);
