const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');
const { uploadResume, uploadAvatar } = require('../controllers/uploadController');

router.post('/resume', protect, uploadSingle('resume'), uploadResume);
router.post('/avatar', protect, uploadSingle('avatar'), uploadAvatar);

module.exports = router;