import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <div className="card" style={{
      background: '#1a1a1a',
      borderRadius: '12px',
      padding: '16px',
      transition: 'transform 0.2s ease'
    }}>
      <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={product.thumbnail || 'https://via.placeholder.com/300'} 
          alt={product.title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '8px',
            marginBottom: '12px'
          }}
        />
        <h3 style={{
          fontSize: '16px',
          margin: '10px 0',
          color: '#ffffff',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {product.title}
        </h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#E8175D' }}>
            PKR {product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span style={{ textDecoration: 'line-through', color: '#888', fontSize: '12px' }}>
              PKR {product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>
        <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#888' }}>
          <span>⭐ {product.rating || 'N/A'}</span>
          <span>{product.platform}</span>
        </div>
      </Link>
    </div>
  );
}