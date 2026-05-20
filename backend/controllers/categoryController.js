const Category = require('../models/Category')
const Product = require('../models/Product')

const Review = require('../models/Review') // ADD THIS

// Get all categories
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find()
    res.json(categories)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Add category
const createCategory = async (req, res) => {
  try {
    const category = new Category(req.body)
    const savedCategory = await category.save()
    res.status(201).json(savedCategory)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Update category
const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )
    res.json(category)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

const deleteCategory = async (req, res) => {
  try {
    // GET category name first before deleting
    const category = await Category.findById(req.params.id)
    
    // DELETE all reviews of products in this category
    const products = await Product.find({ category: category.name })
    const productIds = products.map(p => p._id)
    await Review.deleteMany({ productId: { $in: productIds } })
    
    // DELETE all products in this category
    await Product.deleteMany({ category: category.name })
    
    // DELETE the category itself
    await Category.findByIdAndDelete(req.params.id)
    
    res.json({ message: 'Category, its products and reviews deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
}