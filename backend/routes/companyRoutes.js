// routes/companyRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAllCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
  getFeaturedCompanies,
  getMyCompany,
  getCompaniesWithReviews,
  getStats,        // <-- ADD THIS
  getCategories    // <-- ADD THIS
} = require('../controllers/companyController');

// ============================================
// IMPORTANT: SPECIFIC ROUTES MUST COME FIRST
// BEFORE routes with :id parameter
// ============================================

// @route   GET /api/companies/stats
// @desc    Get company statistics for home page
// @access  Public
router.get('/stats', getStats);

// @route   GET /api/companies/categories
// @desc    Get job categories with counts
// @access  Public
router.get('/categories', getCategories);

// @route   GET /api/companies/with-reviews
// @desc    Get companies with reviews
// @access  Public
router.get('/with-reviews', getCompaniesWithReviews);

// @route   GET /api/companies/featured
// @desc    Get featured companies
// @access  Public
router.get('/featured', getFeaturedCompanies);

// @route   GET /api/companies
// @desc    Get all companies
// @access  Public
router.get('/', getAllCompanies);

// @route   GET /api/companies/my-company
// @desc    Get company by employer
// @access  Private (Employer)
router.get('/my-company', protect, authorize('employer', 'admin'), getMyCompany);

// @route   GET /api/companies/:id
// @desc    Get company by ID
// @access  Public
router.get('/:id', getCompanyById);

// @route   POST /api/companies
// @desc    Create company
// @access  Private (Employer/Admin)
router.post('/', protect, authorize('employer', 'admin'), createCompany);

// @route   PUT /api/companies/:id
// @desc    Update company
// @access  Private (Employer/Admin)
router.put('/:id', protect, updateCompany);

// @route   DELETE /api/companies/:id
// @desc    Delete company
// @access  Private (Employer/Admin)
router.delete('/:id', protect, authorize('employer', 'admin'), deleteCompany);

module.exports = router;