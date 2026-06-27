// routes/contactRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  sendContactMessage,
  getContactInfo,
  getFAQ,
  getAllMessages,
  getMessageStats,
  getMessageById,
  markAsRead,
  updateMessageStatus,
  replyToMessage,
  deleteMessage,
  bulkDeleteMessages
} = require('../controllers/contactController');

// ============================================
// PUBLIC ROUTES
// ============================================
router.post('/', sendContactMessage);
router.get('/info', getContactInfo);
router.get('/faq', getFAQ);

// ============================================
// ADMIN ROUTES - Protected
// ============================================
router.get('/admin/messages', protect, authorize('admin'), getAllMessages);
router.get('/admin/messages/stats', protect, authorize('admin'), getMessageStats);
router.get('/admin/messages/:id', protect, authorize('admin'), getMessageById);
router.patch('/admin/messages/:id/read', protect, authorize('admin'), markAsRead);
router.put('/admin/messages/:id/status', protect, authorize('admin'), updateMessageStatus);
router.post('/admin/messages/:id/reply', protect, authorize('admin'), replyToMessage);
router.delete('/admin/messages/:id', protect, authorize('admin'), deleteMessage);
router.delete('/admin/messages/bulk', protect, authorize('admin'), bulkDeleteMessages);

console.log('✅ Contact routes loaded successfully');
console.log('   - POST /api/contact');
console.log('   - GET /api/contact/info');
console.log('   - GET /api/contact/faq');
console.log('   - GET /api/contact/admin/messages');
console.log('   - GET /api/contact/admin/messages/stats');

module.exports = router;