// routes/reviewRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getCompanyReviews,
  getMyReviews,
  createReview,
  updateReview,
  deleteReview,
  markHelpful,
  reportReview,
  getFeaturedReviews,  // ADD THIS
  getReviewStats       // ADD THIS (optional)
} = require('../controllers/reviewController');

// ============================================
// PUBLIC ROUTES
// ============================================

// @route   GET /api/reviews/featured
// @desc    Get featured reviews
// @access  Public
router.get('/featured', getFeaturedReviews);

// @route   GET /api/reviews/company/:companyId
// @desc    Get company reviews
// @access  Public
router.get('/company/:companyId', getCompanyReviews);

// @route   GET /api/reviews/stats
// @desc    Get review statistics
// @access  Public
router.get('/stats', getReviewStats);

// ============================================
// PRIVATE ROUTES
// ============================================

// @route   GET /api/reviews/my-reviews
// @desc    Get my reviews
// @access  Private
router.get('/my-reviews', protect, getMyReviews);

// @route   POST /api/reviews
// @desc    Create review
// @access  Private
router.post('/', protect, createReview);

// @route   PUT /api/reviews/:id
// @desc    Update review
// @access  Private
router.put('/:id', protect, updateReview);

// @route   DELETE /api/reviews/:id
// @desc    Delete review
// @access  Private
router.delete('/:id', protect, deleteReview);

// @route   PUT /api/reviews/:id/helpful
// @desc    Mark review as helpful
// @access  Private
router.put('/:id/helpful', protect, markHelpful);

// @route   POST /api/reviews/:id/report
// @desc    Report review
// @access  Private
router.post('/:id/report', protect, reportReview);

module.exports = router;