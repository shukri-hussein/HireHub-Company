// controllers/profileController.js - SAXAN - WAX KA SHAQEECA
const User = require('../models/User');
const bcrypt = require('bcryptjs');

// ============================================
// @desc    Get current user profile
// @route   GET /api/profile/me
// @access  Private
// ============================================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Combine user fields with profile object
    const profileData = {
      name: user.name,
      email: user.email,
      phone: user.phone || user.profile?.phone || '',
      location: user.location || user.profile?.location || '',
      bio: user.bio || user.profile?.bio || '',
      role: user.role,
      profile: user.profile || {}
    };

    res.json({
      success: true,
      user: profileData
    });
  } catch (error) {
    console.error('Error in getProfile:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Update user profile - FIXED
// @route   PUT /api/profile/me
// @access  Private
// ============================================
exports.updateProfile = async (req, res) => {
  try {
    const { name, email, phone, location, bio } = req.body;
    
    console.log('📝 Updating profile for user:', req.user.id);
    console.log('📦 Received data:', { name, email, phone, location, bio });

    // Find user
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Update main fields
    if (name) user.name = name;
    if (email) {
      // Check if email is taken by another user
      const existingUser = await User.findOne({ 
        email, 
        _id: { $ne: req.user.id } 
      });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'Email already in use by another account'
        });
      }
      user.email = email;
    }

    // Update profile object fields
    if (!user.profile) user.profile = {};
    
    // Update phone, location, bio - store both in main and profile
    if (phone !== undefined) {
      user.phone = phone;
      user.profile.phone = phone;
    }
    if (location !== undefined) {
      user.location = location;
      user.profile.location = location;
    }
    if (bio !== undefined) {
      user.bio = bio;
      user.profile.bio = bio;
    }

    user.updatedAt = Date.now();
    await user.save();

    // Return updated user
    const updatedUser = await User.findById(req.user.id).select('-password');
    
    const profileData = {
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone || updatedUser.profile?.phone || '',
      location: updatedUser.location || updatedUser.profile?.location || '',
      bio: updatedUser.bio || updatedUser.profile?.bio || '',
      role: updatedUser.role,
      profile: updatedUser.profile || {}
    };

    console.log('✅ Profile updated successfully:', profileData);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: profileData
    });
  } catch (error) {
    console.error('❌ Error in updateProfile:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update profile'
    });
  }
};

// ============================================
// @desc    Change password
// @route   PUT /api/profile/change-password
// @access  Private
// ============================================
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current and new password'
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters'
      });
    }

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Check current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.json({
      success: true,
      message: 'Password changed successfully'
    });
  } catch (error) {
    console.error('Error in changePassword:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Upload resume
// @route   POST /api/profile/resume
// @access  Private
// ============================================
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { 
        resume: req.file.path || req.file.filename,
        'profile.resume': req.file.path || req.file.filename
      },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Resume uploaded successfully',
      file: req.file,
      user: user
    });
  } catch (error) {
    console.error('Error in uploadResume:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete resume
// @route   DELETE /api/profile/resume
// @access  Private
// ============================================
exports.deleteResume = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { 
        resume: null,
        'profile.resume': null
      },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Resume deleted successfully',
      user: user
    });
  } catch (error) {
    console.error('Error in deleteResume:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Update skills
// @route   PUT /api/profile/skills
// @access  Private
// ============================================
exports.updateSkills = async (req, res) => {
  try {
    const { skills } = req.body;
    
    if (!skills || !Array.isArray(skills)) {
      return res.status(400).json({
        success: false,
        message: 'Skills must be an array'
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { 
        skills: skills,
        'profile.skills': skills
      },
      { new: true }
    ).select('-password');

    res.json({
      success: true,
      message: 'Skills updated successfully',
      user: user
    });
  } catch (error) {
    console.error('Error in updateSkills:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Add experience
// @route   POST /api/profile/experience
// @access  Private
// ============================================
exports.addExperience = async (req, res) => {
  try {
    const { title, company, location, startDate, endDate, current, description } = req.body;

    if (!title || !company || !startDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, company, and start date'
      });
    }

    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const newExperience = {
      title,
      company,
      location: location || '',
      startDate,
      endDate: endDate || null,
      current: current || false,
      description: description || ''
    };

    user.experience = user.experience || [];
    user.experience.push(newExperience);
    
    user.profile = user.profile || {};
    user.profile.experience = user.experience;

    await user.save();

    res.json({
      success: true,
      message: 'Experience added successfully',
      experience: user.experience
    });
  } catch (error) {
    console.error('Error in addExperience:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete experience
// @route   DELETE /api/profile/experience/:id
// @access  Private
// ============================================
exports.deleteExperience = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.experience = user.experience.filter(exp => exp._id.toString() !== req.params.id);
    user.profile.experience = user.experience;
    await user.save();

    res.json({
      success: true,
      message: 'Experience deleted successfully',
      experience: user.experience
    });
  } catch (error) {
    console.error('Error in deleteExperience:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Add education
// @route   POST /api/profile/education
// @access  Private
// ============================================
exports.addEducation = async (req, res) => {
  try {
    const { institution, degree, field, startDate, endDate, current, description } = req.body;

    if (!institution || !degree || !startDate) {
      return res.status(400).json({
        success: false,
        message: 'Please provide institution, degree, and start date'
      });
    }

    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const newEducation = {
      institution,
      degree,
      field: field || '',
      startDate,
      endDate: endDate || null,
      current: current || false,
      description: description || ''
    };

    user.education = user.education || [];
    user.education.push(newEducation);
    
    user.profile = user.profile || {};
    user.profile.education = user.education;

    await user.save();

    res.json({
      success: true,
      message: 'Education added successfully',
      education: user.education
    });
  } catch (error) {
    console.error('Error in addEducation:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Delete education
// @route   DELETE /api/profile/education/:id
// @access  Private
// ============================================
exports.deleteEducation = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    user.education = user.education.filter(edu => edu._id.toString() !== req.params.id);
    user.profile.education = user.education;
    await user.save();

    res.json({
      success: true,
      message: 'Education deleted successfully',
      education: user.education
    });
  } catch (error) {
    console.error('Error in deleteEducation:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};