// ============================================
// PRICE ANALYSIS UTILITIES
// Statistical price prediction - no ML needed
// ============================================

/**
 * Analyze price history and generate buying recommendation
 * @param {Array} priceHistory - Array of {date, price} objects
 * @param {number} currentPrice - Current product price
 * @returns {Object} Price analysis with recommendation
 */
export const analyzePrice = (priceHistory, currentPrice) => {
  if (!priceHistory || priceHistory.length === 0) {
    return {
      hasData: false,
      recommendation: 'No price history available',
      trend: 'unknown'
    };
  }

  // Extract just the prices
  const prices = priceHistory.map(h => h.price);

  // Calculate statistics
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  const avgPrice = prices.reduce((sum, p) => sum + p, 0) / prices.length;

  // Calculate trend from last 3 data points
  const recentPrices = prices.slice(-3);
  let trend = 'stable';
  if (recentPrices.length >= 2) {
    const firstHalf = recentPrices.slice(0, Math.ceil(recentPrices.length / 2));
    const secondHalf = recentPrices.slice(Math.ceil(recentPrices.length / 2));
    const firstAvg = firstHalf.reduce((s, p) => s + p, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((s, p) => s + p, 0) / secondHalf.length;

    if (secondAvg < firstAvg - (avgPrice * 0.02)) {
      trend = 'dropping';
    } else if (secondAvg > firstAvg + (avgPrice * 0.02)) {
      trend = 'rising';
    }
  }

  // Generate recommendation
  const percentageFromAvg = ((currentPrice - avgPrice) / avgPrice) * 100;
  const percentageFromMin = ((currentPrice - minPrice) / minPrice) * 100;

  let recommendation, badge, color;

  if (currentPrice <= avgPrice * 0.9) {
    // Current price is 10%+ below average
    recommendation = 'Good time to buy';
    badge = 'BEST DEAL';
    color = '#059669'; // green
  } else if (currentPrice >= avgPrice * 1.1) {
    // Current price is 10%+ above average
    recommendation = 'Prices are high, wait for a drop';
    badge = 'WAIT';
    color = '#dc2626'; // red
  } else {
    // Current price is within 10% of average
    recommendation = 'Fair price - buy if you need it now';
    badge = 'FAIR';
    color = '#d97706'; // amber
  }

  return {
    hasData: true,
    minPrice,
    maxPrice,
    avgPrice,
    currentPrice,
    percentageFromAvg: Math.round(percentageFromAvg),
    percentageFromMin: Math.round(percentageFromMin),
    trend,
    recommendation,
    badge,
    color
  };
};

/**
 * Format currency for display
 * @param {number} amount - Amount in PKR
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
  return `PKR ${amount.toLocaleString('en-PK')}`;
};

export default { analyzePrice, formatCurrency };
