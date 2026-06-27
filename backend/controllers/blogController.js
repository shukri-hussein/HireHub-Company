const BlogPost = require('../models/BlogPost');
const Company = require('../models/Company');
const User = require('../models/User');

// ============================================
// @desc    Get all blog posts
// @route   GET /api/blog
// @access  Public
// ============================================
exports.getAllPosts = async (req, res) => {
  try {
    const {
      search,
      category,
      company,
      featured,
      page = 1,
      limit = 10,
      sort = '-createdAt'
    } = req.query;

    let query = { published: true };

    // Search
    if (search) {
      query.$text = { $search: search };
    }

    // Category filter
    if (category && category !== 'all') {
      query.category = category;
    }

    // Company filter
    if (company) {
      query.companyName = { $regex: company, $options: 'i' };
    }

    // Featured filter
    if (featured === 'true') {
      query.featured = true;
    }

    // Pagination
    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const posts = await BlogPost.find(query)
      .populate('author', 'name email')
      .populate('company', 'name logo industry')
      .sort(sort)
      .limit(limitNum)
      .skip(skip);

    const total = await BlogPost.countDocuments(query);

    // Increment views (do this without next())
    for (const post of posts) {
      post.views += 1;
      await post.save();
    }

    res.json({
      success: true,
      posts,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in getAllPosts:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch posts'
    });
  }
};

// ============================================
// @desc    Get single blog post
// @route   GET /api/blog/:id
// @access  Public
// ============================================
exports.getPostById = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id)
      .populate('author', 'name email')
      .populate('company', 'name logo industry location')
      .populate('comments.user', 'name email');

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Increment views
    post.views += 1;
    await post.save();

    res.json({
      success: true,
      post
    });
  } catch (error) {
    console.error('Error in getPostById:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch post'
    });
  }
};

// ============================================
// @desc    Get featured posts
// @route   GET /api/blog/featured
// @access  Public
// ============================================
exports.getFeaturedPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find({
      featured: true,
      published: true
    })
      .populate('author', 'name email')
      .populate('company', 'name logo')
      .sort('-createdAt')
      .limit(6);

    res.json({
      success: true,
      posts
    });
  } catch (error) {
    console.error('Error in getFeaturedPosts:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch featured posts'
    });
  }
};

// ============================================
// @desc    Get posts by company
// @route   GET /api/blog/company/:companyId
// @access  Public
// ============================================
exports.getPostsByCompany = async (req, res) => {
  try {
    const { companyId } = req.params;
    const { page = 1, limit = 5 } = req.query;

    const query = {
      company: companyId,
      published: true
    };

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const posts = await BlogPost.find(query)
      .populate('author', 'name email')
      .sort('-createdAt')
      .limit(limitNum)
      .skip(skip);

    const total = await BlogPost.countDocuments(query);

    res.json({
      success: true,
      posts,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error in getPostsByCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch company posts'
    });
  }
};

// ============================================
// @desc    Create blog post
// @route   POST /api/blog
// @access  Private (Admin/Employer)
// ============================================
exports.createPost = async (req, res) => {
  try {
    const {
      title,
      excerpt,
      content,
      category,
      companyId,
      tags,
      featured,
      readTime,
      authorRole
    } = req.body;

    // Validate required fields
    if (!title || !excerpt || !content || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, excerpt, content, and category'
      });
    }

    // Get company info if provided
    let companyData = null;
    let companyName = '';
    let companyLogo = 'C';

    if (companyId) {
      companyData = await Company.findById(companyId);
      if (companyData) {
        companyName = companyData.name;
        companyLogo = companyData.logo || companyData.name?.charAt(0) || 'C';
      }
    }

    const post = await BlogPost.create({
      title,
      excerpt,
      content,
      category,
      company: companyId || null,
      companyName: companyName || '',
      companyLogo: companyLogo,
      author: req.user.id,
      authorName: req.user.name,
      authorRole: authorRole || req.user.profile?.position || 'Contributor',
      authorAvatar: req.user.name?.charAt(0) || 'U',
      tags: tags || [],
      featured: featured || false,
      readTime: readTime || 5,
      published: true
    });

    res.status(201).json({
      success: true,
      post
    });
  } catch (error) {
    console.error('Error in createPost:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create post'
    });
  }
};

// ============================================
// @desc    Update blog post
// @route   PUT /api/blog/:id
// @access  Private (Admin/Employer)
// ============================================
exports.updatePost = async (req, res) => {
  try {
    let post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check authorization
    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this post'
      });
    }

    post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      post
    });
  } catch (error) {
    console.error('Error in updatePost:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update post'
    });
  }
};

// ============================================
// @desc    Delete blog post
// @route   DELETE /api/blog/:id
// @access  Private (Admin/Employer)
// ============================================
exports.deletePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    // Check authorization
    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this post'
      });
    }

    await post.deleteOne();

    res.json({
      success: true,
      message: 'Post deleted successfully'
    });
  } catch (error) {
    console.error('Error in deletePost:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to delete post'
    });
  }
};

// ============================================
// @desc    Like a blog post
// @route   PUT /api/blog/:id/like
// @access  Private
// ============================================
exports.likePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const userId = req.user.id;
    const likeIndex = post.likes.indexOf(userId);

    if (likeIndex === -1) {
      post.likes.push(userId);
    } else {
      post.likes.splice(likeIndex, 1);
    }

    await post.save();

    res.json({
      success: true,
      liked: likeIndex === -1,
      likeCount: post.likes.length
    });
  } catch (error) {
    console.error('Error in likePost:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to like post'
    });
  }
};

// ============================================
// @desc    Save a blog post
// @route   PUT /api/blog/:id/save
// @access  Private
// ============================================
exports.savePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    const userId = req.user.id;
    const saveIndex = post.saves.indexOf(userId);

    if (saveIndex === -1) {
      post.saves.push(userId);
    } else {
      post.saves.splice(saveIndex, 1);
    }

    await post.save();

    res.json({
      success: true,
      saved: saveIndex === -1,
      saveCount: post.saves.length
    });
  } catch (error) {
    console.error('Error in savePost:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to save post'
    });
  }
};

// ============================================
// @desc    Share a blog post
// @route   PUT /api/blog/:id/share
// @access  Private
// ============================================
exports.sharePost = async (req, res) => {
  try {
    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    post.shares += 1;
    await post.save();

    res.json({
      success: true,
      shares: post.shares
    });
  } catch (error) {
    console.error('Error in sharePost:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to share post'
    });
  }
};

// ============================================
// @desc    Add comment to blog post
// @route   POST /api/blog/:id/comments
// @access  Private
// ============================================
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length < 1) {
      return res.status(400).json({
        success: false,
        message: 'Comment text is required'
      });
    }

    const post = await BlogPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found'
      });
    }

    post.comments.push({
      user: req.user.id,
      text: text.trim()
    });

    await post.save();

    const updatedPost = await BlogPost.findById(req.params.id)
      .populate('comments.user', 'name email');

    res.status(201).json({
      success: true,
      comments: updatedPost.comments
    });
  } catch (error) {
    console.error('Error in addComment:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to add comment'
    });
  }
};