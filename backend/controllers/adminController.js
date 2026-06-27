const Job = require('../models/Job');
const User = require('../models/User');
const Company = require('../models/Company');
const Application = require('../models/Application');
const BlogPost = require('../models/BlogPost');
const Faq = require('../models/Faq');
const ContactMessage = require('../models/ContactMessage');
const SupportTicket = require('../models/SupportTicket');
const Notification = require('../models/Notification');
const Review = require('../models/Review');
const SavedJob = require('../models/SavedJob');
const ContactInfo = require('../models/ContactInfo');
const Internship = require('../models/Internship');
const InternshipApplication = require('../models/InternshipApplication');
const nodemailer = require('nodemailer');
// controllers/adminController.js - Top of file
const ActivityLog = require('../models/ActivityLog');


// ============================================
// EMAIL FUNCTION
// ============================================
const sendStatusEmail = async (email, name, jobTitle, status, note) => {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: process.env.EMAIL_PORT || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const statusMessages = {
      accepted: '🎉 Congratulations! Your application has been accepted. We will contact you soon for the next steps.',
      rejected: '😔 We regret to inform you that your application has been rejected. We encourage you to apply for other positions.',
      reviewed: '📋 Your application is currently under review. We will update you soon.',
      pending: '⏳ Your application is pending review. Please wait for our response.'
    };

    const statusColors = {
      accepted: '#10B981',
      rejected: '#EF4444',
      reviewed: '#3B82F6',
      pending: '#F59E0B'
    };

    const mailOptions = {
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to: email,
      subject: `Application Status Update - ${jobTitle}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Application Status Update</title>
        </head>
        <body style="font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #f3f4f6;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #2563eb, #06b6d4); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 24px;">📧 Application Status Update</h1>
            </div>
            <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
              <p style="color: #1f2937; font-size: 16px; line-height: 1.6;">
                Dear <strong>${name}</strong>,
              </p>
              <div style="background: #f3f4f6; padding: 15px; border-radius: 8px; margin: 15px 0;">
                <p style="margin: 0; color: #374151;">
                  <strong>Job:</strong> ${jobTitle}
                </p>
                <p style="margin: 5px 0 0; color: #374151;">
                  <strong>Status:</strong> 
                  <span style="color: ${statusColors[status] || '#3B82F6'}; font-weight: bold; text-transform: uppercase;">
                    ${status}
                  </span>
                </p>
              </div>
              <div style="background: ${statusColors[status] || '#3B82F6'}10; padding: 15px; border-radius: 8px; border-left: 4px solid ${statusColors[status] || '#3B82F6'};">
                <p style="margin: 0; color: #1f2937; font-size: 15px; line-height: 1.6;">
                  ${statusMessages[status] || 'Your application status has been updated.'}
                </p>
              </div>
              ${note ? `
                <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin-top: 15px;">
                  <p style="margin: 0; color: #92400e; font-size: 14px;">
                    <strong>📝 Note from Admin:</strong> ${note}
                  </p>
                </div>
              ` : ''}
              <div style="margin-top: 25px; padding-top: 20px; border-top: 1px solid #e5e7eb;">
                <p style="color: #6b7280; font-size: 14px; text-align: center;">
                  Best regards,<br/>
                  <strong style="color: #2563eb;">HireHub Support Team</strong>
                </p>
                <p style="color: #9ca3af; font-size: 12px; text-align: center; margin-top: 10px;">
                  This is an automated message. Please do not reply to this email.
                </p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${email} about application status: ${status}`);
  } catch (error) {
    console.error('❌ Error sending email:', error);
  }
};

// ============================================
// INTERNSHIP ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all internships
// @route   GET /api/admin/internships
// @access  Private (Admin only)
exports.adminGetAllInternships = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20, sort = '-createdAt' } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } }
      ];
    }

    if (status && status !== 'all') {
      if (status === 'featured') {
        query.isFeatured = true;
      } else {
        query.status = status;
      }
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const internships = await Internship.find(query)
      .sort(sort)
      .limit(limitNum)
      .skip(skip)
      .populate('employer', 'name email');

    const internshipsWithCount = await Promise.all(
      internships.map(async (internship) => {
        const count = await InternshipApplication.countDocuments({ 
          internship: internship._id 
        });
        return {
          ...internship.toObject(),
          applicationsCount: count
        };
      })
    );

    const total = await Internship.countDocuments(query);

    res.json({
      success: true,
      internships: internshipsWithCount,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllInternships:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get internship stats
// @route   GET /api/admin/internships/stats
// @access  Private (Admin only)
exports.adminGetInternshipStats = async (req, res) => {
  try {
    const total = await Internship.countDocuments();
    const active = await Internship.countDocuments({ status: 'active' });
    const featured = await Internship.countDocuments({ isFeatured: true });
    const applications = await InternshipApplication.countDocuments();
    
    const paid = await Internship.countDocuments({
      type: { $in: ['Paid', 'Stipend'] }
    });

    const remote = await Internship.countDocuments({
      locationType: { $in: ['remote', 'hybrid'] }
    });

    res.json({
      success: true,
      stats: {
        total: total || 0,
        active: active || 0,
        featured: featured || 0,
        applications: applications || 0,
        paid: paid || 0,
        remote: remote || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetInternshipStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create internship
// @route   POST /api/admin/internships
// @access  Private (Admin only)
exports.adminCreateInternship = async (req, res) => {
  try {
    const {
      title,
      company,
      companyLogo,
      location,
      locationType,
      type,
      stipend,
      duration,
      startDate,
      endDate,
      description,
      requirements,
      responsibilities,
      skills,
      education,
      fieldOfStudy,
      category,
      tags,
      status,
      isFeatured,
      deadline,
      postedDate
    } = req.body;

    // Validation - Required fields
    const requiredFields = {
      title: 'Internship title is required',
      company: 'Company name is required',
      location: 'Location is required',
      description: 'Description is required',
      category: 'Category is required',
      deadline: 'Application deadline is required',
      startDate: 'Start date is required',
      endDate: 'End date is required',
      duration: 'Duration is required'
    };

    const missingFields = [];
    for (const [field, message] of Object.entries(requiredFields)) {
      if (!req.body[field] || req.body[field] === '') {
        missingFields.push(message);
      }
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: missingFields
      });
    }

    const internshipData = {
      title: title.trim(),
      company: company.trim(),
      companyLogo: companyLogo || { url: '', publicId: '' },
      location: location.trim(),
      locationType: locationType || 'on-site',
      type: type || 'Unpaid',
      stipend: stipend || { amount: 0, currency: 'USD', isNegotiable: false },
      duration: duration,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      description: description.trim(),
      requirements: requirements || [],
      responsibilities: responsibilities || [],
      skills: skills || [],
      education: education || 'Not Required',
      fieldOfStudy: fieldOfStudy || '',
      category: category,
      tags: tags || [],
      status: status || 'active',
      isFeatured: isFeatured || false,
      deadline: new Date(deadline),
      postedDate: postedDate ? new Date(postedDate) : new Date(),
      employer: req.user.id
    };

    const internship = await Internship.create(internshipData);

    res.status(201).json({
      success: true,
      message: 'Internship created successfully',
      internship
    });
  } catch (error) {
    console.error('❌ Error in adminCreateInternship:', error);
    
    if (error.name === 'ValidationError') {
      const errors = {};
      Object.keys(error.errors).forEach(key => {
        errors[key] = error.errors[key].message;
      });
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update internship
// @route   PUT /api/admin/internships/:id
// @access  Private (Admin only)
exports.adminUpdateInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    const {
      title,
      company,
      companyLogo,
      location,
      locationType,
      type,
      stipend,
      duration,
      startDate,
      endDate,
      description,
      requirements,
      responsibilities,
      skills,
      education,
      fieldOfStudy,
      category,
      tags,
      status,
      isFeatured,
      deadline,
      postedDate
    } = req.body;

    const requiredFields = {
      title: 'Internship title is required',
      company: 'Company name is required',
      location: 'Location is required',
      description: 'Description is required',
      category: 'Category is required',
      deadline: 'Application deadline is required',
      startDate: 'Start date is required',
      endDate: 'End date is required',
      duration: 'Duration is required'
    };

    const missingFields = [];
    for (const [field, message] of Object.entries(requiredFields)) {
      if (!req.body[field] || req.body[field] === '') {
        missingFields.push(message);
      }
    }

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: missingFields
      });
    }

    const updateData = {
      title: title.trim(),
      company: company.trim(),
      companyLogo: companyLogo || { url: '', publicId: '' },
      location: location.trim(),
      locationType: locationType || 'on-site',
      type: type || 'Unpaid',
      stipend: stipend || { amount: 0, currency: 'USD', isNegotiable: false },
      duration: duration,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      description: description.trim(),
      requirements: requirements || [],
      responsibilities: responsibilities || [],
      skills: skills || [],
      education: education || 'Not Required',
      fieldOfStudy: fieldOfStudy || '',
      category: category,
      tags: tags || [],
      status: status || 'active',
      isFeatured: isFeatured !== undefined ? isFeatured : internship.isFeatured,
      deadline: new Date(deadline),
      postedDate: postedDate ? new Date(postedDate) : internship.postedDate,
      updatedAt: new Date()
    };

    const updatedInternship = await Internship.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: 'Internship updated successfully',
      internship: updatedInternship
    });
  } catch (error) {
    console.error('❌ Error in adminUpdateInternship:', error);
    
    if (error.name === 'ValidationError') {
      const errors = {};
      Object.keys(error.errors).forEach(key => {
        errors[key] = error.errors[key].message;
      });
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete internship
// @route   DELETE /api/admin/internships/:id
// @access  Private (Admin only)
exports.adminDeleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    await InternshipApplication.deleteMany({ internship: internship._id });
    await internship.deleteOne();

    res.json({
      success: true,
      message: 'Internship deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteInternship:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Toggle internship featured
// @route   PUT /api/admin/internships/:id/featured
// @access  Private (Admin only)
exports.adminToggleInternshipFeatured = async (req, res) => {
  try {
    const { isFeatured } = req.body;
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    internship.isFeatured = isFeatured !== undefined ? isFeatured : !internship.isFeatured;
    await internship.save();

    res.json({
      success: true,
      internship
    });
  } catch (error) {
    console.error('Error in adminToggleInternshipFeatured:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Toggle internship status (active/closed)
// @route   PUT /api/admin/internships/:id/status
// @access  Private (Admin only)
exports.adminToggleInternshipActive = async (req, res) => {
  try {
    const { status } = req.body;
    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    const newStatus = status || (internship.status === 'active' ? 'closed' : 'active');
    internship.status = newStatus;
    await internship.save();

    res.json({
      success: true,
      internship
    });
  } catch (error) {
    console.error('Error in adminToggleInternshipActive:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// INTERNSHIP APPLICATION ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all internship applications
// @route   GET /api/admin/internship-applications
// @access  Private (Admin only)
exports.adminGetAllInternshipApplications = async (req, res) => {
  try {
    const { status, internshipId, page = 1, limit = 20, search } = req.query;
    let query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (internshipId) {
      query.internship = internshipId;
    }

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const applications = await InternshipApplication.find(query)
      .populate('internship', 'title company location type status')
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await InternshipApplication.countDocuments(query);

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
    console.error('Error in adminGetAllInternshipApplications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get internship application stats
// @route   GET /api/admin/internship-applications/stats
// @access  Private (Admin only)
exports.adminGetInternshipApplicationStats = async (req, res) => {
  try {
    const total = await InternshipApplication.countDocuments();
    const pending = await InternshipApplication.countDocuments({ status: 'pending' });
    const reviewed = await InternshipApplication.countDocuments({ status: 'reviewed' });
    const shortlisted = await InternshipApplication.countDocuments({ status: 'shortlisted' });
    const interview = await InternshipApplication.countDocuments({ status: 'interview' });
    const accepted = await InternshipApplication.countDocuments({ status: 'accepted' });
    const rejected = await InternshipApplication.countDocuments({ status: 'rejected' });
    const withdrawn = await InternshipApplication.countDocuments({ status: 'withdrawn' });

    res.json({
      success: true,
      stats: {
        total: total || 0,
        pending: pending || 0,
        reviewed: reviewed || 0,
        shortlisted: shortlisted || 0,
        interview: interview || 0,
        accepted: accepted || 0,
        rejected: rejected || 0,
        withdrawn: withdrawn || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetInternshipApplicationStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create internship application
// @route   POST /api/admin/internship-applications
// @access  Private (Admin only)
exports.adminCreateInternshipApplication = async (req, res) => {
  try {
    const {
      internshipId,
      fullName,
      email,
      phone,
      gender,
      dateOfBirth,
      address,
      nationality,
      education,
      experience,
      skills,
      whyYou,
      expectations,
      availability,
      startDate,
      portfolio,
      linkedin,
      status
    } = req.body;

    if (!internshipId || !fullName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide internshipId, fullName, email, and phone'
      });
    }

    const internship = await Internship.findById(internshipId);
    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    const existingApplication = await InternshipApplication.findOne({
      internship: internshipId,
      applicant: req.user.id
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this internship'
      });
    }

    const application = await InternshipApplication.create({
      internship: internshipId,
      applicant: req.user.id,
      fullName: fullName || req.user.name,
      email: email || req.user.email,
      phone,
      gender: gender || 'other',
      dateOfBirth: dateOfBirth || new Date('2000-01-01'),
      address: address || '',
      nationality: nationality || '',
      education: education || {
        institution: '',
        degree: '',
        fieldOfStudy: '',
        graduationYear: new Date().getFullYear()
      },
      experience: experience || '',
      skills: skills || [],
      whyYou: whyYou || '',
      expectations: expectations || '',
      availability: availability || 'Full-time',
      startDate: startDate || new Date(),
      portfolio: portfolio || '',
      linkedin: linkedin || '',
      status: status || 'pending'
    });

    try {
      await Notification.create({
        userId: req.user.id,
        type: 'internship',
        title: 'Internship Application Submitted',
        message: `You have successfully applied for "${internship.title}" at ${internship.company}`,
        link: `/dashboard/internships/${application._id}`,
        isRead: false
      });
    } catch (notifError) {
      console.error('Notification creation failed:', notifError);
    }

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Error in adminCreateInternshipApplication:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update internship application status
// @route   PUT /api/admin/internship-applications/:id/status
// @access  Private (Admin only)
exports.adminUpdateInternshipApplicationStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['pending', 'reviewed', 'shortlisted', 'interview', 'accepted', 'rejected', 'withdrawn'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status. Must be: pending, reviewed, shortlisted, interview, accepted, rejected, withdrawn'
      });
    }

    const application = await InternshipApplication.findById(req.params.id)
      .populate('internship', 'title company')
      .populate('applicant', 'name email');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    application.status = status;
    
    if (!application.statusHistory) {
      application.statusHistory = [];
    }
    application.statusHistory.push({
      status: status,
      date: new Date(),
      note: note || ''
    });

    if (note) {
      application.notes = note;
    }

    application.updatedAt = new Date();
    await application.save();

    try {
      const applicantEmail = application.email || application.applicant?.email;
      const applicantName = application.fullName || application.applicant?.name;
      const internshipTitle = application.internship?.title || 'Internship';

      if (applicantEmail) {
        await sendStatusEmail(
          applicantEmail,
          applicantName || 'Applicant',
          internshipTitle,
          status,
          note
        );
      }
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    try {
      if (application.applicant) {
        await Notification.create({
          userId: application.applicant._id,
          type: 'internship',
          title: `Internship Application ${status}`,
          message: `Your application for "${application.internship?.title || 'Internship'}" has been ${status}.`,
          link: `/dashboard/internships/${application._id}`,
          isRead: false
        });
      }
    } catch (notifError) {
      console.error('Notification creation failed:', notifError);
    }

    res.json({
      success: true,
      message: `Application ${status} successfully`,
      application
    });
  } catch (error) {
    console.error('Error in adminUpdateInternshipApplicationStatus:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete internship application
// @route   DELETE /api/admin/internship-applications/:id
// @access  Private (Admin only)
exports.adminDeleteInternshipApplication = async (req, res) => {
  try {
    const application = await InternshipApplication.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }
    res.json({
      success: true,
      message: 'Application deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteInternshipApplication:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// APPLICATION ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Create application
// @route   POST /api/admin/applications
// @access  Private (Admin only)
exports.adminCreateApplication = async (req, res) => {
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
      status
    } = req.body;

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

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

    const application = await Application.create({
      job: jobId,
      applicant: req.user.id,
      fullName: fullName || req.user.name,
      email: email || req.user.email,
      phone,
      gender: gender || 'male',
      address: address || '',
      experience: experience || '',
      skills: skills ? skills.split(',').map(s => s.trim()) : [],
      education: education || '',
      whyYou: whyYou || '',
      expectations: expectations || '',
      status: status || 'pending'
    });

    try {
      await Notification.create({
        userId: job.employer,
        type: 'application',
        title: 'New Application',
        message: `${fullName || req.user.name} has applied for "${job.title}"`,
        link: `/applications/${application._id}`,
        isRead: false
      });
    } catch (error) {
      console.error('Notification error:', error);
    }

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    console.error('Error in adminCreateApplication:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get all applications
// @route   GET /api/admin/applications
// @access  Private (Admin only)
exports.adminGetAllApplications = async (req, res) => {
  try {
    const { status, page = 1, limit = 20, search } = req.query;
    let query = {};
    
    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const applications = await Application.find(query)
      .populate('job', 'title company location')
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await Application.countDocuments(query);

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
    console.error('Error in adminGetAllApplications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update application status
// @route   PUT /api/admin/applications/:id/status
// @access  Private (Admin only)
exports.adminUpdateApplicationStatus = async (req, res) => {
  try {
    const { status, note } = req.body;
    const validStatuses = ['pending', 'reviewed', 'accepted', 'rejected'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const application = await Application.findById(req.params.id)
      .populate('job', 'title company')
      .populate('applicant', 'name email');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    application.status = status;
    if (note) {
      application.statusNote = note;
    }
    application.statusUpdatedAt = new Date();
    await application.save();

    try {
      await sendStatusEmail(
        application.applicant.email,
        application.applicant.name,
        application.job.title,
        status,
        note
      );
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    try {
      await Notification.create({
        userId: application.applicant._id,
        type: 'application',
        title: `Application ${status}`,
        message: `Your application for "${application.job.title}" at ${application.job.company} has been ${status}.`,
        link: `/application/${application._id}`,
        isRead: false
      });
    } catch (notifError) {
      console.error('Notification creation failed:', notifError);
    }

    res.json({
      success: true,
      message: `Application ${status} successfully`,
      application
    });
  } catch (error) {
    console.error('Error in adminUpdateApplicationStatus:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete application
// @route   DELETE /api/admin/applications/:id
// @access  Private (Admin only)
exports.adminDeleteApplication = async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }
    res.json({
      success: true,
      message: 'Application deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteApplication:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get application stats
// @route   GET /api/admin/applications/stats
// @access  Private (Admin only)
exports.adminGetApplicationStats = async (req, res) => {
  try {
    const total = await Application.countDocuments();
    const pending = await Application.countDocuments({ status: 'pending' });
    const reviewed = await Application.countDocuments({ status: 'reviewed' });
    const accepted = await Application.countDocuments({ status: 'accepted' });
    const rejected = await Application.countDocuments({ status: 'rejected' });

    res.json({
      success: true,
      stats: {
        total: total || 0,
        pending: pending || 0,
        reviewed: reviewed || 0,
        accepted: accepted || 0,
        rejected: rejected || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetApplicationStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Bulk delete applications
// @route   DELETE /api/admin/applications/bulk
// @access  Private (Admin only)
exports.adminBulkDeleteApplications = async (req, res) => {
  try {
    const { applicationIds } = req.body;

    if (!applicationIds || !Array.isArray(applicationIds) || applicationIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of application IDs'
      });
    }

    const result = await Application.deleteMany({ _id: { $in: applicationIds } });

    res.json({
      success: true,
      message: `${result.deletedCount} applications deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error in adminBulkDeleteApplications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// JOB ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all jobs
// @route   GET /api/admin/jobs
// @access  Private (Admin only)
exports.adminGetAllJobs = async (req, res) => {
  try {
    const {
      search,
      status,
      category,
      page = 1,
      limit = 100,
      sort = '-createdAt'
    } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const jobs = await Job.find(query)
      .sort(sort)
      .limit(limitNum)
      .skip(skip)
      .populate('employer', 'name email');

    const total = await Job.countDocuments(query);

    res.json({
      success: true,
      jobs,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllJobs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get job stats
// @route   GET /api/admin/jobs/stats
// @access  Private (Admin only)
exports.adminGetJobStats = async (req, res) => {
  try {
    const total = await Job.countDocuments();
    const active = await Job.countDocuments({ status: 'active' });
    const featured = await Job.countDocuments({ isFeatured: true });
    const urgent = await Job.countDocuments({ isUrgent: true });
    const closed = await Job.countDocuments({ status: 'closed' });
    const draft = await Job.countDocuments({ status: 'draft' });
    const expired = await Job.countDocuments({ status: 'expired' });

    res.json({
      success: true,
      stats: {
        total,
        active,
        featured,
        urgent,
        closed,
        draft,
        expired
      }
    });
  } catch (error) {
    console.error('Error in adminGetJobStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create job
// @route   POST /api/admin/jobs
// @access  Private (Admin only)
exports.adminCreateJob = async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      type,
      category,
      description,
      requirements,
      salary,
      status,
      isFeatured,
      isUrgent,
      deadline
    } = req.body;

    if (!title || !company || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, company, and description'
      });
    }

    const jobData = {
      title,
      company,
      location: location || 'Remote',
      type: type || 'Full-time',
      category: category || 'Other',
      description,
      requirements: requirements || [],
      salary: salary || { min: 0, max: 0, currency: 'USD' },
      status: status || 'active',
      isFeatured: isFeatured || false,
      isUrgent: isUrgent || false,
      deadline: deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      employer: req.user.id
    };

    const job = await Job.create(jobData);

    res.status(201).json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Error in adminCreateJob:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update job
// @route   PUT /api/admin/jobs/:id
// @access  Private (Admin only)
exports.adminUpdateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    const {
      title,
      company,
      location,
      type,
      category,
      description,
      requirements,
      salary,
      status,
      isFeatured,
      isUrgent,
      deadline
    } = req.body;

    const updateData = {
      title: title || job.title,
      company: company || job.company,
      location: location || job.location,
      type: type || job.type,
      category: category || job.category,
      description: description || job.description,
      requirements: requirements || job.requirements,
      salary: salary || job.salary,
      status: status || job.status,
      isFeatured: isFeatured !== undefined ? isFeatured : job.isFeatured,
      isUrgent: isUrgent !== undefined ? isUrgent : job.isUrgent,
      deadline: deadline || job.deadline,
      updatedAt: Date.now()
    };

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      job: updatedJob
    });
  } catch (error) {
    console.error('Error in adminUpdateJob:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete job
// @route   DELETE /api/admin/jobs/:id
// @access  Private (Admin only)
exports.adminDeleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    await Application.deleteMany({ job: job._id });
    await job.deleteOne();

    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteJob:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Toggle featured
// @route   PUT /api/admin/jobs/:id/featured
// @access  Private (Admin only)
exports.adminToggleFeatured = async (req, res) => {
  try {
    const { featured } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    job.isFeatured = featured;
    await job.save();

    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Error in adminToggleFeatured:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Toggle urgent
// @route   PUT /api/admin/jobs/:id/urgent
// @access  Private (Admin only)
exports.adminToggleUrgent = async (req, res) => {
  try {
    const { urgent } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    job.isUrgent = urgent;
    await job.save();

    res.json({
      success: true,
      job
    });
  } catch (error) {
    console.error('Error in adminToggleUrgent:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Bulk delete jobs
// @route   DELETE /api/admin/jobs/bulk
// @access  Private (Admin only)
exports.adminBulkDeleteJobs = async (req, res) => {
  try {
    const { jobIds } = req.body;

    if (!jobIds || !Array.isArray(jobIds) || jobIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of job IDs'
      });
    }

    await Application.deleteMany({ job: { $in: jobIds } });
    await SavedJob.deleteMany({ job: { $in: jobIds } });

    const result = await Job.deleteMany({ _id: { $in: jobIds } });

    res.json({
      success: true,
      message: `${result.deletedCount} jobs deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error in adminBulkDeleteJobs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// USER ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all users
// @route   GET /api/admin/users
// @access  Private (Admin only)
exports.adminGetAllUsers = async (req, res) => {
  try {
    const { search, role, page = 1, limit = 20 } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (role && role !== 'all') {
      query.role = role;
    }

    const skip = (page - 1) * limit;
    const users = await User.find(query)
      .select('-password')
      .limit(parseInt(limit))
      .skip(skip)
      .sort('-createdAt');

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      users,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllUsers:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Get user by ID
// @route   GET /api/admin/users/:id
// @access  Private (Admin only)
exports.adminGetUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, user });
  } catch (error) {
    console.error('Error in adminGetUserById:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Update user
// @route   PUT /api/admin/users/:id
// @access  Private (Admin only)
exports.adminUpdateUser = async (req, res) => {
  try {
    const { name, email, role, isActive } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role, isActive },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, user });
  } catch (error) {
    console.error('Error in adminUpdateUser:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private (Admin only)
exports.adminDeleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error in adminDeleteUser:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// COMPANY ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all companies
// @route   GET /api/admin/companies
// @access  Private (Admin only)
exports.adminGetAllCompanies = async (req, res) => {
  try {
    const { search, industry, isVerified, page = 1, limit = 10 } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (industry && industry !== 'all') {
      query.industry = industry;
    }

    if (isVerified !== undefined && isVerified !== 'all') {
      query.isVerified = isVerified === 'true';
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const companies = await Company.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .populate('employer', 'name email');

    const companiesWithJobs = await Promise.all(
      companies.map(async (company) => {
        const jobCount = await Job.countDocuments({
          employer: company.employer?._id || company._id,
          status: 'active'
        });
        return {
          ...company.toObject(),
          jobs: jobCount || 0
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
    console.error('Error in adminGetAllCompanies:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get company stats
// @route   GET /api/admin/companies/stats
// @access  Private (Admin only)
exports.adminGetCompanyStats = async (req, res) => {
  try {
    const total = await Company.countDocuments();
    const verified = await Company.countDocuments({ isVerified: true });
    const featured = await Company.countDocuments({ isFeatured: true });
    const active = await Job.countDocuments({ status: 'active' });

    res.json({
      success: true,
      stats: {
        total: total || 0,
        verified: verified || 0,
        featured: featured || 0,
        active: active || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetCompanyStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get company by ID
// @route   GET /api/admin/companies/:id
// @access  Private (Admin only)
exports.adminGetCompanyById = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id)
      .populate('employer', 'name email');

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

    res.json({
      success: true,
      company: {
        ...company.toObject(),
        jobs: jobCount || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetCompanyById:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create company
// @route   POST /api/admin/companies
// @access  Private (Admin only)
exports.adminCreateCompany = async (req, res) => {
  try {
    const {
      name,
      logo,
      industry,
      location,
      founded,
      employees,
      description,
      benefits,
      website,
      email,
      phone,
      isVerified,
      isFeatured
    } = req.body;

    if (!name || !industry || !location || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, industry, location, and description'
      });
    }

    const companyData = {
      name,
      logo: logo || name.charAt(0).toUpperCase(),
      industry,
      location,
      founded: founded || new Date().getFullYear() - 10,
      employees: employees || '10+',
      description,
      benefits: benefits || [],
      website: website || '',
      email: email || '',
      phone: phone || '',
      isVerified: isVerified || false,
      isFeatured: isFeatured || false,
      employer: req.user.id
    };

    const company = await Company.create(companyData);

    res.status(201).json({
      success: true,
      company
    });
  } catch (error) {
    console.error('Error in adminCreateCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update company
// @route   PUT /api/admin/companies/:id
// @access  Private (Admin only)
exports.adminUpdateCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    const {
      name,
      logo,
      industry,
      location,
      founded,
      employees,
      description,
      benefits,
      website,
      email,
      phone,
      isVerified,
      isFeatured
    } = req.body;

    const updateData = {
      name: name || company.name,
      logo: logo || company.logo,
      industry: industry || company.industry,
      location: location || company.location,
      founded: founded || company.founded,
      employees: employees || company.employees,
      description: description || company.description,
      benefits: benefits || company.benefits,
      website: website || company.website,
      email: email || company.email,
      phone: phone || company.phone,
      isVerified: isVerified !== undefined ? isVerified : company.isVerified,
      isFeatured: isFeatured !== undefined ? isFeatured : company.isFeatured,
      updatedAt: Date.now()
    };

    const updatedCompany = await Company.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      company: updatedCompany
    });
  } catch (error) {
    console.error('Error in adminUpdateCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete company
// @route   DELETE /api/admin/companies/:id
// @access  Private (Admin only)
exports.adminDeleteCompany = async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    await company.deleteOne();

    res.json({
      success: true,
      message: 'Company deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteCompany:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Bulk delete companies
// @route   DELETE /api/admin/companies/bulk
// @access  Private (Admin only)
exports.adminBulkDeleteCompanies = async (req, res) => {
  try {
    const { companyIds } = req.body;

    if (!companyIds || !Array.isArray(companyIds) || companyIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of company IDs'
      });
    }

    const result = await Company.deleteMany({ _id: { $in: companyIds } });

    res.json({
      success: true,
      message: `${result.deletedCount} companies deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error in adminBulkDeleteCompanies:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Toggle company verified
// @route   PUT /api/admin/companies/:id/verify
// @access  Private (Admin only)
exports.adminToggleCompanyVerified = async (req, res) => {
  try {
    const { verified } = req.body;
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    company.isVerified = verified;
    await company.save();

    res.json({
      success: true,
      message: `Company ${verified ? 'verified' : 'unverified'} successfully`,
      company
    });
  } catch (error) {
    console.error('Error in adminToggleCompanyVerified:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Toggle company featured
// @route   PUT /api/admin/companies/:id/featured
// @access  Private (Admin only)
exports.adminToggleCompanyFeatured = async (req, res) => {
  try {
    const { featured } = req.body;
    const company = await Company.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: 'Company not found'
      });
    }

    company.isFeatured = featured;
    await company.save();

    res.json({
      success: true,
      message: `Company ${featured ? 'featured' : 'unfeatured'} successfully`,
      company
    });
  } catch (error) {
    console.error('Error in adminToggleCompanyFeatured:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// BLOG ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all blog posts
// @route   GET /api/admin/blog
// @access  Private (Admin only)
exports.adminGetAllBlogPosts = async (req, res) => {
  try {
    const { search, category, page = 1, limit = 20 } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }
    if (category && category !== 'all') {
      query.category = category;
    }

    const skip = (page - 1) * limit;
    const posts = await BlogPost.find(query)
      .populate('author', 'name email')
      .limit(parseInt(limit))
      .skip(skip)
      .sort('-createdAt');

    const total = await BlogPost.countDocuments(query);

    res.json({
      success: true,
      posts,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllBlogPosts:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Create blog post
// @route   POST /api/admin/blog
// @access  Private (Admin only)
exports.adminCreateBlogPost = async (req, res) => {
  try {
    const { title, excerpt, content, category, tags, featured } = req.body;
    const post = await BlogPost.create({
      title,
      excerpt,
      content,
      category,
      tags: tags || [],
      featured: featured || false,
      author: req.user.id,
      authorName: req.user.name
    });
    res.status(201).json({ success: true, post });
  } catch (error) {
    console.error('Error in adminCreateBlogPost:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Update blog post
// @route   PUT /api/admin/blog/:id
// @access  Private (Admin only)
exports.adminUpdateBlogPost = async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }
    res.json({ success: true, post });
  } catch (error) {
    console.error('Error in adminUpdateBlogPost:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Delete blog post
// @route   DELETE /api/admin/blog/:id
// @access  Private (Admin only)
exports.adminDeleteBlogPost = async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }
    res.json({ success: true, message: 'Blog post deleted successfully' });
  } catch (error) {
    console.error('Error in adminDeleteBlogPost:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// FAQ ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all FAQs
// @route   GET /api/admin/faqs
// @access  Private (Admin only)
exports.adminGetAllFaqs = async (req, res) => {
  try {
    const { category, page = 1, limit = 20 } = req.query;
    let query = {};
    if (category && category !== 'all') {
      query.category = category;
    }

    const skip = (page - 1) * limit;
    const faqs = await Faq.find(query)
      .limit(parseInt(limit))
      .skip(skip)
      .sort('-createdAt');

    const total = await Faq.countDocuments(query);

    res.json({
      success: true,
      faqs,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllFaqs:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Create FAQ
// @route   POST /api/admin/faqs
// @access  Private (Admin only)
exports.adminCreateFaq = async (req, res) => {
  try {
    const { question, answer, category } = req.body;
    const faq = await Faq.create({ question, answer, category });
    res.status(201).json({ success: true, faq });
  } catch (error) {
    console.error('Error in adminCreateFaq:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Update FAQ
// @route   PUT /api/admin/faqs/:id
// @access  Private (Admin only)
exports.adminUpdateFaq = async (req, res) => {
  try {
    const faq = await Faq.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found' });
    }
    res.json({ success: true, faq });
  } catch (error) {
    console.error('Error in adminUpdateFaq:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Delete FAQ
// @route   DELETE /api/admin/faqs/:id
// @access  Private (Admin only)
exports.adminDeleteFaq = async (req, res) => {
  try {
    const faq = await Faq.findByIdAndDelete(req.params.id);
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found' });
    }
    res.json({ success: true, message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error('Error in adminDeleteFaq:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// CONTACT MESSAGE ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all contact messages
// @route   GET /api/admin/contact-messages
// @access  Private (Admin only)
exports.adminGetAllContactMessages = async (req, res) => {
  try {
    const { status, page = 1, limit = 20, search } = req.query;
    let query = {};
    
    if (status && status !== 'all') {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const messages = await ContactMessage.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await ContactMessage.countDocuments(query);

    res.json({
      success: true,
      messages,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllContactMessages:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create contact message
// @route   POST /api/admin/contact-messages
// @access  Private (Admin only)
exports.adminCreateContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message, status } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message'
      });
    }

    const newMessage = await ContactMessage.create({
      name,
      email,
      subject: subject || '',
      message,
      status: status || 'unread'
    });

    res.status(201).json({
      success: true,
      message: 'Message created successfully',
      data: newMessage
    });
  } catch (error) {
    console.error('Error in adminCreateContactMessage:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update contact message
// @route   PUT /api/admin/contact-messages/:id
// @access  Private (Admin only)
exports.adminUpdateContactMessage = async (req, res) => {
  try {
    const { status } = req.body;
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      message: 'Message updated successfully',
      data: message
    });
  } catch (error) {
    console.error('Error in adminUpdateContactMessage:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete contact message
// @route   DELETE /api/admin/contact-messages/:id
// @access  Private (Admin only)
exports.adminDeleteContactMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }
    res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteContactMessage:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Reply to contact message
// @route   POST /api/admin/contact-messages/:id/reply
// @access  Private (Admin only)
exports.adminReplyToContactMessage = async (req, res) => {
  try {
    const { reply } = req.body;
    const message = await ContactMessage.findById(req.params.id);

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    if (!reply || reply.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a reply'
      });
    }

    message.reply = reply;
    message.status = 'replied';
    await message.save();

    res.json({
      success: true,
      message: 'Reply sent successfully',
      data: message
    });
  } catch (error) {
    console.error('Error in adminReplyToContactMessage:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// CONTACT INFO FUNCTIONS
// ============================================

// @desc    Get contact info (Public)
// @route   GET /api/contact/info
// @access  Public
exports.getContactInfo = async (req, res) => {
  try {
    let info = await ContactInfo.findOne();
    
    if (!info) {
      info = await ContactInfo.create({
        email: 'kafiadoyow@gmail.com',
        phone: '+252 61 2345678',
        address: 'Mogadishu, Somalia',
        workingHours: 'Mon - Fri: 9AM - 6PM'
      });
    }
    
    res.json({
      success: true,
      data: info
    });
  } catch (error) {
    console.error('Error in getContactInfo:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update contact info
// @route   PUT /api/admin/contact/info
// @access  Private (Admin only)
exports.adminUpdateContactInfo = async (req, res) => {
  try {
    const { email, phone, address, workingHours } = req.body;
    
    if (!email || !phone || !address || !workingHours) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email, phone, address, and workingHours'
      });
    }

    let info = await ContactInfo.findOne();
    
    if (info) {
      info.email = email;
      info.phone = phone;
      info.address = address;
      info.workingHours = workingHours;
      await info.save();
    } else {
      info = await ContactInfo.create({
        email,
        phone,
        address,
        workingHours
      });
    }
    
    res.json({
      success: true,
      message: 'Contact information updated successfully',
      data: info
    });
  } catch (error) {
    console.error('Error in adminUpdateContactInfo:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// SUPPORT TICKET ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all support tickets (detailed)
// @route   GET /api/admin/tickets
// @access  Private (Admin only)
exports.adminGetAllSupportTickets = async (req, res) => {
  try {
    const { search, status, page = 1, limit = 20 } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const tickets = await SupportTicket.find(query)
      .populate('replies.user', 'name email')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);

    const total = await SupportTicket.countDocuments(query);

    res.json({
      success: true,
      tickets,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllSupportTickets:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Create support ticket
// @route   POST /api/admin/tickets
// @access  Private (Admin only)
exports.adminCreateSupportTicket = async (req, res) => {
  try {
    const { name, email, subject, message, status } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message'
      });
    }

    const ticket = await SupportTicket.create({
      name,
      email,
      subject: subject || '',
      message,
      status: status || 'new',
      replies: []
    });

    res.status(201).json({
      success: true,
      message: 'Ticket created successfully',
      data: ticket
    });
  } catch (error) {
    console.error('Error in adminCreateSupportTicket:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update support ticket
// @route   PUT /api/admin/tickets/:id
// @access  Private (Admin only)
exports.adminUpdateSupportTicket = async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }
    res.json({ success: true, ticket });
  } catch (error) {
    console.error('Error in adminUpdateSupportTicket:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Delete support ticket
// @route   DELETE /api/admin/tickets/:id
// @access  Private (Admin only)
exports.adminDeleteSupportTicket = async (req, res) => {
  try {
    const ticket = await SupportTicket.findByIdAndDelete(req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }
    res.json({ success: true, message: 'Ticket deleted successfully' });
  } catch (error) {
    console.error('Error in adminDeleteSupportTicket:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Get ticket statistics
// @route   GET /api/admin/tickets/stats
// @access  Private (Admin only)
exports.adminGetTicketStats = async (req, res) => {
  try {
    const total = await SupportTicket.countDocuments();
    const newTickets = await SupportTicket.countDocuments({ status: 'new' });
    const inProgress = await SupportTicket.countDocuments({ status: 'in-progress' });
    const resolved = await SupportTicket.countDocuments({ status: 'resolved' });
    const closed = await SupportTicket.countDocuments({ status: 'closed' });

    res.json({
      success: true,
      stats: {
        total: total || 0,
        new: newTickets || 0,
        'in-progress': inProgress || 0,
        resolved: resolved || 0,
        closed: closed || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetTicketStats:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Reply to ticket
// @route   POST /api/admin/tickets/:id/reply
// @access  Private (Admin only)
exports.adminReplyToTicket = async (req, res) => {
  try {
    const { message } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({ success: false, message: 'Ticket not found' });
    }

    if (!message || message.trim().length < 1) {
      return res.status(400).json({ success: false, message: 'Please provide a reply message' });
    }

    ticket.replies.push({
      user: req.user.id,
      message: message.trim(),
      isAdmin: true
    });

    ticket.status = 'in-progress';
    await ticket.save();

    res.json({
      success: true,
      message: 'Reply sent successfully',
      ticket
    });
  } catch (error) {
    console.error('Error in adminReplyToTicket:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// NOTIFICATIONS ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all notifications
// @route   GET /api/admin/notifications
// @access  Private (Admin only)
exports.adminGetAllNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;
    const notifications = await Notification.find({})
      .populate('user', 'name email')
      .limit(parseInt(limit))
      .skip(skip)
      .sort('-createdAt');

    const total = await Notification.countDocuments();

    res.json({
      success: true,
      notifications,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllNotifications:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Delete notification
// @route   DELETE /api/admin/notifications/:id
// @access  Private (Admin only)
exports.adminDeleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) {
      return res.status(404).json({ success: false, message: 'Notification not found' });
    }
    res.json({ success: true, message: 'Notification deleted successfully' });
  } catch (error) {
    console.error('Error in adminDeleteNotification:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// REVIEWS ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all reviews
// @route   GET /api/admin/reviews
// @access  Private (Admin only)
exports.adminGetAllReviews = async (req, res) => {
  try {
    const { rating, page = 1, limit = 20 } = req.query;
    let query = {};
    if (rating && rating !== 'all') {
      query.rating = parseInt(rating);
    }

    const skip = (page - 1) * limit;
    const reviews = await Review.find(query)
      .populate('user', 'name email')
      .populate('company', 'name')
      .limit(parseInt(limit))
      .skip(skip)
      .sort('-createdAt');

    const total = await Review.countDocuments(query);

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
    console.error('Error in adminGetAllReviews:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Admin - Get review stats
// @route   GET /api/admin/reviews/stats
// @access  Private (Admin only)
exports.adminGetReviewStats = async (req, res) => {
  try {
    const total = await Review.countDocuments();
    const avgRating = await Review.aggregate([
      { $group: { _id: null, avg: { $avg: '$rating' } } }
    ]);
    
    const fiveStar = await Review.countDocuments({ rating: 5 });
    const fourStar = await Review.countDocuments({ rating: 4 });
    const threeStar = await Review.countDocuments({ rating: 3 });
    const twoStar = await Review.countDocuments({ rating: 2 });
    const oneStar = await Review.countDocuments({ rating: 1 });

    res.json({
      success: true,
      stats: {
        total: total || 0,
        avgRating: avgRating.length > 0 ? avgRating[0].avg : 0,
        fiveStar: fiveStar || 0,
        fourStar: fourStar || 0,
        threeStar: threeStar || 0,
        twoStar: twoStar || 0,
        oneStar: oneStar || 0
      }
    });
  } catch (error) {
    console.error('Error in adminGetReviewStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create review
// @route   POST /api/admin/reviews
// @access  Private (Admin only)
exports.adminCreateReview = async (req, res) => {
  try {
    const { companyId, rating, title, pros, cons, recommend, isAnonymous } = req.body;

    if (!companyId || !rating || !title) {
      return res.status(400).json({
        success: false,
        message: 'Please provide companyId, rating, and title'
      });
    }

    const review = await Review.create({
      company: companyId,
      user: req.user.id,
      rating: parseInt(rating),
      title,
      pros: pros || '',
      cons: cons || '',
      recommend: recommend || 'yes',
      isAnonymous: isAnonymous || false
    });

    res.status(201).json({
      success: true,
      message: 'Review created successfully',
      data: review
    });
  } catch (error) {
    console.error('Error in adminCreateReview:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Update review
// @route   PUT /api/admin/reviews/:id
// @access  Private (Admin only)
exports.adminUpdateReview = async (req, res) => {
  try {
    const { rating, title, pros, cons, recommend, isAnonymous } = req.body;
    
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      {
        rating: parseInt(rating),
        title,
        pros,
        cons,
        recommend,
        isAnonymous
      },
      { new: true, runValidators: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found'
      });
    }

    res.json({
      success: true,
      message: 'Review updated successfully',
      data: review
    });
  } catch (error) {
    console.error('Error in adminUpdateReview:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Check if user already reviewed a company
// @route   GET /api/admin/reviews/check
// @access  Private (Admin only)
exports.adminCheckReview = async (req, res) => {
  try {
    const { company } = req.query;
    
    if (!company) {
      return res.status(400).json({
        success: false,
        message: 'Please provide company ID'
      });
    }

    const review = await Review.findOne({
      user: req.user.id,
      company: company
    });

    res.json({
      success: true,
      exists: !!review,
      review: review || null
    });
  } catch (error) {
    console.error('Error in adminCheckReview:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete review
// @route   DELETE /api/admin/reviews/:id
// @access  Private (Admin only)
exports.adminDeleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }
    res.json({ success: true, message: 'Review deleted successfully' });
  } catch (error) {
    console.error('Error in adminDeleteReview:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// ============================================
// DASHBOARD STATS
// ============================================

// @desc    Admin - Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private (Admin only)
exports.adminGetDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalJobs,
      totalCompanies,
      totalApplications,
      totalBlogPosts,
      totalFaqs,
      totalContactMessages,
      totalSupportTickets,
      totalReviews,
      totalInternships,
      totalInternshipApplications
    ] = await Promise.all([
      User.countDocuments(),
      Job.countDocuments(),
      Company.countDocuments(),
      Application.countDocuments(),
      BlogPost.countDocuments(),
      Faq.countDocuments(),
      ContactMessage.countDocuments(),
      SupportTicket.countDocuments(),
      Review.countDocuments(),
      Internship.countDocuments(),
      InternshipApplication.countDocuments()
    ]);

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalJobs,
        totalCompanies,
        totalApplications,
        totalBlogPosts,
        totalFaqs,
        totalContactMessages,
        totalSupportTickets,
        totalReviews,
        totalInternships,
        totalInternshipApplications
      }
    });
  } catch (error) {
    console.error('Error in adminGetDashboardStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Create user
// @route   POST /api/admin/users
// @access  Private (Admin only)
exports.adminCreateUser = async (req, res) => {
  try {
    const { name, email, password, role, phone, location, bio } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user',
      phone: phone || '',
      location: location || '',
      bio: bio || ''
    });

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Error in adminCreateUser:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Reset user password
// @route   PUT /api/admin/users/:id/reset-password
// @access  Private (Admin only)
exports.adminResetUserPassword = async (req, res) => {
  try {
    const { password } = req.body;
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    if (!password || password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }

    user.password = password;
    await user.save();

    res.json({
      success: true,
      message: 'Password reset successfully'
    });
  } catch (error) {
    console.error('Error in adminResetUserPassword:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Add to adminController.js

// ============================================
// ACTIVITY LOG FUNCTIONS
// ============================================

// @desc    Admin - Get all activity logs
// @route   GET /api/admin/activity-logs
// @access  Private (Admin only)
exports.adminGetActivityLogs = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 20, 
      search, 
      action, 
      userRole,
      status,
      startDate,
      endDate,
      userId 
    } = req.query;

    let query = {};

    // Search by name or email
    if (search) {
      query.$or = [
        { userName: { $regex: search, $options: 'i' } },
        { userEmail: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by action
    if (action && action !== 'all') {
      query.action = action;
    }

    // Filter by user role
    if (userRole && userRole !== 'all') {
      query.userRole = userRole;
    }

    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }

    // Filter by user ID
    if (userId) {
      query.user = userId;
    }

    // Date range filter
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        query.createdAt.$lte = new Date(endDate);
      }
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const logs = await ActivityLog.find(query)
      .populate('user', 'name email role')
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await ActivityLog.countDocuments(query);

    // Get unique actions for filter
    const actions = await ActivityLog.distinct('action');

    res.json({
      success: true,
      logs,
      total,
      page: Number(page),
      pages: Math.ceil(total / limitNum),
      actions
    });
  } catch (error) {
    console.error('Error in adminGetActivityLogs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get activity log stats
// @route   GET /api/admin/activity-logs/stats
// @access  Private (Admin only)
exports.adminGetActivityStats = async (req, res) => {
  try {
    const { days = 7 } = req.query;
    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(days));

    // Total logs
    const total = await ActivityLog.countDocuments();

    // Logs by action
    const actionStats = await ActivityLog.aggregate([
      { $match: { createdAt: { $gte: daysAgo } } },
      { $group: { _id: '$action', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Logs by user role
    const roleStats = await ActivityLog.aggregate([
      { $match: { createdAt: { $gte: daysAgo } } },
      { $group: { _id: '$userRole', count: { $sum: 1 } } }
    ]);

    // Login activity (last 7 days)
    const loginStats = await ActivityLog.aggregate([
      { 
        $match: { 
          action: { $in: ['login', 'logout', 'register'] },
          createdAt: { $gte: daysAgo }
        }
      },
      {
        $group: {
          _id: { 
            date: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            action: '$action'
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.date': 1 } }
    ]);

    // Daily activity
    const dailyStats = await ActivityLog.aggregate([
      {
        $match: { createdAt: { $gte: daysAgo } }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Device stats
    const deviceStats = await ActivityLog.aggregate([
      { $match: { createdAt: { $gte: daysAgo } } },
      { $group: { _id: '$deviceType', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      stats: {
        total,
        actionStats,
        roleStats,
        loginStats,
        dailyStats,
        deviceStats,
        period: days
      }
    });
  } catch (error) {
    console.error('Error in adminGetActivityStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete activity log
// @route   DELETE /api/admin/activity-logs/:id
// @access  Private (Admin only)
exports.adminDeleteActivityLog = async (req, res) => {
  try {
    const log = await ActivityLog.findByIdAndDelete(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Activity log not found'
      });
    }
    res.json({
      success: true,
      message: 'Activity log deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteActivityLog:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Clear all activity logs
// @route   DELETE /api/admin/activity-logs/clear
// @access  Private (Admin only)
exports.adminClearActivityLogs = async (req, res) => {
  try {
    const { olderThan } = req.body;
    let query = {};

    if (olderThan) {
      const date = new Date();
      date.setDate(date.getDate() - parseInt(olderThan));
      query.createdAt = { $lt: date };
    }

    const result = await ActivityLog.deleteMany(query);
    res.json({
      success: true,
      message: `${result.deletedCount} activity logs cleared successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error in adminClearActivityLogs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// controllers/adminController.js - Ku dar function-kan

// @desc    Admin - Export activity logs to CSV
// @route   GET /api/admin/activity-logs/export
// @access  Private (Admin only)
exports.adminExportActivityLogs = async (req, res) => {
  try {
    const ActivityLog = require('../models/ActivityLog');
    const { days = 30 } = req.query;
    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(days));

    const logs = await ActivityLog.find({
      createdAt: { $gte: daysAgo }
    }).sort({ createdAt: -1 });

    // Create CSV header
    let csv = 'User,Email,Role,Action,Status,Device,Browser,OS,IP,Time,Details\n';
    
    logs.forEach(log => {
      const row = [
        `"${(log.userName || 'Unknown').replace(/"/g, '""')}"`,
        `"${(log.userEmail || '').replace(/"/g, '""')}"`,
        `"${(log.userRole || 'user').replace(/"/g, '""')}"`,
        `"${(log.action || '').replace(/"/g, '""')}"`,
        `"${(log.status || 'success').replace(/"/g, '""')}"`,
        `"${(log.deviceType || 'unknown').replace(/"/g, '""')}"`,
        `"${(log.browser || 'unknown').replace(/"/g, '""')}"`,
        `"${(log.os || 'unknown').replace(/"/g, '""')}"`,
        `"${(log.ipAddress || '').replace(/"/g, '""')}"`,
        `"${log.createdAt ? new Date(log.createdAt).toISOString() : ''}"`,
        `"${JSON.stringify(log.details || {}).replace(/"/g, '""')}"`
      ];
      csv += row.join(',') + '\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=activity-logs-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Error in adminExportActivityLogs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



// controllers/adminController.js - Qaybta Activity Logs

// ============================================
// ACTIVITY LOG FUNCTIONS
// ============================================

// @desc    Admin - Get all activity logs
// @route   GET /api/admin/activity-logs
// @access  Private (Admin only)
exports.adminGetActivityLogs = async (req, res) => {
  try {
    // ✅ Import ActivityLog model HERE
    const ActivityLog = require('../models/ActivityLog');
    
    const { 
      page = 1, 
      limit = 20, 
      search, 
      action, 
      userRole,
      status,
      startDate,
      endDate,
      userId 
    } = req.query;

    let query = {};

    // Search by name or email
    if (search) {
      query.$or = [
        { userName: { $regex: search, $options: 'i' } },
        { userEmail: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by action
    if (action && action !== 'all') {
      query.action = action;
    }

    // Filter by user role
    if (userRole && userRole !== 'all') {
      query.userRole = userRole;
    }

    // Filter by status
    if (status && status !== 'all') {
      query.status = status;
    }

    // Filter by user ID
    if (userId) {
      query.user = userId;
    }

    // Date range filter
    if (startDate || endDate) {
      query.createdAt = {};
      if (startDate) {
        query.createdAt.$gte = new Date(startDate);
      }
      if (endDate) {
        query.createdAt.$lte = new Date(endDate);
      }
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const logs = await ActivityLog.find(query)
      .populate('user', 'name email role')
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await ActivityLog.countDocuments(query);

    // Get unique actions for filter
    const actions = await ActivityLog.distinct('action');

    res.json({
      success: true,
      logs,
      total,
      page: Number(page),
      pages: Math.ceil(total / limitNum),
      actions
    });
  } catch (error) {
    console.error('Error in adminGetActivityLogs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Get activity log stats
// @route   GET /api/admin/activity-logs/stats
// @access  Private (Admin only)
exports.adminGetActivityStats = async (req, res) => {
  try {
    // ✅ Import ActivityLog model HERE
    const ActivityLog = require('../models/ActivityLog');
    
    const { days = 30 } = req.query;
    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(days));

    // Total logs
    const total = await ActivityLog.countDocuments();

    // Logs by action
    const actionStats = await ActivityLog.aggregate([
      { $match: { createdAt: { $gte: daysAgo } } },
      { $group: { _id: '$action', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Logs by user role
    const roleStats = await ActivityLog.aggregate([
      { $match: { createdAt: { $gte: daysAgo } } },
      { $group: { _id: '$userRole', count: { $sum: 1 } } }
    ]);

    // Daily activity
    const dailyStats = await ActivityLog.aggregate([
      {
        $match: { createdAt: { $gte: daysAgo } }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    // Device stats
    const deviceStats = await ActivityLog.aggregate([
      { $match: { createdAt: { $gte: daysAgo } } },
      { $group: { _id: '$deviceType', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      stats: {
        total: total || 0,
        actionStats: actionStats || [],
        roleStats: roleStats || [],
        dailyStats: dailyStats || [],
        deviceStats: deviceStats || [],
        period: days
      }
    });
  } catch (error) {
    console.error('Error in adminGetActivityStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete activity log
// @route   DELETE /api/admin/activity-logs/:id
// @access  Private (Admin only)
exports.adminDeleteActivityLog = async (req, res) => {
  try {
    // ✅ Import ActivityLog model HERE
    const ActivityLog = require('../models/ActivityLog');
    
    const log = await ActivityLog.findByIdAndDelete(req.params.id);
    if (!log) {
      return res.status(404).json({
        success: false,
        message: 'Activity log not found'
      });
    }
    res.json({
      success: true,
      message: 'Activity log deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteActivityLog:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Clear all activity logs
// @route   DELETE /api/admin/activity-logs/clear
// @access  Private (Admin only)
exports.adminClearActivityLogs = async (req, res) => {
  try {
    // ✅ Import ActivityLog model HERE
    const ActivityLog = require('../models/ActivityLog');
    
    const { olderThan } = req.body;
    let query = {};

    if (olderThan) {
      const date = new Date();
      date.setDate(date.getDate() - parseInt(olderThan));
      query.createdAt = { $lt: date };
    }

    const result = await ActivityLog.deleteMany(query);
    res.json({
      success: true,
      message: `${result.deletedCount} activity logs cleared successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error in adminClearActivityLogs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Export activity logs to CSV
// @route   GET /api/admin/activity-logs/export
// @access  Private (Admin only)
exports.adminExportActivityLogs = async (req, res) => {
  try {
    // ✅ Import ActivityLog model HERE
    const ActivityLog = require('../models/ActivityLog');
    
    const { days = 30 } = req.query;
    const daysAgo = new Date();
    daysAgo.setDate(daysAgo.getDate() - parseInt(days));

    const logs = await ActivityLog.find({
      createdAt: { $gte: daysAgo }
    }).sort({ createdAt: -1 });

    // Create CSV header
    let csv = 'User,Email,Role,Action,Status,Device,Browser,OS,IP,Time,Details\n';
    
    logs.forEach(log => {
      const row = [
        `"${(log.userName || 'Unknown').replace(/"/g, '""')}"`,
        `"${(log.userEmail || '').replace(/"/g, '""')}"`,
        `"${(log.userRole || 'user').replace(/"/g, '""')}"`,
        `"${(log.action || '').replace(/"/g, '""')}"`,
        `"${(log.status || 'success').replace(/"/g, '""')}"`,
        `"${(log.deviceType || 'unknown').replace(/"/g, '""')}"`,
        `"${(log.browser || 'unknown').replace(/"/g, '""')}"`,
        `"${(log.os || 'unknown').replace(/"/g, '""')}"`,
        `"${(log.ipAddress || '').replace(/"/g, '""')}"`,
        `"${log.createdAt ? new Date(log.createdAt).toISOString() : ''}"`,
        `"${JSON.stringify(log.details || {}).replace(/"/g, '""')}"`
      ];
      csv += row.join(',') + '\n';
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=activity-logs-${new Date().toISOString().split('T')[0]}.csv`);
    res.send(csv);
  } catch (error) {
    console.error('Error in adminExportActivityLogs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// controllers/adminController.js - Qaybta Notifications

// ============================================
// NOTIFICATIONS ADMIN FUNCTIONS
// ============================================

// @desc    Admin - Get all notifications
// @route   GET /api/admin/notifications
// @access  Private (Admin only)
exports.adminGetAllNotifications = async (req, res) => {
  try {
    const { page = 1, limit = 20, search, type, isRead } = req.query;
    let query = {};

    // Search by title or message
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    // Filter by type
    if (type && type !== 'all') {
      query.type = type;
    }

    // Filter by read status
    if (isRead !== undefined && isRead !== 'all') {
      query.isRead = isRead === 'true';
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const notifications = await Notification.find(query)
      .populate('user', 'name email role')
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);

    const total = await Notification.countDocuments(query);

    res.json({
      success: true,
      notifications,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in adminGetAllNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Mark notification as read
// @route   PUT /api/admin/notifications/:id/read
// @access  Private (Admin only)
exports.adminMarkAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true, readAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    res.json({
      success: true,
      message: 'Notification marked as read',
      notification
    });
  } catch (error) {
    console.error('Error in adminMarkAsRead:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Mark all notifications as read
// @route   PUT /api/admin/notifications/mark-all-read
// @access  Private (Admin only)
exports.adminMarkAllAsRead = async (req, res) => {
  try {
    const result = await Notification.updateMany(
      { isRead: false },
      { isRead: true, readAt: new Date() }
    );

    res.json({
      success: true,
      message: `${result.modifiedCount} notifications marked as read`,
      modifiedCount: result.modifiedCount
    });
  } catch (error) {
    console.error('Error in adminMarkAllAsRead:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete notification
// @route   DELETE /api/admin/notifications/:id
// @access  Private (Admin only)
exports.adminDeleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    res.json({
      success: true,
      message: 'Notification deleted successfully'
    });
  } catch (error) {
    console.error('Error in adminDeleteNotification:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Admin - Delete all notifications
// @route   DELETE /api/admin/notifications/clear-all
// @access  Private (Admin only)
exports.adminClearAllNotifications = async (req, res) => {
  try {
    const { olderThan } = req.body;
    let query = {};

    if (olderThan) {
      const date = new Date();
      date.setDate(date.getDate() - parseInt(olderThan));
      query.createdAt = { $lt: date };
    }

    const result = await Notification.deleteMany(query);

    res.json({
      success: true,
      message: `${result.deletedCount} notifications cleared successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error in adminClearAllNotifications:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};