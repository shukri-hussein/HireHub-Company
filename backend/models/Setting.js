const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  general: {
    siteName: { type: String, default: 'HireHub' },
    siteDescription: { type: String, default: 'The leading job platform connecting talent with opportunity' },
    siteEmail: { type: String, default: 'info@hirehub.com' },
    sitePhone: { type: String, default: '+252 61 2345678' },
    siteAddress: { type: String, default: 'Mogadishu, Somalia' },
    workingHours: { type: String, default: 'Mon - Fri: 9AM - 6PM' },
    timezone: { type: String, default: 'Africa/Mogadishu' },
    currency: { type: String, default: 'USD' },
    language: { type: String, default: 'en' }
  },
  email: {
    smtpHost: { type: String, default: 'smtp.gmail.com' },
    smtpPort: { type: String, default: '587' },
    smtpSecure: { type: Boolean, default: false },
    smtpUser: { type: String, default: '' },
    smtpPass: { type: String, default: '' },
    fromEmail: { type: String, default: 'noreply@hirehub.com' },
    fromName: { type: String, default: 'HireHub' },
    welcomeEmail: { type: Boolean, default: true },
    applicationEmail: { type: Boolean, default: true },
    statusEmail: { type: Boolean, default: true },
    newsletterEmail: { type: Boolean, default: true }
  },
  security: {
    twoFactorAuth: { type: Boolean, default: false },
    passwordMinLength: { type: Number, default: 8 },
    requireSpecialChar: { type: Boolean, default: true },
    requireNumber: { type: Boolean, default: true },
    requireUppercase: { type: Boolean, default: true },
    sessionTimeout: { type: Number, default: 60 },
    maxLoginAttempts: { type: Number, default: 5 },
    lockoutDuration: { type: Number, default: 30 }
  },
  jobs: {
    autoApproveJobs: { type: Boolean, default: false },
    maxJobApplications: { type: Number, default: 100 },
    jobListingDuration: { type: Number, default: 30 },
    featuredJobPrice: { type: Number, default: 49.99 },
    urgentJobPrice: { type: Number, default: 29.99 },
    enableJobAlerts: { type: Boolean, default: true },
    enableSavedJobs: { type: Boolean, default: true }
  },
  users: {
    allowRegistration: { type: Boolean, default: true },
    requireEmailVerification: { type: Boolean, default: true },
    defaultUserRole: { type: String, default: 'jobseeker' },
    allowEmployerRegistration: { type: Boolean, default: true },
    allowAdminRegistration: { type: Boolean, default: false },
    enableUserProfiles: { type: Boolean, default: true },
    enableUserReviews: { type: Boolean, default: true }
  },
  app: {
    maintenanceMode: { type: Boolean, default: false },
    debugMode: { type: Boolean, default: false },
    enableAnalytics: { type: Boolean, default: true },
    enableBlog: { type: Boolean, default: true },
    enableFaq: { type: Boolean, default: true },
    enableContact: { type: Boolean, default: true },
    enableReviews: { type: Boolean, default: true },
    enableSupport: { type: Boolean, default: true }
  }
}, { timestamps: true });

module.exports = mongoose.model('Setting', SettingSchema);