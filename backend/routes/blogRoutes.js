const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  likePost,
  savePost,
  sharePost,
  addComment,
  getPostsByCompany,
  getFeaturedPosts
} = require('../controllers/blogController');

// ============================================
// PUBLIC ROUTES (Specific first)
// ============================================

// @route   GET /api/blog/featured
// @desc    Get featured posts
// @access  Public
router.get('/featured', getFeaturedPosts);

// @route   GET /api/blog/company/:companyId
// @desc    Get posts by company
// @access  Public
router.get('/company/:companyId', getPostsByCompany);

// @route   GET /api/blog
// @desc    Get all posts
// @access  Public
router.get('/', getAllPosts);

// @route   GET /api/blog/:id
// @desc    Get single post
// @access  Public
router.get('/:id', getPostById);

// ============================================
// PRIVATE ROUTES
// ============================================

// @route   POST /api/blog
// @desc    Create post
// @access  Private (Admin/Employer)
router.post('/', protect, authorize('admin', 'employer'), createPost);

// @route   PUT /api/blog/:id
// @desc    Update post
// @access  Private
router.put('/:id', protect, updatePost);

// @route   DELETE /api/blog/:id
// @desc    Delete post
// @access  Private
router.delete('/:id', protect, deletePost);

// ============================================
// INTERACTION ROUTES
// ============================================

// @route   PUT /api/blog/:id/like
// @desc    Like/Unlike post
// @access  Private
router.put('/:id/like', protect, likePost);

// @route   PUT /api/blog/:id/save
// @desc    Save/Unsave post
// @access  Private
router.put('/:id/save', protect, savePost);

// @route   PUT /api/blog/:id/share
// @desc    Share post
// @access  Private
router.put('/:id/share', protect, sharePost);

// @route   POST /api/blog/:id/comments
// @desc    Add comment
// @access  Private
router.post('/:id/comments', protect, addComment);

module.exports = router;