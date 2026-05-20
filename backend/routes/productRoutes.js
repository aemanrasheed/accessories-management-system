const express = require("express");
const router = express.Router();
const upload = require("../config/upload");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", upload.single("image"), createProduct);
router.put("/:id", upload.single("image"), updateProduct);  // FIXED
router.delete("/:id", deleteProduct);

module.exports = router;
