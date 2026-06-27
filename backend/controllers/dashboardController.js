// controllers/dashboardController.js
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');
const Notification = require('../models/Notification');
const SavedJob = require('../models/SavedJob');
const Company = require('../models/Company');
const Review = require('../models/Review');
const Internship = require('../models/Internship');
const InternshipApplication = require('../models/InternshipApplication');

// ============================================
// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
// ============================================
exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    console.log('📊 Fetching dashboard stats for user:', userId, 'Role:', userRole);

    let stats = {
      totalApplications: 0,
      pendingApplications: 0,
      interviews: 0,
      offers: 0,
      totalSaves: 0,
      totalViews: 0,
      totalJobs: 0,
      activeJobs: 0
    };

    // ============================================
    // FOR JOB SEEKERS
    // ============================================
    if (userRole === 'job_seeker' || userRole === 'user') {
      // Get application stats
      const totalApplications = await Application.countDocuments({ applicant: userId });
      const pendingApplications = await Application.countDocuments({ 
        applicant: userId, 
        status: 'pending' 
      });
      const interviews = await Application.countDocuments({ 
        applicant: userId, 
        status: 'interview' 
      });
      const offers = await Application.countDocuments({ 
        applicant: userId, 
        status: 'accepted' 
      });

      // Get saved jobs count
      const totalSaves = await SavedJob.countDocuments({ user: userId });

      // Get total job views
      const applications = await Application.find({ applicant: userId }).populate('job');
      let totalViews = 0;
      applications.forEach(app => {
        if (app.job?.viewsCount) {
          totalViews += app.job.viewsCount || 0;
        }
      });

      stats = {
        ...stats,
        totalApplications: totalApplications || 0,
        pendingApplications: pendingApplications || 0,
        interviews: interviews || 0,
        offers: offers || 0,
        totalSaves: totalSaves || 0,
        totalViews: totalViews || 0
      };
    }

    // ============================================
    // FOR EMPLOYERS
    // ============================================
    if (userRole === 'employer' || userRole === 'admin') {
      // Get jobs posted by employer
      const totalJobs = await Job.countDocuments({ employer: userId });
      const activeJobs = await Job.countDocuments({ 
        employer: userId,
        status: 'active' 
      });

      // Get applications for employer's jobs
      const employerJobs = await Job.find({ employer: userId }).select('_id');
      const jobIds = employerJobs.map(job => job._id);
      
      const totalApplications = await Application.countDocuments({ 
        job: { $in: jobIds } 
      });
      
      const pendingApplications = await Application.countDocuments({ 
        job: { $in: jobIds },
        status: 'pending' 
      });

      stats = {
        ...stats,
        totalJobs: totalJobs || 0,
        activeJobs: activeJobs || 0,
        totalApplications: totalApplications || 0,
        pendingApplications: pendingApplications || 0
      };
    }

    console.log('📊 Dashboard stats calculated:', stats);

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('❌ Error in getDashboardStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get employer statistics
// @route   GET /api/dashboard/employer/stats
// @access  Private (Employer)
// ============================================
exports.getEmployerStats = async (req, res) => {
  try {
    console.log('📊 getEmployerStats called');
    console.log('📊 Employer ID:', req.user.id);

    const employerId = req.user.id;
    
    // ✅ Get employer's jobs
    const jobs = await Job.find({ employer: employerId });
    const jobIds = jobs.map(job => job._id);
    
    // ✅ Get applications for employer's jobs
    const applications = await Application.find({ job: { $in: jobIds } });
    
    // ✅ Get internships for employer
    const internships = await Internship.find({ employer: employerId });
    const internshipIds = internships.map(internship => internship._id);
    
    // ✅ Get internship applications
    let internshipApplications = [];
    if (internshipIds.length > 0) {
      internshipApplications = await InternshipApplication.find({ 
        internship: { $in: internshipIds } 
      });
    }
    
    const stats = {
      totalJobs: jobs.length || 0,
      activeJobs: jobs.filter(j => j.status === 'active').length || 0,
      totalApplications: applications.length + internshipApplications.length || 0,
      totalViews: jobs.reduce((sum, job) => sum + (job.viewsCount || 0), 0) || 0,
      totalInternships: internships.length || 0,
      pendingApplications: applications.filter(a => a.status === 'pending').length + 
                           internshipApplications.filter(a => a.status === 'pending').length || 0,
      acceptedApplications: applications.filter(a => a.status === 'accepted').length + 
                            internshipApplications.filter(a => a.status === 'accepted').length || 0,
      rejectedApplications: applications.filter(a => a.status === 'rejected').length + 
                            internshipApplications.filter(a => a.status === 'rejected').length || 0
    };
    
    console.log('📊 Employer stats:', stats);
    
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('❌ Error getting employer stats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get admin statistics
// @route   GET /api/dashboard/admin/stats
// @access  Private (Admin)
// ============================================
exports.getAdminStats = async (req, res) => {
  try {
    console.log('📊 getAdminStats called');
    
    const totalUsers = await User.countDocuments();
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const totalInternships = await Internship.countDocuments();
    const totalInternshipApps = await InternshipApplication.countDocuments();
    const activeJobs = await Job.countDocuments({ status: 'active' });
    const activeInternships = await Internship.countDocuments({ status: 'active' });
    
    // Get unique companies
    const companies = await Job.distinct('company');
    const internshipCompanies = await Internship.distinct('company');
    const allCompanies = [...new Set([...companies, ...internshipCompanies])];
    
    const stats = {
      totalUsers: totalUsers || 0,
      totalJobs: totalJobs || 0,
      totalInternships: totalInternships || 0,
      totalApplications: totalApplications + totalInternshipApps || 0,
      activeJobs: activeJobs || 0,
      activeInternships: activeInternships || 0,
      totalCompanies: allCompanies.length || 0,
      totalViews: 0,
      pendingApplications: await Application.countDocuments({ status: 'pending' }) + 
                          await InternshipApplication.countDocuments({ status: 'pending' }) || 0,
      acceptedApplications: await Application.countDocuments({ status: 'accepted' }) + 
                           await InternshipApplication.countDocuments({ status: 'accepted' }) || 0,
      rejectedApplications: await Application.countDocuments({ status: 'rejected' }) + 
                           await InternshipApplication.countDocuments({ status: 'rejected' }) || 0
    };
    
    console.log('📊 Admin stats:', stats);
    
    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('❌ Error getting admin stats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get user applications
// @route   GET /api/dashboard/applications
// @access  Private
// ============================================
exports.getApplications = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const userId = req.user.id;
    const userRole = req.user.role;

    let applications = [];

    if (userRole === 'job_seeker' || userRole === 'user') {
      // Get applications by job seeker
      applications = await Application.find({ applicant: userId })
        .populate('job', 'title company location salary type status')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit));
    } else if (userRole === 'employer' || userRole === 'admin') {
      // Get applications for employer's jobs
      const employerJobs = await Job.find({ employer: userId }).select('_id');
      const jobIds = employerJobs.map(job => job._id);
      
      applications = await Application.find({ 
        job: { $in: jobIds } 
      })
        .populate('job', 'title company location salary type status')
        .populate('applicant', 'name email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit));
    }

    console.log('📋 Applications found:', applications.length);

    res.json({
      success: true,
      applications: applications || []
    });
  } catch (error) {
    console.error('❌ Error in getApplications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get saved jobs
// @route   GET /api/dashboard/saved-jobs
// @access  Private
// ============================================
exports.getSavedJobs = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const userId = req.user.id;

    const savedJobs = await SavedJob.find({ user: userId })
      .populate({
        path: 'job',
        select: 'title company location salary type createdAt description isFeatured'
      })
      .sort({ savedAt: -1 })
      .limit(parseInt(limit));

    // Extract job details
    const jobs = savedJobs
      .map(item => {
        if (item.job) {
          return {
            _id: item.job._id,
            title: item.job.title || 'Job no longer available',
            company: item.job.company || 'Unknown Company',
            location: item.job.location || 'Remote',
            salary: item.job.salary || 'Competitive',
            type: item.job.type || 'Full-time',
            isFeatured: item.job.isFeatured || false,
            createdAt: item.job.createdAt,
            savedAt: item.savedAt
          };
        }
        return null;
      })
      .filter(Boolean);

    console.log('📌 Saved jobs found:', jobs.length);

    res.json({
      success: true,
      savedJobs: jobs || []
    });
  } catch (error) {
    console.error('❌ Error in getSavedJobs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get user notifications
// @route   GET /api/dashboard/notifications
// @access  Private
// ============================================
exports.getNotifications = async (req, res) => {
  try {
    const userId = req.user.id;

    const notifications = await Notification.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(20);

    const unreadCount = await Notification.countDocuments({ 
      user: userId, 
      isRead: false 
    });

    console.log('🔔 Notifications found:', notifications.length, 'Unread:', unreadCount);

    res.json({
      success: true,
      notifications: notifications || [],
      unreadCount: unreadCount || 0
    });
  } catch (error) {
    console.error('❌ Error in getNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Mark notification as read
// @route   PUT /api/dashboard/notifications/:id/read
// @access  Private
// ============================================
exports.markNotificationRead = async (req, res) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    if (notification.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    notification.isRead = true;
    notification.readAt = Date.now();
    await notification.save();

    res.json({
      success: true,
      message: 'Notification marked as read'
    });
  } catch (error) {
    console.error('❌ Error in markNotificationRead:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Mark all notifications as read
// @route   PUT /api/dashboard/notifications/read-all
// @access  Private
// ============================================
exports.markAllRead = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await Notification.updateMany(
      { user: userId, isRead: false },
      { 
        $set: { 
          isRead: true, 
          readAt: Date.now() 
        } 
      }
    );

    res.json({
      success: true,
      message: `Marked ${result.modifiedCount} notifications as read`,
      count: result.modifiedCount
    });
  } catch (error) {
    console.error('❌ Error in markAllRead:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};