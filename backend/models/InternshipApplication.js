// models/InternshipApplication.js - VERSION LAGU TIJIYAY (NO PRE-SAVE)
const mongoose = require('mongoose');

const internshipApplicationSchema = new mongoose.Schema({
  internship: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Internship',
    required: true
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  nationality: {
    type: String,
    required: true,
    trim: true
  },
  education: {
    institution: {
      type: String,
      required: true,
      trim: true
    },
    degree: {
      type: String,
      required: true,
      trim: true
    },
    fieldOfStudy: {
      type: String,
      required: true,
      trim: true
    },
    graduationYear: {
      type: Number,
      required: true,
      min: 2000,
      max: new Date().getFullYear() + 5
    },
    gpa: {
      type: Number,
      min: 0,
      max: 4
    }
  },
  experience: {
    type: String,
    trim: true
  },
  skills: [String],
  whyYou: {
    type: String,
    required: true,
    minlength: [50, 'Why you must be at least 50 characters']
  },
  expectations: {
    type: String,
    required: true,
    minlength: [30, 'Expectations must be at least 30 characters']
  },
  availability: {
    type: String,
    required: true,
    enum: ['Full-time', 'Part-time', 'Flexible']
  },
  startDate: {
    type: Date,
    required: true
  },
  references: [{
    name: String,
    email: String,
    phone: String,
    relationship: String
  }],
  resume: {
    url: String,
    publicId: String,
    fileName: String
  },
  coverLetter: {
    type: String
  },
  portfolio: {
    type: String
  },
  linkedin: {
    type: String
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'interview', 'accepted', 'rejected', 'withdrawn'],
    default: 'pending'
  },
  statusHistory: [{
    status: String,
    date: { type: Date, default: Date.now },
    note: String
  }],
  notes: {
    type: String,
    default: ''
  },
  interviewDate: {
    type: Date,
    default: null
  },
  interviewType: {
    type: String,
    enum: ['phone', 'video', 'onsite', ''],
    default: ''
  },
  interviewLink: {
    type: String,
    default: ''
  },
  interviewNotes: {
    type: String,
    default: ''
  },
  appliedAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  reviewedAt: {
    type: Date,
    default: null
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
internshipApplicationSchema.index({ internship: 1, applicant: 1 }, { unique: true });
internshipApplicationSchema.index({ applicant: 1, createdAt: -1 });
internshipApplicationSchema.index({ status: 1 });

// Virtual fields
internshipApplicationSchema.virtual('hasResponse').get(function() {
  return !!(this.notes);
});

internshipApplicationSchema.virtual('latestResponse').get(function() {
  return this.notes || null;
});

// ============================================
// ✅ 🚫 PRE-SAVE MIDDLEWARE WAA LAGA SAARAY SI AAD U TIJIABISO
// ============================================
// Hadii version-kanu shaqeeyo, markaas dhibaatadu waxay ka imanaysaa pre-save middleware-ka
// Ka dib markaad tijaabiso, waxaad dib u soo celin kartaa pre-save middleware-ka

module.exports = mongoose.model('InternshipApplication', internshipApplicationSchema);