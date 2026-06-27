// middleware/activityTracker.js
const ActivityLog = require('../models/ActivityLog');
const UAParser = require('ua-parser-js');

const logActivity = async (req, action, details = {}, status = 'success') => {
  try {
    console.log('📝 logActivity called:', { action, details, status });

    let user = null;

    // Try to get user from request
    if (req.user && req.user._id) {
      user = req.user;
      console.log('✅ User from req.user:', user.email);
    }

    // If no user in req, try to find by email from details
    if (!user || !user._id) {
      const email = details.email || req.body?.email || req.query?.email;
      console.log('🔍 Looking for user by email:', email);

      if (!email) {
        console.log('⚠️ No email found for activity log');
        return;
      }

      const User = require('../models/User');
      const foundUser = await User.findOne({ email });
      
      if (!foundUser) {
        console.log('⚠️ User not found for email:', email);
        return;
      }

      user = {
        _id: foundUser._id,
        name: foundUser.name,
        email: foundUser.email,
        role: foundUser.role
      };
      console.log('✅ User found by email:', user.email);
    }

    // Get user agent info
    const ua = req.headers['user-agent'] || '';
    const parser = new UAParser(ua);
    const result = parser.getResult();

    let deviceType = 'unknown';
    if (result.device?.type === 'mobile') deviceType = 'mobile';
    else if (result.device?.type === 'tablet') deviceType = 'tablet';
    else if (!result.device?.type || result.device?.type === '') deviceType = 'desktop';

    // Create log
    const logData = {
      user: user._id,
      userName: user.name || 'Unknown',
      userEmail: user.email || 'unknown@email.com',
      userRole: user.role || 'user',
      action: action,
      details: details,
      ipAddress: req.ip || req.connection?.remoteAddress || req.headers['x-forwarded-for'] || 'unknown',
      userAgent: ua,
      deviceType: deviceType,
      browser: result.browser?.name || 'Unknown',
      os: result.os?.name || 'Unknown',
      status: status,
      errorMessage: details.error || null
    };

    console.log('📝 Creating log:', logData);
    await ActivityLog.create(logData);
    console.log('✅ Log created successfully');

  } catch (error) {
    console.error('❌ Error in logActivity:', error);
  }
};

module.exports = { logActivity };