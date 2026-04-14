// src/Components/PriceInsight.jsx
import React from "react";
import { analyzePrice, formatCurrency } from "../utils/priceAnalysis";

export default function PriceInsight({ priceHistory, currentPrice }) {
  const analysis = analyzePrice(priceHistory, currentPrice);

  if (!analysis.hasData) {
    return null;
  }

  return (
    <div className="price-insight-card">
      {/* Header with badge */}
      <div className="price-insight-header">
        <span className="price-insight-badge" style={{ color: analysis.color }}>
          {analysis.badge}
        </span>
        <span className="price-insight-label">AI Price Analysis</span>
      </div>

      {/* Main content */}
      <div className="price-insight-content">
        {/* Recommendation */}
        <div className="price-insight-recommendation">
          {analysis.recommendation}
        </div>

        {/* Stats grid */}
        <div className="price-insight-stats">
          <div className="price-stat">
            <div className="price-stat-label">LOWEST</div>
            <div className="price-stat-value price-stat-low">
              {formatCurrency(analysis.minPrice)}
            </div>
          </div>
          <div className="price-stat">
            <div className="price-stat-label">AVERAGE</div>
            <div className="price-stat-value">
              {formatCurrency(Math.round(analysis.avgPrice))}
            </div>
          </div>
          <div className="price-stat">
            <div className="price-stat-label">HIGHEST</div>
            <div className="price-stat-value price-stat-high">
              {formatCurrency(analysis.maxPrice)}
            </div>
          </div>
        </div>

        {/* Trend indicator */}
        <div className={`price-trend-indicator trend-${analysis.trend}`}>
          <span className="price-trend-icon">
            {analysis.trend === 'dropping' ? '📉' :
             analysis.trend === 'rising' ? '📈' : '➡️'}
          </span>
          <span className="price-trend-text">
            {analysis.trend === 'dropping' ? 'Prices are dropping - might get cheaper' :
             analysis.trend === 'rising' ? 'Prices are rising - buy soon' :
             'Prices are stable'}
          </span>
        </div>

        {/* Percentage from lowest */}
        {analysis.percentageFromMin > 0 && (
          <div className="price-percentage-info">
            Current price is <span className={analysis.percentageFromMin > 10 ? 'price-pct-high' : 'price-pct-low'}>
              {analysis.percentageFromMin > 0 ? '+' : ''}{analysis.percentageFromMin}%
            </span> above the lowest recorded price
          </div>
        )}
      </div>
    </div>
  );
}
