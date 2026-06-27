// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getNotifications,
  getUnreadCount,
  markAsRead,
  markAllAsRead,
  deleteNotification,
  deleteAllNotifications,
  sendNotification,
  sendBulkNotifications
} = require('../controllers/notificationController');

// Protected routes
router.use(protect);

router.get('/', getNotifications);
router.get('/unread-count', getUnreadCount);
router.put('/:id/read', markAsRead);
router.put('/read-all', markAllAsRead);
router.delete('/:id', deleteNotification);
router.delete('/delete-all', deleteAllNotifications);

// Admin only
router.post('/send', authorize('admin'), sendNotification);
router.post('/send-bulk', authorize('admin'), sendBulkNotifications);

module.exports = router;