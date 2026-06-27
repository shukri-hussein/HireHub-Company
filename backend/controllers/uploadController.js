const cloudinary = require('../config/cloudinary');
const fs = require('fs');
const User = require('../models/User');

// @desc    Upload resume
// @route   POST /api/upload/resume
// @access  Private
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    // Upload to Cloudinary (optional)
    let result = null;
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'hirehub/resumes',
        resource_type: 'auto'
      });
    }

    // Update user profile
    const user = await User.findById(req.user.id);
    user.profile.resume = {
      url: result ? result.secure_url : `/uploads/${req.file.filename}`,
      publicId: result ? result.public_id : null,
      fileName: req.file.originalname
    };
    await user.save();

    // Delete local file after upload
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: 'Resume uploaded successfully',
      resume: user.profile.resume
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Upload avatar
// @route   POST /api/upload/avatar
// @access  Private
exports.uploadAvatar = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    let result = null;
    if (process.env.CLOUDINARY_CLOUD_NAME) {
      result = await cloudinary.uploader.upload(req.file.path, {
        folder: 'hirehub/avatars',
        transformation: [{ width: 200, height: 200, crop: 'fill' }]
      });
    }

    const user = await User.findById(req.user.id);
    user.profile.avatar = {
      url: result ? result.secure_url : `/uploads/${req.file.filename}`,
      publicId: result ? result.public_id : null
    };
    await user.save();

    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      message: 'Avatar uploaded successfully',
      avatar: user.profile.avatar
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};