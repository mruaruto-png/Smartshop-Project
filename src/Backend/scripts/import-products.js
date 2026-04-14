// ============================================
// SCRIPT TO IMPORT MOCK PRODUCTS TO MONGODB
// ============================================

require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const Product = require('../models/Product');

console.log('📦 Product Import Script');
console.log('=================================');

// Load mock data - UPDATED PATH TO .cjs
const mockData = require('D:/projects/smartshop-frontend/src/sampleData/mockProducts.cjs');

// Handle ES6 default export if present
const productsToImport = mockData.default || mockData;

console.log(`📊 Found ${productsToImport.length} products to import`);

async function importProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');
    
    // Clear existing products
    const deleted = await Product.deleteMany({});
    console.log(`🗑️  Cleared ${deleted.deletedCount} existing products`);
    
    // Prepare products for import
    const products = productsToImport.map(product => ({
      ...product,
      priceHistory: product.priceHistory || [],
      reviews: product.reviews || [],
      discountPercentage: product.originalPrice 
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0
    }));
    
    // Insert products
    const result = await Product.insertMany(products);
    console.log(`✅ Imported ${result.length} products successfully`);
    
    // Show sample
    if (result.length > 0) {
      console.log('\n📊 Sample product:');
      console.log('  ID:', result[0]._id);
      console.log('  Title:', result[0].title);
      console.log('  Price:', result[0].price);
      console.log('  Platform:', result[0].platform);
    }
    
  } catch (error) {
    console.error('❌ Import failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('👋 Database connection closed');
    process.exit();
  }
}

importProducts();