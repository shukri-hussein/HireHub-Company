// controllers/aboutController.js
const Company = require('../models/Company');
const Job = require('../models/Job');
const User = require('../models/User');
const Application = require('../models/Application');
const BlogPost = require('../models/BlogPost');

// ============================================
// @desc    Get about page statistics
// @route   GET /api/about/stats
// @access  Public
// ============================================
exports.getAboutStats = async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalCompanies = await Company.countDocuments({ isVerified: true });
    const totalUsers = await User.countDocuments({ role: 'job_seeker' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });
    const totalApplications = await Application.countDocuments();
    const successRate = totalApplications > 0 
      ? Math.round((totalJobs / totalApplications) * 100) 
      : 0;
    
    res.json({
      success: true,
      stats: {
        totalJobs,
        totalCompanies,
        totalUsers,
        totalEmployers,
        totalApplications,
        successRate: Math.min(successRate, 98)
      }
    });
  } catch (error) {
    console.error('Error in getAboutStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get team members
// @route   GET /api/about/team
// @access  Public
// ============================================
exports.getTeamMembers = async (req, res) => {
  try {
    const teamUsers = await User.find({ 
      role: { $in: ['admin', 'employer'] },
      isActive: true
    })
      .limit(8)
      .select('name email role profile createdAt');
    
    const team = teamUsers.map(user => ({
      name: user.name,
      role: user.role === 'admin' ? 'Team Member' : 'Partner Employer',
      avatar: user.name?.charAt(0) || 'U',
      bio: user.profile?.position || (user.role === 'admin' ? 'HireHub Team' : 'Company Partner'),
      email: user.email,
      joinedAt: user.createdAt
    }));
    
    if (team.length === 0) {
      const companies = await Company.find({ isVerified: true }).limit(4);
      companies.forEach(company => {
        team.push({
          name: company.name,
          role: 'Partner Company',
          avatar: company.logo || company.name?.charAt(0) || 'C',
          bio: `${company.industry} Sector Leader`,
          email: company.email,
          joinedAt: company.createdAt
        });
      });
    }
    
    res.json({
      success: true,
      team: team.slice(0, 8)
    });
  } catch (error) {
    console.error('Error in getTeamMembers:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get featured companies for about page
// @route   GET /api/about/featured-companies
// @access  Public
// ============================================
exports.getFeaturedCompanies = async (req, res) => {
  try {
    const companies = await Company.find({ 
      isVerified: true,
      isFeatured: true
    })
      .limit(6)
      .select('name logo industry location rating reviewsCount jobs');
    
    res.json({
      success: true,
      companies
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
// @desc    Get job categories from REAL companies
// @route   GET /api/about/categories
// @access  Public
// ============================================
exports.getJobCategories = async (req, res) => {
  try {
    // Get unique industries from companies
    const industries = await Company.distinct('industry', { 
      isVerified: true 
    });
    
    // Get icon mapping for each industry
    const iconMap = {
      'Technology': '💻',
      'Telecom': '📡',
      'Banking': '🏦',
      'Finance': '💰',
      'Healthcare': '🏥',
      'Education': '🎓',
      'Retail': '🛍️',
      'Construction': '🏗️',
      'Transportation': '🚚',
      'Energy': '⚡',
      'Manufacturing': '🏭',
      'Agriculture': '🌾',
      'Hospitality': '🏨',
      'Media': '📺',
      'Consulting': '📊',
      'Real Estate': '🏠',
      'Insurance': '🛡️',
      'Legal': '⚖️',
      'Non-Profit': '🤝',
      'Government': '🏛️'
    };

    // Get companies count for each industry
    const categories = await Promise.all(
      industries.map(async (industry) => {
        const count = await Company.countDocuments({ 
          industry: industry,
          isVerified: true 
        });
        const jobs = await Job.countDocuments({ 
          category: industry,
          status: 'active' 
        });
        
        return {
          label: industry,
          icon: iconMap[industry] || '🏢',
          count: count > 0 ? `${count}+` : '0',
          jobs: jobs > 0 ? `${jobs}+` : '0'
        };
      })
    );

    // Sort by count (highest first)
    categories.sort((a, b) => {
      const aCount = parseInt(a.count.replace(/\+/g, ''));
      const bCount = parseInt(b.count.replace(/\+/g, ''));
      return bCount - aCount;
    });

    res.json({
      success: true,
      categories: categories.slice(0, 8) // Limit to 8 categories
    });
  } catch (error) {
    console.error('Error in getJobCategories:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get milestones
// @route   GET /api/about/milestones
// @access  Public
// ============================================
exports.getMilestones = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalCompanies = await Company.countDocuments();
    const totalJobs = await Job.countDocuments();
    
    const milestones = [
      {
        year: '2020',
        title: 'Company Founded',
        description: 'HireHub was established with a mission to revolutionize the job search experience in Somalia.',
        icon: '🚀'
      },
      {
        year: '2021',
        title: `${Math.min(totalUsers, 10000).toLocaleString()}+ Users`,
        description: `Reached ${Math.min(totalUsers, 10000).toLocaleString()}+ active users and ${Math.min(totalCompanies, 500).toLocaleString()}+ companies.`,
        icon: '👥'
      },
      {
        year: '2022',
        title: 'Global Expansion',
        description: 'Expanded services across East Africa with multi-language support and local job markets.',
        icon: '🌍'
      },
      {
        year: '2023',
        title: 'AI-Powered Platform',
        description: 'Implemented advanced AI technology for smart job matching and personalized recommendations.',
        icon: '💻'
      },
      {
        year: '2024',
        title: `${totalUsers.toLocaleString()}+ Users`,
        description: `Celebrated ${totalUsers.toLocaleString()}+ users and ${totalCompanies.toLocaleString()}+ companies trusting HireHub.`,
        icon: '⭐'
      }
    ];
    
    res.json({
      success: true,
      milestones
    });
  } catch (error) {
    console.error('Error in getMilestones:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get all about data in one request
// @route   GET /api/about/all
// @access  Public
// ============================================
exports.getAllAboutData = async (req, res) => {
  try {
    // Get stats
    const totalJobs = await Job.countDocuments({ status: 'active' });
    const totalCompanies = await Company.countDocuments({ isVerified: true });
    const totalUsers = await User.countDocuments({ role: 'job_seeker' });
    const totalEmployers = await User.countDocuments({ role: 'employer' });
    const totalApplications = await Application.countDocuments();
    const successRate = totalApplications > 0 
      ? Math.round((totalJobs / totalApplications) * 100) 
      : 0;

    // Get team members
    const teamUsers = await User.find({ 
      role: { $in: ['admin', 'employer'] },
      isActive: true
    })
      .limit(8)
      .select('name email role profile createdAt');
    
    const team = teamUsers.map(user => ({
      name: user.name,
      role: user.role === 'admin' ? 'Team Member' : 'Partner Employer',
      avatar: user.name?.charAt(0) || 'U',
      bio: user.profile?.position || (user.role === 'admin' ? 'HireHub Team' : 'Company Partner'),
    }));

    // Get featured companies
    const featuredCompanies = await Company.find({ 
      isVerified: true,
      isFeatured: true
    })
      .limit(6)
      .select('name logo industry location rating reviewsCount jobs');

    // ============================================
    // FIXED: Get categories from REAL companies
    // ============================================
    const industries = await Company.distinct('industry', { 
      isVerified: true 
    });
    
    const iconMap = {
      'Technology': '💻',
      'Telecom': '📡',
      'Banking': '🏦',
      'Finance': '💰',
      'Healthcare': '🏥',
      'Education': '🎓',
      'Retail': '🛍️',
      'Construction': '🏗️',
      'Transportation': '🚚',
      'Energy': '⚡',
      'Manufacturing': '🏭',
      'Agriculture': '🌾',
      'Hospitality': '🏨',
      'Media': '📺',
      'Consulting': '📊',
      'Real Estate': '🏠',
      'Insurance': '🛡️',
      'Legal': '⚖️',
      'Non-Profit': '🤝',
      'Government': '🏛️'
    };

    const categories = await Promise.all(
      industries.map(async (industry) => {
        const count = await Company.countDocuments({ 
          industry: industry,
          isVerified: true 
        });
        const jobs = await Job.countDocuments({ 
          category: industry,
          status: 'active' 
        });
        
        return {
          label: industry,
          icon: iconMap[industry] || '🏢',
          count: count > 0 ? `${count}+` : '0',
          jobs: jobs > 0 ? `${jobs}+` : '0'
        };
      })
    );

    categories.sort((a, b) => {
      const aCount = parseInt(a.count.replace(/\+/g, ''));
      const bCount = parseInt(b.count.replace(/\+/g, ''));
      return bCount - aCount;
    });

    res.json({
      success: true,
      data: {
        stats: {
          totalJobs,
          totalCompanies,
          totalUsers,
          totalEmployers,
          totalApplications,
          successRate: Math.min(successRate, 98)
        },
        team: team.slice(0, 8),
        featuredCompanies,
        categories: categories.slice(0, 8),
        milestones: [
          {
            year: '2020',
            title: 'Company Founded',
            description: 'HireHub was established with a mission to revolutionize the job search experience in Somalia.',
            icon: '🚀'
          },
          {
            year: '2021',
            title: `${Math.min(totalUsers, 10000).toLocaleString()}+ Users`,
            description: `Reached ${Math.min(totalUsers, 10000).toLocaleString()}+ active users.`,
            icon: '👥'
          },
          {
            year: '2022',
            title: 'Global Expansion',
            description: 'Expanded services across East Africa.',
            icon: '🌍'
          },
          {
            year: '2023',
            title: 'AI-Powered Platform',
            description: 'Advanced AI technology for smart job matching.',
            icon: '💻'
          },
          {
            year: '2024',
            title: `${totalUsers.toLocaleString()}+ Users`,
            description: `Celebrated ${totalUsers.toLocaleString()}+ users and ${totalCompanies.toLocaleString()}+ companies.`,
            icon: '⭐'
          }
        ]
      }
    });
  } catch (error) {
    console.error('Error in getAllAboutData:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};