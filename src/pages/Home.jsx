// src/pages/Home.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductSearch from "../Components/ProductSearch";
import ProductCard from "../Components/ProductCard";
import api from "../services/api";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Shop All states
  const [selectedPlatform, setSelectedPlatform] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [sortBy, setSortBy] = useState("featured");
  const [searchResults, setSearchResults] = useState(null);

  const platforms = ["All", "Daraz", "OLX", "AliExpress"];

  // Load products from API on mount
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await api.products.getAll();
      console.log('Products loaded:', response.data?.length);
      setProducts(response.data || []);
      setFilteredProducts(response.data || []);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ===== SHOP ALL FILTER FUNCTIONS =====
  const applyFilters = () => {
    let filtered = searchResults || products;

    // Platform filter
    if (selectedPlatform !== "All") {
      filtered = filtered.filter(product => product.platform === selectedPlatform);
    }

    // Price range filter
    filtered = filtered.filter(
      product => product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // featured - keep original order
        break;
    }

    setFilteredProducts(filtered);
  };

  useEffect(() => {
    applyFilters();
  }, [selectedPlatform, priceRange, sortBy, searchResults, products]);

  const handleSearch = (results) => {
    setSearchResults(results);
  };

  const clearFilters = () => {
    setSelectedPlatform("All");
    setPriceRange([0, 500000]);
    setSortBy("featured");
    setSearchResults(null);
  };

  // ===== HOW IT WORKS CONTENT =====
  const features = [
    {
      icon: "🔍",
      title: "Smart Product Search",
      description: "Search across multiple products simultaneously with AI-powered results that understand your intent.",
      steps: [
        "Enter product name or keywords",
        "AI analyzes and expands your search",
        "Get results from Daraz, Amazon, OLX and more"
      ]
    },
    {
      icon: "📊",
      title: "Price Intelligence",
      description: "Our AI tracks price history and predicts future trends to ensure you buy at the right time.",
      steps: [
        "Historical price analysis",
        "Price drop predictions",
        "Inflation and discount monitoring"
      ]
    },
    {
      icon: "🛡️",
      title: "Fraud Detection",
      description: "Advanced algorithms detect fake discounts, suspicious sellers, and manipulated reviews.",
      steps: [
        "Discount authenticity verification",
        "Seller credibility scoring",
        "Review manipulation detection"
      ]
    },
    {
      icon: "⭐",
      title: "Review Analysis",
      description: "Natural Language Processing filters out fake reviews and summarizes genuine customer feedback.",
      steps: [
        "Sentiment analysis of reviews",
        "Fake review filtering",
        "Key insights extraction"
      ]
    },
    {
      icon: "🔔",
      title: "Smart Alerts",
      description: "Get notified when products reach your target price or when we detect suspicious activity.",
      steps: [
        "Custom price targets",
        "Fraud alert notifications",
        "Best time to buy recommendations"
      ]
    },
    {
      icon: "💡",
      title: "AI Recommendations",
      description: "Personalized suggestions based on your shopping behavior and market trends.",
      steps: [
        "Alternative product suggestions",
        "Price trend insights",
        "Personalized deal matching"
      ]
    }
  ];

  const workflowSteps = [
    {
      step: 1,
      title: "Search & Discover",
      description: "Find products across all major Pakistani marketplaces in one search"
    },
    {
      step: 2,
      title: "AI Analysis",
      description: "Our algorithms analyze prices, reviews, and seller credibility in real-time"
    },
    {
      step: 3,
      title: "Get Insights",
      description: "Receive smart recommendations about best time to buy and potential risks"
    },
    {
      step: 4,
      title: "Shop Confidently",
      description: "Make informed decisions with AI-powered protection against scams"
    }
  ];

  return (
    <div className="home-page">
     {/* ===== SECTION 1: HERO & SEARCH ===== */}
<section className="hero-centered" role="region" aria-label="Search">
  <div className="hero-inner">
    <div className="hero-card">
      <div className="hero-head">
        <h1 className="hero-title">Search products across marketplaces</h1>
        <p className="search-slogan">
          Compare prices, check discounts and read review summaries — fast and minimal.
        </p>
      </div>
      
      {/* Description and Buttons - FIXED LAYOUT */}
      <div style={{ marginTop: '20px', marginBottom: '20px' }}>
        <p style={{ color: '#a0a0a0', lineHeight: '1.6', marginBottom: '20px' }}>
          SmartShop AI helps you compare prices, detect inflated discounts, and choose the best product from local marketplaces.
          Minimal design, honest information.
        </p>
        
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            className="btn" 
            onClick={() => {
              const shopSection = document.querySelector('.shop-layout');
              if (shopSection) {
                shopSection.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            Shop all
          </button>
          <button 
            className="btn ghost" 
            onClick={() => {
              const howItWorks = document.querySelector('.how-it-works-section');
              if (howItWorks) {
                howItWorks.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          >
            How it works
          </button>
        </div>
      </div>

      <div className="hero-search">
        <ProductSearch onSearchResults={handleSearch} />
      </div>

      <div className="hero-foot small-muted">
        Tip: Search for products like "iPhone", "Samsung", or "Laptop"
      </div>
    </div>
  </div>
</section>

      {/* ===== SECTION 2: FEATURED PRODUCTS ===== */}
      <main className="container featured-section">
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          {searchResults && (
            <button onClick={clearFilters} className="btn btn-ghost-sm">
              Clear Search
            </button>
          )}
        </div>

        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : error ? (
          <div className="error-state">
            <p>{error}</p>
          </div>
        ) : (
          <div className="grid">
            {(searchResults ? filteredProducts : products.slice(0, 6)).map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </main>

    {/* ===== SECTION 3: DIVIDER ===== */}
<div style={{ 
  maxWidth: '1200px', 
  margin: '80px auto 60px', 
  padding: '0 24px',
  textAlign: 'center'
}}>
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    gap: '20px'
  }}>
    <div style={{ 
      flex: 1, 
      height: '1px', 
      background: 'linear-gradient(90deg, transparent, #333, transparent)'
    }}></div>
    <span style={{ 
      fontSize: '14px', 
      fontWeight: 600, 
      color: '#888',
      letterSpacing: '2px',
      textTransform: 'uppercase'
    }}>
      Explore All Products
    </span>
    <div style={{ 
      flex: 1, 
      height: '1px', 
      background: 'linear-gradient(90deg, transparent, #333, transparent)'
    }}></div>
  </div>
</div>
      {/* ===== SECTION 4: SHOP ALL - FULL SHOPPING EXPERIENCE ===== */}
      <section className="container shop-section">
        <header className="shop-header">
          <h1 className="shop-title">Shop All Products</h1>
          <p className="shop-subtitle">
            Browse and compare products with AI-powered insights.
          </p>
        </header>

        <div className="shop-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filters-card">
              <div className="filters-header">
                <h3 className="filters-title">Filters</h3>
                <button
                  className="btn btn-ghost-xs"
                  onClick={clearFilters}
                >
                  Clear All
                </button>
              </div>

              {/* Platform Filter */}
              <div className="filter-section">
                <label className="filter-label">Platform</label>
                <div className="platform-options">
                  {platforms.map(platform => (
                    <button
                      key={platform}
                      className={`platform-chip ${selectedPlatform === platform ? 'active' : ''}`}
                      onClick={() => setSelectedPlatform(platform)}
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range Filter */}
              <div className="filter-section">
                <label className="filter-label">
                  Price Range: PKR {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()}
                </label>
                <div className="price-range-inputs">
                  <input
                    type="number"
                    className="input input-sm"
                    placeholder="Min"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  />
                  <span className="range-separator">to</span>
                  <input
                    type="number"
                    className="input input-sm"
                    placeholder="Max"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  />
                </div>
              </div>

              {/* AI Features */}
              <div className="filter-section">
                <label className="filter-label">Smart Features</label>
                <div className="ai-features">
                  <div className="ai-feature">
                    <div className="ai-badge best-deal">Best Deal</div>
                    <span className="small-muted">AI-recommended best value</span>
                  </div>
                  <div className="ai-feature">
                    <div className="ai-badge price-drop">Price Drop Alert</div>
                    <span className="small-muted">Prices falling soon</span>
                  </div>
                  <div className="ai-feature">
                    <div className="ai-badge trusted">Trusted Seller</div>
                    <span className="small-muted">Verified sellers only</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="products-main">
            <div className="products-header">
              <div className="results-info">
                <span className="results-count">
                  Showing {filteredProducts.length} of {products.length} products
                </span>
              </div>
              <div className="sort-options">
                <label className="sort-label">Sort by:</label>
                <select
                  className="input input-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Best Rated</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="loading-state">
                <div className="spinner"></div>
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid">
                {filteredProducts.map(product => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h3 className="empty-state-title">No products found</h3>
                <p className="empty-state-text">Try adjusting your filters to see more results</p>
                <button className="btn" onClick={clearFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </section>

      {/* ===== SECTION 5: HOW IT WORKS ===== */}
      <section className="how-it-works-section">
        <div className="container">
          {/* Hero Section */}
          <header className="how-it-works-hero">
            <h1 className="how-title">How SmartShop AI Works</h1>
            <p className="how-subtitle">
              Your intelligent shopping assistant that saves you money, time, and protects you from online shopping scams
            </p>
          </header>

          {/* Workflow Steps */}
          <section className="workflow-section">
            <h2 className="workflow-title">Simple 4-Step Process</h2>
            <div className="workflow-steps">
              {workflowSteps.map((item, index) => (
                <div key={item.step} className="workflow-step">
                  <div className="step-number">{item.step}</div>
                  <div className="step-content">
                    <h3 className="step-title">{item.title}</h3>
                    <p className="step-description">{item.description}</p>
                  </div>
                  {index < workflowSteps.length - 1 && (
                    <div className="step-connector"></div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Features Grid */}
          <section className="features-section">
            <h2 className="features-title">AI-Powered Features</h2>
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">{feature.icon}</div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                  <ul className="feature-steps">
                    {feature.steps.map((step, stepIndex) => (
                      <li key={stepIndex} className="feature-step-item">
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Benefits Section */}
          <section className="benefits-section">
            <div className="benefits-card">
              <h2 className="benefits-title">Why Choose SmartShop AI?</h2>
              <div className="benefits-grid">
                <div className="benefit-item">
                  <div className="benefit-icon">💰</div>
                  <div className="benefit-content">
                    <div className="benefit-head">Save Money</div>
                    <div className="benefit-text">Buy at the right time with price predictions</div>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">⏱️</div>
                  <div className="benefit-content">
                    <div className="benefit-head">Save Time</div>
                    <div className="benefit-text">Compare across marketplaces in one click</div>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">🛡️</div>
                  <div className="benefit-content">
                    <div className="benefit-head">Shop Safely</div>
                    <div className="benefit-text">AI protection against scams and fake reviews</div>
                  </div>
                </div>
                <div className="benefit-item">
                  <div className="benefit-icon">🤖</div>
                  <div className="benefit-content">
                    <div className="benefit-head">Smart Decisions</div>
                    <div className="benefit-text">Data-driven insights for confident shopping</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

                {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-card">
            <h2 className="cta-title">Ready to Shop Smarter?</h2>
            <p className="cta-text">
              Join thousands of smart shoppers who save money and avoid scams with AI
            </p>
            <div className="cta-actions" style={{ 
              display: 'flex', 
              gap: '16px', 
              justifyContent: 'center', 
              alignItems: 'center',
              flexWrap: 'wrap'
            }}>
              <button
                className="btn"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{ 
                  minWidth: '160px',
                  padding: '12px 28px',
                  fontSize: '16px',
                  textAlign: 'center'
                }}
              >
                Start Shopping
              </button>
              <Link 
                className="btn btn-ghost" 
                to="/alerts"
                style={{ 
                  minWidth: '160px',
                  padding: '12px 28px',
                  fontSize: '16px',
                  textAlign: 'center',
                  display: 'inline-block'
                }}
              >
                Set Price Alerts
              </Link>
            </div>
          </div>
        </section>
      </div>
    </section>

         {/* ===== SECTION 6: BACK TO TOP ===== */}
      <div className="back-to-top" style={{ 
        textAlign: 'center', 
        padding: '30px 0 20px',
        marginTop: '20px',
        borderTop: '1px solid #333',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        <button
          className="btn btn-ghost"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ 
            display: 'inline-block',
            margin: '0 auto',
            minWidth: '140px',
            textAlign: 'center'
          }}
        >
          ↑ Back to Top
        </button>
      </div>
    </div>
  );
}
