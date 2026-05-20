const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String, required: true },
  whatsapp: { type: String, required: true },
  notes: { type: String, default: '' },
  orderType: { type: String, default: 'Standard' },
  category: { type: String, default: '' },
  color: { type: String, default: '' },
  material: { type: String, default: '' },
  description: { type: String, default: '' },
  photos: [{ type: String }],
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number,
    image: String
  }],
  total: { type: Number, default: 0 },
  status: { type: String, default: 'Pending' }
}, { timestamps: true })

module.exports = mongoose.model('Order', orderSchema)