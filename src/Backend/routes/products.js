// PRODUCT ROUTES - Defines product endpoints

const express = require('express');
const router = express.Router();

const {
  getProducts,
  searchProducts,
  getProduct,
  getProductsByPlatform,
  getDiscountedProducts
} = require('../controllers/productController');

// Public routes (no authentication needed)

// GET /api/products/search - Search products
router.get('/search', searchProducts);

// GET /api/products/discounted - Get discounted products
router.get('/discounted', getDiscountedProducts);

// GET /api/products/platform/:platform - Get by platform
router.get('/platform/:platform', getProductsByPlatform);

// GET /api/products - Get all products
// GET /api/products/:id - Get single product
router.route('/')
  .get(getProducts);

router.route('/:id')
  .get(getProduct);

module.exports = router;