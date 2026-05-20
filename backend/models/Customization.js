const mongoose = require('mongoose')

const customizationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  whatsapp: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  color: {
    type: String,
    required: true
  },
  material: {
    type: String
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'Pending'
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Customization', customizationSchema)