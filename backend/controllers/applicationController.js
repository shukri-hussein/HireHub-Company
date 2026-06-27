// controllers/applicationController.js
const Application = require('../models/Application');
const Job = require('../models/Job');
const Notification = require('../models/Notification');
const { sendEmail } = require('../config/email');

// @desc    Apply for job with full info
// @route   POST /api/applications
// @access  Private
exports.applyForJob = async (req, res) => {
  try {
    const {
      jobId,
      fullName,
      email,
      phone,
      gender,
      address,
      experience,
      skills,
      education,
      whyYou,
      expectations,
      coverLetter
    } = req.body;

    // Check if job exists and is active
    const job = await Job.findOne({ _id: jobId, status: 'active' });
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found or no longer active'
      });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this job'
      });
    }

    // Create application with full info
    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      fullName: fullName || req.user.name,
      email: email || req.user.email,
      phone,
      gender,
      address,
      experience,
      skills: skills ? skills.split(',').map(s => s.trim()) : [],
      education,
      whyYou,
      expectations,
      coverLetter: coverLetter || whyYou
    });

    // Update job applications count
    job.applicationsCount += 1;
    await job.save();

    // Create notification for employer
    await Notification.create({
      user: job.employer,
      type: 'application_update',
      title: 'New Job Application',
      message: `${fullName || req.user.name} applied for ${job.title}`,
      data: {
        jobId: job._id,
        applicationId: application._id,
        url: `/employer/applications/${application._id}`
      }
    });

    // Create notification for applicant
    await Notification.create({
      user: req.user.id,
      type: 'application_update',
      title: 'Application Submitted',
      message: `Your application for ${job.title} has been submitted successfully!`,
      data: {
        jobId: job._id,
        applicationId: application._id,
        url: `/dashboard/applications/${application._id}`
      }
    });

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully!',
      application
    });
  } catch (error) {
    console.error('Apply error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// GET MY APPLICATIONS - SAXAN OO KELIYA
// ============================================

// @desc    Get my applications
// @route   GET /api/applications/my-applications
// @access  Private
exports.getMyApplications = async (req, res) => {
  try {
    console.log('🔍 getMyApplications called');
    console.log('🔍 User ID:', req.user.id);

    const applications = await Application.find({ applicant: req.user.id })
      .populate('job', 'title company location type salary createdAt')
      .sort({ createdAt: -1 });

    console.log(`✅ Found ${applications.length} job applications`);

    // ✅ Log response fields
    applications.forEach((app, index) => {
      console.log(`📝 Job App ${index + 1}:`, {
        id: app._id,
        status: app.status,
        notes: app.notes,
        statusNote: app.statusNote,
        adminNote: app.adminNote,
        feedback: app.feedback,
        adminResponse: app.adminResponse
      });
    });

    res.json({
      success: true,
      applications: applications || []
    });
  } catch (error) {
    console.error('Error getting my applications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get applications for my jobs (Employer)
// @route   GET /api/applications/job-applications
// @access  Private (Employer)
exports.getJobApplications = async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user.id });
    const jobIds = jobs.map(job => job._id);

    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('applicant', 'name email profile')
      .populate('job', 'title company')
      .sort('-appliedAt');

    res.json({
      success: true,
      applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single application by ID
// @route   GET /api/applications/:id
// @access  Private
exports.getApplicationById = async (req, res) => {
  try {
    console.log('🔍 getApplicationById called');
    console.log('🔍 Application ID:', req.params.id);

    const application = await Application.findById(req.params.id)
      .populate('job', 'title company location type salary description employer')
      .populate('applicant', 'name email profile');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check authorization
    const isApplicant = application.applicant._id.toString() === req.user.id;
    const isEmployer = application.job.employer.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isApplicant && !isEmployer && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this application'
      });
    }

    console.log('✅ Application found:', application._id);
    console.log('📝 Response fields:', {
      notes: application.notes,
      statusNote: application.statusNote,
      adminNote: application.adminNote,
      feedback: application.feedback,
      adminResponse: application.adminResponse
    });

    res.json({
      success: true,
      application
    });
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update application status (with notification)
// @route   PUT /api/applications/:id/status
// @access  Private (Employer/Admin)
exports.updateApplicationStatus = async (req, res) => {
  try {
    console.log('📝 updateApplicationStatus called');
    console.log('📝 Application ID:', req.params.id);
    console.log('📝 Body:', req.body);

    const { 
      status, 
      notes,
      statusNote,
      adminNote,
      feedback,
      adminResponse,
      interviewDate, 
      interviewType, 
      interviewLink 
    } = req.body;

    const application = await Application.findById(req.params.id)
      .populate('job')
      .populate('applicant');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    // Check authorization
    const job = await Job.findById(application.job);
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    // ✅ Update status
    application.status = status;
    
    // ✅ Save ALL response fields
    if (notes) application.notes = notes;
    if (statusNote) application.statusNote = statusNote;
    if (adminNote) application.adminNote = adminNote;
    if (feedback) application.feedback = feedback;
    if (adminResponse) application.adminResponse = adminResponse;
    
    // ✅ Update interview details
    if (interviewDate) application.interviewDate = interviewDate;
    if (interviewType) application.interviewType = interviewType;
    if (interviewLink) application.interviewLink = interviewLink;
    
    application.updatedAt = Date.now();
    await application.save();

    console.log('✅ Application updated successfully');

    // ✅ Create notification with response
    const responseMessage = notes || statusNote || adminNote || feedback || adminResponse || '';
    
    await Notification.create({
      user: application.applicant._id,
      type: 'application_update',
      title: `Application ${status}`,
      message: `Your application for ${application.job.title} is now ${status}${responseMessage ? ': ' + responseMessage : ''}`,
      data: {
        jobId: application.job._id,
        applicationId: application._id,
        url: `/dashboard/applications/${application._id}`
      }
    });

    // Send email (optional)
    // sendEmail(application.applicant.email, `Application Update - ${application.job.title}`, `Your application is now ${status}`);

    res.json({
      success: true,
      message: 'Application updated successfully',
      application: {
        ...application.toObject(),
        notes: application.notes,
        statusNote: application.statusNote,
        adminNote: application.adminNote,
        feedback: application.feedback,
        adminResponse: application.adminResponse
      }
    });
  } catch (error) {
    console.error('❌ Update status error:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Withdraw application
// @route   DELETE /api/applications/:id
// @access  Private
exports.withdrawApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    if (application.applicant.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    application.status = 'withdrawn';
    await application.save();

    const job = await Job.findById(application.job);
    if (job) {
      job.applicationsCount = Math.max(0, job.applicationsCount - 1);
      await job.save();
    }

    // Notification for employer
    await Notification.create({
      user: job?.employer || application.job,
      type: 'application_update',
      title: 'Application Withdrawn',
      message: `${req.user.name} has withdrawn their application`,
      data: {
        jobId: job?._id || application.job,
        applicationId: application._id,
        url: `/employer/applications/${application._id}`
      }
    });

    res.json({
      success: true,
      message: 'Application withdrawn successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};