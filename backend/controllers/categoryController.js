// 1. IMPORTS
const Category = require("../models/Category");
const Product = require("../models/Product");
const Review = require("../models/Review");

// 2. READ
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. CREATE
const createCategory = async (req, res) => {
  try {
    const category = new Category(req.body);
    const savedCategory = await category.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 4. UPDATE
const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 5. DELETE (chain delete)
const deleteCategory = async (req, res) => {
  try {
    // Step 1: find category
    const category = await Category.findById(req.params.id);

    // Step 2: find all products of this category
    const products = await Product.find({ category: category.name });
    const productIds = products.map((p) => p._id);

    // Step 3: delete all reviews of those products
    await Review.deleteMany({ productId: { $in: productIds } });

    // Step 4: delete all products
    await Product.deleteMany({ category: category.name });

    // Step 5: delete category itself
    await Category.findByIdAndDelete(req.params.id);

    res.json({
      message: "Category, its products and reviews deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 6. EXPORTS
module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
};
