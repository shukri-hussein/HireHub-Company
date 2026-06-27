// routes/careerRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getOpenPositions,
  getCareerInfo,
  submitApplication,
  getApplications
} = require('../controllers/careerController');

// ============================================
// PUBLIC ROUTES
// ============================================

// @route   GET /api/careers/positions
// @desc    Get open positions
// @access  Public
router.get('/positions', getOpenPositions);

// @route   GET /api/careers/info
// @desc    Get career page info
// @access  Public
router.get('/info', getCareerInfo);

// @route   POST /api/careers/apply
// @desc    Submit career application
// @access  Public
router.post('/apply', submitApplication);

// ============================================
// ADMIN ROUTES (Protected)
// ============================================

// @route   GET /api/careers/applications
// @desc    Get all applications
// @access  Private (Admin)
router.get('/applications', protect, authorize('admin'), getApplications);

module.exports = router;