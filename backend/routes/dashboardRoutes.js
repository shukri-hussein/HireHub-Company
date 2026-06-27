// routes/dashboardRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getDashboardStats,
  getEmployerStats,
  getAdminStats,
  getApplications,
  getSavedJobs,
  getNotifications,
  markNotificationRead,
  markAllRead
} = require('../controllers/dashboardController');

// ============================================
// ALL ROUTES ARE PROTECTED (Require Authentication)
// ============================================

// @route   GET /api/dashboard/stats
// @desc    Get dashboard statistics (All roles)
// @access  Private
router.get('/stats', protect, getDashboardStats);

// @route   GET /api/dashboard/employer/stats
// @desc    Get employer statistics
// @access  Private (Employer only)
router.get('/employer/stats', protect, authorize('employer'), getEmployerStats);

// @route   GET /api/dashboard/admin/stats
// @desc    Get admin statistics
// @access  Private (Admin only)
router.get('/admin/stats', protect, authorize('admin'), getAdminStats);

// @route   GET /api/dashboard/applications
// @desc    Get user applications
// @access  Private
router.get('/applications', protect, getApplications);

// @route   GET /api/dashboard/saved-jobs
// @desc    Get saved jobs
// @access  Private
router.get('/saved-jobs', protect, getSavedJobs);

// @route   GET /api/dashboard/notifications
// @desc    Get user notifications
// @access  Private
router.get('/notifications', protect, getNotifications);

// @route   PUT /api/dashboard/notifications/:id/read
// @desc    Mark notification as read
// @access  Private
router.put('/notifications/:id/read', protect, markNotificationRead);

// @route   PUT /api/dashboard/notifications/read-all
// @desc    Mark all notifications as read
// @access  Private
router.put('/notifications/read-all', protect, markAllRead);

module.exports = router;