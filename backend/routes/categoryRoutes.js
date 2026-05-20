// 1. IMPORTS
const express = require("express");
const {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

// 2. ROUTER
const router = express.Router();

// 3. ROUTES
router.get("/", getCategories);
router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

// 4. EXPORT
module.exports = router;
