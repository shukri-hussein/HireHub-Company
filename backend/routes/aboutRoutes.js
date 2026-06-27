// routes/aboutRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAboutStats,
  getTeamMembers,
  getFeaturedCompanies,
  getJobCategories,
  getMilestones,
  getAllAboutData
} = require('../controllers/aboutController');

// @route   GET /api/about/all
// @desc    Get all about data in one request
// @access  Public
router.get('/all', getAllAboutData);

// @route   GET /api/about/stats
// @desc    Get about page statistics
// @access  Public
router.get('/stats', getAboutStats);

// @route   GET /api/about/team
// @desc    Get team members
// @access  Public
router.get('/team', getTeamMembers);

// @route   GET /api/about/featured-companies
// @desc    Get featured companies
// @access  Public
router.get('/featured-companies', getFeaturedCompanies);

// @route   GET /api/about/categories
// @desc    Get job categories with counts
// @access  Public
router.get('/categories', getJobCategories);

// @route   GET /api/about/milestones
// @desc    Get milestones
// @access  Public
router.get('/milestones', getMilestones);

module.exports = router;