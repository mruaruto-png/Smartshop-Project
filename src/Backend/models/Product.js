
// PRODUCT MODEL - CommonJS Version

const mongoose = require('mongoose');

const priceHistorySchema = new mongoose.Schema({
  date: Date,
  price: Number
}, { _id: false });

const reviewSchema = new mongoose.Schema({
  text: String,
  rating: Number,
  date: Date
}, { _id: false });

const productSchema = new mongoose.Schema({
  id: Number,
  title: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  originalPrice: Number,
  platform: {
    type: String,
    enum: ['Daraz', 'OLX', 'AliExpress', 'Other'],
    default: 'Other'
  },
  thumbnail: String,
  rating: Number,
  description: String,
  category: String,
  priceHistory: [priceHistorySchema],
  reviews: [reviewSchema],
  discountPercentage: Number,
  isInflatedDiscount: Boolean,
  trustScore: {
    type: Number,
    default: 70
  }
}, {
  timestamps: true
});

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
