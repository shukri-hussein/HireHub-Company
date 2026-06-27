const mongoose = require('mongoose');

const blogPostSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  excerpt: {
    type: String,
    required: [true, 'Please provide an excerpt'],
    maxlength: [500, 'Excerpt cannot exceed 500 characters']
  },
  content: {
    type: String,
    required: [true, 'Please provide content']
  },
  category: {
    type: String,
    required: true,
    enum: ['company-news', 'career-advice', 'interview-tips', 'resume-tips', 'job-search', 'workplace', 'salary', 'success-stories']
  },
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Company'
  },
  companyName: {
    type: String,
    trim: true
  },
  companyLogo: {
    type: String,
    default: 'C'
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  authorName: {
    type: String,
    required: true,
    trim: true
  },
  authorRole: {
    type: String,
    trim: true
  },
  authorAvatar: {
    type: String,
    default: 'A'
  },
  tags: [{
    type: String,
    trim: true
  }],
  featured: {
    type: Boolean,
    default: false
  },
  published: {
    type: Boolean,
    default: true
  },
  readTime: {
    type: Number,
    default: 5
  },
  views: {
    type: Number,
    default: 0
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  saves: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  shares: {
    type: Number,
    default: 0
  },
  comments: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    text: {
      type: String,
      required: true,
      maxlength: 500
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  image: {
    type: String,
    default: 'default'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Index for search
blogPostSchema.index({ 
  title: 'text', 
  content: 'text',
  excerpt: 'text',
  tags: 'text'
});

// Virtuals
blogPostSchema.virtual('likeCount').get(function() {
  return this.likes ? this.likes.length : 0;
});

blogPostSchema.virtual('saveCount').get(function() {
  return this.saves ? this.saves.length : 0;
});

blogPostSchema.virtual('commentCount').get(function() {
  return this.comments ? this.comments.length : 0;
});

// ============================================
// FIXED: Remove pre-save middleware entirely
// since timestamps: true handles updatedAt
// ============================================
// No pre-save middleware needed

module.exports = mongoose.model('BlogPost', blogPostSchema);