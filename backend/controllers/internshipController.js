// controllers/internshipController.js
const Internship = require('../models/Internship');
const InternshipApplication = require('../models/InternshipApplication');
const Notification = require('../models/Notification');
const { logActivity } = require('../middleware/activityTracker');

// ============ INTERNSHIP CRUD ============

// @desc    Create internship (Admin/Employer)
// @route   POST /api/internships
// @access  Private (Admin/Employer)
exports.createInternship = async (req, res) => {
  try {
    console.log('📝 Create internship called');
    console.log('📝 User:', req.user?.id);
    console.log('📝 Body:', req.body);

    const internshipData = {
      ...req.body,
      employer: req.user.id
    };

    const internship = await Internship.create(internshipData);

    try {
      await logActivity(req, 'internship_created', {
        internshipTitle: internship.title,
        company: internship.company
      }, 'success');
    } catch (logError) {
      console.error('Failed to log activity:', logError);
    }

    res.status(201).json({
      success: true,
      message: 'Internship created successfully',
      internship
    });
  } catch (error) {
    console.error('❌ Create internship error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get all internships
// @route   GET /api/internships
// @access  Public
exports.getAllInternships = async (req, res) => {
  try {
    console.log('🔍 getAllInternships called');

    const {
      search,
      location,
      type,
      category,
      page = 1,
      limit = 10,
      sort = '-createdAt'
    } = req.query;

    let query = { status: 'active', deadline: { $gt: new Date() } };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (type && type !== 'all') {
      query.type = type;
    }

    if (category && category !== 'all') {
      query.category = category;
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const internships = await Internship.find(query)
      .sort(sort)
      .limit(limitNum)
      .skip(skip)
      .populate('employer', 'name email profile');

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

    console.log(`✅ Found ${internships.length} internships`);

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
    console.error('❌ Get internships error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single internship
// @route   GET /api/internships/:id
// @access  Public
exports.getInternshipById = async (req, res) => {
  try {
    console.log(`🔍 getInternshipById called: ${req.params.id}`);

    const internship = await Internship.findById(req.params.id)
      .populate('employer', 'name email profile');

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    internship.viewsCount += 1;
    await internship.save();

    const count = await InternshipApplication.countDocuments({
      internship: internship._id
    });

    console.log(`✅ Internship found: ${internship.title}`);

    res.json({
      success: true,
      internship: {
        ...internship.toObject(),
        applicationsCount: count
      }
    });
  } catch (error) {
    console.error('❌ Get internship error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update internship
// @route   PUT /api/internships/:id
// @access  Private (Admin/Employer)
exports.updateInternship = async (req, res) => {
  try {
    console.log(`📝 updateInternship called: ${req.params.id}`);
    console.log('📝 Body:', req.body);

    let internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    if (internship.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    internship = await Internship.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    try {
      await logActivity(req, 'internship_updated', {
        internshipTitle: internship.title,
        company: internship.company
      }, 'success');
    } catch (logError) {
      console.error('Failed to log activity:', logError);
    }

    console.log(`✅ Internship updated: ${internship.title}`);

    res.json({
      success: true,
      message: 'Internship updated successfully',
      internship
    });
  } catch (error) {
    console.error('❌ Update internship error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete internship
// @route   DELETE /api/internships/:id
// @access  Private (Admin/Employer)
exports.deleteInternship = async (req, res) => {
  try {
    console.log(`🗑️ deleteInternship called: ${req.params.id}`);

    const internship = await Internship.findById(req.params.id);

    if (!internship) {
      return res.status(404).json({
        success: false,
        message: 'Internship not found'
      });
    }

    if (internship.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    await InternshipApplication.deleteMany({ internship: internship._id });
    await internship.deleteOne();

    try {
      await logActivity(req, 'internship_deleted', {
        internshipTitle: internship.title,
        company: internship.company
      }, 'success');
    } catch (logError) {
      console.error('Failed to log activity:', logError);
    }

    console.log(`✅ Internship deleted: ${internship.title}`);

    res.json({
      success: true,
      message: 'Internship deleted successfully'
    });
  } catch (error) {
    console.error('❌ Delete internship error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============ INTERNSHIP APPLICATIONS ============

// @desc    Apply for internship
// @route   POST /api/internships/apply
// @access  Private
// controllers/internshipController.js

// ============================================
// APPLY FOR INTERNSHIP - DETAILED ERROR HANDLING
// ============================================
exports.applyForInternship = async (req, res) => {
  try {
    console.log('📝 ===== APPLY FOR INTERNSHIP =====');
    console.log('📝 User ID:', req.user?.id);
    console.log('📝 User Email:', req.user?.email);
    console.log('📝 Body:', JSON.stringify(req.body, null, 2));

    const {
      internshipId,
      fullName,
      email,
      phone,
      gender,
      dateOfBirth,
      address,
      nationality,
      institution,
      degree,
      fieldOfStudy,
      graduationYear,
      gpa,
      experience,
      skills,
      whyYou,
      expectations,
      availability,
      startDate,
      portfolio,
      linkedin
    } = req.body;

    // ✅ Validate required fields
    if (!internshipId) {
      console.log('❌ Internship ID is required');
      return res.status(400).json({
        success: false,
        message: 'Internship ID is required'
      });
    }

    // ✅ Check if internship exists and is active
    console.log(`🔍 Checking internship: ${internshipId}`);
    const internship = await Internship.findOne({ 
      _id: internshipId, 
      status: 'active' 
    });
    
    if (!internship) {
      console.log('❌ Internship not found or inactive');
      return res.status(404).json({
        success: false,
        message: 'Internship not found or no longer active'
      });
    }
    console.log(`✅ Internship found: ${internship.title}`);

    // ✅ Check for duplicate application
    console.log('🔍 Checking for existing application...');
    const existingApplication = await InternshipApplication.findOne({
      internship: internshipId,
      applicant: req.user.id
    });

    if (existingApplication) {
      console.log('❌ User already applied');
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this internship'
      });
    }

    // ✅ Validate personal fields
    if (!fullName || !email || !phone || !gender) {
      console.log('❌ Missing personal fields');
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required personal fields: fullName, email, phone, gender'
      });
    }

    // ✅ Validate education fields
    if (!institution || !degree || !fieldOfStudy || !graduationYear) {
      console.log('❌ Missing education fields');
      return res.status(400).json({
        success: false,
        message: 'Please complete education section: institution, degree, fieldOfStudy, graduationYear'
      });
    }

    // ✅ Validate whyYou
    if (!whyYou || whyYou.length < 50) {
      console.log(`❌ whyYou too short: ${whyYou?.length || 0} characters`);
      return res.status(400).json({
        success: false,
        message: 'Please explain why you want this internship (minimum 50 characters)'
      });
    }

    // ✅ Validate expectations
    if (!expectations || expectations.length < 30) {
      console.log(`❌ expectations too short: ${expectations?.length || 0} characters`);
      return res.status(400).json({
        success: false,
        message: 'Please describe your expectations (minimum 30 characters)'
      });
    }

    // ✅ Validate availability and startDate
    if (!availability || !startDate) {
      console.log('❌ Missing availability or startDate');
      return res.status(400).json({
        success: false,
        message: 'Please provide availability and start date'
      });
    }

    // ✅ Prepare education object
    const educationData = {
      institution: institution || '',
      degree: degree || '',
      fieldOfStudy: fieldOfStudy || '',
      graduationYear: parseInt(graduationYear) || new Date().getFullYear(),
      gpa: gpa ? parseFloat(gpa) : null
    };

    // ✅ Prepare skills array
    let skillsArray = [];
    if (skills) {
      if (Array.isArray(skills)) {
        skillsArray = skills;
      } else if (typeof skills === 'string') {
        skillsArray = skills.split(',').map(s => s.trim()).filter(s => s);
      }
    }

    // ✅ Prepare application data
    const applicationData = {
      internship: internshipId,
      applicant: req.user.id,
      fullName: fullName || req.user.name,
      email: email || req.user.email,
      phone: phone || '',
      gender: gender || '',
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : new Date(),
      address: address || '',
      nationality: nationality || '',
      education: educationData,
      experience: experience || '',
      skills: skillsArray,
      whyYou: whyYou || '',
      expectations: expectations || '',
      availability: availability || 'Full-time',
      startDate: startDate ? new Date(startDate) : new Date(),
      portfolio: portfolio || '',
      linkedin: linkedin || '',
      status: 'pending'
    };

    console.log('📝 Creating application with data:', JSON.stringify(applicationData, null, 2));

    const application = await InternshipApplication.create(applicationData);
    console.log(`✅ Application created: ${application._id}`);

    // ✅ Update applications count
    internship.applicationsCount = (internship.applicationsCount || 0) + 1;
    await internship.save();
    console.log(`📊 Applications count updated: ${internship.applicationsCount}`);

    // ✅ Create notifications
    try {
      await Notification.create({
        user: internship.employer,
        type: 'application_update',
        title: 'New Internship Application',
        message: `${application.fullName} applied for ${internship.title}`,
        link: `/admin/internship-apps/${application._id}`,
        isRead: false
      });

      await Notification.create({
        user: req.user.id,
        type: 'application_update',
        title: 'Internship Application Submitted',
        message: `Your application for ${internship.title} has been submitted!`,
        link: `/dashboard/applications/${application._id}`,
        isRead: false
      });
    } catch (notifError) {
      console.error('❌ Notification error:', notifError);
    }

    console.log('✅ Application submitted successfully!');

    res.status(201).json({
      success: true,
      message: 'Internship application submitted successfully!',
      application
    });

  } catch (error) {
    console.error('❌ ===== APPLY ERROR =====');
    console.error('❌ Error name:', error.name);
    console.error('❌ Error message:', error.message);
    console.error('❌ Error stack:', error.stack);
    console.error('❌ Error code:', error.code);
    
    // ✅ Handle mongoose validation errors
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      console.error('❌ Validation errors:', errors);
      return res.status(400).json({
        success: false,
        message: errors.join(', ')
      });
    }

    // ✅ Handle duplicate key errors
    if (error.code === 11000) {
      console.error('❌ Duplicate key error');
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this internship'
      });
    }

    // ✅ Handle cast errors
    if (error.name === 'CastError') {
      console.error('❌ Cast error:', error.path);
      return res.status(400).json({
        success: false,
        message: `Invalid ${error.path} format`
      });
    }

    res.status(500).json({
      success: false,
      message: error.message || 'Failed to apply for internship',
      ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
  }
};

// @desc    Get all applications (Admin)
// @route   GET /api/internships/applications
// @access  Private (Admin)
exports.getAllApplications = async (req, res) => {
  try {
    console.log('🔍 getAllApplications called');

    const { status, page = 1, limit = 10 } = req.query;

    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const applications = await InternshipApplication.find(query)
      .populate('internship', 'title company type duration')
      .populate('applicant', 'name email')
      .sort('-createdAt')
      .limit(limitNum)
      .skip(skip);

    const total = await InternshipApplication.countDocuments(query);

    console.log(`✅ Found ${applications.length} applications`);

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
    console.error('❌ Get applications error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single application (Admin)
// @route   GET /api/internships/applications/:id
// @access  Private (Admin)
exports.getApplicationById = async (req, res) => {
  try {
    console.log(`🔍 getApplicationById called: ${req.params.id}`);

    const application = await InternshipApplication.findById(req.params.id)
      .populate('internship', 'title company type duration stipend')
      .populate('applicant', 'name email profile');

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    console.log(`✅ Application found: ${application._id}`);

    res.json({
      success: true,
      application
    });
  } catch (error) {
    console.error('❌ Get application error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update application status (Admin)
// @route   PUT /api/internships/applications/:id/status
// @access  Private (Admin)
exports.updateApplicationStatus = async (req, res) => {
  try {
    console.log(`📝 updateApplicationStatus called: ${req.params.id}`);
    console.log('📝 Body:', req.body);

    const { 
      status, 
      note,
      interviewDate,
      interviewType,
      interviewLink
    } = req.body;
    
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

    // ✅ Update status
    application.status = status;
    
    // ✅ Save notes (kaliya hal field)
    if (note) application.notes = note;
    
    // ✅ Update interview details
    if (interviewDate) application.interviewDate = interviewDate;
    if (interviewType) application.interviewType = interviewType;
    if (interviewLink) application.interviewLink = interviewLink;
    
    application.updatedAt = Date.now();
    await application.save();

    console.log(`✅ Application status updated to: ${status}`);

    // ✅ Create notification with response
    await Notification.create({
      user: application.applicant._id,
      type: 'application_update',
      title: `Internship Application ${status}`,
      message: `Your internship application for ${application.internship.title} is now ${status}${note ? ': ' + note : ''}`,
      link: `/dashboard/applications/${application._id}`,
      isRead: false
    });

    res.json({
      success: true,
      message: 'Application status updated successfully',
      application: {
        ...application.toObject(),
        notes: application.notes
      }
    });
  } catch (error) {
    console.error('❌ Update status error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete application (Admin)
// @route   DELETE /api/internships/applications/:id
// @access  Private (Admin)
exports.deleteApplication = async (req, res) => {
  try {
    console.log(`🗑️ deleteApplication called: ${req.params.id}`);

    const application = await InternshipApplication.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    await application.deleteOne();

    await Internship.findByIdAndUpdate(application.internship, {
      $inc: { applicationsCount: -1 }
    });

    console.log(`✅ Application deleted: ${application._id}`);

    res.json({
      success: true,
      message: 'Application deleted successfully'
    });
  } catch (error) {
    console.error('❌ Delete application error:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ✅ USER'S OWN APPLICATIONS
// ============================================

// @desc    Get my internship applications (for logged in user)
// @route   GET /api/internships/my-applications
// @access  Private
exports.getMyInternshipApplications = async (req, res) => {
  try {
    console.log('🔍 getMyInternshipApplications called');
    console.log('🔍 User ID:', req.user?.id);

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const applications = await InternshipApplication.find({ 
      applicant: req.user.id 
    })
    .populate({
      path: 'internship',
      select: 'title company location type duration stipend status'
    })
    .sort({ createdAt: -1 });

    console.log(`✅ Found ${applications.length} internship applications`);

    res.json({
      success: true,
      applications: applications || []
    });

  } catch (error) {
    console.error('❌ Error in getMyInternshipApplications:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch internship applications'
    });
  }
};

// @desc    Get my internship application by ID (View Details)
// @route   GET /api/internships/my-applications/:id
// @access  Private
exports.getMyInternshipApplicationById = async (req, res) => {
  try {
    console.log('🔍 getMyInternshipApplicationById called');
    console.log('🔍 Application ID:', req.params.id);

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: 'User not authenticated'
      });
    }

    const application = await InternshipApplication.findOne({
      _id: req.params.id,
      applicant: req.user.id
    })
    .populate({
      path: 'internship',
      select: 'title company location type duration stipend description'
    })
    .populate({
      path: 'applicant',
      select: 'name email phone'
    });

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Application not found'
      });
    }

    console.log('✅ Application found:', application._id);
    console.log('📝 Notes:', application.notes);

    const appObj = application.toObject ? application.toObject() : application;

    res.json({
      success: true,
      application: {
        ...appObj,
        notes: appObj.notes || null
      }
    });

  } catch (error) {
    console.error('❌ Error in getMyInternshipApplicationById:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch application details'
    });
  }
};

// ============================================
// ✅ ADMIN INTERNSHIP APPLICATIONS
// ============================================

// @desc    Get all internship applications for admin panel
// @route   GET /api/internships/admin/applications
// @access  Private (Admin)
exports.getAdminInternshipApplications = async (req, res) => {
  try {
    console.log('🔍 getAdminInternshipApplications called');
    
    const { status, page = 1, limit = 10, search } = req.query;
    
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
    
    const applications = await InternshipApplication.find(query)
      .populate('internship', 'title company type duration')
      .populate('applicant', 'name email')
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip);
    
    const total = await InternshipApplication.countDocuments(query);
    
    console.log(`✅ Found ${applications.length} applications for admin`);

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
    console.error('❌ Error in getAdminInternshipApplications:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch internship applications'
    });
  }
};

// @desc    Get internship application stats for admin panel
// @route   GET /api/internships/admin/applications/stats
// @access  Private (Admin)
exports.getAdminInternshipStats = async (req, res) => {
  try {
    console.log('📊 getAdminInternshipStats called');
    
    const total = await InternshipApplication.countDocuments();
    const pending = await InternshipApplication.countDocuments({ status: 'pending' });
    const reviewed = await InternshipApplication.countDocuments({ status: 'reviewed' });
    const shortlisted = await InternshipApplication.countDocuments({ status: 'shortlisted' });
    const interview = await InternshipApplication.countDocuments({ status: 'interview' });
    const accepted = await InternshipApplication.countDocuments({ status: 'accepted' });
    const rejected = await InternshipApplication.countDocuments({ status: 'rejected' });
    const withdrawn = await InternshipApplication.countDocuments({ status: 'withdrawn' });
    
    const stats = {
      total,
      pending,
      reviewed,
      shortlisted,
      interview,
      accepted,
      rejected,
      withdrawn
    };
    
    console.log('📊 Stats:', stats);

    res.json({
      success: true,
      stats
    });
  } catch (error) {
    console.error('❌ Error in getAdminInternshipStats:', error);
    console.error('❌ Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch internship stats'
    });
  }
};