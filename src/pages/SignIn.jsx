// src/pages/SignIn.jsx
import { Link } from 'react-router-dom';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function SignIn() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('signin'); // 'signin' or 'signup'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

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
      if (mode === 'signup') {
        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
          throw new Error('Passwords do not match');
        }
        
        // Call signup API
        const response = await api.auth.signup({
          name: formData.name,
          email: formData.email,
          password: formData.password
        });
        
        // Save token to localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        
        setSuccess('Account created successfully!');
        setTimeout(() => navigate('/profile'), 1500);
        
      } else {
        // Call signin API
        const response = await api.auth.signin({
          email: formData.email,
          password: formData.password
        });
        
        // Save token to localStorage
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
        
        setSuccess('Logged in successfully!');
        setTimeout(() => navigate('/profile'), 1500);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ maxWidth: '500px', marginTop: '50px' }}>
      <div className="card">
        <h2>{mode === 'signin' ? 'Sign In' : 'Create Account'}</h2>
        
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
        
        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input"
                placeholder="Enter your name"
              />
            </div>
          )}
          
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="input"
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group" style={{ marginBottom: '15px' }}>
            <label>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="input"
              placeholder="Enter your password"
            />
          </div>
          
          {mode === 'signup' && (
            <div className="form-group" style={{ marginBottom: '15px' }}>
              <label>Confirm Password:</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="input"
                placeholder="Confirm your password"
              />
            </div>
          )}
          
          <button 
            type="submit" 
            className="btn" 
            disabled={loading}
            style={{ width: '100%', marginBottom: '10px' }}
          >
            {loading ? 'Processing...' : (mode === 'signin' ? 'Sign In' : 'Sign Up')}
          </button>
          
          <button 
            type="button" 
            className="btn ghost" 
            onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
            style={{ width: '100%' }}
          >
            {mode === 'signin' ? 'Need an account? Sign Up' : 'Have an account? Sign In'}
          </button>
          <div style={{ textAlign: 'right', marginTop: '8px' }}>
  <Link to="/forgot-password" style={{ color: '#E8175D', fontSize: '14px', textDecoration: 'none' }}>
    Forgot Password?
  </Link>
</div>
        </form>
      </div>
    </div>
  );
}