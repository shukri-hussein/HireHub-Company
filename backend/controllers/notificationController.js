// controllers/notificationController.js
const Notification = require('../models/Notification');
const User = require('../models/User');

// ============================================
// @desc    Get all notifications for a user
// @route   GET /api/notifications
// @access  Private
// ============================================
exports.getNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 20, type } = req.query;
    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    let query = { userId: req.user.id };
    if (type && type !== 'all') {
      query.type = type;
    }

    const notifications = await Notification.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    const total = await Notification.countDocuments(query);

    res.json({
      success: true,
      notifications,
      total,
      page: Number(page),
      pages: Math.ceil(total / limitNum),
      unreadCount: await Notification.countDocuments({ userId: req.user.id, isRead: false })
    });
  } catch (error) {
    console.error('Error in getNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get unread notification count
// @route   GET /api/notifications/unread-count
// @access  Private
// ============================================
exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Notification.countDocuments({
      userId: req.user.id,
      isRead: false
    });

    res.json({
      success: true,
      count: count || 0
    });
  } catch (error) {
    console.error('Error in getUnreadCount:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
// ============================================
exports.markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    notification.isRead = true;
    await notification.save();

    res.json({
      success: true,
      message: 'Notification marked as read',
      notification
    });
  } catch (error) {
    console.error('Error in markAsRead:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Mark all notifications as read
// @route   PUT /api/notifications/read-all
// @access  Private
// ============================================
exports.markAllAsRead = async (req, res) => {
  try {
    const result = await Notification.updateMany(
      { userId: req.user.id, isRead: false },
      { isRead: true }
    );

    res.json({
      success: true,
      message: `${result.modifiedCount} notifications marked as read`,
      count: result.modifiedCount
    });
  } catch (error) {
    console.error('Error in markAllAsRead:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete notification
// @route   DELETE /api/notifications/:id
// @access  Private
// ============================================
exports.deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    res.json({
      success: true,
      message: 'Notification deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteNotification:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete all notifications
// @route   DELETE /api/notifications/delete-all
// @access  Private
// ============================================
exports.deleteAllNotifications = async (req, res) => {
  try {
    const result = await Notification.deleteMany({ userId: req.user.id });

    res.json({
      success: true,
      message: `${result.deletedCount} notifications deleted`,
      count: result.deletedCount
    });
  } catch (error) {
    console.error('Error in deleteAllNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Send notification (Admin only)
// @route   POST /api/notifications/send
// @access  Private (Admin)
// ============================================
exports.sendNotification = async (req, res) => {
  try {
    const { userId, title, message, type, link } = req.body;

    if (!userId || !title || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide userId, title, and message'
      });
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const notification = await Notification.create({
      userId,
      type: type || 'system',
      title,
      message,
      link: link || null,
      isRead: false
    });

    res.status(201).json({
      success: true,
      message: 'Notification sent successfully',
      notification
    });
  } catch (error) {
    console.error('Error in sendNotification:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Send notification to multiple users
// @route   POST /api/notifications/send-bulk
// @access  Private (Admin)
// ============================================
exports.sendBulkNotifications = async (req, res) => {
  try {
    const { userIds, title, message, type, link } = req.body;

    if (!userIds || !Array.isArray(userIds) || userIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of user IDs'
      });
    }

    if (!title || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and message'
      });
    }

    const notifications = await Notification.insertMany(
      userIds.map(userId => ({
        userId,
        type: type || 'system',
        title,
        message,
        link: link || null,
        isRead: false
      }))
    );

    res.status(201).json({
      success: true,
      message: `Notifications sent to ${notifications.length} users`,
      count: notifications.length
    });
  } catch (error) {
    console.error('Error in sendBulkNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};