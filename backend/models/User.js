const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide your name'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide your email'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  role: {
    type: String,
    enum: {
      values: ['job_seeker', 'employer', 'admin'],
      message: 'Role must be either job_seeker, employer, or admin'
    },
    default: 'job_seeker'
  },
  
  // ✅ WAXAA LAGU DARAY FIELDS-YAAN CUSUB (SI AY UPDATE KUGA SHAQEEYAN)
  phone: {
    type: String,
    trim: true,
    default: ''
  },
  location: {
    type: String,
    trim: true,
    default: ''
  },
  bio: {
    type: String,
    trim: true,
    maxlength: [500, 'Bio cannot exceed 500 characters'],
    default: ''
  },
  company: {
    type: String,
    trim: true,
    default: ''
  },
  
  profile: {
    avatar: {
      url: String,
      publicId: String
    },
    phone: {
      type: String,
      match: [/^\+?[\d\s-]{10,}$/, 'Please provide a valid phone number']
    },
    location: String,
    bio: {
      type: String,
      maxlength: [500, 'Bio cannot exceed 500 characters']
    },
    skills: [String],
    resume: {
      url: String,
      publicId: String,
      fileName: String
    },
    company: {
      type: String,
      trim: true
    },
    companyLogo: {
      url: String,
      publicId: String
    },
    position: String,
    website: String,
    linkedin: String,
    github: String,
    portfolio: String
  },
  emailVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: Date,
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// FIXED: Hash password before saving
userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Check if account is locked
userSchema.methods.isLocked = function() {
  return !!(this.lockUntil && this.lockUntil > Date.now());
};

// Increment login attempts
userSchema.methods.incrementLoginAttempts = async function() {
  if (this.lockUntil && this.lockUntil < Date.now()) {
    await this.updateOne({
      $set: { loginAttempts: 1 },
      $unset: { lockUntil: 1 }
    });
  } else {
    const updates = { $inc: { loginAttempts: 1 } };
    if (this.loginAttempts + 1 >= 5) {
      updates.$set = { lockUntil: Date.now() + 2 * 60 * 60 * 1000 };
    }
    await this.updateOne(updates);
  }
};

// Virtual for applications
userSchema.virtual('applications', {
  ref: 'Application',
  localField: '_id',
  foreignField: 'applicant'
});

// Virtual for jobs (if employer)
userSchema.virtual('jobs', {
  ref: 'Job',
  localField: '_id',
  foreignField: 'employer'
});

module.exports = mongoose.model('User', userSchema);