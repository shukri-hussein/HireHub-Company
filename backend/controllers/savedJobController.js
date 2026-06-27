// controllers/savedJobController.js
const SavedJob = require('../models/SavedJob');
const Job = require('../models/Job');
const { logActivity } = require('../middleware/activityTracker');

// @desc    Get all saved jobs for current user
// @route   GET /api/saved-jobs
// @access  Private
exports.getSavedJobs = async (req, res) => {
  try {
    const savedJobs = await SavedJob.find({ user: req.user.id })
      .populate({
        path: 'job',
        select: 'title company location type salaryMin salaryMax description requirements skills createdAt viewsCount isFeatured'
      })
      .sort({ createdAt: -1 });

    // Filter out null jobs (if job was deleted)
    const validSavedJobs = savedJobs.filter(item => item.job !== null);

    res.json({
      success: true,
      savedJobs: validSavedJobs,
      count: validSavedJobs.length
    });
  } catch (error) {
    console.error('Error fetching saved jobs:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Save a job
// @route   POST /api/saved-jobs
// @access  Private
exports.saveJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({
        success: false,
        message: 'Job ID is required'
      });
    }

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check if already saved
    const existing = await SavedJob.findOne({
      user: req.user.id,
      job: jobId
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Job already saved'
      });
    }

    const savedJob = await SavedJob.create({
      user: req.user.id,
      job: jobId
    });

    // ✅ Populate the saved job with job details
    const populatedSavedJob = await SavedJob.findById(savedJob._id)
      .populate('job', 'title company location type salaryMin salaryMax');

    // Log activity
    try {
      await logActivity(req, 'job_saved', {
        jobTitle: job.title,
        company: job.company,
        jobId: job._id
      }, 'success');
    } catch (logError) {
      console.error('Failed to log activity:', logError);
    }

    res.status(201).json({
      success: true,
      message: 'Job saved successfully',
      savedJob: populatedSavedJob
    });
  } catch (error) {
    console.error('Error saving job:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Unsave a job (remove from saved)
// @route   DELETE /api/saved-jobs/:id
// @access  Private
exports.unsaveJob = async (req, res) => {
  try {
    const savedJob = await SavedJob.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!savedJob) {
      return res.status(404).json({
        success: false,
        message: 'Saved job not found'
      });
    }

    // Get job details before deleting
    const job = await Job.findById(savedJob.job);
    const jobTitle = job?.title || 'Unknown';
    const company = job?.company || 'Unknown';

    await savedJob.deleteOne();

    // Log activity
    try {
      await logActivity(req, 'job_unsaved', {
        jobTitle,
        company,
        jobId: savedJob.job
      }, 'success');
    } catch (logError) {
      console.error('Failed to log activity:', logError);
    }

    res.json({
      success: true,
      message: 'Job removed from saved list'
    });
  } catch (error) {
    console.error('Error unsaving job:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Check if job is saved by user
// @route   GET /api/saved-jobs/check/:jobId
// @access  Private
exports.checkSaved = async (req, res) => {
  try {
    const { jobId } = req.params;

    if (!jobId) {
      return res.status(400).json({
        success: false,
        message: 'Job ID is required'
      });
    }

    const savedJob = await SavedJob.findOne({
      user: req.user.id,
      job: jobId
    });

    res.json({
      success: true,
      isSaved: !!savedJob,
      savedJob: savedJob || null
    });
  } catch (error) {
    console.error('Error checking saved job:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get saved jobs count for user
// @route   GET /api/saved-jobs/count
// @access  Private
exports.getSavedCount = async (req, res) => {
  try {
    const count = await SavedJob.countDocuments({ user: req.user.id });

    res.json({
      success: true,
      count
    });
  } catch (error) {
    console.error('Error getting saved count:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};