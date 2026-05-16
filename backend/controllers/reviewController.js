const Review = require('../models/Review')

// Get all reviews (for homepage)
const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Get reviews for specific product
const getProductReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId })
    res.json(reviews)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Add review
const createReview = async (req, res) => {
  try {
    const review = new Review(req.body)
    const savedReview = await review.save()
    res.status(201).json(savedReview)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

module.exports = {
  getAllReviews,
  getProductReviews,
  createReview
}