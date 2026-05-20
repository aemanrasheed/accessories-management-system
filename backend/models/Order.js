const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  whatsapp: {
    type: String,
    required: true
  },
  notes: {
    type: String,
    default: ''
  },
  items: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
      image: String
    }
  ],
  total: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    default: 'Pending'
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Order', orderSchema)