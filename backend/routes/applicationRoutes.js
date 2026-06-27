// routes/applicationRoutes.js
const express = require('express');
const router = express.Router();
const {
  applyForJob,
  getMyApplications,
  getJobApplications,
  updateApplicationStatus,
  withdrawApplication,
  getApplicationById,
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

// ✅ SAX: /my-applications must come BEFORE /:id
router.get('/my-applications', protect, getMyApplications);
router.post('/', protect, applyForJob);
router.get('/job-applications', protect, authorize('employer', 'admin'), getJobApplications);
router.put('/:id/status', protect, authorize('employer', 'admin'), updateApplicationStatus);
router.delete('/:id', protect, withdrawApplication);
router.get('/:id', protect, getApplicationById);

module.exports = router;