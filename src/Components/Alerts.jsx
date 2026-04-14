// src/components/Alerts.jsx
import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [formData, setFormData] = useState({
    productName: '',
    targetPrice: '',
    platform: 'All'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch alerts on component mount
  useEffect(() => {
    fetchAlerts();
  }, []);

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      const response = await api.alerts.getAll();
      setAlerts(response.data || []);
    } catch (err) {
      setError('Failed to fetch alerts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.alerts.create({
        productName: formData.productName,
        targetPrice: Number(formData.targetPrice),
        platform: formData.platform
      });
      
      // Add new alert to list
      setAlerts([response.data, ...alerts]);
      
      // Clear form
      setFormData({
        productName: '',
        targetPrice: '',
        platform: 'All'
      });
      
      setSuccess('Alert created successfully!');
      setTimeout(() => setSuccess(''), 3000);
      
    } catch (err) {
      setError(err.message || 'Failed to create alert');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (alertId) => {
    try {
      const response = await api.alerts.toggle(alertId);
      
      // Update alert in list
      setAlerts(alerts.map(alert => 
        alert._id === alertId ? response.data : alert
      ));
      
    } catch (err) {
      setError('Failed to toggle alert');
    }
  };

  const handleDelete = async (alertId) => {
    if (!window.confirm('Are you sure you want to delete this alert?')) return;
    
    try {
      await api.alerts.delete(alertId);
      
      // Remove from list
      setAlerts(alerts.filter(alert => alert._id !== alertId));
      setSuccess('Alert deleted successfully!');
      setTimeout(() => setSuccess(''), 3000);
      
    } catch (err) {
      setError('Failed to delete alert');
    }
  };

  return (
    <div className="alerts-container">
      {/* Show messages */}
      {error && (
        <div className="alert error" style={{ background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
          ❌ {error}
        </div>
      )}
      
      {success && (
        <div className="alert success" style={{ background: '#e8f5e9', color: '#2e7d32', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
          ✅ {success}
        </div>
      )}

      {/* Create Alert Form */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <h3>Create New Price Alert</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Product Name:</label>
            <input
              type="text"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
              className="input"
              placeholder="e.g., iPhone 13"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Target Price (PKR):</label>
            <input
              type="number"
              name="targetPrice"
              value={formData.targetPrice}
              onChange={handleChange}
              required
              className="input"
              placeholder="e.g., 75000"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Platform:</label>
            <select
              name="platform"
              value={formData.platform}
              onChange={handleChange}
              className="input"
            >
              <option value="All">All Platforms</option>
              <option value="Daraz">Daraz</option>
              <option value="OLX">OLX</option>
            </select>
          </div>
          
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Creating...' : 'Create Alert'}
          </button>
        </form>
      </div>

      {/* Alerts List */}
      <div className="card">
        <h3>Your Alerts</h3>
        {loading && <p>Loading alerts...</p>}
        
        {alerts.length === 0 && !loading && (
          <p className="text-muted">No alerts yet. Create one above!</p>
        )}
        
        <div className="alerts-list">
          {alerts.map(alert => (
            <div key={alert._id} className="alert-item" style={{ 
              border: '1px solid #ddd', 
              padding: '15px', 
              marginBottom: '10px',
              borderRadius: '4px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              background: alert.enabled ? '#f9f9f9' : '#eee'
            }}>
              <div>
                <h4 style={{ margin: '0 0 5px 0' }}>{alert.productName}</h4>
                <p style={{ margin: '0', color: '#666' }}>
                  Target: PKR {alert.targetPrice.toLocaleString()} | 
                  Platform: {alert.platform}
                </p>
                <small style={{ color: '#999' }}>
                  Created: {new Date(alert.createdAt).toLocaleDateString()}
                </small>
              </div>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleToggle(alert._id)}
                  className={`btn ${alert.enabled ? '' : 'ghost'}`}
                  style={{ padding: '5px 10px' }}
                >
                  {alert.enabled ? 'Enabled' : 'Disabled'}
                </button>
                
                <button
                  onClick={() => handleDelete(alert._id)}
                  className="btn ghost"
                  style={{ padding: '5px 10px', color: '#c62828' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}