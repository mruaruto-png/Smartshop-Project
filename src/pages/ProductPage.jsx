// src/pages/ProductPage.jsx
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import PriceHistory from "../components/PriceHistory";
import ReviewSummary from "../components/ReviewSummary";
import PriceInsight from "../Components/PriceInsight";

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await api.products.getById(id);
      setProduct(response.data);
    } catch (err) {
      setError(err.message || "Failed to load product");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "50px" }}>
        <p>Loading product details...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container" style={{ textAlign: "center", padding: "50px" }}>
        <h2>Product not found</h2>
        <p>{error || "The product you're looking for doesn't exist."}</p>
        <a href="/" className="btn" style={{ marginTop: "20px" }}>
          Back to Home
        </a>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="product-page" style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr", 
        gap: "30px",
        marginTop: "30px"
      }}>
        {/* Left Column - Image */}
        <div>
          <img 
            className="product-media" 
            src={product.thumbnail || "https://via.placeholder.com/600x400?text=No+Image"} 
            alt={product.title}
            style={{ width: "100%", borderRadius: "8px" }}
          />
          
          {product.priceHistory && product.priceHistory.length > 0 && (
            <div style={{ marginTop: "18px" }}>
              <PriceInsight
                priceHistory={product.priceHistory}
                currentPrice={product.price}
              />
              <div style={{ marginTop: "18px" }}>
                <PriceHistory series={product.priceHistory} />
              </div>
            </div>
          )}
        </div>

        {/* Right Column - Details */}
        <aside className="product-info">
          <h2>{product.title}</h2>
          
          <div className="meta small-muted" style={{ marginBottom: "10px" }}>
            Platform: {product.platform}
          </div>
          
          <div style={{ marginTop: "12px", fontSize: "24px", fontWeight: 700 }}>
            PKR {product.price.toLocaleString()}
          </div>
          
          {product.originalPrice && product.originalPrice > product.price && (
            <div style={{ color: "#666", marginTop: "5px" }}>
              <span style={{ textDecoration: "line-through", marginRight: "10px" }}>
                PKR {product.originalPrice.toLocaleString()}
              </span>
              <span style={{ color: "#4caf50", fontWeight: 600 }}>
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </div>
          )}
          
          {product.description && (
            <div style={{ marginTop: "20px" }}>
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
          )}
          
          <div style={{ marginTop: "18px", display: "flex", gap: "12px" }}>
            <button className="btn" style={{ flex: 1 }}>Buy Now</button>
            <button className="btn ghost" style={{ flex: 1 }}>Add to Cart</button>
          </div>

          {product.reviews && product.reviews.length > 0 && (
            <div style={{ marginTop: "22px" }}>
              <h3>Reviews</h3>
              <ReviewSummary reviews={product.reviews} />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}