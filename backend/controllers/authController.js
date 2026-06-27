// controllers/authController.js
const User = require('../models/User');
const { generateToken, attachCookies } = require('../utils/generateToken');
const { sendWelcomeEmail } = require('../utils/emailService');
const { logActivity } = require('../middleware/activityTracker');
const ActivityLog = require('../models/ActivityLog');
const UAParser = require('ua-parser-js');
const crypto = require('crypto');

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    
    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email and password'
      });
    }
    
    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }
    
    // Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || 'job_seeker'
    });
    
    // Generate token
    const token = generateToken(user._id, user.role);
    
    // Log activity
    try {
      const ua = req.headers['user-agent'] || '';
      const parser = new UAParser(ua);
      const result = parser.getResult();
      
      let deviceType = 'unknown';
      if (result.device?.type === 'mobile') deviceType = 'mobile';
      else if (result.device?.type === 'tablet') deviceType = 'tablet';
      else if (!result.device?.type || result.device?.type === '') deviceType = 'desktop';
      
      await ActivityLog.create({
        user: user._id,
        userName: user.name || 'Unknown',
        userEmail: user.email || 'unknown@email.com',
        userRole: user.role || 'user',
        action: 'register',
        details: { 
          email: user.email, 
          role: user.role,
          name: user.name
        },
        ipAddress: req.ip || req.connection?.remoteAddress || req.headers['x-forwarded-for'] || 'unknown',
        userAgent: ua,
        deviceType: deviceType,
        browser: result.browser?.name || 'Unknown',
        os: result.os?.name || 'Unknown',
        status: 'success'
      });
    } catch (logError) {
      console.error('Failed to log register activity:', logError);
    }
    
    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: user.profile || {}
      }
    });
    
    // Send welcome email (background)
    sendWelcomeEmail(email, name).catch(console.error);
    
  } catch (error) {
    // Log failed register
    try {
      await ActivityLog.create({
        user: null,
        userName: 'Unknown',
        userEmail: req.body.email || 'unknown',
        userRole: 'unknown',
        action: 'register',
        details: { 
          email: req.body.email || 'unknown',
          error: error.message
        },
        ipAddress: req.ip || 'unknown',
        userAgent: req.headers['user-agent'] || 'unknown',
        deviceType: 'unknown',
        browser: 'Unknown',
        os: 'Unknown',
        status: 'failed',
        errorMessage: error.message
      });
    } catch (logError) {
      console.error('Failed to log failed register:', logError);
    }
    
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }
    
    const user = await User.findOne({ email }).select('+password');
    
    if (!user) {
      try {
        await logActivity(req, 'login', { 
          email: email,
          error: 'User not found'
        }, 'failed');
      } catch (logError) {
        console.error('Failed to log failed login:', logError);
      }
      
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    const isPasswordMatch = await user.comparePassword(password);
    
    if (!isPasswordMatch) {
      try {
        await logActivity(req, 'login', { 
          email: email,
          error: 'Wrong password'
        }, 'failed');
      } catch (logError) {
        console.error('Failed to log failed login:', logError);
      }
      
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    user.lastLogin = Date.now();
    await user.save();
    
    const token = generateToken(user._id, user.role);
    
    try {
      await logActivity(req, 'login', { 
        email: user.email, 
        role: user.role,
        name: user.name,
        method: 'email_password'
      }, 'success');
    } catch (logError) {
      console.error('Failed to log login activity:', logError);
    }
    
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        profile: user.profile || {}
      }
    });
    
  } catch (error) {
    try {
      await logActivity(req, 'login', { 
        email: req.body.email || 'unknown',
        error: error.message
      }, 'failed');
    } catch (logError) {
      console.error('Failed to log failed login:', logError);
    }
    
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error'
    });
  }
};

// @desc    Get current user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    res.json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
exports.logout = async (req, res) => {
  try {
    if (req.user) {
      await logActivity(req, 'logout', { 
        email: req.user.email,
        name: req.user.name
      }, 'success');
    }
  } catch (logError) {
    console.error('Failed to log logout activity:', logError);
  }
  
  res.json({
    success: true,
    message: 'Logged out successfully'
  });
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No user found with this email'
      });
    }
    
    const resetToken = crypto.randomBytes(32).toString('hex');
    user.resetPasswordToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;
    
    await user.save();
    
    try {
      await logActivity(req, 'password_reset', { 
        email: user.email,
        name: user.name
      }, 'success');
    } catch (logError) {
      console.error('Failed to log password reset:', logError);
    }
    
    res.json({
      success: true,
      message: 'Password reset email sent',
      resetToken
    });
    
  } catch (error) {
    try {
      await logActivity(req, 'password_reset', { 
        email: req.body.email || 'unknown',
        error: error.message
      }, 'failed');
    } catch (logError) {
      console.error('Failed to log failed password reset:', logError);
    }
    
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Reset password
// @route   PUT /api/auth/reset-password/:token
// @access  Public
exports.resetPassword = async (req, res) => {
  try {
    const resetPasswordToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex');
    
    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() }
    });
    
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired token'
      });
    }
    
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();
    
    const token = generateToken(user._id, user.role);
    
    try {
      await logActivity(req, 'password_reset', { 
        email: user.email,
        name: user.name,
        success: true
      }, 'success');
    } catch (logError) {
      console.error('Failed to log password reset success:', logError);
    }
    
    res.json({
      success: true,
      message: 'Password reset successful',
      token
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ✅ CHANGE PASSWORD - SAXAN OO DHAMMAYSTIRAN
// ============================================

// @desc    Change password
// @route   PUT /api/auth/change-password
// @access  Private
exports.changePassword = async (req, res) => {
  try {
    console.log('🔑 Change password request received');
    console.log('🔑 User:', req.user?.id, req.user?.email);

    // ✅ Check if user is authenticated
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. Please login first.'
      });
    }

    const { currentPassword, newPassword, confirmPassword } = req.body;

    // ✅ Validate input
    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide current password and new password'
      });
    }

    // ✅ Check if confirm password matches
    if (confirmPassword && newPassword !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'New password and confirm password do not match'
      });
    }

    // ✅ Check password length
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'New password must be at least 6 characters long'
      });
    }

    // ✅ Get user with password
    const userId = req.user._id || req.user.id;
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'User ID not found. Please login again.'
      });
    }

    const user = await User.findById(userId).select('+password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // ✅ Check if current password is correct
    const isMatch = await user.comparePassword(currentPassword);
    
    if (!isMatch) {
      console.log('❌ Current password is incorrect for user:', user.email);
      
      // Log failed attempt
      try {
        await logActivity(req, 'password_change', {
          email: user.email,
          error: 'Current password incorrect'
        }, 'failed');
      } catch (logError) {
        console.error('Failed to log password change:', logError);
      }
      
      return res.status(401).json({
        success: false,
        message: 'Current password is incorrect'
      });
    }

    // ✅ Check if new password is same as current
    const isSamePassword = await user.comparePassword(newPassword);
    if (isSamePassword) {
      return res.status(400).json({
        success: false,
        message: 'New password cannot be the same as current password'
      });
    }

    // ✅ Update password
    user.password = newPassword;
    await user.save();

    console.log('✅ Password changed successfully for user:', user.email);

    // ✅ Log successful password change
    try {
      await logActivity(req, 'password_change', {
        email: user.email,
        name: user.name
      }, 'success');
    } catch (logError) {
      console.error('Failed to log password change:', logError);
    }

    // ✅ Optional: Send notification email
    // await sendPasswordChangedEmail(user.email, user.name).catch(console.error);

    res.json({
      success: true,
      message: 'Password changed successfully'
    });

  } catch (error) {
    console.error('❌ Change password error:', error);
    console.error('❌ Error stack:', error.stack);
    
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to change password'
    });
  }
};

// ============================================
// PROFILE FUNCTIONS
// ============================================

// @desc    Update profile
// @route   PUT /api/auth/profile
// @access  Private
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, location, bio, profilePicture } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (location) user.location = location;
    if (bio) user.bio = bio;
    if (profilePicture) user.profilePicture = profilePicture;
    
    await user.save();
    
    try {
      await logActivity(req, 'profile_update', { 
        email: user.email,
        name: user.name,
        updatedFields: Object.keys(req.body)
      }, 'success');
    } catch (logError) {
      console.error('Failed to log profile update:', logError);
    }
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        location: user.location,
        bio: user.bio,
        profilePicture: user.profilePicture,
        role: user.role
      }
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Verify email
// @route   GET /api/auth/verify-email/:token
// @access  Public
exports.verifyEmail = async (req, res) => {
  try {
    const verificationToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex');
    
    const user = await User.findOne({
      verificationToken,
      verificationExpire: { $gt: Date.now() }
    });
    
    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired verification token'
      });
    }
    
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationExpire = undefined;
    await user.save();
    
    try {
      await logActivity(req, 'email_verified', { 
        email: user.email,
        name: user.name
      }, 'success');
    } catch (logError) {
      console.error('Failed to log email verification:', logError);
    }
    
    res.json({
      success: true,
      message: 'Email verified successfully'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Resend verification email
// @route   POST /api/auth/resend-verification
// @access  Private
exports.resendVerification = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        message: 'Email already verified'
      });
    }
    
    const verifyToken = crypto.randomBytes(32).toString('hex');
    user.verificationToken = crypto
      .createHash('sha256')
      .update(verifyToken)
      .digest('hex');
    user.verificationExpire = Date.now() + 24 * 60 * 60 * 1000;
    
    await user.save();
    
    res.json({
      success: true,
      message: 'Verification email sent'
    });
    
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};