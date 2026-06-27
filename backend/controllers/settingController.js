const Setting = require('../models/Setting');

// @desc    Get all settings
// @route   GET /api/settings
// @access  Private (Admin)
exports.getSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = await Setting.create({});
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update settings
// @route   PUT /api/settings
// @access  Private (Admin)
exports.updateSettings = async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = new Setting();
    }
    
    // Update each section
    const { general, email, security, jobs, users, app } = req.body;
    if (general) settings.general = { ...settings.general, ...general };
    if (email) settings.email = { ...settings.email, ...email };
    if (security) settings.security = { ...settings.security, ...security };
    if (jobs) settings.jobs = { ...settings.jobs, ...jobs };
    if (users) settings.users = { ...settings.users, ...users };
    if (app) settings.app = { ...settings.app, ...app };
    
    await settings.save();
    res.json({ success: true, message: 'Settings updated successfully', data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Reset settings to default
// @route   POST /api/settings/reset
// @access  Private (Admin)
exports.resetSettings = async (req, res) => {
  try {
    await Setting.deleteOne();
    const settings = await Setting.create({});
    res.json({ success: true, message: 'Settings reset successfully', data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};