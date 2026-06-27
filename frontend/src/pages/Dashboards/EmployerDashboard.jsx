// src/pages/Dashboards/EmployerDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import SideNav from '../../components/SideNav';
import {
  Briefcase, Users, FileText, Heart, Settings,
  LogOut, Menu, X, PlusCircle, Search,
  Eye, Edit, Trash2, ArrowRight,
  Loader2, AlertCircle, CheckCircle, Star,
  TrendingUp, Clock, Calendar, DollarSign,
  MapPin, Filter, Download, RefreshCw,
  BarChart3, PieChart, Activity,
  Mail, Phone, Building, Award,
  ClipboardList, UserPlus, FileCheck,
  MessageCircle, Bell, HelpCircle,
  LayoutDashboard, TrendingDown, UsersRound,
  Sparkles, Zap, Rocket, Crown, Medal,
  Trophy, Gift, Coffee, Globe, Link as LinkIcon,
  Copy, Share2, Send, Reply, Archive,
  Inbox, Clock as ClockIcon, MailCheck,
  MailOpen, ReplyAll, Filter as FilterIcon,
  SlidersHorizontal, AlertTriangle, FileSpreadsheet,
  DollarSign as DollarSignIcon,
  TrendingUp as TrendingUpIcon,
  Users as UsersIcon,
  Building as BuildingIcon,
  Briefcase as BriefcaseIcon,
  Star as StarIcon,
  MessageCircle as MessageCircleIcon,
  FileText as FileTextIcon,
  HelpCircle as HelpCircleIcon,
  BookOpen as BookOpenIcon,
  UserPlus as UserPlusIcon,
  Award as AwardIcon,
  FileCheck as FileCheckIcon
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

// ============================================
// EMPLOYER DASHBOARD
// ============================================
const EmployerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    shortlisted: 0,
    interviews: 0,
    totalViews: 0,
    companyRating: 0
  });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [formData, setFormData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [recentActivities, setRecentActivities] = useState([]);

  // ============================================
  // FETCH EMPLOYER DATA
  // ============================================
  useEffect(() => {
    if (user?.role !== 'employer' && user?.role !== 'admin') {
      toast.error('Access denied. Employer only.');
      navigate('/dashboard');
      return;
    }
    fetchEmployerData();
  }, [activeTab, searchTerm, filterStatus]);

  const fetchEmployerData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };

      // Fetch stats
      const statsRes = await axios.get('http://localhost:5000/api/employer/stats', { headers });
      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }

      // Fetch jobs
      const jobsRes = await axios.get('http://localhost:5000/api/employer/jobs', { headers });
      if (jobsRes.data.success) {
        setJobs(jobsRes.data.jobs || []);
      }

      // Fetch applications
      const appsRes = await axios.get('http://localhost:5000/api/employer/applications', { headers });
      if (appsRes.data.success) {
        setApplications(appsRes.data.applications || []);
      }

      // Fetch recent activities (from activity logs)
      try {
        const activityRes = await axios.get(
          'http://localhost:5000/api/admin/activity-logs?limit=5&userRole=employer',
          { headers }
        );
        if (activityRes.data.success) {
          setRecentActivities(activityRes.data.logs || []);
        }
      } catch (activityError) {
        console.log('Activity logs not available');
      }

    } catch (error) {
      console.error('Error fetching employer data:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
      toast.error('Failed to load employer data');
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // JOB CRUD OPERATIONS
  // ============================================
  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:5000/api/employer/jobs',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        toast.success('🎉 Job posted successfully!');
        closeModal();
        fetchEmployerData();
      }
    } catch (error) {
      console.error('Error creating job:', error);
      toast.error(error.response?.data?.message || 'Failed to create job');
    }
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `http://localhost:5000/api/employer/jobs/${selectedJob._id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        toast.success('✅ Job updated successfully!');
        closeModal();
        fetchEmployerData();
      }
    } catch (error) {
      console.error('Error updating job:', error);
      toast.error(error.response?.data?.message || 'Failed to update job');
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!confirm('Are you sure you want to delete this job?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/employer/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('🗑️ Job deleted successfully!');
      fetchEmployerData();
    } catch (error) {
      console.error('Error deleting job:', error);
      toast.error('Failed to delete job');
    }
  };

  // ============================================
  // APPLICATION MANAGEMENT
  // ============================================
  const handleStatusUpdate = async (applicationId, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/employer/applications/${applicationId}/status`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`✅ Application ${status}!`);
      fetchEmployerData();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  // ============================================
  // MODAL HANDLERS
  // ============================================
  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedJob(item);
    setFormData(item || {
      title: '',
      company: user?.company || '',
      location: '',
      type: 'Full-time',
      description: '',
      requirements: '',
      salaryMin: '',
      salaryMax: '',
      status: 'active'
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedJob(null);
    setFormData({});
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    shortlisted: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
    interview: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    accepted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  const statusOptions = [
    { value: 'pending', label: 'Pending', icon: Clock },
    { value: 'reviewed', label: 'Reviewed', icon: Eye },
    { value: 'shortlisted', label: 'Shortlisted', icon: Star },
    { value: 'interview', label: 'Interview', icon: Calendar },
    { value: 'accepted', label: 'Accepted', icon: CheckCircle },
    { value: 'rejected', label: 'Rejected', icon: X }
  ];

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

  // ============================================
  // STATS CARDS
  // ============================================
  const statCards = [
    { label: 'Total Jobs', value: stats.totalJobs, icon: Briefcase, color: 'from-blue-500 to-cyan-500' },
    { label: 'Active Jobs', value: stats.activeJobs, icon: CheckCircle, color: 'from-emerald-500 to-green-500' },
    { label: 'Applications', value: stats.totalApplications, icon: ClipboardList, color: 'from-purple-500 to-indigo-500' },
    { label: 'Pending', value: stats.pendingApplications, icon: Clock, color: 'from-yellow-500 to-orange-500' },
    { label: 'Shortlisted', value: stats.shortlisted, icon: Star, color: 'from-blue-500 to-cyan-500' },
    { label: 'Interviews', value: stats.interviews, icon: Calendar, color: 'from-emerald-500 to-green-500' },
    { label: 'Total Views', value: stats.totalViews, icon: Eye, color: 'from-purple-500 to-pink-500' },
    { label: 'Company Rating', value: stats.companyRating?.toFixed(1) || '0', icon: Star, color: 'from-yellow-500 to-orange-500' },
  ];

  // ============================================
  // LOADING STATE
  // ============================================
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

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 -mt-20">
      <div className="flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <SideNav
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        <main className="flex-1 lg:ml-4 p-4 lg:p-6 space-y-6 overflow-y-auto">
          
          {/* ============================================ */}
          {/* HEADER */}
          {/* ============================================ */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Employer Dashboard
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage your jobs and candidates
              </p>
            </div>
            <button
              onClick={() => openModal('add')}
              className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 flex items-center gap-2 text-sm"
            >
              <PlusCircle className="h-4 w-4" />
              Post a Job
            </button>
          </div>

          {/* ============================================ */}
          {/* STATS CARDS */}
          {/* ============================================ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all hover:-translate-y-1 group"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                    </div>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${stat.color} p-2 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* ============================================ */}
          {/* TABS */}
          {/* ============================================ */}
          <div className="flex flex-wrap gap-2 pb-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === 'overview'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:scale-105'
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === 'jobs'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:scale-105'
              }`}
            >
              <Briefcase className="h-4 w-4" />
              My Jobs <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{jobs.length}</span>
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTab === 'applications'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 scale-105'
                  : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:scale-105'
              }`}
            >
              <ClipboardList className="h-4 w-4" />
              Applications <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">{applications.length}</span>
            </button>
          </div>

          {/* ============================================ */}
          {/* OVERVIEW TAB - Recent Activities */}
          {/* ============================================ */}
          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Recent Activities */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-500" />
                    Recent Activity
                  </h2>
                  <span className="text-xs text-gray-400">Last 5</span>
                </div>
                <div className="divide-y divide-gray-100 dark:divide-gray-800">
                  {recentActivities.length === 0 ? (
                    <div className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      <Activity className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No recent activity</p>
                    </div>
                  ) : (
                    recentActivities.map((activity, index) => (
                      <div key={index} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold ${
                            activity.action === 'login' ? 'bg-blue-500' :
                            activity.action === 'register' ? 'bg-emerald-500' :
                            activity.action === 'job_created' ? 'bg-purple-500' :
                            activity.action === 'application_submitted' ? 'bg-yellow-500' :
                            'bg-gray-500'
                          }`}>
                            {activity.action === 'login' ? 'L' :
                             activity.action === 'register' ? 'R' :
                             activity.action === 'job_created' ? 'J' :
                             activity.action === 'application_submitted' ? 'A' :
                             '?'}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              {activity.action?.replace(/_/g, ' ').toUpperCase() || 'Activity'}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {activity.userName || 'Unknown'} • {formatTimeAgo(activity.createdAt)}
                            </p>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          activity.status === 'success' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {activity.status || 'success'}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Quick Stats */}
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800">
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                    Quick Stats
                  </h2>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Job Posting Rate</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {stats.totalJobs > 0 ? Math.round((stats.activeJobs / stats.totalJobs) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Application Rate</span>
                    <span className="text-lg font-bold text-gray-900 dark:text-white">
                      {stats.totalJobs > 0 ? Math.round((stats.totalApplications / stats.totalJobs) * 10) / 10 : 0}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Acceptance Rate</span>
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                      {stats.totalApplications > 0 ? Math.round((stats.accepted / stats.totalApplications) * 100) : 0}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Company Rating</span>
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {stats.companyRating?.toFixed(1) || '0'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================ */}
          {/* JOBS TAB */}
          {/* ============================================ */}
          {activeTab === 'jobs' && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-500" />
                  Your Jobs
                </h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="flex-1 sm:flex-none relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search jobs..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full sm:w-48 pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {jobs.length === 0 ? (
                  <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                    <Briefcase className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="font-medium text-gray-600 dark:text-gray-400">No jobs posted yet</p>
                    <p className="text-sm text-gray-400 mt-1">Post your first job to start receiving applications</p>
                    <button
                      onClick={() => openModal('add')}
                      className="mt-4 px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      <PlusCircle className="h-4 w-4 inline mr-2" />
                      Post Your First Job
                    </button>
                  </div>
                ) : (
                  jobs.map((job) => (
                    <div key={job._id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job.location || 'Remote'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {job.type || 'Full-time'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              Posted {formatDate(job.createdAt)}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-2">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                              job.status === 'active' 
                                ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                                : 'bg-gray-100 text-gray-700 dark:bg-gray-800'
                            }`}>
                              {job.status || 'Active'}
                            </span>
                            <span className="text-xs text-gray-400">
                              {job.applicationsCount || 0} applications
                            </span>
                            {job.isFeatured && (
                              <span className="text-xs text-yellow-600 dark:text-yellow-400 flex items-center gap-1">
                                <Star className="h-3 w-3 fill-yellow-500" />
                                Featured
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1 ml-4">
                          <Link to={`/jobs/${job._id}`} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600" title="View">
                            <Eye className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => openModal('edit', job)}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-yellow-600" title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteJob(job._id)}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-red-600" title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ============================================ */}
          {/* APPLICATIONS TAB */}
          {/* ============================================ */}
          {activeTab === 'applications' && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <ClipboardList className="h-5 w-5 text-blue-500" />
                  Applications
                </h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="w-full sm:w-auto px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">⏳ Pending</option>
                    <option value="reviewed">👀 Reviewed</option>
                    <option value="shortlisted">⭐ Shortlisted</option>
                    <option value="interview">📅 Interview</option>
                    <option value="accepted">✅ Accepted</option>
                    <option value="rejected">❌ Rejected</option>
                  </select>
                </div>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {applications.length === 0 ? (
                  <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                    <ClipboardList className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="font-medium text-gray-600 dark:text-gray-400">No applications yet</p>
                    <p className="text-sm text-gray-400 mt-1">Applications will appear here when candidates apply</p>
                  </div>
                ) : (
                  applications.map((app) => (
                    <div key={app._id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {app.applicant?.name || 'Unknown'}
                            </h3>
                            <span className="text-xs text-gray-400">•</span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                              {app.applicant?.email || ''}
                            </span>
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {app.job?.title || 'Job'} • {app.job?.company || ''}
                          </p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-gray-400">
                              Applied {formatTimeAgo(app.createdAt)}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[app.status] || 'bg-gray-100 text-gray-700'}`}>
                              {app.status || 'Pending'}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 ml-4">
                          <select
                            value={app.status || 'pending'}
                            onChange={(e) => handleStatusUpdate(app._id, e.target.value)}
                            className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                          >
                            {statusOptions.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          <Link to={`/applications/${app._id}`} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600">
                            <Eye className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ============================================ */}
      {/* MODAL - Add/Edit Job */}
      {/* ============================================ */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                  <X className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    {modalType === 'add' ? (
                      <PlusCircle className="h-6 w-6 text-white" />
                    ) : (
                      <Edit className="h-6 w-6 text-white" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">
                      {modalType === 'add' ? 'Post a New Job' : 'Edit Job'}
                    </h2>
                    <p className="text-white/80 text-sm">
                      {modalType === 'add' ? 'Create a new job listing' : 'Update your job details'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                <form onSubmit={modalType === 'add' ? handleCreateJob : handleUpdateJob} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Job Title *
                    </label>
                    <input
                      type="text"
                      value={formData.title || ''}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      placeholder="e.g. Senior Software Engineer"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Company *
                    </label>
                    <input
                      type="text"
                      value={formData.company || user?.company || ''}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      placeholder="Your company name"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Location
                      </label>
                      <input
                        type="text"
                        value={formData.location || ''}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="e.g. Mogadishu, Somalia"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Job Type
                      </label>
                      <select
                        value={formData.type || 'Full-time'}
                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Remote">Remote</option>
                        <option value="Contract">Contract</option>
                        <option value="Internship">Internship</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Description *
                    </label>
                    <textarea
                      value={formData.description || ''}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows="4"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                      placeholder="Describe the job role, responsibilities, and requirements..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Requirements (one per line)
                    </label>
                    <textarea
                      value={formData.requirements || ''}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      rows="3"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                      placeholder="Bachelor's degree in Computer Science\n3+ years of experience\nStrong JavaScript skills"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Min Salary (USD)
                      </label>
                      <input
                        type="number"
                        value={formData.salaryMin || ''}
                        onChange={(e) => setFormData({ ...formData, salaryMin: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="50000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Max Salary (USD)
                      </label>
                      <input
                        type="number"
                        value={formData.salaryMax || ''}
                        onChange={(e) => setFormData({ ...formData, salaryMax: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="80000"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Status
                    </label>
                    <select
                      value={formData.status || 'active'}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                    >
                      <option value="active">✅ Active</option>
                      <option value="closed">📁 Closed</option>
                      <option value="draft">📝 Draft</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-xl text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                    >
                      {modalType === 'add' ? 'Post Job' : 'Update Job'}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EmployerDashboard;