// controllers/companyController.js
const Company = require('../models/Company');
const Job = require('../models/Job');
const User = require('../models/User');
const Review = require('../models/Review');
const Application = require('../models/Application');

// ============================================
// @desc    Get all companies
// @route   GET /api/companies
// @access  Public
// ============================================
exports.getAllCompanies = async (req, res) => {
  try {
    const {
      search,
      location,
      industry,
      isFeatured,
      isVerified,
      page = 1,
      limit = 10,
      sort = '-createdAt'
    } = req.query;

    let query = {};

    if (search) {
      query.$text = { $search: search };
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (industry && industry !== 'all') {
      query.industry = industry;
    }

    if (isFeatured === 'true') {
      query.isFeatured = true;
    }

    if (isVerified === 'true') {
      query.isVerified = true;
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const companies = await Company.find(query)
      .sort(sort)
      .limit(limitNum)
      .skip(skip)
      .populate('employer', 'name email');

    const companiesWithJobs = await Promise.all(
      companies.map(async (company) => {
        const jobCount = await Job.countDocuments({ 
          employer: company.employer?._id || company._id,
          status: 'active'
        });
        return {
          ...company.toObject(),
          jobs: jobCount || company.jobs || 0
        };
      })
    );

    const total = await Company.countDocuments(query);

    res.json({
      success: true,
      companies: companiesWithJobs,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in getAllCompanies:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get single company by ID
// @route   GET /api/companies/:id
// @access  Public
// ============================================
exports.getCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate('employer', 'name email profile');

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    const jobCount = await Job.countDocuments({ 
      employer: company.employer?._id || company._id,
      status: 'active'
    });

    const jobs = await Job.find({
      employer: company.employer?._id || company._id,
      status: 'active'
    }).select('title type location salary createdAt');

    res.json({
      success: true,
      company: {
        ...company.toObject(),
        jobs: jobCount || company.jobs || 0,
        jobListings: jobs
      }
    });
  } catch (error) {
    console.error('Error in getCompanyById:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Create company
// @route   POST /api/companies
// @access  Private (Employer/Admin)
// ============================================
exports.createCompany = async (req, res) => {
  try {
    const companyData = {
      ...req.body,
      employer: req.user.id
    };

    const company = await Company.create(companyData);

    res.status(201).json({
      success: true,
      company
    });
  } catch (error) {
    console.error('Error in createCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Update company
// @route   PUT /api/companies/:id
// @access  Private (Employer/Admin)
// ============================================
exports.updateCompany = async (req, res) => {
  try {
    let company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    if (company.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this company'
      });
    }

    company = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      company
    });
  } catch (error) {
    console.error('Error in updateCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete company
// @route   DELETE /api/companies/:id
// @access  Private (Employer/Admin)
// ============================================
exports.deleteCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    if (company.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this company'
      });
    }

    await Review.deleteMany({ company: company._id });
    await company.deleteOne();

    res.json({
      success: true,
      message: 'Company deleted successfully'
    });
  } catch (error) {
    console.error('Error in deleteCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get featured companies
// @route   GET /api/companies/featured
// @access  Public
// ============================================
exports.getFeaturedCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ 
      isFeatured: true,
      isVerified: true
    })
      .limit(6)
      .sort('-rating');

    const companiesWithJobs = await Promise.all(
      companies.map(async (company) => {
        const jobCount = await Job.countDocuments({ 
          employer: company.employer?._id || company._id,
          status: 'active'
        });
        return {
          ...company.toObject(),
          jobs: jobCount || company.jobs || 0
        };
      })
    );

    res.json({
      success: true,
      companies: companiesWithJobs
    });
  } catch (error) {
    console.error('Error in getFeaturedCompanies:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get companies with reviews
// @route   GET /api/companies/with-reviews
// @access  Public
// ============================================
exports.getCompaniesWithReviews = async (req, res) => {
  try {
    const { search, location, industry, page = 1, limit = 10 } = req.query;
    
    let query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (location) query.location = { $regex: location, $options: 'i' };
    if (industry && industry !== 'all') query.industry = industry;
    
    query.reviewsCount = { $gt: 0 };
    
    const companies = await Company.find(query)
      .sort('-rating')
      .limit(parseInt(limit))
      .skip((page - 1) * limit);
    
    const total = await Company.countDocuments(query);
    
    res.json({
      success: true,
      companies,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error in getCompaniesWithReviews:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// ============================================
// @desc    Get company by employer
// @route   GET /api/companies/my-company
// @access  Private (Employer)
// ============================================
exports.getMyCompany = async (req, res) => {
  try {
    const company = await Company.findOne({ employer: req.user.id });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    const jobCount = await Job.countDocuments({ 
      employer: req.user.id,
      status: 'active'
    });

    res.json({
      success: true,
      company: {
        ...company.toObject(),
        jobs: jobCount || company.jobs || 0
      }
    });
  } catch (error) {
    console.error('Error in getMyCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get company statistics for home page
// @route   GET /api/companies/stats
// @access  Public
// ============================================
exports.getStats = async (req, res) => {
  try {
    const totalCompanies = await Company.countDocuments({ isVerified: true });
    const featuredCompanies = await Company.countDocuments({ 
      isVerified: true,
      isFeatured: true 
    });
    const verifiedCompanies = await Company.countDocuments({ isVerified: true });
    
    // Get distinct industries
    const industries = await Company.distinct('industry', { isVerified: true });
    
    // Get total jobs from all companies
    const totalJobs = await Job.countDocuments({ status: 'active' });
    
    // Get total users
    const totalUsers = await User.countDocuments({ role: 'job_seeker' });
    
    // Calculate average rating from reviews
    const reviews = await Review.aggregate([
      { $group: { _id: null, avgRating: { $avg: '$rating' } } }
    ]);
    const avgRating = reviews.length > 0 ? reviews[0].avgRating : 0;
    const satisfaction = avgRating > 0 ? Math.round((avgRating / 5) * 100) : 92;

    res.json({
      success: true,
      totalCompanies: totalCompanies || 0,
      featuredCompanies: featuredCompanies || 0,
      verifiedCompanies: verifiedCompanies || 0,
      industries: industries || [],
      totalJobs: totalJobs || 0,
      totalUsers: totalUsers || 0,
      satisfaction: Math.min(satisfaction, 99)
    });
  } catch (error) {
    console.error('❌ Error in getStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get job categories with counts
// @route   GET /api/companies/categories
// @access  Public
// ============================================
exports.getCategories = async (req, res) => {
  try {
    const industries = await Company.distinct('industry', { isVerified: true });
    
    const categories = await Promise.all(
      industries.map(async (industry) => {
        const count = await Job.countDocuments({ 
          category: industry,
          status: 'active' 
        });
        return {
          name: industry,
          label: industry,
          count: count
        };
      })
    );
    
    categories.sort((a, b) => b.count - a.count);
    
    if (categories.length === 0) {
      const defaultCategories = [
        { name: 'Technology', label: 'Technology', count: 0 },
        { name: 'Telecom', label: 'Telecom', count: 0 },
        { name: 'Banking', label: 'Banking', count: 0 },
        { name: 'Healthcare', label: 'Healthcare', count: 0 },
        { name: 'Education', label: 'Education', count: 0 },
        { name: 'Construction', label: 'Construction', count: 0 }
      ];
      res.json({
        success: true,
        categories: defaultCategories
      });
      return;
    }
    
    res.json({
      success: true,
      categories: categories.slice(0, 6)
    });
  } catch (error) {
    console.error('Error in getCategories:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};