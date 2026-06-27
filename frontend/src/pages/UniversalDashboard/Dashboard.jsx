// src/pages/UniversalDashboard/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  Users,
  Settings,
  LogOut,
  User,
  Bell,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Loader2,
  ArrowRight,
  Eye,
  Building,
  MapPin,
  Calendar,
  DollarSign,
  TrendingUp,
  Award,
  BookOpen,
  MessageCircle,
  Heart,
  Share2,
  Search,
  Filter,
  ChevronRight,
  ChevronDown,
  PlusCircle,
  Edit,
  Trash2,
  RefreshCw,
  Menu,
  X,
  Home,
  Mail,
  Phone,
  Globe
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [stats, setStats] = useState({
    totalApplications: 0,
    pending: 0,
    reviewed: 0,
    shortlisted: 0,
    interview: 0,
    accepted: 0,
    rejected: 0,
    savedJobs: 0,
    totalJobs: 0,
    activeJobs: 0,
    totalViews: 0,
    totalUsers: 0,
    totalCompanies: 0
  });
  const [jobApplications, setJobApplications] = useState([]);
  const [internshipApplications, setInternshipApplications] = useState([]);
  const [allApplications, setAllApplications] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchUserData();
  }, [user]);

  const fetchUserData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };
      const userId = user?.id || user?._id;

      let jobs = [];
      let internships = [];

      // 1. Fetch user profile
      try {
        const profileRes = await axios.get(`http://localhost:5000/api/users/${userId}`, { headers });
        if (profileRes.data.success) {
          setProfile(profileRes.data.user);
        }
      } catch (e) { console.log('Profile fetch skipped'); }

      // 2. Fetch job applications
      try {
        const appsRes = await axios.get('http://localhost:5000/api/applications/my-applications', { headers });
        if (appsRes.data.success) {
          jobs = appsRes.data.applications || [];
          setJobApplications(jobs);
        }
      } catch (e) { 
        console.log('Job applications fetch skipped'); 
        setJobApplications([]);
      }

      // 3. Fetch internship applications
      try {
        const internshipAppsRes = await axios.get('http://localhost:5000/api/internships/my-applications', { headers });
        if (internshipAppsRes.data.success) {
          internships = internshipAppsRes.data.applications || [];
          setInternshipApplications(internships);
        }
      } catch (e) { 
        console.log('Internship applications fetch skipped');
        setInternshipApplications([]);
      }

      // 4. Combine all applications
      const combined = [
        ...jobs.map(app => ({ ...app, type: 'job' })),
        ...internships.map(app => ({ ...app, type: 'internship' }))
      ];
      combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setAllApplications(combined);

      // 5. Fetch saved jobs
      try {
        const savedRes = await axios.get('http://localhost:5000/api/saved-jobs', { headers });
        if (savedRes.data.success) {
          setSavedJobs(savedRes.data.savedJobs || []);
        }
      } catch (e) { console.log('Saved jobs fetch skipped'); }

      // 6. Fetch notifications
      try {
        const notifRes = await axios.get('http://localhost:5000/api/notifications', { headers });
        if (notifRes.data.success) {
          setNotifications(notifRes.data.notifications || []);
        }
      } catch (e) { console.log('Notifications fetch skipped'); }

      // 7. ✅ FETCH STATS - SAXAN
      await fetchStats(headers, combined, jobs, internships);

    } catch (error) {
      console.error('Error fetching user data:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ STATS FUNCTION - SAXAN
  const fetchStats = async (headers, allApps, jobs, internships) => {
    try {
      const role = user?.role?.toLowerCase();
      console.log('📊 User role:', role);
      console.log('📊 All applications:', allApps.length);
      
      let statsData = {};

      // ✅ ADMIN STATS
      if (role === 'admin') {
        try {
          const res = await axios.get('http://localhost:5000/api/admin/stats', { headers });
          if (res.data.success) {
            statsData = {
              totalUsers: res.data.stats?.totalUsers || 0,
              totalJobs: res.data.stats?.totalJobs || 0,
              totalCompanies: res.data.stats?.totalCompanies || 0,
              totalApplications: res.data.stats?.totalApplications || 0,
              activeJobs: res.data.stats?.activeJobs || 0,
              totalViews: res.data.stats?.totalViews || 0
            };
          }
        } catch (e) { 
          console.log('Admin stats error:', e);
          // Fallback: calculate from data
          statsData = calculateStatsFromData(allApps);
        }
      } 
      // ✅ EMPLOYER STATS
      else if (role === 'employer') {
        try {
          const res = await axios.get('http://localhost:5000/api/employer/stats', { headers });
          if (res.data.success) {
            statsData = {
              totalJobs: res.data.stats?.totalJobs || 0,
              activeJobs: res.data.stats?.activeJobs || 0,
              totalApplications: res.data.stats?.totalApplications || 0,
              totalViews: res.data.stats?.totalViews || 0
            };
          }
        } catch (e) { 
          console.log('Employer stats error:', e);
          statsData = calculateStatsFromData(allApps);
        }
      } 
      // ✅ JOB SEEKER / USER STATS
      else {
        statsData = calculateStatsFromData(allApps);
      }

      console.log('📊 Final stats:', statsData);
      setStats(statsData);

    } catch (error) {
      console.error('Error fetching stats:', error);
      // ✅ Fallback: calculate from available data
      const fallbackStats = calculateStatsFromData(allApplications);
      setStats(fallbackStats);
    }
  };

  // ✅ CALCULATE STATS FROM APPLICATION DATA
  const calculateStatsFromData = (applications) => {
    const totalApps = applications.length;
    const pending = applications.filter(a => a.status === 'pending').length;
    const reviewed = applications.filter(a => a.status === 'reviewed').length;
    const shortlisted = applications.filter(a => a.status === 'shortlisted').length;
    const interview = applications.filter(a => a.status === 'interview').length;
    const accepted = applications.filter(a => a.status === 'accepted').length;
    const rejected = applications.filter(a => a.status === 'rejected').length;
    
    // Count job vs internship
    const jobApps = applications.filter(a => a.type === 'job');
    const internshipApps = applications.filter(a => a.type === 'internship');
    
    return {
      totalApplications: totalApps,
      pending: pending,
      reviewed: reviewed,
      shortlisted: shortlisted,
      interview: interview,
      accepted: accepted,
      rejected: rejected,
      savedJobs: savedJobs.length || 0,
      totalJobs: jobApps.length,
      activeJobs: jobApps.filter(a => a.status === 'accepted').length,
      totalViews: 0,
      totalUsers: 0,
      totalCompanies: 0
    };
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.success('Logged out successfully');
  };

  const handleViewApplication = (appId, type) => {
    if (type === 'internship') {
      navigate(`/dashboard/internships/${appId}`);
    } else {
      navigate(`/applications/${appId}`);
    }
  };

  const handleViewJob = (jobId) => {
    navigate(`/jobs/${jobId}`);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return formatDate(date);
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      shortlisted: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      interview: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
      accepted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-700'}`}>
        {status || 'Pending'}
      </span>
    );
  };

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, path: '/universal/dashboard' },
    { id: 'applications', label: 'My Applications', icon: FileText, path: '/dashboard/applications' },
    { id: 'saved', label: 'Saved Jobs', icon: Heart, path: '/dashboard/saved' },
    { id: 'profile', label: 'Profile', icon: User, path: '/dashboard/profile' },
    { id: 'settings', label: 'Settings', icon: Settings, path: '/dashboard/settings' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  // ✅ Determine which stats to show based on role
  const role = user?.role?.toLowerCase();
  const isAdmin = role === 'admin';
  const isEmployer = role === 'employer';
  const isJobSeeker = role === 'jobseeker' || role === 'user' || role === 'job_seeker';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-900 rounded-lg shadow-lg"
      >
        {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      <div className="flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        {/* Sidebar */}
        <aside className={`fixed lg:sticky top-16 z-40 w-64 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          <div className="p-6">
            {/* User Profile */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-200 dark:border-gray-800">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-xl">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{user?.name || 'User'}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{user?.email || ''}</p>
                <span className="inline-block px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full capitalize">
                  {user?.role || 'user'}
                </span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {item.label}
                    {item.id === 'applications' && allApplications.filter(a => a.status === 'pending').length > 0 && (
                      <span className="ml-auto bg-yellow-500 text-white text-xs rounded-full px-2 py-0.5">
                        {allApplications.filter(a => a.status === 'pending').length}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Sign Out */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all mt-6 border-t border-gray-200 dark:border-gray-800 pt-6"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-6 p-4 lg:p-6 space-y-6 overflow-y-auto">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Welcome back, {user?.name || 'User'}! 👋
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {isAdmin ? 'Manage the entire platform' :
                 isEmployer ? 'Manage your jobs and candidates' :
                 'Find your dream job'}
              </p>
            </div>
          </div>

          {/* ✅ STATS CARDS - SAXAN */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {isAdmin && (
              <>
                <StatCard label="Total Users" value={stats.totalUsers || 0} icon={Users} color="from-blue-500 to-cyan-500" />
                <StatCard label="Total Jobs" value={stats.totalJobs || 0} icon={Briefcase} color="from-green-500 to-emerald-500" />
                <StatCard label="Companies" value={stats.totalCompanies || 0} icon={Building} color="from-purple-500 to-indigo-500" />
                <StatCard label="Applications" value={stats.totalApplications || 0} icon={FileText} color="from-orange-500 to-red-500" />
              </>
            )}
            {isEmployer && (
              <>
                <StatCard label="Total Jobs" value={stats.totalJobs || 0} icon={Briefcase} color="from-blue-500 to-cyan-500" />
                <StatCard label="Active Jobs" value={stats.activeJobs || 0} icon={CheckCircle} color="from-emerald-500 to-green-500" />
                <StatCard label="Applications" value={stats.totalApplications || 0} icon={FileText} color="from-purple-500 to-indigo-500" />
                <StatCard label="Views" value={stats.totalViews || 0} icon={Eye} color="from-orange-500 to-red-500" />
              </>
            )}
            {isJobSeeker && (
              <>
                <StatCard label="Applications" value={stats.totalApplications || 0} icon={FileText} color="from-blue-500 to-cyan-500" />
                <StatCard label="Pending" value={stats.pending || 0} icon={Clock} color="from-yellow-500 to-orange-500" />
                <StatCard label="Shortlisted" value={stats.shortlisted || 0} icon={Star} color="from-purple-500 to-indigo-500" />
                <StatCard label="Accepted" value={stats.accepted || 0} icon={CheckCircle} color="from-emerald-500 to-green-500" />
              </>
            )}
          </div>

          {/* My Applications - Shows BOTH Jobs & Internships */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-500" />
                My Applications
                <span className="text-xs text-gray-400 ml-2">
                  ({allApplications.length} total)
                </span>
              </h2>
              <Link to="/dashboard/applications" className="text-sm text-blue-600 hover:underline">
                View All
              </Link>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {allApplications.length === 0 ? (
                <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No applications yet</p>
                  <div className="flex flex-col sm:flex-row gap-2 justify-center mt-3">
                    <Link to="/jobs" className="text-blue-600 hover:underline text-sm inline-flex items-center gap-1">
                      Browse Jobs <ArrowRight className="h-3 w-3" />
                    </Link>
                    <span className="text-gray-300 dark:text-gray-600">or</span>
                    <Link to="/internships" className="text-blue-600 hover:underline text-sm inline-flex items-center gap-1">
                      Browse Internships <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ) : (
                allApplications.slice(0, 5).map((app) => (
                  <div key={app._id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {app.type === 'internship' 
                              ? app.internship?.title || 'Internship'
                              : app.job?.title || 'Job Title'}
                          </h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                            app.type === 'internship' 
                              ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                              : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                          }`}>
                            {app.type === 'internship' ? '🎓 Internship' : '💼 Job'}
                          </span>
                          {getStatusBadge(app.status)}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {app.type === 'internship'
                            ? app.internship?.company || 'Company'
                            : app.job?.company || 'Company'}
                          {' • '}
                          {app.type === 'internship'
                            ? app.internship?.location || 'Location'
                            : app.job?.location || 'Location'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Applied {formatTimeAgo(app.createdAt)}
                        </p>
                        {app.statusNote && (
                          <p className="text-xs text-gray-500 mt-1 bg-gray-50 dark:bg-gray-800 p-2 rounded-lg border border-gray-200 dark:border-gray-700">
                            <span className="font-medium text-emerald-600 dark:text-emerald-400">📝 Response:</span> {app.statusNote}
                          </p>
                        )}
                        {app.interviewDate && (
                          <p className="text-xs text-blue-600 dark:text-blue-400 mt-1 flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            Interview scheduled: {formatDate(app.interviewDate)}
                            {app.interviewType && ` (${app.interviewType})`}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => handleViewApplication(app._id, app.type)}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
              {allApplications.length > 5 && (
                <div className="px-6 py-3 text-center border-t border-gray-100 dark:border-gray-800">
                  <Link to="/dashboard/applications" className="text-blue-600 hover:underline text-sm flex items-center justify-center gap-1">
                    View all {allApplications.length} applications <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Saved Jobs */}
          {savedJobs.length > 0 && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Saved Jobs
                </h2>
                <Link to="/dashboard/saved" className="text-sm text-blue-600 hover:underline">
                  View All
                </Link>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {savedJobs.slice(0, 5).map((saved) => (
                  <div key={saved._id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 dark:text-white">
                          {saved.job?.title || 'Job Title'}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {saved.job?.company || 'Company'} • {saved.job?.location || 'Location'}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          Saved {formatTimeAgo(saved.createdAt)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleViewJob(saved.job?._id)}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Notifications */}
          {notifications.length > 0 && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Bell className="h-5 w-5 text-yellow-500" />
                  Recent Notifications
                </h2>
                <Link to="/dashboard/notifications" className="text-sm text-blue-600 hover:underline">
                  View All
                </Link>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {notifications.slice(0, 5).map((notif) => (
                  <div key={notif._id} className={`px-6 py-3 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${!notif.isRead ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''}`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs ${
                        notif.type === 'job' ? 'bg-blue-500' :
                        notif.type === 'application' ? 'bg-purple-500' :
                        notif.type === 'internship' ? 'bg-fuchsia-500' :
                        notif.type === 'message' ? 'bg-emerald-500' :
                        'bg-gray-500'
                      }`}>
                        {notif.type === 'job' ? 'J' :
                         notif.type === 'application' ? 'A' :
                         notif.type === 'internship' ? 'I' :
                         notif.type === 'message' ? 'M' :
                         'S'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${!notif.isRead ? 'font-semibold' : ''} text-gray-900 dark:text-white`}>
                          {notif.title || 'Notification'}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {notif.message || ''}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                          {formatTimeAgo(notif.createdAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

// ============================================
// STAT CARD COMPONENT
// ============================================
const StatCard = ({ label, value, icon: Icon, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all hover:-translate-y-1"
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
      </div>
      <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${color} p-2 text-white shadow-lg`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </motion.div>
);

export default Dashboard;