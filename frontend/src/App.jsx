import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';

// Pages (you'll create these)
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import RemoteJobs from './pages/RemoteJobs';
import FeaturedJobs from './pages/FeaturedJobs';
import PartTimeJobs from './pages/PartTimeJobs';
import Internships from './pages/Internships';
import Companies from './pages/Companies';
import CompanyDetails from './pages/CompanyDetails';
import TopCompanies from './pages/TopCompanies';
import CompanyReviews from './pages/CompanyReviews';
import Blog from './pages/Blog';
import CareerAdvice from './pages/CareerAdvice';
import InterviewTips from './pages/InterviewTips';
import SalaryGuide from './pages/SalaryGuide';
import About from './pages/About';
import Contact from './pages/Contact';
import Careers from './pages/Careers';
import Help from './pages/Help';
import FAQ from './pages/FAQ';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

// src/App.jsx
import JobDetails from './pages/JobDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import ApplicationPreview from './pages/ApplicationPreview';
import InternshipDetails from './pages/InternshipDetails';
import Cookies from './pages/Cookies';
import HelpJobSeekers from './pages/HelpJobSeekers';
import HelpEmployers from './pages/HelpEmployers';
import HelpAccount from './pages/HelpAccount';
import HelpBilling from './pages/HelpBilling';

// Dashboards
import MainDashboard from './pages/Dashboards/MainDashboard';
import AdminDashboard from './pages/Dashboards/AdminDashboard';
import EmployerDashboard from './pages/Dashboards/EmployerDashboard';

// Admins
import AdminJobs from './pages/Dashboards/pages/AdminJobs';
import AdminHelpSupportTickets from '../src/pages/Dashboards/pages/AdminHelpSupportTickets';
import AdminMessages from './pages/Dashboards/pages/AdminMessages';
import AdminCompanies from './pages/Dashboards/pages/AdminCompanies';
import AdminApplications from './pages/Dashboards/pages/AdminApplications';
import AdminBlog from './pages/Dashboards/pages/AdminBlog';
import AdminFaq from './pages/Dashboards/pages/AdminFaq';
import AdminContact from './pages/Dashboards/pages/AdminContact';
import AdminHelpSupport from './pages/Dashboards/pages/AdminHelpSupport';
import AdminReviews from './pages/Dashboards/pages/AdminReviews';
import AdminReports from './pages/Dashboards/pages/AdminReports';
import AdminProfile from './pages/Dashboards/pages/AdminProfile';
import AdminSettings from './pages/Dashboards/pages/AdminSettings';
import AdminInternships from './pages/Dashboards/pages/AdminInternships';
import AdminInternshipApps from './pages/Dashboards/pages/AdminInternshipApps';
import AdminActivityLogs from './pages/Dashboards/pages/AdminActivityLogs';
import AdminNotifications from './pages/Dashboards/pages/AdminNotifications';

// ✅ Universal Dashboard Pages
import Dashboard from './pages/UniversalDashboard/Dashboard';
import Profile from './pages/UniversalDashboard/Profile';
import Settings from './pages/UniversalDashboard/Settings';
import MyApplications from './pages/UniversalDashboard/MyApplications';
import SavedJobs from './pages/UniversalDashboard/SavedJobs';
import Notifications from './pages/UniversalDashboard/Notifications';

// ✅ Application Details Pages
import ApplicationDetails from './pages/UniversalDashboard/MyApplications';
import InternshipApplicationDetails from './pages/UniversalDashboard/InternshipApplicationDetails';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
          <Header />
          <main className="pt-16 md:pt-20">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/jobs/remote" element={<RemoteJobs />} />
              <Route path="/jobs/featured" element={<FeaturedJobs />} />
              <Route path="/jobs/part-time" element={<PartTimeJobs />} />
              <Route path="/jobs/internships" element={<Internships />} />
              <Route path="/companies" element={<Companies />} />
              <Route path="/companies/:id" element={<CompanyDetails />} />
              <Route path="/companies/top" element={<TopCompanies />} />
              <Route path="/companies/reviews" element={<CompanyReviews />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/career-advice" element={<CareerAdvice />} />
              <Route path="/interview-tips" element={<InterviewTips />} />
              <Route path="/salary-guide" element={<SalaryGuide />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/help" element={<Help />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/application/:id" element={<ApplicationPreview />} />
              <Route path="/internships/:id" element={<InternshipDetails />} />
              <Route path="/cookies" element={<Cookies />} />
              <Route path="/help/job-seekers" element={<HelpJobSeekers />} />
              <Route path="/help/employers" element={<HelpEmployers />} />
              <Route path="/help/account" element={<HelpAccount />} />
              <Route path="/help/billing" element={<HelpBilling />} />

              {/* Dashboards */}
              <Route path="/dashboard" element={<AdminDashboard />} />
              <Route path="/employer-dashboard" element={<EmployerDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/:tab" element={<AdminDashboard />} />

              {/* Admin Routes */}
              <Route path="/admin/jobs" element={<AdminJobs />} />
              <Route path="/admin/support" element={<AdminHelpSupportTickets />} />
              <Route path="/admin/users" element={<AdminMessages />} />
              <Route path="/admin/companies" element={<AdminCompanies />} />
              <Route path="/admin/applications" element={<AdminApplications />} />
              <Route path="/admin/blog" element={<AdminBlog />} />
              <Route path="/admin/faqs" element={<AdminFaq />} />
              <Route path="/admin/contact" element={<AdminContact />} />
              <Route path="/admin/support" element={<AdminHelpSupport />} />
              <Route path="/admin/reviews" element={<AdminReviews />} />
              <Route path="/admin/reports" element={<AdminReports />} />
              <Route path="/admin/profile" element={<AdminProfile />} />
              <Route path="/admin/settings" element={<AdminSettings />} />
              <Route path="/admin/internships" element={<AdminInternships />} />
              <Route path="/admin/internship-apps" element={<AdminInternshipApps />} />
              <Route path="/admin/activity-logs" element={<AdminActivityLogs />} />
              <Route path="/admin/notifications" element={<AdminNotifications />} />

              {/* ✅ Universal Dashboard Routes (All Users) */}
              <Route path="/universal/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/profile" element={<Profile />} />
              <Route path="/dashboard/settings" element={<Settings />} />
              <Route path="/dashboard/applications" element={<MyApplications />} />
              <Route path="/dashboard/saved" element={<SavedJobs />} />
              <Route path="/dashboard/notifications" element={<Notifications />} />

              {/* ✅ Application Details Routes - MUST BE ADDED */}
              <Route path="/applications/:id" element={<ApplicationDetails />} />
              <Route path="/internships/my-applications/:id" element={<InternshipApplicationDetails />} />
              <Route path="/dashboard/internships/:id" element={<InternshipApplicationDetails />} />

              {/* ✅ Profile & Settings (Direct) */}
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </AuthProvider>
    </Router>
  );
};

export default App;