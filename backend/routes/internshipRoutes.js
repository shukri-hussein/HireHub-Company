// routes/internshipRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  createInternship,
  getAllInternships,
  getInternshipById,
  updateInternship,
  deleteInternship,
  applyForInternship,
  getAllApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
  getMyInternshipApplications,
  getMyInternshipApplicationById,
  getAdminInternshipApplications,
  getAdminInternshipStats
} = require('../controllers/internshipController');

// ============================================
// PUBLIC ROUTES (No authentication required)
// ============================================

// @desc    Get all internships
// @route   GET /api/internships
// @access  Public
router.get('/', getAllInternships);

// @desc    Get single internship by ID
// @route   GET /api/internships/:id
// @access  Public
router.get('/:id', getInternshipById);

// ============================================
// PROTECTED ROUTES (Authentication required)
// ============================================

// @desc    Get current user's internship applications
// @route   GET /api/internships/my-applications
// @access  Private
router.get('/my-applications', protect, getMyInternshipApplications);

// @desc    Get single application by ID (for current user)
// @route   GET /api/internships/my-applications/:id
// @access  Private
router.get('/my-applications/:id', protect, getMyInternshipApplicationById);

// @desc    Apply for internship
// @route   POST /api/internships/apply
// @access  Private
router.post('/apply', protect, applyForInternship);

// ============================================
// ADMIN ROUTES (Admin only)
// ============================================

// @desc    Get all internship applications (Admin)
// @route   GET /api/internships/applications
// @access  Private (Admin)
router.get('/applications', protect, authorize('admin'), getAllApplications);

// @desc    Get single application by ID (Admin)
// @route   GET /api/internships/applications/:id
// @access  Private (Admin)
router.get('/applications/:id', protect, authorize('admin'), getApplicationById);

// @desc    Update application status (Admin)
// @route   PUT /api/internships/applications/:id/status
// @access  Private (Admin)
router.put('/applications/:id/status', protect, authorize('admin'), updateApplicationStatus);

// @desc    Delete application (Admin)
// @route   DELETE /api/internships/applications/:id
// @access  Private (Admin)
router.delete('/applications/:id', protect, authorize('admin'), deleteApplication);

// ============================================
// ADMIN INTERNSHIP APPLICATIONS (Specific - AdminInternshipApps page)
// ============================================

// @desc    Get all internship applications for admin panel
// @route   GET /api/internships/admin/applications
// @access  Private (Admin)
router.get('/admin/applications', protect, authorize('admin'), getAdminInternshipApplications);

// @desc    Get internship application stats for admin panel
// @route   GET /api/internships/admin/applications/stats
// @access  Private (Admin)
router.get('/admin/applications/stats', protect, authorize('admin'), getAdminInternshipStats);

// ============================================
// INTERNSHIP CRUD (Admin/Employer only)
// ============================================

// @desc    Create internship
// @route   POST /api/internships
// @access  Private (Admin/Employer)
router.post('/', protect, authorize('admin', 'employer'), createInternship);

// @desc    Update internship
// @route   PUT /api/internships/:id
// @access  Private (Admin/Employer)
router.put('/:id', protect, authorize('admin', 'employer'), updateInternship);

// @desc    Delete internship
// @route   DELETE /api/internships/:id
// @access  Private (Admin/Employer)
router.delete('/:id', protect, authorize('admin', 'employer'), deleteInternship);

module.exports = router;