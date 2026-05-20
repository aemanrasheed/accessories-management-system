const Customization = require('../models/Customization')

// Get all customization requests (for admin)
const getCustomizations = async (req, res) => {
  try {
    const customizations = await Customization.find().sort({ createdAt: -1 })
    res.json(customizations)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Submit customization request (from customer)
const createCustomization = async (req, res) => {
  try {
    const customization = new Customization(req.body)
    const saved = await customization.save()
    res.status(201).json(saved)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Update status (admin)
const updateCustomizationStatus = async (req, res) => {
  try {
    const customization = await Customization.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    res.json(customization)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

module.exports = {
  getCustomizations,
  createCustomization,
  updateCustomizationStatus
}