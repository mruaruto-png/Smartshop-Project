// src/components/ProductSearch.jsx
import React, { useState } from "react";
import api from "../services/api";

export default function ProductSearch({ onSearchResults, onSearchStart }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (!query.trim()) {
      setError('Please enter a search term');
      return;
    }
    
    setLoading(true);
    setError('');
    
    if (onSearchStart) onSearchStart();
    
    try {
      const response = await api.products.search(query);
      
      if (onSearchResults) {
        onSearchResults(response.data || []);
      }
      
      if (response.data.length === 0) {
        setError('No products found');
      }
      
    } catch (err) {
      setError(err.message || 'Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSearch} style={{ width: '100%' }}>
      <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
        <input
          className="input"
          placeholder="Search product (e.g. iPhone 13)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ 
            flex: 1, 
            padding: '12px 16px',
            fontSize: '16px',
            borderRadius: '8px',
            border: '1px solid #333',
            background: '#0a0a0a',
            color: 'white'
          }}
        />
        <button 
          className="btn" 
          type="submit" 
          disabled={loading}
          style={{ padding: '12px 24px' }}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
      {error && (
        <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '8px', textAlign: 'center' }}>
          {error}
        </p>
      )}
    </form>
  );
}