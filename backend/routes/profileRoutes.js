// routes/profileRoutes.js
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  changePassword,
  uploadResume,
  deleteResume,
  updateSkills,
  addExperience,
  deleteExperience,
  addEducation,
  deleteEducation
} = require('../controllers/profileController');
const { upload } = require('../middleware/upload');

// All routes require authentication
router.use(protect);

router.get('/me', getProfile);
router.put('/me', updateProfile);
router.put('/change-password', changePassword);
router.post('/resume', upload.single('resume'), uploadResume);
router.delete('/resume', deleteResume);
router.put('/skills', updateSkills);
router.post('/experience', addExperience);
router.delete('/experience/:id', deleteExperience);
router.post('/education', addEducation);
router.delete('/education/:id', deleteEducation);

module.exports = router;