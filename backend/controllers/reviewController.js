// controllers/reviewController.js
const Review = require('../models/Review');
const Company = require('../models/Company');
const Notification = require('../models/Notification');
const User = require('../models/User');

// ============================================
// @desc    Get featured reviews (Public)
// @route   GET /api/reviews/featured
// @access  Public
// ============================================
exports.getFeaturedReviews = async (req, res) => {
  try {
    const { limit = 3 } = req.query;
    
    // Get latest reviews with high ratings
    const reviews = await Review.find({ rating: { $gte: 4 } })
      .populate('user', 'name email')
      .populate('company', 'name logo industry')
      .sort({ rating: -1, createdAt: -1 })
      .limit(parseInt(limit));
    
    // If no reviews found, return empty array
    res.json({
      success: true,
      reviews: reviews || []
    });
  } catch (error) {
    console.error('Error in getFeaturedReviews:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get all reviews for a company
// @route   GET /api/reviews/company/:companyId
// @access  Public
// ============================================
exports.getCompanyReviews = async (req, res) => {
  try {
    const { companyId } = req.params;
    const { page = 1, limit = 10, sort = '-createdAt' } = req.query;
    
    const reviews = await Review.find({ company: companyId })
      .populate('user', 'name email')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Review.countDocuments({ company: companyId });
    
    res.json({
      success: true,
      reviews,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error in getCompanyReviews:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Get all reviews by user
// @route   GET /api/reviews/my-reviews
// @access  Private
// ============================================
exports.getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user.id })
      .populate('company', 'name logo industry')
      .sort('-createdAt');
    
    res.json({
      success: true,
      reviews
    });
  } catch (error) {
    console.error('Error in getMyReviews:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Create a review
// @route   POST /api/reviews
// @access  Private
// ============================================
exports.createReview = async (req, res) => {
  try {
    const { companyId, rating, title, pros, cons, recommend, isAnonymous } = req.body;
    
    // Check if company exists
    const company = await Company.findById(companyId);
    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }
    
    // Check if user already reviewed this company
    const existingReview = await Review.findOne({
      company: companyId,
      user: req.user.id
    });
    
    if (existingReview) {
      return res.status(400).json({
        success: false,
        message: 'You have already reviewed this company'
      });
    }
    
    // Create review
    const review = await Review.create({
      company: companyId,
      user: req.user.id,
      rating,
      title,
      pros,
      cons,
      recommend,
      isAnonymous: isAnonymous || false
    });
    
    // Update company rating
    const stats = await Review.getAverageRating(companyId);
    await Company.findByIdAndUpdate(companyId, {
      rating: stats.averageRating || 0,
      reviewsCount: stats.totalReviews || 0
    });
    
    // Create notification if company has employer
    try {
      if (company.employer) {
        const notificationData = {
          user: company.employer,
          type: 'review',
          title: 'New Company Review',
          message: `${req.user.name} reviewed ${company.name} (${rating}⭐)`,
          data: {
            companyId: company._id,
            reviewId: review._id,
            rating: rating,
            url: `/company/${company._id}/reviews`
          }
        };
        
        await Notification.create(notificationData);
        console.log('✅ Notification created successfully');
      }
    } catch (notifError) {
      console.error('❌ Notification error:', notifError.message);
    }
    
    res.status(201).json({
      success: true,
      review
    });
  } catch (error) {
    console.error('❌ Create review error:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Update a review
// @route   PUT /api/reviews/:id
// @access  Private
// ============================================
exports.updateReview = async (req, res) => {
  try {
    const { rating, title, pros, cons, recommend, isAnonymous } = req.body;
    
    let review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }
    
    // Check ownership
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this review'
      });
    }
    
    // Update fields
    if (rating) review.rating = rating;
    if (title) review.title = title;
    if (pros) review.pros = pros;
    if (cons) review.cons = cons;
    if (recommend) review.recommend = recommend;
    if (isAnonymous !== undefined) review.isAnonymous = isAnonymous;
    review.updatedAt = Date.now();
    
    await review.save();
    
    // Update company rating
    const stats = await Review.getAverageRating(review.company);
    await Company.findByIdAndUpdate(review.company, {
      rating: stats.averageRating || 0,
      reviewsCount: stats.totalReviews || 0
    });
    
    res.json({
      success: true,
      review
    });
  } catch (error) {
    console.error('Error in updateReview:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Delete a review
// @route   DELETE /api/reviews/:id
// @access  Private
// ============================================
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }
    
    // Check ownership
    if (review.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this review'
      });
    }
    
    const companyId = review.company;
    await review.remove();
    
    // Update company rating
    const stats = await Review.getAverageRating(companyId);
    await Company.findByIdAndUpdate(companyId, {
      rating: stats.averageRating || 0,
      reviewsCount: stats.totalReviews || 0
    });
    
    res.json({
      success: true,
      message: 'Review deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteReview:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Mark review as helpful
// @route   PUT /api/reviews/:id/helpful
// @access  Private
// ============================================
exports.markHelpful = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }
    
    review.helpful += 1;
    await review.save();
    
    res.json({
      success: true,
      helpful: review.helpful
    });
  } catch (error) {
    console.error('Error in markHelpful:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Report a review
// @route   POST /api/reviews/:id/report
// @access  Private
// ============================================
exports.reportReview = async (req, res) => {
  try {
    const { reason } = req.body;
    const review = await Review.findById(req.params.id);
    
    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }
    
    // Log the report
    console.log(`📝 Review ${review._id} reported by ${req.user.id} for: ${reason}`);
    
    res.json({
      success: true,
      message: 'Review reported successfully'
    });
  } catch (error) {
    console.error('Error in reportReview:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Get review statistics
// @route   GET /api/reviews/stats
// @access  Public
// ============================================
exports.getReviewStats = async (req, res) => {
  try {
    const totalReviews = await Review.countDocuments();
    const avgRating = await Review.aggregate([
      { $group: { _id: null, avg: { $avg: '$rating' } } }
    ]);
    
    const ratingDistribution = await Review.aggregate([
      { $group: { _id: '$rating', count: { $sum: 1 } } },
      { $sort: { _id: 1 } }
    ]);
    
    res.json({
      success: true,
      stats: {
        total: totalReviews,
        averageRating: avgRating.length > 0 ? avgRating[0].avg : 0,
        distribution: ratingDistribution
      }
    });
  } catch (error) {
    console.error('Error in getReviewStats:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};