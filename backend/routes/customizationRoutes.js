// 1. IMPORTS
const express = require("express");
const {
  getCustomizations,
  createCustomization,
  updateCustomizationStatus,
} = require("../controllers/customizationController");

// 2. ROUTER
const router = express.Router();

// 3. ROUTES
router.get("/", getCustomizations);
router.post("/", createCustomization);
router.put("/:id", updateCustomizationStatus);

// 4. EXPORT
module.exports = router;
