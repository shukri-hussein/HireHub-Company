// routes/jobRoutes.js - Waa inay ku jiraan dhammaan routes-ka
const express = require('express');
const router = express.Router();
const {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getMyJobs,
  getSimilarJobs,
  getJobStats,
  bulkDeleteJobs,
  toggleJobStatus  // <-- Hubi in tan la soo qaaday
} = require('../controllers/jobController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.get('/', getAllJobs);
router.get('/:id', getJobById);
router.get('/:id/similar', getSimilarJobs);

// Admin routes
router.get('/stats', protect, authorize('admin'), getJobStats);

// Protected routes (Employer/Admin)
router.get('/employer/my-jobs', protect, authorize('employer', 'admin'), getMyJobs);
router.post('/', protect, authorize('employer', 'admin'), createJob);
router.put('/:id', protect, updateJob);
router.put('/:id/toggle-status', protect, toggleJobStatus);  // <-- Toggle status route
router.delete('/:id', protect, deleteJob);
router.delete('/bulk', protect, authorize('admin'), bulkDeleteJobs);

module.exports = router;