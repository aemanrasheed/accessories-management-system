// 1. IMPORTS
const express = require("express");
const {
  getAllReviews,
  getProductReviews,
  createReview,
  deleteReview,
} = require("../controllers/reviewController");

// 2. ROUTER
const router = express.Router();

// 3. ROUTES
// Read
router.get("/", getAllReviews);
router.get("/:productId", getProductReviews);

// Create
router.post("/", createReview);

// Delete
router.delete("/:id", deleteReview);

// 4. EXPORT
module.exports = router;
