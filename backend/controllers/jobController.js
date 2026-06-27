const Job = require('../models/Job');
const Application = require('../models/Application');
const Notification = require('../models/Notification');

// @desc    Get all jobs with advanced filters
// @route   GET /api/jobs
// @access  Public
exports.getAllJobs = async (req, res) => {
  try {
    const {
      search,
      location,
      type,
      category,
      minSalary,
      maxSalary,
      experience,
      skills,
      remote,
      datePosted,
      page = 1,
      limit = 10,
      sort = '-createdAt'
    } = req.query;
    
    let query = { status: 'active', deadline: { $gt: new Date() } };
    
    // Advanced search
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { skills: { $in: [new RegExp(search, 'i')] } }
      ];
    }
    
    // Location filter
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }
    
    // Job type filter
    if (type && type !== 'all') {
      query.type = type;
    }
    
    // Category filter
    if (category && category !== 'all') {
      query.category = category;
    }
    
    // Remote filter
    if (remote === 'true') {
      query.locationType = 'remote';
    } else if (remote === 'false') {
      query.locationType = { $in: ['on-site', 'hybrid'] };
    }
    
    // Experience level filter
    if (experience && experience !== 'all') {
      query['experience.level'] = experience;
    }
    
    // Salary range filter
    if (minSalary || maxSalary) {
      query['salary.min'] = {};
      if (minSalary) query['salary.min'].$gte = Number(minSalary);
      if (maxSalary) {
        query['salary.max'] = { $lte: Number(maxSalary) };
      } else {
        query['salary.max'] = { $exists: true };
      }
    }
    
    // Skills filter (multiple skills)
    if (skills) {
      const skillsArray = skills.split(',');
      query.skills = { $in: skillsArray };
    }
    
    // Date posted filter
    if (datePosted) {
      const date = new Date();
      switch (datePosted) {
        case 'today':
          date.setHours(0, 0, 0, 0);
          query.createdAt = { $gte: date };
          break;
        case 'week':
          date.setDate(date.getDate() - 7);
          query.createdAt = { $gte: date };
          break;
        case 'month':
          date.setMonth(date.getMonth() - 1);
          query.createdAt = { $gte: date };
          break;
        case 'all':
          // No filter
          break;
        default:
          // Invalid filter, ignore
          break;
      }
    }
    
    // Pagination
    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);
    
    // Sorting options
    let sortOption = {};
    switch (sort) {
      case '-createdAt':
        sortOption = { createdAt: -1 };
        break;
      case 'createdAt':
        sortOption = { createdAt: 1 };
        break;
      case '-salary.min':
        sortOption = { 'salary.min': -1 };
        break;
      case 'salary.min':
        sortOption = { 'salary.min': 1 };
        break;
      case '-viewsCount':
        sortOption = { viewsCount: -1 };
        break;
      case '-applicationsCount':
        sortOption = { applicationsCount: -1 };
        break;
      default:
        sortOption = { createdAt: -1 };
    }
    
    const jobs = await Job.find(query)
      .sort(sortOption)
      .limit(limitNum)
      .skip(skip)
      .populate('employer', 'name email profile.company profile.companyLogo');
    
    const total = await Job.countDocuments(query);
    
    // Get salary statistics
    const salaryStats = await Job.aggregate([
      { $match: query },
      {
        $group: {
          _id: null,
          avgMinSalary: { $avg: '$salary.min' },
          avgMaxSalary: { $avg: '$salary.max' },
          minSalary: { $min: '$salary.min' },
          maxSalary: { $max: '$salary.max' }
        }
      }
    ]);
    
    // Get top skills
    const topSkills = await Job.aggregate([
      { $match: query },
      { $unwind: '$skills' },
      { $group: { _id: '$skills', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);
    
    res.json({
      success: true,
      jobs,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum,
        hasNext: page * limitNum < total,
        hasPrev: page > 1
      },
      filters: {
        applied: {
          search: search || null,
          location: location || null,
          type: type || null,
          category: category || null,
          experience: experience || null,
          remote: remote || null,
          datePosted: datePosted || null
        },
        available: {
          types: await Job.distinct('type', { status: 'active' }),
          categories: await Job.distinct('category', { status: 'active' }),
          locations: await Job.distinct('location', { status: 'active' }),
          experienceLevels: ['Entry', 'Junior', 'Mid', 'Senior', 'Lead', 'Executive']
        }
      },
      statistics: {
        totalJobs: total,
        avgSalary: salaryStats[0] ? {
          min: Math.round(salaryStats[0].avgMinSalary),
          max: Math.round(salaryStats[0].avgMaxSalary)
        } : null,
        topSkills: topSkills.map(s => ({ skill: s._id, count: s.count }))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get job by ID with related data
// @route   GET /api/jobs/:id
// @access  Public
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('employer', 'name email profile.company profile.companyLogo profile.bio profile.website profile.linkedin');
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Increment view count
    job.viewsCount += 1;
    await job.save();
    
    // Get similar jobs
    const similarJobs = await Job.find({
      _id: { $ne: job._id },
      status: 'active',
      $or: [
        { category: job.category },
        { skills: { $in: job.skills } },
        { type: job.type }
      ]
    })
    .limit(5)
    .select('title company location type salary skills createdAt')
    .populate('employer', 'name profile.company');
    
    // Get company's other jobs
    const companyJobs = await Job.find({
      _id: { $ne: job._id },
      employer: job.employer._id,
      status: 'active'
    })
    .limit(3)
    .select('title location type salary createdAt');
    
    res.json({
      success: true,
      job,
      related: {
        similarJobs,
        companyJobs
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create job
// @route   POST /api/jobs
// @access  Private (Employer/Admin)
exports.createJob = async (req, res) => {
  try {
    const jobData = {
      ...req.body,
      employer: req.user.id,
      company: req.user.profile.company || req.body.company
    };
    
    const job = await Job.create(jobData);
    
    // Create notification for admin (optional)
    await Notification.create({
      user: req.user.id,
      type: 'system',
      title: 'New Job Posted',
      message: `${job.title} has been posted successfully`,
      data: { jobId: job._id }
    });
    
    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update job
// @route   PUT /api/jobs/:id
// @access  Private (Employer/Admin)
exports.updateJob = async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Check authorization
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this job'
      });
    }
    
    // Prevent certain fields from being updated
    const forbiddenUpdates = ['_id', 'employer', 'createdAt', 'applicationsCount', 'viewsCount'];
    forbiddenUpdates.forEach(field => delete req.body[field]);
    
    job = await Job.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    res.json({
      success: true,
      message: 'Job updated successfully',
      job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete job
// @route   DELETE /api/jobs/:id
// @access  Private (Employer/Admin)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Check authorization
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this job'
      });
    }
    
    // Delete all applications for this job
    const deletedApplications = await Application.deleteMany({ job: job._id });
    
    await job.deleteOne();
    
    res.json({
      success: true,
      message: 'Job deleted successfully',
      stats: {
        jobDeleted: true,
        applicationsDeleted: deletedApplications.deletedCount
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get jobs by employer
// @route   GET /api/jobs/employer/my-jobs
// @access  Private (Employer)
exports.getMyJobs = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    
    let query = { employer: req.user.id };
    if (status && status !== 'all') {
      query.status = status;
    }
    
    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);
    
    const jobs = await Job.find(query)
      .sort('-createdAt')
      .limit(limitNum)
      .skip(skip)
      .populate('applications', 'status applicant appliedAt');
    
    const total = await Job.countDocuments(query);
    
    // Get statistics for employer
    const stats = {
      total: total,
      active: await Job.countDocuments({ ...query, status: 'active' }),
      closed: await Job.countDocuments({ ...query, status: 'closed' }),
      draft: await Job.countDocuments({ ...query, status: 'draft' }),
      totalApplications: jobs.reduce((sum, job) => sum + (job.applicationsCount || 0), 0)
    };
    
    res.json({
      success: true,
      jobs,
      stats,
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

// @desc    Get similar jobs
// @route   GET /api/jobs/:id/similar
// @access  Public
exports.getSimilarJobs = async (req, res) => {
  try {
    const { limit = 5 } = req.query;
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    const similarJobs = await Job.find({
      _id: { $ne: job._id },
      status: 'active',
      deadline: { $gt: new Date() },
      $or: [
        { category: job.category },
        { skills: { $in: job.skills } },
        { type: job.type },
        { location: job.location }
      ]
    })
    .limit(parseInt(limit))
    .select('title company location type salary skills createdAt')
    .populate('employer', 'name profile.company');
    
    // Calculate similarity score (simple version)
    const jobsWithScore = similarJobs.map(similarJob => {
      let score = 0;
      if (similarJob.category === job.category) score += 30;
      if (similarJob.type === job.type) score += 20;
      if (similarJob.location === job.location) score += 10;
      const commonSkills = similarJob.skills.filter(s => job.skills.includes(s));
      score += (commonSkills.length / Math.max(job.skills.length, 1)) * 40;
      return { ...similarJob.toObject(), similarityScore: Math.round(score) };
    });
    
    res.json({
      success: true,
      jobs: jobsWithScore.sort((a, b) => b.similarityScore - a.similarityScore),
      count: jobsWithScore.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get job statistics (for admin)
// @route   GET /api/jobs/stats
// @access  Private/Admin
exports.getJobStats = async (req, res) => {
  try {
    const stats = await Job.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          avgApplications: { $avg: '$applicationsCount' },
          avgViews: { $avg: '$viewsCount' }
        }
      }
    ]);
    
    const categoryStats = await Job.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);
    
    const monthlyJobs = await Job.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
      { $limit: 12 }
    ]);
    
    res.json({
      success: true,
      stats: {
        byStatus: stats,
        byCategory: categoryStats,
        monthlyTrend: monthlyJobs,
        totalJobs: await Job.countDocuments()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Bulk delete jobs
// @route   DELETE /api/jobs/bulk
// @access  Private/Admin
exports.bulkDeleteJobs = async (req, res) => {
  try {
    const { jobIds } = req.body;
    
    if (!jobIds || !Array.isArray(jobIds) || jobIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of job IDs'
      });
    }
    
    const result = await Job.deleteMany({ _id: { $in: jobIds } });
    
    // Delete associated applications
    await Application.deleteMany({ job: { $in: jobIds } });
    
    res.json({
      success: true,
      message: `${result.deletedCount} jobs deleted successfully`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Toggle job status (activate/deactivate)
// @route   PUT /api/jobs/:id/toggle-status
// @access  Private (Employer/Admin)
exports.toggleJobStatus = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }
    
    // Check authorization
    if (job.employer.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }
    
    job.status = job.status === 'active' ? 'closed' : 'active';
    await job.save();
    
    res.json({
      success: true,
      message: `Job ${job.status === 'active' ? 'activated' : 'deactivated'} successfully`,
      status: job.status
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};