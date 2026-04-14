import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const response = await fetch('http://localhost:5000/api/auth/forgotpassword', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      const data = await response.json();
      
      if (data.success) {
        setMessage(data.message || 'Reset email sent! Check your inbox.');
        setEmail('');
      } else {
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      setError('Server error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a33', padding: '20px', borderRadius: '20px' }}>
      <div style={{ maxWidth: '450px', width: '100%', backgroundColor: '#1a1a1a', borderRadius: '16px', padding: '40px', border: '1px solid #333' }}>
        <h1 style={{ color: 'white', marginBottom: '8px', fontSize: '28px' }}>Forgot Password?</h1>
        <p style={{ color: '#888', marginBottom: '32px' }}>Enter your email to receive a reset link.</p>
        
        {message && (
          <div style={{ backgroundColor: 'rgba(76, 175, 80, 0.1)', border: '1px solid #4caf50', borderRadius: '8px', padding: '12px', marginBottom: '20px', color: '#4caf50' }}>
            {message}
          </div>
        )}
        
        {error && (
          <div style={{ backgroundColor: 'rgba(220, 38, 38, 0.1)', border: '1px solid #dc2626', borderRadius: '8px', padding: '12px', marginBottom: '20px', color: '#dc2626' }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#0a0a0a26',
              border: '1px solid #333',
              borderRadius: '8px',
              color: 'white',
              fontSize: '16px',
              marginBottom: '20px'
            }}
          />
          
          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#E8175D',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            {loading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        
        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <Link to="/signin" style={{ color: '#888', textDecoration: 'none' }}>← Back to Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;