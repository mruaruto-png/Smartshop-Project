import React from "react";

export default function ReviewSummary({ reviews = [] }) {
  const suspicious = detectSuspicious(reviews);
  const unique = Array.from(new Set(reviews.map(r => r.text)));
  unique.sort((a,b) => b.length - a.length);
  const top = unique.slice(0,3);

  return (
    <div className="card review-summary-card">
      <div className="review-header">
        <div className="review-title">
          <span className="review-icon">⭐</span>
          Review Summary
        </div>
        {suspicious && (
          <div className="review-warning">
            <span className="warning-icon">⚠️</span>
            Possible fake reviews detected
          </div>
        )}
      </div>

      <div className="review-content">
        {top.map((t,i)=>(
          <div key={i} className="review-item">
            <span className="review-bullet">•</span>
            <span className="review-text">{t.length>250? t.slice(0,250)+"..." : t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function detectSuspicious(reviews){
  if(reviews.length < 6) return false;
  const texts = reviews.map(r => r.text.trim().toLowerCase());
  const uniques = new Set(texts);
  if(uniques.size / texts.length < 0.6) return true;
  const short5 = reviews.filter(r => r.rating >= 4 && r.text.length < 30).length;
  return short5 > Math.max(3, reviews.length * 0.25);
}
