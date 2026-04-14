// PRICE HISTORY TRACKER SERVICE - Tracks price changes over time for products

const Product = require('../models/Product');

// Track price history for a product
const trackPriceHistory = async (productId) => {
  try {
    // Find the product
    const product = await Product.findById(productId);
    if (!product) {
      console.log(`❌ Product not found: ${productId}`);
      return false;
    }

    // Check if we already have a price entry for today
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set to start of day

    const todayEntry = product.priceHistory.find(entry => {
      const entryDate = new Date(entry.date);
      entryDate.setHours(0, 0, 0, 0);
      return entryDate.getTime() === today.getTime();
    });

    // If no entry for today, add current price to history
    if (!todayEntry) {
      product.priceHistory.push({
        date: new Date(),
        price: product.price
      });

      // Keep only last 30 days of history to prevent unlimited growth
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      product.priceHistory = product.priceHistory.filter(entry => {
        return new Date(entry.date) >= thirtyDaysAgo;
      });

      // Sort by date (oldest first)
      product.priceHistory.sort((a, b) => new Date(a.date) - new Date(b.date));

      await product.save();
      console.log(`📈 Price history updated for ${product.title}: ₹${product.price}`);
      return true;
    }

    return false; // No update needed
  } catch (error) {
    console.error(`❌ Error tracking price history for product ${productId}:`, error);
    return false;
  }
};

// Track price history for all products
const trackAllProductsPriceHistory = async () => {
  try {
    console.log('📊 Starting price history tracking...');

    // Get all products
    const products = await Product.find({});

    let updatedCount = 0;
    for (const product of products) {
      const updated = await trackPriceHistory(product._id);
      if (updated) updatedCount++;
    }

    console.log(`✅ Price history tracking completed. Updated ${updatedCount} products.`);
  } catch (error) {
    console.error('❌ Error in price history tracker:', error);
  }
};

// Start the price history tracker service
const startPriceHistoryTracker = () => {
  console.log('⏰ Starting SmartShop AI Price History Tracker Service...');

  // Run immediately on startup
  trackAllProductsPriceHistory();

  // Then run every 24 hours (86400000 ms) to track daily prices
  setInterval(trackAllProductsPriceHistory, 24 * 60 * 60 * 1000);

  console.log('🔄 Price history tracker will run every 24 hours');
};

module.exports = { trackPriceHistory, trackAllProductsPriceHistory, startPriceHistoryTracker };