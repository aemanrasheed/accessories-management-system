const express = require('express')
const router = express.Router()
const upload = require('../config/upload')

const {
  getOrders,
  getOrderById,
  createOrder,
  createCustomOrder,
  updateOrderStatus,
  deleteOrder
} = require('../controllers/orderController')

router.get('/', getOrders)
router.get('/:id', getOrderById)
router.post('/', createOrder)
router.post('/custom', upload.array('photos', 5), createCustomOrder)
router.put('/:id', updateOrderStatus)
router.delete('/:id', deleteOrder)

module.exports = router