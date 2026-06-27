// routes/helpRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  submitTicket,
  getTickets,
  getTicketById,
  replyToTicket,
  updateTicketStatus,
  getTicketStats,
  getHelpTopics,
  getFAQByCategory
} = require('../controllers/helpController');

// ============================================
// PUBLIC ROUTES
// ============================================

// @route   POST /api/help/ticket
// @desc    Submit support ticket
// @access  Public
router.post('/ticket', submitTicket);

// @route   GET /api/help/topics
// @desc    Get help topics
// @access  Public
router.get('/topics', getHelpTopics);

// @route   GET /api/help/faq/:category
// @desc    Get FAQ by category
// @access  Public
router.get('/faq/:category', getFAQByCategory);

// ============================================
// ADMIN ROUTES (Protected)
// ============================================

// @route   GET /api/help/tickets
// @desc    Get all support tickets
// @access  Private (Admin)
router.get('/tickets', protect, authorize('admin'), getTickets);

// @route   GET /api/help/tickets/:id
// @desc    Get single ticket
// @access  Private (Admin)
router.get('/tickets/:id', protect, authorize('admin'), getTicketById);

// @route   POST /api/help/tickets/:id/reply
// @desc    Reply to ticket
// @access  Private (Admin)
router.post('/tickets/:id/reply', protect, authorize('admin'), replyToTicket);

// @route   PUT /api/help/tickets/:id/status
// @desc    Update ticket status
// @access  Private (Admin)
router.put('/tickets/:id/status', protect, authorize('admin'), updateTicketStatus);

// @route   GET /api/help/stats
// @desc    Get ticket statistics
// @access  Private (Admin)
router.get('/stats', protect, authorize('admin'), getTicketStats);

module.exports = router;