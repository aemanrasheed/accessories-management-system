// 1. IMPORTS
const express = require("express");
const upload = require("../config/upload");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// 2. ROUTER
const router = express.Router();

// 3. READ ROUTES
router.get("/", getProducts);
router.get("/:id", getProductById);

// 4. CREATE ROUTE
router.post("/", upload.single("image"), createProduct);

// 5. UPDATE ROUTE
router.put("/:id", upload.single("image"), updateProduct);

// 6. DELETE ROUTE
router.delete("/:id", deleteProduct);

// 7. EXPORT
module.exports = router;
