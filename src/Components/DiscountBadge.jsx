import React from "react";

export default function DiscountBadge({ price, originalPrice }) {
  const marketEstimate = price * 1.05;
  const inflated = originalPrice > marketEstimate * 1.5;
  const percent = Math.round((1 - price / originalPrice) * 100);

  return (
    <div className="chips">
      {inflated ? (
        <div className="badge badge-warning">
          <span className="badge-icon">⚠️</span>
          Inflated Discount
        </div>
      ) : (
        <div className="badge badge-deal">
          <span className="badge-icon">🏷️</span>
          {percent}% OFF
        </div>
      )}
    </div>
  );
}
