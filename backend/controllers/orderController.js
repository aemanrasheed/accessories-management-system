const Order = require('../models/Order')

// Get all orders (for admin)
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Place new order (from customer)
const createOrder = async (req, res) => {
  try {
    const order = new Order(req.body)
    const savedOrder = await order.save()
    res.status(201).json(savedOrder)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Update order status (admin changes pending to delivered etc)
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    )
    res.json(order)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

module.exports = {
  getOrders,
  createOrder,
  updateOrderStatus
}