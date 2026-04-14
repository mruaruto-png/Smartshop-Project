// ============================================
// ALERT CONTROLLER - Handles all alert operations
// ============================================

const Alert = require('../../../src/Backend/models/Alert');

// @desc    Get all alerts for logged in user
// @route   GET /api/alerts
// @access  Private
exports.getAlerts = async (req, res) => {
  try {
    const alerts = await Alert.find({ userId: req.user.id })
      .sort({ createdAt: -1 }); // Newest first
    
    res.status(200).json({
      success: true,
      count: alerts.length,
      data: alerts
    });
    
  } catch (error) {
    console.error('Get alerts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error fetching alerts'
    });
  }
};

// @desc    Get single alert
// @route   GET /api/alerts/:id
// @access  Private
// @desc    Get single alert
// @route   GET /api/alerts/:id
// @access  Private
exports.getAlert = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Log for debugging
    console.log('Fetching alert with ID:', id);
    console.log('For user:', req.user.id);
    
    // Validate MongoDB ID format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid alert ID format'
      });
    }
    
    const alert = await Alert.findOne({
      _id: id,
      userId: req.user.id
    });
    
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: alert
    });
    
  } catch (error) {
    console.error('Get alert error details:', {
      message: error.message,
      name: error.name,
      stack: error.stack
    });
    
    // Handle specific MongoDB errors
    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'Invalid alert ID format'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error fetching alert'
    });
  }
};

// @desc    Create new alert
// @route   POST /api/alerts
// @access  Private
exports.createAlert = async (req, res) => {
  try {
    const { productName, targetPrice, platform } = req.body;
    
    // Validate input
    if (!productName || !targetPrice) {
      return res.status(400).json({
        success: false,
        message: 'Please provide product name and target price'
      });
    }
    
    // Create alert
    const alert = await Alert.create({
      userId: req.user.id,
      productName,
      targetPrice,
      platform: platform || 'All'
    });
    
    res.status(201).json({
      success: true,
      data: alert
    });
    
  } catch (error) {
    console.error('Create alert error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error creating alert'
    });
  }
};

// @desc    Update alert
// @route   PUT /api/alerts/:id
// @access  Private
exports.updateAlert = async (req, res) => {
  try {
    let alert = await Alert.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found'
      });
    }
    
    // Update fields
    const { productName, targetPrice, platform } = req.body;
    
    if (productName) alert.productName = productName;
    if (targetPrice) alert.targetPrice = targetPrice;
    if (platform) alert.platform = platform;
    
    await alert.save();
    
    res.status(200).json({
      success: true,
      data: alert
    });
    
  } catch (error) {
    console.error('Update alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error updating alert'
    });
  }
};

// @desc    Toggle alert enabled/disabled
// @route   PUT /api/alerts/:id/toggle
// @access  Private
exports.toggleAlert = async (req, res) => {
  try {
    const alert = await Alert.findOne({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found'
      });
    }
    
    // Toggle enabled status
    alert.enabled = !alert.enabled;
    await alert.save();
    
    res.status(200).json({
      success: true,
      data: alert
    });
    
  } catch (error) {
    console.error('Toggle alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error toggling alert'
    });
  }
};

// @desc    Delete alert
// @route   DELETE /api/alerts/:id
// @access  Private
exports.deleteAlert = async (req, res) => {
  try {
    const alert = await Alert.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });
    
    if (!alert) {
      return res.status(404).json({
        success: false,
        message: 'Alert not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Alert deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete alert error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting alert'
    });
  }
};

// @desc    Delete all alerts for user
// @route   DELETE /api/alerts
// @access  Private
exports.deleteAllAlerts = async (req, res) => {
  try {
    await Alert.deleteMany({ userId: req.user.id });
    
    res.status(200).json({
      success: true,
      message: 'All alerts deleted successfully'
    });
    
  } catch (error) {
    console.error('Delete all alerts error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting alerts'
    });
  }
};