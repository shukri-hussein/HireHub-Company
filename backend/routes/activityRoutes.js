// routes/activityRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');

// ============================================
// IMPORT CONTROLLERS - Hubi inay jiraan
// ============================================
const {
  adminGetActivityLogs,
  adminGetActivityStats,
  adminDeleteActivityLog,
  adminClearActivityLogs,
  adminExportActivityLogs
} = require('../controllers/adminController');

// ============================================
// ALL ROUTES REQUIRE ADMIN AUTH
// ============================================
router.use(protect);
router.use(authorize('admin'));

// ============================================
// ACTIVITY LOG ROUTES
// ============================================
router.get('/logs', adminGetActivityLogs);
router.get('/logs/stats', adminGetActivityStats);
router.get('/logs/export', adminExportActivityLogs);
router.delete('/logs/:id', adminDeleteActivityLog);
router.delete('/logs/clear', adminClearActivityLogs);

module.exports = router;