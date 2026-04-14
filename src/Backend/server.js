// ============================================
// SMART SHOP AI - BACKEND SERVER
// ============================================

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { startPriceChecker } = require('./services/priceChecker');
const { startPriceHistoryTracker } = require('./services/priceHistoryTracker');
dotenv.config();
connectDB();

// Start background services
startPriceChecker();
startPriceHistoryTracker();

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: true,  // Allow any origin in development
  credentials: true
}));

// Logging middleware
app.use((req, res, next) => {
  console.log(`📨 ${req.method} ${req.path}`);
  next();
});

//  IMPORT ROUTES  
const authRoutes = require('./routes/auth');
const alertRoutes = require('./routes/alerts');
const productRoutes = require('./routes/products');

// MOUNT ROUTES
app.use('/api/auth', authRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/products', productRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 SmartShop AI API is running!',
    status: 'connected to database',
    endpoints: {
      auth: '/api/auth',
      alerts: '/api/alerts',
      products: '/api/products'
    }
  });
});

// Test DB route
app.get('/test-db', (req, res) => {
  const state = mongoose.connection.readyState;
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    database: states[state],
    message: state === 1 ? '✅ Database connected' : '❌ Database not connected'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Route not found' 
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔗 http://localhost:${PORT}`);
});