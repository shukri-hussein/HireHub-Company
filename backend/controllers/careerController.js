// controllers/careerController.js
const CareerApplication = require('../models/CareerApplication');
const Job = require('../models/Job');
const Company = require('../models/Company');

// ============================================
// @desc    Get open positions (real jobs from database)
// @route   GET /api/careers/positions
// @access  Public
// ============================================
exports.getOpenPositions = async (req, res) => {
  try {
    // Get real jobs from HireHub (company jobs)
    const jobs = await Job.find({ 
      status: 'active',
      employer: { $exists: true }
    })
      .limit(10)
      .select('title type location experience salaryMin salaryMax company companyLogo createdAt')
      .populate('employer', 'name')
      .sort('-createdAt');

    // If no jobs, return empty array
    const positions = jobs.map(job => ({
      id: job._id,
      title: job.title,
      type: job.type || 'Full-time',
      location: job.location || 'Mogadishu',
      experience: job.experience?.level || '3+ years',
      salary: job.salary ? `$${job.salary.min || 500} - $${job.salary.max || 1500}` : 'Competitive',
      company: job.company || job.employer?.name || 'HireHub',
      companyLogo: job.companyLogo || 'H',
      urgency: job.isUrgent ? 'Urgent' : '',
      createdAt: job.createdAt
    }));

    res.json({
      success: true,
      positions
    });
  } catch (error) {
    console.error('Error in getOpenPositions:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get career page data (benefits, values, stats)
// @route   GET /api/careers/info
// @access  Public
// ============================================
exports.getCareerInfo = async (req, res) => {
  try {
    const totalEmployees = await Job.distinct('employer').then(ids => ids.length);
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalCompanies = await Company.countDocuments({ isVerified: true });

    // Values - static (core values of HireHub)
    const values = [
      { icon: 'Heart', title: 'Passion', desc: 'We love what we do and it shows in our work.' },
      { icon: 'Target', title: 'Excellence', desc: 'We strive for the highest quality in everything.' },
      { icon: 'Users', title: 'Collaboration', desc: 'We believe great things happen when we work together.' },
      { icon: 'Zap', title: 'Innovation', desc: 'We embrace new ideas and creative solutions.' }
    ];

    // Benefits - static (benefits offered)
    const benefits = [
      { icon: 'DollarSign', title: 'Competitive Salary', desc: 'We offer attractive compensation packages.' },
      { icon: 'Heart', title: 'Health Insurance', desc: 'Comprehensive health coverage for you and family.' },
      { icon: 'Coffee', title: 'Free Meals', desc: 'Enjoy complimentary lunch and snacks.' },
      { icon: 'Home', title: 'Remote Work', desc: 'Flexible work from home options.' },
      { icon: 'Calendar', title: 'Paid Time Off', desc: 'Generous vacation and sick leave.' },
      { icon: 'Wifi', title: 'Modern Office', desc: 'State-of-the-art workspace with all amenities.' }
    ];

    res.json({
      success: true,
      data: {
        stats: {
          totalEmployees: totalEmployees || 12,
          totalJobs: totalJobs || 0,
          totalCompanies: totalCompanies || 0,
          satisfaction: '98%'
        },
        values,
        benefits
      }
    });
  } catch (error) {
    console.error('Error in getCareerInfo:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Submit career application
// @route   POST /api/careers/apply
// @access  Public
// ============================================
exports.submitApplication = async (req, res) => {
  try {
    const { name, email, phone, position, experience, message } = req.body;

    if (!name || !email || !position || !experience || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields'
      });
    }

    // Check if already applied for same position
    const existingApplication = await CareerApplication.findOne({
      email: email.toLowerCase(),
      position: position,
      status: { $in: ['pending', 'reviewed', 'shortlisted'] }
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this position. We will contact you soon.'
      });
    }

    const application = await CareerApplication.create({
      name,
      email,
      phone,
      position,
      experience,
      message,
      ipAddress: req.ip || req.connection?.remoteAddress,
      userAgent: req.headers['user-agent']
    });

    console.log('📩 Career application received:', application._id);

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      data: {
        id: application._id,
        name: application.name,
        email: application.email,
        position: application.position,
        createdAt: application.createdAt
      }
    });

  } catch (error) {
    console.error('Error in submitApplication:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit application. Please try again.'
    });
  }
};

// ============================================
// @desc    Get all applications (Admin only)
// @route   GET /api/careers/applications
// @access  Private (Admin)
// ============================================
exports.getApplications = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const applications = await CareerApplication.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await CareerApplication.countDocuments(query);

    res.json({
      success: true,
      applications,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};