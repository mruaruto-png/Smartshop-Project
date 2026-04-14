
// ALERT MODEL - Stores price alerts for users

const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  // Who owns this alert? (Reference to User)
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Alert must belong to a user']
  },
  
  // Product details
  productName: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  
  targetPrice: {
    type: Number,
    required: [true, 'Please provide a target price'],
    min: [1, 'Target price must be greater than 0']
  },
  
  // Platform selection
  platform: {
    type: String,
    enum: ['Daraz', 'OLX', 'All'],
    default: 'All'
  },
  
  // Alert status
  enabled: {
    type: Boolean,
    default: true
  },
  
  // When was it last triggered?
  lastTriggered: {
    type: Date,
    default: null
  },
  
  // How many times has it been triggered?
  triggerCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true  // Automatically add createdAt and updatedAt
});

//  INDEXES 
// Make queries faster
alertSchema.index({ userId: 1, createdAt: -1 });  // Get user's alerts, newest first
alertSchema.index({ productName: 'text' });       // Enable text search on product name

//  STATIC METHODS 
// Find all alerts for a specific user
alertSchema.statics.findByUser = function(userId) {
  return this.find({ userId }).sort({ createdAt: -1 });
};

// Find enabled alerts for a specific product
alertSchema.statics.findEnabledForProduct = function(productName) {
  return this.find({
    productName: { $regex: productName, $options: 'i' },
    enabled: true
  });
};

//  INSTANCE METHODS 
// Toggle alert on/off
alertSchema.methods.toggle = function() {
  this.enabled = !this.enabled;
  return this.save();
};

// Record that alert was triggered
alertSchema.methods.triggered = function() {
  this.lastTriggered = new Date();
  this.triggerCount += 1;
  return this.save();
};

const Alert = mongoose.model('Alert', alertSchema);

module.exports = Alert;