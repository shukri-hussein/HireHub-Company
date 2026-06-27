// models/CareerApplication.js
const mongoose = require('mongoose');

const careerApplicationSchema = new mongoose.Schema({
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
    trim: true,
    lowercase: true,
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  phone: {
    type: String,
    trim: true,
    match: [/^\+?[\d\s-]{10,}$/, 'Please provide a valid phone number']
  },
  position: {
    type: String,
    required: [true, 'Please select a position'],
    trim: true
  },
  experience: {
    type: String,
    required: [true, 'Please select your experience level'],
    enum: ['0-1', '1-3', '3-5', '5-10', '10+']
  },
  message: {
    type: String,
    required: [true, 'Please tell us why you want to join'],
    trim: true,
    minlength: [20, 'Message must be at least 20 characters'],
    maxlength: [5000, 'Message cannot exceed 5000 characters']
  },
  status: {
    type: String,
    enum: ['pending', 'reviewed', 'shortlisted', 'rejected', 'accepted'],
    default: 'pending'
  },
  resumeUrl: {
    type: String,
    default: ''
  },
  ipAddress: String,
  userAgent: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

careerApplicationSchema.index({ email: 1, createdAt: -1 });
careerApplicationSchema.index({ status: 1, createdAt: -1 });
careerApplicationSchema.index({ position: 1 });

careerApplicationSchema.virtual('experienceLabel').get(function() {
  const labels = {
    '0-1': '0-1 years',
    '1-3': '1-3 years',
    '3-5': '3-5 years',
    '5-10': '5-10 years',
    '10+': '10+ years'
  };
  return labels[this.experience] || this.experience;
});

module.exports = mongoose.model('CareerApplication', careerApplicationSchema);