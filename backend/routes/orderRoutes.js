const express = require('express')
const router = express.Router()
const upload = require('../config/upload')
const {
  getOrders,
  getOrderById,
  createOrder,
  createCustomOrder,
  updateOrderStatus
} = require('../controllers/orderController')

router.get('/', getOrders)
router.get('/:id', getOrderById)
router.post('/', createOrder)
router.post('/custom', upload.array('photos', 5), createCustomOrder)
router.put('/:id', updateOrderStatus)

module.exports = router