// controllers/faqController.js
const Faq = require('../models/Faq');

// ============================================
// @desc    Get all FAQs
// @route   GET /api/faq
// @access  Public
// ============================================
exports.getAllFaqs = async (req, res) => {
  try {
    const { category, search, limit = 50 } = req.query;
    
    let query = { isActive: true };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (search) {
      query.$text = { $search: search };
    }
    
    const faqs = await Faq.find(query)
      .sort({ order: 1, createdAt: -1 })
      .limit(parseInt(limit));
    
    res.json({
      success: true,
      count: faqs.length,
      faqs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get single FAQ
// @route   GET /api/faq/:id
// @access  Public
// ============================================
exports.getFaqById = async (req, res) => {
  try {
    const faq = await Faq.findById(req.params.id);
    
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found'
      });
    }
    
    // Increment views
    faq.views += 1;
    await faq.save();
    
    res.json({
      success: true,
      faq
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Create FAQ (Admin only)
// @route   POST /api/faq
// @access  Private (Admin)
// ============================================
exports.createFaq = async (req, res) => {
  try {
    const { question, answer, category, categoryLabel, order } = req.body;
    
    if (!question || !answer) {
      return res.status(400).json({
        success: false,
        message: 'Please provide question and answer'
      });
    }
    
    const faq = await Faq.create({
      question,
      answer,
      category: category || 'general',
      categoryLabel: categoryLabel || category?.charAt(0).toUpperCase() + category?.slice(1) || 'General',
      order: order || 0
    });
    
    res.status(201).json({
      success: true,
      faq
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Update FAQ (Admin only)
// @route   PUT /api/faq/:id
// @access  Private (Admin)
// ============================================
exports.updateFaq = async (req, res) => {
  try {
    const faq = await Faq.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found'
      });
    }
    
    res.json({
      success: true,
      faq
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete FAQ (Admin only)
// @route   DELETE /api/faq/:id
// @access  Private (Admin)
// ============================================
exports.deleteFaq = async (req, res) => {
  try {
    const faq = await Faq.findByIdAndDelete(req.params.id);
    
    if (!faq) {
      return res.status(404).json({
        success: false,
        message: 'FAQ not found'
      });
    }
    
    res.json({
      success: true,
      message: 'FAQ deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};