const mongoose = require('mongoose');

// ============================================
// IMPORT Company model instead of re-creating it
// ============================================
const Company = require('./Company');

const reviewSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company',  // Reference to existing Company model
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  rating: {
    type: Number,
    required: [true, 'Please provide a rating'],
    min: 1,
    max: 5
  },
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  pros: {
    type: String,
    trim: true,
    maxlength: [500, 'Pros cannot exceed 500 characters']
  },
  cons: {
    type: String,
    trim: true,
    maxlength: [500, 'Cons cannot exceed 500 characters']
  },
  recommend: {
    type: String,
    enum: ['yes', 'no', 'maybe'],
    default: 'maybe'
  },
  isAnonymous: {
    type: Boolean,
    default: false
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  helpful: {
    type: Number,
    default: 0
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

// Index for faster queries
reviewSchema.index({ company: 1, createdAt: -1 });
reviewSchema.index({ user: 1, company: 1 }, { unique: true });

// Virtual for user name (if not anonymous)
reviewSchema.virtual('userName').get(function() {
  if (this.isAnonymous) return 'Anonymous';
  return this.user?.name || 'User';
});

// Static method to get company average rating
reviewSchema.statics.getAverageRating = async function(companyId) {
  const result = await this.aggregate([
    { $match: { company: companyId } },
    { $group: {
      _id: '$company',
      averageRating: { $avg: '$rating' },
      totalReviews: { $sum: 1 }
    }}
  ]);
  
  return result[0] || { averageRating: 0, totalReviews: 0 };
};

// Middleware to update company rating after review is saved
reviewSchema.post('save', async function() {
  const stats = await this.constructor.getAverageRating(this.company);
  await Company.findByIdAndUpdate(this.company, {
    rating: stats.averageRating || 0,
    reviewsCount: stats.totalReviews || 0
  });
});

reviewSchema.post('remove', async function() {
  const stats = await this.constructor.getAverageRating(this.company);
  await Company.findByIdAndUpdate(this.company, {
    rating: stats.averageRating || 0,
    reviewsCount: stats.totalReviews || 0
  });
});

module.exports = mongoose.model('Review', reviewSchema);