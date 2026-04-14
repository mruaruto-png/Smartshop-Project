import React, { useEffect, useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';

export default function VerifyEmail() {
  const { token } = useParams();
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');
  const hasVerified = useRef(false); // Prevent double verification
  const params = new URLSearchParams(window.location.search);
const email = params.get('email');


  useEffect(() => {
    // Only verify once
    if (hasVerified.current) return;
    hasVerified.current = true;

    const verifyEmail = async () => {
      try {
        console.log('Verifying token:', token);
        const response = await fetch(`http://localhost:5000/api/auth/verify/${token}`);
        const data = await response.json();
        
        console.log('Response:', data);
        
        if (data.success) {
          setStatus('success');
          setMessage(data.message || 'Email verified successfully!');
        } else {
          setStatus('error');
          setMessage(data.message || 'Verification failed');
        }
      } catch (error) {
        console.error('Error:', error);
        setStatus('error');
        setMessage('Something went wrong');
      }
    };
    
    if (token) {
      verifyEmail();
    }
  }, [token]);

  // Loading state
  if (status === 'loading') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '50px', height: '50px', border: '3px solid #1a1a1a', borderTopColor: '#E8175D', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }}></div>
          <p style={{ color: '#a0a0a0' }}>Verifying your email...</p>
        </div>
      </div>
    );
  }

  // Success state
  if (status === 'success') {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a40', padding: '20px', borderRadius:'20px' }}>
      <div style={{ maxWidth: '500px', width: '100%', backgroundColor: '#1a1a1a', borderRadius: '16px', padding: '40px', textAlign: 'center', border: '1px solid rgba(76, 175, 80, 0.3)' }}>
        <div style={{ width: '80px', height: '80px', backgroundColor: 'rgba(76, 175, 80, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <span style={{ fontSize: '48px' }}>✅</span>
        </div>
        <h1 style={{ color: '#ffffff', marginBottom: '16px', fontSize: '28px' }}>
          {message.includes('already') ? 'Already Verified!' : 'Email Verified!'}
        </h1>
        <p style={{ color: '#a0a0a0', marginBottom: '32px' }}>{message}</p>
        <Link to="/signin" style={{ display: 'inline-block', padding: '12px 32px', backgroundColor: '#E8175D', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 600 }}>Sign In Now</Link>
      </div>
    </div>
  );
}

  // Error state
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0a0a0a36', padding: '20px', borderRadius: '20px' }}>
      <div style={{ maxWidth: '500px', width: '100%', backgroundColor: '#1a1a1a', borderRadius: '16px', padding: '40px', textAlign: 'center', border: '1px solid rgba(220, 38, 38, 0.3)' }}>
        <div style={{ width: '80px', height: '80px', backgroundColor: 'rgba(220, 38, 38, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <span style={{ fontSize: '48px' }}>❌</span>
        </div>
        <h1 style={{ color: '#ffffff', marginBottom: '16px', fontSize: '28px' }}>Verification Failed</h1>
        <p style={{ color: '#a0a0a0', marginBottom: '32px' }}>{message}</p>
        <Link to="/signin" style={{ display: 'inline-block', padding: '12px 32px', backgroundColor: '#E8175D', color: 'white', textDecoration: 'none', borderRadius: '8px', fontWeight: 600 }}>Go to Sign In</Link>
      </div>
    </div>
  );
}