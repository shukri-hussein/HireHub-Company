// routes/adminRoutes.js - SAXAN
const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const {
  // Jobs
  adminGetAllJobs,
  adminGetJobStats,
  adminCreateJob,
  adminUpdateJob,
  adminDeleteJob,
  adminToggleFeatured,
  adminToggleUrgent,
  adminBulkDeleteJobs,
  // Users
  adminGetAllUsers,
  adminGetUserById,
  adminUpdateUser,
  adminDeleteUser,
  // Companies
  adminGetAllCompanies,
  adminGetCompanyStats,
  adminGetCompanyById,
  adminCreateCompany,
  adminUpdateCompany,
  adminDeleteCompany,
  adminBulkDeleteCompanies,
  adminToggleCompanyVerified,
  adminToggleCompanyFeatured,
  // Applications
  adminCreateApplication,
  adminGetAllApplications,
  adminUpdateApplicationStatus,
  adminDeleteApplication,
  adminGetApplicationStats,
  adminBulkDeleteApplications,
  // Blog
  adminGetAllBlogPosts,
  adminCreateBlogPost,
  adminUpdateBlogPost,
  adminDeleteBlogPost,
  // FAQs
  adminGetAllFaqs,
  adminCreateFaq,
  adminUpdateFaq,
  adminDeleteFaq,
  // Contact Messages
  adminGetAllContactMessages,
  adminCreateContactMessage,
  adminUpdateContactMessage,
  adminDeleteContactMessage,
  adminReplyToContactMessage,
  // Support Tickets
  adminGetAllSupportTickets,
  adminUpdateSupportTicket,
  adminDeleteSupportTicket,
  adminGetTicketStats,
  adminCreateSupportTicket,
  adminReplyToTicket,
  // Notifications
  adminGetAllNotifications,
  adminDeleteNotification,
  // Reviews
  adminGetAllReviews,
  adminDeleteReview,
  adminUpdateReview,
  adminCreateReview,
  adminGetReviewStats,
  adminCheckReview,
  // Contact Info
  adminUpdateContactInfo,
  getContactInfo,
  // Dashboard
  adminGetDashboardStats,
  adminResetUserPassword,
  adminCreateUser,
  // Internships
  adminGetAllInternships,
  adminGetInternshipStats,
  adminCreateInternship,
  adminUpdateInternship,
  adminToggleInternshipFeatured,
  adminToggleInternshipActive,
  adminDeleteInternship,
  // Internship Applications
  adminGetAllInternshipApplications,
  adminGetInternshipApplicationStats,
  adminCreateInternshipApplication,
  adminUpdateInternshipApplicationStatus,
  adminDeleteInternshipApplication,
  // Activity Logs
  adminGetActivityLogs,
  adminGetActivityStats,
  adminDeleteActivityLog,
  adminClearActivityLogs,
  adminExportActivityLogs,

  // Notifications
  adminMarkAsRead,
  adminMarkAllAsRead,
  adminClearAllNotifications
} = require('../controllers/adminController');

// ============================================
// ALL ROUTES REQUIRE ADMIN AUTH
// ============================================
router.use(protect);
router.use(authorize('admin'));

// ============================================
// DASHBOARD
// ============================================
router.get('/stats', adminGetDashboardStats);

// ============================================
// JOB ROUTES
// ============================================
router.get('/jobs', adminGetAllJobs);
router.get('/jobs/stats', adminGetJobStats);
router.post('/jobs', adminCreateJob);
router.put('/jobs/:id', adminUpdateJob);
router.delete('/jobs/:id', adminDeleteJob);
router.delete('/jobs/bulk', adminBulkDeleteJobs);
router.put('/jobs/:id/featured', adminToggleFeatured);
router.put('/jobs/:id/urgent', adminToggleUrgent);

// ============================================
// USER ROUTES
// ============================================
router.get('/users', adminGetAllUsers);
router.get('/users/:id', adminGetUserById);
router.put('/users/:id', adminUpdateUser);
router.delete('/users/:id', adminDeleteUser);

// ============================================
// COMPANY ROUTES
// ============================================
router.get('/companies', adminGetAllCompanies);
router.get('/companies/stats', adminGetCompanyStats);
router.get('/companies/:id', adminGetCompanyById);
router.post('/companies', adminCreateCompany);
router.put('/companies/:id', adminUpdateCompany);
router.delete('/companies/:id', adminDeleteCompany);
router.delete('/companies/bulk', adminBulkDeleteCompanies);
router.put('/companies/:id/verify', adminToggleCompanyVerified);
router.put('/companies/:id/featured', adminToggleCompanyFeatured);

// ============================================
// APPLICATION ROUTES
// ============================================
router.get('/applications', adminGetAllApplications);
router.get('/applications/stats', adminGetApplicationStats);
router.post('/applications', adminCreateApplication);
router.put('/applications/:id/status', adminUpdateApplicationStatus);
router.delete('/applications/:id', adminDeleteApplication);
router.delete('/applications/bulk', adminBulkDeleteApplications);

// ============================================
// BLOG ROUTES
// ============================================
router.get('/blog', adminGetAllBlogPosts);
router.post('/blog', adminCreateBlogPost);
router.put('/blog/:id', adminUpdateBlogPost);
router.delete('/blog/:id', adminDeleteBlogPost);

// ============================================
// FAQ ROUTES
// ============================================
router.get('/faqs', adminGetAllFaqs);
router.post('/faqs', adminCreateFaq);
router.put('/faqs/:id', adminUpdateFaq);
router.delete('/faqs/:id', adminDeleteFaq);

// ============================================
// CONTACT MESSAGES ROUTES
// ============================================
router.get('/contact-messages', adminGetAllContactMessages);
router.post('/contact-messages', adminCreateContactMessage);
router.put('/contact-messages/:id', adminUpdateContactMessage);
router.delete('/contact-messages/:id', adminDeleteContactMessage);
router.post('/contact-messages/:id/reply', adminReplyToContactMessage);

// ============================================
// CONTACT INFO ROUTES
// ============================================
router.get('/contact/info', getContactInfo);
router.put('/admin/contact/info', adminUpdateContactInfo);

// ============================================
// SUPPORT TICKETS - Admin Routes
// ============================================
router.get('/tickets', adminGetAllSupportTickets);
router.get('/tickets/stats', adminGetTicketStats);
router.put('/tickets/:id', adminUpdateSupportTicket);
router.post('/tickets', adminCreateSupportTicket);
router.post('/tickets/:id/reply', adminReplyToTicket);
router.delete('/tickets/:id', adminDeleteSupportTicket);

// ============================================
// NOTIFICATIONS
// ============================================
router.get('/notifications', adminGetAllNotifications);
router.delete('/notifications/:id', adminDeleteNotification);

// ============================================
// REVIEWS
// ============================================
router.get('/reviews', adminGetAllReviews);
router.get('/reviews/stats', adminGetReviewStats);  
router.get('/reviews/check', adminCheckReview);
router.post('/reviews', adminCreateReview);         
router.put('/reviews/:id', adminUpdateReview); 
router.delete('/reviews/:id', adminDeleteReview);

// ============================================
// USER MANAGEMENT ROUTES (Admin only)
// ============================================
router.post('/users', adminCreateUser);
router.put('/users/:id/reset-password', adminResetUserPassword);

// ============================================
// INTERNSHIPS - Admin Routes
// ============================================
router.get('/internships', adminGetAllInternships);
router.get('/internships/stats', adminGetInternshipStats);
router.post('/internships', adminCreateInternship);
router.put('/internships/:id', adminUpdateInternship);
router.put('/internships/:id/featured', adminToggleInternshipFeatured);
router.put('/internships/:id/status', adminToggleInternshipActive);
router.delete('/internships/:id', adminDeleteInternship);

// ============================================
// INTERNSHIP APPLICATIONS - Admin Routes
// ============================================
router.get('/internship-applications', adminGetAllInternshipApplications);
router.get('/internship-applications/stats', adminGetInternshipApplicationStats);
router.post('/internship-applications', adminCreateInternshipApplication);
router.put('/internship-applications/:id/status', adminUpdateInternshipApplicationStatus);
router.delete('/internship-applications/:id', adminDeleteInternshipApplication);

// ============================================
// ACTIVITY LOGS - Admin Routes (✅ NEW)
// ============================================
router.get('/activity-logs', adminGetActivityLogs);
router.get('/activity-logs/stats', adminGetActivityStats);
router.get('/activity-logs/export', adminExportActivityLogs);
router.delete('/activity-logs/:id', adminDeleteActivityLog);
router.delete('/activity-logs/clear', adminClearActivityLogs);

// Add these routes inside router
router.put('/notifications/:id/read', adminMarkAsRead);
router.put('/notifications/mark-all-read', adminMarkAllAsRead);
router.delete('/notifications/clear-all', adminClearAllNotifications);

module.exports = router;