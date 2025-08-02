const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  seller_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Seller',
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    default: 1
  },
  region: {
    type: String,
    required: true
  },
  delivery_time: {
    type: String,
    required: true
  }
}, { timestamps: true }); // Mongoose will automatically create 'createdAt' and 'updatedAt'

module.exports = mongoose.model('Offer', offerSchema);
