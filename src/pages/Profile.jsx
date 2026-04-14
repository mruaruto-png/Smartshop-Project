// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    preferredPlatforms: []
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const platforms = ['Daraz', 'OLX', 'All'];

  // Load user data on mount
  useEffect(() => {
    loadUserProfile();
  }, []);

  const loadUserProfile = async () => {
    try {
      setLoading(true);
      const response = await api.auth.getMe();
      setUser(response.user);
      setFormData({
        name: response.user.name || '',
        email: response.user.email || '',
        preferredPlatforms: response.user.preferredPlatforms || ['All']
      });
    } catch (err) {
      setError('Failed to load profile');
      // If unauthorized, redirect to login
      if (err.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/signin');
      }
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

  const handlePlatformToggle = (platform) => {
    const updated = formData.preferredPlatforms.includes(platform)
      ? formData.preferredPlatforms.filter(p => p !== platform)
      : [...formData.preferredPlatforms, platform];
    
    setFormData({
      ...formData,
      preferredPlatforms: updated
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    
    try {
      const response = await api.auth.updateProfile({
        name: formData.name,
        email: formData.email,
        preferredPlatforms: formData.preferredPlatforms
      });
      
      setUser(response.user);
      localStorage.setItem('user', JSON.stringify(response.user));
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
      
    } catch (err) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/signin');
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '50px' }}>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: '600px', marginTop: '30px' }}>
      <div className="card">
        <h2>Your Profile</h2>
        
        {error && (
          <div style={{ background: '#ffebee', color: '#c62828', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
            ❌ {error}
          </div>
        )}
        
        {success && (
          <div style={{ background: '#e8f5e9', color: '#2e7d32', padding: '10px', borderRadius: '4px', marginBottom: '15px' }}>
            ✅ {success}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="input"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="input"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Preferred Platforms:</label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
              {platforms.map(platform => (
                <label key={platform} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <input
                    type="checkbox"
                    checked={formData.preferredPlatforms.includes(platform)}
                    onChange={() => handlePlatformToggle(platform)}
                  />
                  {platform}
                </label>
              ))}
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" className="btn" disabled={saving}>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            
            <button type="button" className="btn ghost" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </form>
        
     {user && (
  <div className="profile-status-box">
    <p>
      <strong>Account Status:</strong> 
      <span className={user.verified ? 'verified-badge verified-true' : 'verified-badge verified-false'}>
        {user.verified ? ' ✅ Verified' : ' ❌ Not Verified'}
      </span>
    </p>
    <p>
      <strong>Member since:</strong> 
      <span className="member-date">{new Date(user.createdAt).toLocaleDateString()}</span>
    </p>
  </div>
)}
      </div>
    </div>
  );
}