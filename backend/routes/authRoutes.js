const express = require('express');
const router = express.Router();
const {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  changePassword,
  updateProfile,
  verifyEmail,
  resendVerification
} = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// ============================================
// PUBLIC ROUTES (No authentication required)
// ============================================
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);
router.get('/verify-email/:token', verifyEmail);

// ============================================
// PROTECTED ROUTES (Authentication required)
// ============================================
// All routes below this line require authentication
// router.use(protect); // Optional: apply to all routes below

// ✅ SAX: changePassword must be protected!
router.put('/change-password', protect, changePassword);

// Other protected routes
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);
router.put('/profile', protect, updateProfile);
router.post('/resend-verification', protect, resendVerification);

module.exports = router;