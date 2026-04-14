const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/Auth');

const {
  signup,
  signin,
  getMe,
  updateDetails,
  verifyEmail,
  forgotPassword,
  resetPassword
} = require('../controllers/authController');

// Public routes
router.post('/signup', signup);
router.post('/signin', signin);
router.get('/verify/:token', verifyEmail);
router.post('/forgotpassword', forgotPassword);
router.put('/resetpassword/:token', resetPassword);

// Protected routes
router.get('/me', protect, getMe);
router.put('/updatedetails', protect, updateDetails);

module.exports = router;