const express = require('express')
const router = express.Router()
const {
  getAllReviews,
  getProductReviews,
  createReview,
  deleteReview  
} = require('../controllers/reviewController')

router.get('/', getAllReviews)                           // all reviews for homepage
router.get('/:productId', getProductReviews)            // reviews for specific product
router.post('/', createReview)   
router.delete('/:id', deleteReview)                       // add a review

module.exports = router