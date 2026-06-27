// routes/faqRoutes.js
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAllFaqs,
  getFaqById,
  createFaq,
  updateFaq,
  deleteFaq
} = require('../controllers/faqController');

// Public routes
router.get('/', getAllFaqs);
router.get('/:id', getFaqById);

// Admin routes
router.post('/', protect, authorize('admin'), createFaq);
router.put('/:id', protect, authorize('admin'), updateFaq);
router.delete('/:id', protect, authorize('admin'), deleteFaq);

module.exports = router;