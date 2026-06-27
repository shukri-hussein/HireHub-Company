// routes/savedJobRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getSavedJobs,
  saveJob,
  unsaveJob,
  checkSaved,
  getSavedCount
} = require('../controllers/savedJobController');

// All routes require authentication
router.use(protect);

// Get saved jobs count
router.get('/count', getSavedCount);

// Get all saved jobs
router.get('/', getSavedJobs);

// Check if job is saved
router.get('/check/:jobId', checkSaved);

// Save a job
router.post('/', saveJob);

// Unsave a job
router.delete('/:id', unsaveJob);

module.exports = router;