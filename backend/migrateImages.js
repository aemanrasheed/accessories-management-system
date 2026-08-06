require("dotenv").config();
const mongoose = require("mongoose");
const cloudinary = require("cloudinary").v2;
const path = require("path");
const Product = require("./models/Product");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const migrate = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");

  const products = await Product.find();
  console.log(`Found ${products.length} products`);

  for (const product of products) {
    // Skip if already migrated (already a Cloudinary URL)
    if (product.image.includes("res.cloudinary.com")) {
      console.log(`Skipping ${product.name} — already on Cloudinary`);
      continue;
    }

    // Extract just the filename from the old localhost URL
    const filename = product.image.split("/uploads/")[1];
    if (!filename) {
      console.log(`Skipping ${product.name} — no valid filename found`);
      continue;
    }

    const localPath = path.join(__dirname, "uploads", filename);

    try {
      const result = await cloudinary.uploader.upload(localPath, {
        folder: "bows-by-mary",
      });

      product.image = result.secure_url;
      await product.save();

      console.log(`✅ Migrated: ${product.name}`);
    } catch (err) {
      console.log(`❌ Failed: ${product.name} — ${err.message}`);
    }
  }

  console.log("Migration complete!");
  await mongoose.connection.close();
  process.exit();
};

migrate();