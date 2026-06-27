// src/pages/Dashboards/MainDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import SideNav from '../../components/SideNav';
import {
  Bell,
  User,
  Building,
  Award,
  Star,
  TrendingUp,
  Clock,
  MapPin,
  DollarSign,
  CheckCircle,
  AlertCircle,
  PlusCircle,
  Search,
  Filter,
  ArrowRight,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Download,
  Upload,
  FileCheck,
  ClipboardList,
  BarChart3,
  PieChart,
  Activity,
  Settings as SettingsIcon,
  HelpCircle as HelpCircleIcon,
  LogOut as LogOutIcon,
  Loader2,
  Sparkles,
  Zap,
  Heart,
  Globe,
  Shield
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

// ============================================
// MainDashboard - For Job Seekers
// ============================================
const MainDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalApplications: 0,
    pendingApplications: 0,
    interviews: 0,
    offers: 0,
    totalSaves: 0,
    totalViews: 0
  });
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    // Redirect if not job seeker
    if (user?.role === 'employer') {
      navigate('/employer-dashboard');
      return;
    }
    if (user?.role === 'admin') {
      navigate('/admin');
      return;
    }
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };

      // Fetch stats - with fallback
      try {
        const statsRes = await axios.get('http://localhost:5000/api/dashboard/stats', { headers });
        if (statsRes.data.success) {
          setStats(statsRes.data.stats);
        }
      } catch (statsError) {
        console.warn('Stats endpoint failed, using fallback data');
        // Use fallback stats from job count
        const jobsRes = await axios.get('http://localhost:5000/api/jobs?limit=1');
        const totalJobs = jobsRes.data.pagination?.total || 0;
        setStats({
          totalApplications: 0,
          pendingApplications: 0,
          interviews: 0,
          offers: 0,
          totalSaves: 0,
          totalViews: 0,
          totalJobs: totalJobs
        });
      }

      // Fetch applications - with fallback
      try {
        const appsRes = await axios.get('http://localhost:5000/api/dashboard/applications', { headers });
        if (appsRes.data.success) {
          setApplications(appsRes.data.applications || []);
        }
      } catch (appsError) {
        console.warn('Applications endpoint failed');
        setApplications([]);
      }

      // Fetch saved jobs - with fallback
      try {
        const savedRes = await axios.get('http://localhost:5000/api/dashboard/saved-jobs', { headers });
        if (savedRes.data.success) {
          setSavedJobs(savedRes.data.savedJobs || []);
        }
      } catch (savedError) {
        console.warn('Saved jobs endpoint failed');
        setSavedJobs([]);
      }

      // Fetch notifications - with fallback
      try {
        const notifRes = await axios.get('http://localhost:5000/api/dashboard/notifications', { headers });
        if (notifRes.data.success) {
          setNotifications(notifRes.data.notifications || []);
          setUnreadCount(notifRes.data.unreadCount || 0);
        }
      } catch (notifError) {
        console.warn('Notifications endpoint failed');
        setNotifications([]);
        setUnreadCount(0);
      }

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const markNotificationRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/dashboard/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(notifications.map(n => 
        n._id === id ? { ...n, isRead: true } : n
      ));
      setUnreadCount(Math.max(0, unreadCount - 1));
    } catch (error) {
      console.error('Error marking notification read:', error);
    }
  };

  const markAllRead = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        'http://localhost:5000/api/dashboard/notifications/read-all',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
      toast.success('All notifications marked as read');
    } catch (error) {
      console.error('Error marking all read:', error);
    }
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    shortlisted: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    interview: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    accepted: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  const statCards = [
    { label: 'Applications', value: stats.totalApplications || 0, icon: ClipboardList, color: 'from-blue-500 to-cyan-500' },
    { label: 'Saved Jobs', value: stats.totalSaves || 0, icon: Heart, color: 'from-pink-500 to-rose-500' },
    { label: 'Interviews', value: stats.interviews || 0, icon: Calendar, color: 'from-green-500 to-emerald-500' },
    { label: 'Job Views', value: stats.totalViews || 0, icon: Eye, color: 'from-purple-500 to-indigo-500' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <SideNav
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <main className="flex-1 lg:ml-4 p-4 lg:p-6 space-y-6 overflow-y-auto">
          {/* Header */}
          <SideNavHeader
            title="Dashboard"
            subtitle={`Welcome back, ${user?.name}! Here's what's happening with your job search.`}
            onMenuClick={() => setSidebarOpen(true)}
          />

          {/* Notifications */}
          <div className="flex justify-end -mt-10">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="relative z-10"
              >
                <div className="absolute right-0 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
                  <div className="p-3 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllRead}
                        className="text-xs text-blue-600 hover:text-blue-700"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                        <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No notifications</p>
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif._id}
                          onClick={() => markNotificationRead(notif._id)}
                          className={`p-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors ${
                            !notif.isRead ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                          }`}
                        >
                          <p className="text-sm text-gray-800 dark:text-gray-200">{notif.message}</p>
                          <p className="text-xs text-gray-400 mt-1">{new Date(notif.createdAt).toLocaleDateString()}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stats Cards */}
          <SideNavStats stats={stats} />

          {/* Recent Applications */}
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Recent Applications
              </h2>
              <Link to="/applications" className="text-sm text-blue-600 hover:text-blue-700">
                View all <ArrowRight className="h-4 w-4 inline" />
              </Link>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {applications.length === 0 ? (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  <ClipboardList className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No applications yet</p>
                  <Link to="/jobs" className="text-blue-600 text-sm hover:underline">
                    Browse Jobs →
                  </Link>
                </div>
              ) : (
                applications.slice(0, 5).map((app) => (
                  <div key={app._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{app.job?.title || 'Job'}</p>
                        <p className="text-sm text-gray-500">{app.job?.company || 'Company'}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-gray-400">{new Date(app.createdAt).toLocaleDateString()}</span>
                          <span className={`px-2 py-0.5 text-xs rounded-full ${statusColors[app.status] || 'bg-gray-100 text-gray-700'}`}>
                            {app.status || 'Pending'}
                          </span>
                        </div>
                      </div>
                      <Link
                        to={`/applications/${app._id}`}
                        className="text-blue-600 hover:text-blue-700 text-sm"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Saved Jobs & Quick Actions */}
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Saved Jobs */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Saved Jobs
                </h2>
                <Link to="/saved-jobs" className="text-sm text-blue-600 hover:text-blue-700">
                  View all <ArrowRight className="h-4 w-4 inline" />
                </Link>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {savedJobs.length === 0 ? (
                  <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                    <Heart className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No saved jobs</p>
                    <Link to="/jobs" className="text-blue-600 text-sm hover:underline">
                      Browse Jobs →
                    </Link>
                  </div>
                ) : (
                  savedJobs.slice(0, 5).map((job) => (
                    <div key={job._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{job.title}</p>
                          <p className="text-sm text-gray-500">{job.company}</p>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
                            <MapPin className="h-3 w-3" />
                            <span>{job.location || 'Remote'}</span>
                            <DollarSign className="h-3 w-3 ml-2" />
                            <span>{job.salary || 'Competitive'}</span>
                          </div>
                        </div>
                        <Link
                          to={`/jobs/${job._id}`}
                          className="text-blue-600 hover:text-blue-700 text-sm"
                        >
                          View
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="p-4 border-b border-gray-100 dark:border-gray-800">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Quick Actions
                </h2>
              </div>
              <div className="p-4 space-y-3">
                <Link
                  to="/jobs"
                  className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Search className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span className="font-medium text-gray-900 dark:text-white">Browse Jobs</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <span className="font-medium text-gray-900 dark:text-white">Update Profile</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-green-600 dark:text-green-400" />
                </Link>
                <Link
                  to="/resume"
                  className="flex items-center justify-between p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileCheck className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    <span className="font-medium text-gray-900 dark:text-white">Upload Resume</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <SettingsIcon className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                    <span className="font-medium text-gray-900 dark:text-white">Account Settings</span>
                  </div>
                  <ArrowRight className="h-4 w-4 text-orange-600 dark:text-orange-400" />
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainDashboard;