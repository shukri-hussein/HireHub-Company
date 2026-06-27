// models/Internship.js
const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  // Basic Info
  title: {
    type: String,
    required: [true, 'Internship title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  company: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  companyLogo: {
    url: String,
    publicId: String
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  locationType: {
    type: String,
    enum: ['on-site', 'remote', 'hybrid'],
    default: 'on-site'
  },
  
  // Type & Payment
  type: {
    type: String,
    enum: ['Paid', 'Unpaid', 'Stipend'],
    default: 'Unpaid'
  },
  stipend: {
    amount: {
      type: Number,
      min: 0,
      default: 0
    },
    currency: {
      type: String,
      default: 'USD'
    },
    isNegotiable: {
      type: Boolean,
      default: false
    }
  },
  
  // Duration
  duration: {
    type: String,
    required: [true, 'Duration is required'],
    enum: ['1 month', '2 months', '3 months', '4 months', '6 months', '1 year']
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required']
  },
  endDate: {
    type: Date,
    required: [true, 'End date is required']
  },
  
  // Requirements
  description: {
    type: String,
    required: [true, 'Description is required'],
    minlength: [50, 'Description must be at least 50 characters']
  },
  requirements: [{
    type: String,
    required: true
  }],
  responsibilities: [{
    type: String,
    required: true
  }],
  skills: [{
    type: String,
    required: true
  }],
  education: {
    type: String,
    enum: ['High School', 'Associate', 'Bachelor', 'Master', 'PhD', 'Not Required'],
    default: 'Not Required'
  },
  fieldOfStudy: {
    type: String,
    trim: true
  },
  
  // Category
  category: {
    type: String,
    required: true,
    enum: ['Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 'Sales', 'Engineering', 'Design', 'HR', 'Other']
  },
  tags: [String],
  
  // Status
  status: {
    type: String,
    enum: ['active', 'closed', 'draft', 'expired'],
    default: 'active'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  // Employer
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Applications
  applicationsCount: {
    type: Number,
    default: 0
  },
  viewsCount: {
    type: Number,
    default: 0
  },
  
  // Dates
  deadline: {
    type: Date,
    required: true
  },
  postedDate: {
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
internshipSchema.index({ 
  title: 'text', 
  description: 'text', 
  company: 'text',
  skills: 'text'
});

// Virtual for applications
internshipSchema.virtual('applications', {
  ref: 'InternshipApplication',
  localField: '_id',
  foreignField: 'internship'
});

module.exports = mongoose.model('Internship', internshipSchema);