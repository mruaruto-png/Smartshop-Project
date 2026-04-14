// ============================================
// API SERVICE - With Better Error Handling
// ============================================

const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to handle responses
const handleResponse = async (response) => {
  if (!response.ok) {
    // Try to get error message from response
    try {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    } catch (e) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  }
  
  const data = await response.json();
  return data;
};

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Create headers with auth token if available
const getHeaders = () => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  const token = getToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  return headers;
};

// API methods
export const api = {
  // ===== AUTH ENDPOINTS =====
  auth: {
    // Signup
    signup: async (userData) => {
      try {
        console.log('Sending signup request to:', `${API_BASE_URL}/auth/signup`);
        console.log('With data:', userData);
        
        const response = await fetch(`${API_BASE_URL}/auth/signup`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userData)
        });
        
        return await handleResponse(response);
      } catch (error) {
        console.error('Signup error details:', error);
        if (error.message === 'Failed to fetch') {
          throw new Error('Cannot connect to backend server. Make sure it\'s running on port 5000');
        }
        throw error;
      }
    },
    
    // Signin
    signin: async (credentials) => {
      try {
        console.log('Sending signin request to:', `${API_BASE_URL}/auth/signin`);
        
        const response = await fetch(`${API_BASE_URL}/auth/signin`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(credentials)
        });
        
        return await handleResponse(response);
      } catch (error) {
        console.error('Signin error details:', error);
        if (error.message === 'Failed to fetch') {
          throw new Error('Cannot connect to backend server. Make sure it\'s running on port 5000');
        }
        throw error;
      }
    },
    
    // Get current user
    getMe: async () => {
      const response = await fetch(`${API_BASE_URL}/auth/me`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(response);
    },
    
    // Update profile
    updateProfile: async (userData) => {
      const response = await fetch(`${API_BASE_URL}/auth/updatedetails`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(userData)
      });
      return handleResponse(response);
    }
  },
  
  // ===== ALERTS ENDPOINTS =====
  alerts: {
    // Get all alerts
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/alerts`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(response);
    },
    
    // Create alert
    create: async (alertData) => {
      const response = await fetch(`${API_BASE_URL}/alerts`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(alertData)
      });
      return handleResponse(response);
    },
    
    // Toggle alert
    toggle: async (alertId) => {
      const response = await fetch(`${API_BASE_URL}/alerts/${alertId}/toggle`, {
        method: 'PUT',
        headers: getHeaders()
      });
      return handleResponse(response);
    },
    
    // Delete alert
    delete: async (alertId) => {
      const response = await fetch(`${API_BASE_URL}/alerts/${alertId}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      return handleResponse(response);
    }
  },
  
  // ===== PRODUCTS ENDPOINTS =====
  products: {
    // Get all products
    getAll: async (filters = {}) => {
      const params = new URLSearchParams(filters).toString();
      const url = `${API_BASE_URL}/products${params ? `?${params}` : ''}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(response);
    },
    
    // Search products
    search: async (query) => {
      const response = await fetch(`${API_BASE_URL}/products/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(response);
    },
    
    // Get single product
    getById: async (productId) => {
      const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(response);
    }
  }
};

export default api;