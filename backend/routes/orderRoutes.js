// 1. IMPORTS
const express = require("express");
const upload = require("../config/upload");
const {
  getOrders,
  getOrderById,
  createOrder,
  createCustomOrder,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");

// 2. ROUTER
const router = express.Router();

// 3. ROUTES
// Read
router.get("/", getOrders);
router.get("/:id", getOrderById);

// Create (specific route BEFORE dynamic route)
router.post("/", createOrder);
router.post("/custom", upload.array("photos", 5), createCustomOrder);

// Update
router.put("/:id", updateOrderStatus);

// Delete
router.delete("/:id", deleteOrder);

// 4. EXPORT
module.exports = router;
