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
router.post('/', createOrder)
router.post('/custom', upload.array('photos', 5), createCustomOrder)  // MOVED: above /:id
router.get('/:id', getOrderById)  // MOVED: after /custom
router.put('/:id', updateOrderStatus)
router.delete('/:id', deleteOrder)

module.exports = router