// src/pages/Admin/AdminInternshipApps.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Search,
  Eye,
  RefreshCw,
  X,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  Check,
  Clock,
  Award,
  FileText,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Building,
  Star,
  Filter,
  Download,
  ChevronDown,
  CheckCircle,
  XCircle,
  Clock as ClockIcon,
  Send,
  MessageSquare,
  ExternalLink,
  Info,
  AlertTriangle,
  Trash2
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminInternshipApps = () => {
  const { user, logout, token } = useAuth();
  const API_URL = 'http://localhost:5000/api';

  // ============================================
  // STATE
  // ============================================
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalApplications, setTotalApplications] = useState(0);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusNote, setStatusNote] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    reviewed: 0,
    shortlisted: 0,
    interview: 0,
    accepted: 0,
    rejected: 0,
    withdrawn: 0
  });

  // ============================================
  // AUTH HEADERS
  // ============================================
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    };
  };

  // ============================================
  // EFFECTS
  // ============================================
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken && !token) {
      toast.error('Please login first');
      logout();
      window.location.href = '/login';
      return;
    }
    fetchApplications();
    fetchStats();
  }, [currentPage, filterStatus, searchTerm]);

  // ============================================
  // FETCH APPLICATIONS
  // ============================================
  const fetchApplications = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', currentPage);
      params.append('limit', 10);
      if (searchTerm) params.append('search', searchTerm);
      if (filterStatus !== 'all') params.append('status', filterStatus);

      const response = await axios.get(
        `${API_URL}/admin/internship-applications?${params.toString()}`,
        getAuthHeaders()
      );

      if (response.data.success) {
        const data = response.data.applications || [];
        setApplications(data);
        setTotalPages(response.data.pagination?.pages || 1);
        setTotalApplications(response.data.pagination?.total || data.length);
      } else {
        setApplications([]);
        setTotalPages(1);
        setTotalApplications(0);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        const msg = error.response?.data?.message || 'Failed to fetch applications';
        setError(msg);
        toast.error(msg);
      }
      setApplications([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/internship-applications/stats`, getAuthHeaders());
      if (response.data.success) {
        const data = response.data.stats;
        setStats({
          total: data.total || 0,
          pending: data.pending || 0,
          reviewed: data.reviewed || 0,
          shortlisted: data.shortlisted || 0,
          interview: data.interview || 0,
          accepted: data.accepted || 0,
          rejected: data.rejected || 0,
          withdrawn: data.withdrawn || 0
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

 // ============================================
// UPDATE APPLICATION STATUS - SAXAN
// ============================================
const handleUpdateStatus = async (appId, status, note = '') => {
  setIsSubmitting(true);
  try {
    const response = await axios.put(
      `${API_URL}/admin/internship-applications/${appId}/status`,
      { 
        status, 
        note: note || `Application ${status}`  // ✅ Use 'note' field
      },
      getAuthHeaders()
    );

    if (response.data.success) {
      toast.success(`Application ${status} successfully! ✅`);
      setShowStatusModal(false);
      setStatusNote('');
      setSelectedStatus('');
      await fetchApplications();
      await fetchStats();
    } else {
      toast.error(response.data.message || 'Failed to update status');
    }
  } catch (error) {
    console.error('Error updating status:', error);
    toast.error(error.response?.data?.message || 'Failed to update status');
  } finally {
    setIsSubmitting(false);
  }
};

  // ============================================
  // DELETE APPLICATION
  // ============================================
  const handleDeleteApplication = async (appId) => {
    if (!window.confirm('Are you sure you want to delete this application permanently?')) return;

    try {
      const response = await axios.delete(
        `${API_URL}/admin/internship-applications/${appId}`,
        getAuthHeaders()
      );

      if (response.data.success) {
        toast.success('Application deleted successfully! 🗑️');
        await fetchApplications();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to delete application');
      }
    } catch (error) {
      console.error('Error deleting application:', error);
      toast.error(error.response?.data?.message || 'Failed to delete application');
    }
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
  const openViewModal = (app) => {
    setSelectedApp(app);
    setShowModal(true);
  };

  const openStatusModal = (app) => {
    setSelectedApp(app);
    setSelectedStatus(app.status || 'pending');
    setStatusNote('');
    setShowStatusModal(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'N/A';
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'N/A';
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      shortlisted: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
      interview: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      accepted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      withdrawn: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
    };
    const icons = {
      pending: ClockIcon,
      reviewed: Eye,
      shortlisted: Star,
      interview: MessageSquare,
      accepted: CheckCircle,
      rejected: XCircle,
      withdrawn: X
    };
    const Icon = icons[status] || ClockIcon;
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${colors[status] || colors.pending}`}>
        <Icon className="h-3 w-3" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'text-yellow-500 border-yellow-500',
      reviewed: 'text-blue-500 border-blue-500',
      shortlisted: 'text-indigo-500 border-indigo-500',
      interview: 'text-purple-500 border-purple-500',
      accepted: 'text-emerald-500 border-emerald-500',
      rejected: 'text-red-500 border-red-500',
      withdrawn: 'text-gray-500 border-gray-500'
    };
    return colors[status] || colors.pending;
  };

  const getAllowedStatuses = (currentStatus) => {
    const statusFlow = {
      pending: ['reviewed', 'rejected'],
      reviewed: ['shortlisted', 'accepted', 'rejected'],
      shortlisted: ['interview', 'accepted', 'rejected'],
      interview: ['accepted', 'rejected'],
      accepted: [],
      rejected: [],
      withdrawn: []
    };
    return statusFlow[currentStatus] || ['reviewed', 'rejected'];
  };

  // ============================================
  // STATS DISPLAY
  // ============================================
  const statsDisplay = [
    { number: stats.total, label: 'Total', icon: FileText, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.pending, label: 'Pending', icon: Clock, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
    { number: stats.reviewed, label: 'Reviewed', icon: Eye, color: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.shortlisted, label: 'Shortlisted', icon: Star, color: 'from-indigo-500 to-purple-500', bg: 'bg-indigo-50 dark:bg-indigo-950/20' },
    { number: stats.interview, label: 'Interview', icon: MessageSquare, color: 'from-purple-500 to-pink-500', bg: 'bg-purple-50 dark:bg-purple-950/20' },
    { number: stats.accepted, label: 'Accepted', icon: CheckCircle, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { number: stats.rejected, label: 'Rejected', icon: XCircle, color: 'from-red-500 to-rose-500', bg: 'bg-red-50 dark:bg-red-950/20' },
  ];

  // ============================================
  // LOADING STATE
  // ============================================
  if (loading && applications.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Applications...</p>
        </div>
      </div>
    );
  }

  // ============================================
  // ERROR STATE
  // ============================================
  if (error && applications.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Connection Error</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <button
            onClick={fetchApplications}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      <SideNav />

      <div className="flex-1">
        
        {/* TOP BAR */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-xl shadow-lg shadow-purple-500/25">
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Internship Applications</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all internship applications</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs rounded-full">
                  <FileText className="h-3 w-3" />
                  {totalApplications} Applications
                </span>
                {stats.pending > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-xs rounded-full animate-pulse">
                    {stats.pending} Pending
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={fetchApplications} 
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 hover:text-purple-600"
                  title="Refresh"
                >
                  <RefreshCw className="h-5 w-5" />
                </button>
                
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mx-2"></div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name || 'Admin'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email || 'admin@hirehub.com'}</p>
                  </div>
                  <button 
                    onClick={() => {
                      logout();
                      window.location.href = '/login';
                    }}
                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-gray-400 hover:text-red-600"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* STATS ROW */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
            {statsDisplay.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
                className={`${stat.bg} rounded-2xl p-3 border border-gray-200/50 dark:border-gray-700/50 group hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${stat.color} p-1.5 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {stat.number || 0}
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-0.5 truncate">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FILTERS & SEARCH */}
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, email, internship..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      fetchApplications();
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all dark:text-white"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="reviewed">Reviewed</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="interview">Interview</option>
                <option value="accepted">Accepted</option>
                <option value="rejected">Rejected</option>
                <option value="withdrawn">Withdrawn</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('all');
                  setCurrentPage(1);
                  fetchApplications();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* APPLICATIONS TABLE */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Applicant</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Internship</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Applied</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {applications.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <FileText className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No applications found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Applications will appear here</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    applications.map((app, index) => (
                      <motion.tr
                        key={app._id || index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.03 }}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {app.fullName || app.name || 'N/A'}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {app.email || ''}
                            </p>
                            {app.phone && (
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {app.phone}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {app.internship?.title || app.internship || 'N/A'}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {app.internship?.company || ''}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(app.status)}
                          {app.statusUpdatedAt && app.status !== 'pending' && (
                            <p className="text-xs text-gray-400 mt-1">
                              {formatDate(app.statusUpdatedAt)}
                            </p>
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                          {formatDateTime(app.createdAt || app.appliedAt)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openViewModal(app)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="View Details"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openStatusModal(app)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-purple-600"
                              title="Update Status"
                            >
                              <Clock className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteApplication(app._id)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {applications.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {applications.length} of {totalApplications} applications
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Page {currentPage} of {totalPages}
                  </span>
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ============================================ */}
        {/* VIEW MODAL */}
        {/* ============================================ */}
        <AnimatePresence>
          {showModal && selectedApp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="sticky top-0 z-10 bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="pr-8">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">Application</span>
                      {getStatusBadge(selectedApp.status)}
                    </div>
                    <h2 className="text-2xl font-bold">{selectedApp.fullName || selectedApp.name}</h2>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {selectedApp.email}
                      </div>
                      {selectedApp.phone && (
                        <>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {selectedApp.phone}
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">
                  {/* Internship Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Internship</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedApp.internship?.title || 'N/A'}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {selectedApp.internship?.company || ''}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Applied On</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatDateTime(selectedApp.createdAt || selectedApp.appliedAt)}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Status: {selectedApp.status}
                      </p>
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Gender</p>
                      <p className="font-medium text-gray-900 dark:text-white capitalize">
                        {selectedApp.gender || 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Date of Birth</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatDate(selectedApp.dateOfBirth)}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Nationality</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedApp.nationality || 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Address */}
                  {selectedApp.address && (
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Address</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedApp.address}
                      </p>
                    </div>
                  )}

                  {/* Education */}
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 text-purple-500" />
                      Education
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Institution</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedApp.education?.institution || selectedApp.institution || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Degree</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedApp.education?.degree || selectedApp.degree || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Field of Study</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedApp.education?.fieldOfStudy || selectedApp.fieldOfStudy || 'N/A'}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Graduation Year</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedApp.education?.graduationYear || selectedApp.graduationYear || 'N/A'}
                        </p>
                      </div>
                    </div>
                    {(selectedApp.education?.gpa || selectedApp.gpa) && (
                      <div className="mt-2">
                        <p className="text-xs text-gray-500 dark:text-gray-400">GPA</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedApp.education?.gpa || selectedApp.gpa}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Experience & Skills */}
                  <div className="grid grid-cols-2 gap-4">
                    {(selectedApp.experience) && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Experience</p>
                        <p className="text-sm text-gray-900 dark:text-white mt-1">
                          {selectedApp.experience}
                        </p>
                      </div>
                    )}
                    {selectedApp.skills && selectedApp.skills.length > 0 && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Skills</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {selectedApp.skills.map((skill, i) => (
                            <span key={i} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Why You & Expectations */}
                  <div className="grid grid-cols-2 gap-4">
                    {selectedApp.whyYou && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Why You?</p>
                        <p className="text-sm text-gray-900 dark:text-white mt-1">
                          {selectedApp.whyYou}
                        </p>
                      </div>
                    )}
                    {selectedApp.expectations && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Expectations</p>
                        <p className="text-sm text-gray-900 dark:text-white mt-1">
                          {selectedApp.expectations}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Availability & Start Date */}
                  <div className="grid grid-cols-2 gap-4">
                    {selectedApp.availability && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Availability</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {selectedApp.availability}
                        </p>
                      </div>
                    )}
                    {selectedApp.startDate && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Start Date</p>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {formatDate(selectedApp.startDate)}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Portfolio & LinkedIn */}
                  <div className="grid grid-cols-2 gap-4">
                    {selectedApp.portfolio && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Portfolio</p>
                        <a
                          href={selectedApp.portfolio}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                        >
                          {selectedApp.portfolio}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                    {selectedApp.linkedin && (
                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">LinkedIn</p>
                        <a
                          href={selectedApp.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline text-sm flex items-center gap-1"
                        >
                          {selectedApp.linkedin}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Status Note */}
                  {selectedApp.notes && (
                    <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Admin Note</p>
                      <p className="text-sm text-gray-900 dark:text-white mt-1">
                        {selectedApp.notes}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button
                      onClick={() => {
                        setShowModal(false);
                        openStatusModal(selectedApp);
                      }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Clock className="h-4 w-4" /> Update Status
                    </button>
                    <button onClick={() => setShowModal(false)} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================ */}
        {/* STATUS UPDATE MODAL */}
        {/* ============================================ */}
        <AnimatePresence>
          {showStatusModal && selectedApp && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowStatusModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <button onClick={() => setShowStatusModal(false)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                  <X className="h-5 w-5 text-gray-500" />
                </button>

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="h-8 w-8 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Update Application Status</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    {selectedApp.fullName || selectedApp.name} - {selectedApp.internship?.title || 'Internship'}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Current: {selectedApp.status}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Select New Status
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {getAllowedStatuses(selectedApp.status).map((status) => (
                        <button
                          key={status}
                          onClick={() => setSelectedStatus(status)}
                          className={`px-4 py-2.5 rounded-xl border-2 transition-all flex items-center justify-center gap-2 ${
                            selectedStatus === status
                              ? `${getStatusColor(status)} bg-opacity-10 bg-current border-current`
                              : 'border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-300'
                          }`}
                        >
                          {status === 'pending' && <ClockIcon className="h-4 w-4" />}
                          {status === 'reviewed' && <Eye className="h-4 w-4" />}
                          {status === 'shortlisted' && <Star className="h-4 w-4" />}
                          {status === 'interview' && <MessageSquare className="h-4 w-4" />}
                          {status === 'accepted' && <CheckCircle className="h-4 w-4" />}
                          {status === 'rejected' && <XCircle className="h-4 w-4" />}
                          {status === 'withdrawn' && <X className="h-4 w-4" />}
                          {status.charAt(0).toUpperCase() + status.slice(1)}
                        </button>
                      ))}
                    </div>
                    {getAllowedStatuses(selectedApp.status).length === 0 && (
                      <p className="text-center text-sm text-gray-500 py-4">
                        This application is in a final state and cannot be updated further.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Note (optional)
                    </label>
                    <textarea
                      value={statusNote}
                      onChange={(e) => setStatusNote(e.target.value)}
                      rows="3"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all dark:text-white resize-none"
                      placeholder="Add a note about this status update..."
                    />
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button
                      onClick={() => setShowStatusModal(false)}
                      className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        if (!selectedStatus) {
                          toast.error('Please select a status');
                          return;
                        }
                        handleUpdateStatus(selectedApp._id, selectedStatus, statusNote);
                      }}
                      disabled={isSubmitting || getAllowedStatuses(selectedApp.status).length === 0}
                      className="flex-1 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-xl font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> Updating...</>
                      ) : (
                        <><Check className="h-4 w-4" /> Update Status</>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminInternshipApps;