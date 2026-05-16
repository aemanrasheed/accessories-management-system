const express = require('express')
const router = express.Router()
const {
  getAllReviews,
  getProductReviews,
  createReview
} = require('../controllers/reviewController')

router.get('/', getAllReviews)                           // all reviews for homepage
router.get('/:productId', getProductReviews)            // reviews for specific product
router.post('/', createReview)                          // add a review

module.exports = router