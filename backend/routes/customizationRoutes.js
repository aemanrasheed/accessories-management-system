const express = require('express')
const router = express.Router()
const {
  getCustomizations,
  createCustomization,
  updateCustomizationStatus
} = require('../controllers/customizationController')

router.get('/', getCustomizations)
router.post('/', createCustomization)
router.put('/:id', updateCustomizationStatus)

module.exports = router