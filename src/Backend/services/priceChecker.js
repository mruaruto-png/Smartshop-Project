// PRICE CHECKER SERVICE - Monitors product prices and triggers alerts

const Alert = require('../models/Alert');
const Product = require('../models/Product');
const { getProductsByPlatform } = require('../controllers/productController');

// Check all enabled alerts against current product prices
const checkAlerts = async () => {
  try {
    console.log('🔍 Starting price check cycle...');

    // Get all enabled alerts
    const alerts = await Alert.find({ enabled: true }).populate('userId');

    if (alerts.length === 0) {
      console.log('📭 No enabled alerts to check');
      return;
    }

    console.log(`🔔 Checking ${alerts.length} enabled alerts...`);

    // Group alerts by product name to minimize database queries
    const alertsByProduct = {};
    alerts.forEach(alert => {
      const productName = alert.productName.toLowerCase();
      if (!alertsByProduct[productName]) {
        alertsByProduct[productName] = [];
      }
      alertsByProduct[productName].push(alert);
    });

    // Check each unique product
    for (const [productName, productAlerts] of Object.entries(alertsByProduct)) {
      try {
        // Search for products matching this name
        const products = await Product.find({
          title: { $regex: productName, $options: 'i' }
        }).limit(10);

        if (products.length === 0) {
          console.log(`🔍 No products found for: ${productName}`);
          continue;
        }

        // Check each alert for this product
        for (const alert of productAlerts) {
          try {
            // Find the best matching product (exact platform match preferred)
            let matchingProduct = null;

            // First try to find exact platform match
            if (alert.platform !== 'All') {
              matchingProduct = products.find(p =>
                p.platform.toLowerCase() === alert.platform.toLowerCase()
              );
            }

            // If no exact platform match, take first product
            if (!matchingProduct) {
              matchingProduct = products[0];
            }

            if (!matchingProduct) continue;

            // Check if current price meets target price
            const currentPrice = matchingProduct.price;
            const targetPrice = alert.targetPrice;

            // Trigger alert if current price <= target price
            if (currentPrice <= targetPrice) {
              // Check if we've already triggered recently (avoid spam)
              const now = new Date();
              const lastTriggered = alert.lastTriggered || new Date(0);
              const hoursSinceLastTrigger = (now - lastTriggered) / (1000 * 60 * 60);

              // Only trigger if at least 1 hour has passed since last trigger
              if (hoursSinceLastTrigger >= 1 || alert.lastTriggered === null) {
                console.log(`🎯 ALERT TRIGGERED: ${alert.productName} is now ₹${currentPrice} (target: ₹${targetPrice})`);

                // Update alert with trigger info
                alert.lastTriggered = now;
                alert.triggerCount += 1;
                await alert.save();

                // TODO: Send notification (email, push, etc.)
                // For now, just log it
                console.log(`📧 Notification would be sent to ${alert.userId.email}`);
              }
            }
          } catch (alertError) {
            console.error(`❌ Error processing alert ${alert._id}:`, alertError.message);
          }
        }
      } catch (productError) {
        console.error(`❌ Error searching for product ${productName}:`, productError.message);
      }
    }

    console.log('✅ Price check cycle completed');
  } catch (error) {
    console.error('❌ Error in price checker:', error);
  }
};

// Start the price checker service
const startPriceChecker = () => {
  console.log('⏰ Starting SmartShop AI Price Checker Service...');

  // Run immediately on startup
  checkAlerts();

  // Then run every 5 minutes (300000 ms)
  setInterval(checkAlerts, 5 * 60 * 1000);

  console.log('🔄 Price checker will run every 5 minutes');
};

module.exports = { checkAlerts, startPriceChecker };