// models/Company.js
const mongoose = require('mongoose');

const companySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true,
    unique: true
  },
  logo: {
    type: String,
    default: ''
  },
  industry: {
    type: String,
    required: [true, 'Industry is required'],
    enum: ['Telecom', 'Banking', 'Healthcare', 'Technology', 'Education', 'Retail', 'Construction', 'Transportation', 'Other']
  },
  location: {
    type: String,
    required: [true, 'Location is required']
  },
  founded: {
    type: Number,
    min: 1800,
    max: new Date().getFullYear()
  },
  employees: {
    type: String,
    default: '10+'
  },
  jobs: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviews: {
    type: Number,
    default: 0
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [20, 'Description must be at least 20 characters']
  },
  benefits: [String],
  website: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  phone: {
    type: String,
    trim: true
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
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

// Index for search
companySchema.index({ 
  name: 'text', 
  description: 'text',
  industry: 'text'
});

// Virtual for jobs count
companySchema.virtual('jobCount', {
  ref: 'Job',
  localField: '_id',
  foreignField: 'employer',
  count: true
});

module.exports = mongoose.model('Company', companySchema);