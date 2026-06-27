// src/pages/Admin/AdminActivityLogs.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Search,
  Filter,
  X,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  Settings,
  Bell,
  RefreshCw,
  Eye,
  Trash2,
  Clock,
  User,
  Mail,
  Smartphone,
  Monitor,
  Tablet,
  Calendar,
  Download,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Clock as ClockIcon,
  Shield,
  UserCheck,
  UserPlus,
  LogIn,
  LogOut as LogOutIcon,
  Edit,
  FileText,
  Briefcase,
  Building,
  Star,
  MessageCircle,
  Headphones,
  Award,
  BookOpen,
  MailIcon,
  Filter as FilterIcon,
  ChevronDown,
  Globe,
  MapPin,
  Info,
  Copy,
  ExternalLink,
  UserCog,
  Users as UsersIcon,
  Briefcase as BriefcaseIcon,
  GraduationCap,
  Building2,
  Crown,
  UserRound,
  UserRoundCheck,
  UserRoundX,
  UserRoundPlus,
  LayoutDashboard,
  PieChart,
  BarChart3,
  TrendingUp,
  Zap,
  Sparkles,
  Rocket,
  Key,
  HelpCircle
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

// ============================================
// CONSTANTS
// ============================================
const API_URL = 'http://localhost:5000/api';

const ROLE_COLORS = {
  admin: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  employer: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  jobseeker: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  company: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  user: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
};

const ROLE_ICONS = {
  admin: Shield,
  employer: Building2,
  jobseeker: GraduationCap,
  company: Building,
  user: User
};

const ACTION_ICONS = {
  login: LogIn,
  logout: LogOutIcon,
  register: UserPlus,
  password_reset: RefreshCw,
  password_changed: Key,
  profile_update: Edit,
  email_verified: CheckCircle,
  job_created: Briefcase,
  job_updated: Edit,
  job_deleted: Trash2,
  application_submitted: FileText,
  application_status_changed: CheckCircle,
  application_deleted: Trash2,
  company_created: Building,
  company_updated: Edit,
  company_deleted: Trash2,
  company_verified: CheckCircle,
  internship_created: Award,
  internship_updated: Edit,
  internship_deleted: Trash2,
  internship_application_submitted: FileText,
  internship_application_status_changed: CheckCircle,
  blog_created: BookOpen,
  blog_updated: Edit,
  blog_deleted: Trash2,
  review_created: Star,
  review_updated: Edit,
  review_deleted: Trash2,
  support_ticket_created: Headphones,
  support_ticket_updated: Edit,
  support_ticket_deleted: Trash2,
  contact_message_sent: MailIcon,
  contact_message_replied: MailIcon,
  faq_created: HelpCircle,
  faq_updated: Edit,
  faq_deleted: Trash2,
  user_created: UserPlus,
  user_updated: Edit,
  user_deleted: Trash2,
  user_role_changed: Shield,
  admin_action: Shield,
  admin_login: Shield,
  report_generated: BarChart3,
  export_data: Download,
  bulk_action: UsersIcon,
  notification_sent: Bell,
  notification_read: Eye
};

const ACTION_COLORS = {
  login: 'text-blue-500',
  logout: 'text-gray-500',
  register: 'text-emerald-500',
  password_reset: 'text-yellow-500',
  password_changed: 'text-orange-500',
  profile_update: 'text-indigo-500',
  email_verified: 'text-green-500',
  job_created: 'text-green-500',
  job_updated: 'text-blue-500',
  job_deleted: 'text-red-500',
  application_submitted: 'text-purple-500',
  application_status_changed: 'text-cyan-500',
  application_deleted: 'text-red-500',
  company_created: 'text-violet-500',
  company_updated: 'text-blue-500',
  company_deleted: 'text-red-500',
  company_verified: 'text-green-500',
  internship_created: 'text-fuchsia-500',
  internship_updated: 'text-blue-500',
  internship_deleted: 'text-red-500',
  internship_application_submitted: 'text-purple-500',
  internship_application_status_changed: 'text-cyan-500',
  blog_created: 'text-rose-500',
  blog_updated: 'text-blue-500',
  blog_deleted: 'text-red-500',
  review_created: 'text-yellow-500',
  review_updated: 'text-blue-500',
  review_deleted: 'text-red-500',
  user_created: 'text-emerald-500',
  user_updated: 'text-blue-500',
  user_deleted: 'text-red-500',
  user_role_changed: 'text-purple-500',
  admin_action: 'text-purple-500',
  admin_login: 'text-indigo-500',
  report_generated: 'text-cyan-500',
  export_data: 'text-green-500',
  bulk_action: 'text-orange-500',
  notification_sent: 'text-pink-500',
  notification_read: 'text-gray-500'
};

const STATUS_COLORS = {
  success: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
  failed: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
};

const STATUS_ICONS = {
  success: CheckCircle,
  failed: XCircle,
  pending: ClockIcon
};

const AdminActivityLogs = () => {
  const { user, logout, token } = useAuth();
  
  // ============================================
  // STATE
  // ============================================
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalLogs, setTotalLogs] = useState(0);
  const [filterAction, setFilterAction] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [actions, setActions] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [dateRange, setDateRange] = useState('30');
  const [showClearModal, setShowClearModal] = useState(false);
  const [clearDays, setClearDays] = useState(30);
  const [stats, setStats] = useState({
    total: 0,
    today: 0,
    week: 0,
    month: 0,
    byAction: {},
    byRole: {}
  });

  // ============================================
  // HEADERS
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
  // FETCH LOGS
  // ============================================
  const fetchLogs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', currentPage);
      params.append('limit', 20);
      if (searchTerm) params.append('search', searchTerm);
      if (filterAction !== 'all') params.append('action', filterAction);
      if (filterStatus !== 'all') params.append('status', filterStatus);
      if (filterRole !== 'all') params.append('userRole', filterRole);

      const response = await axios.get(
        `${API_URL}/admin/activity-logs?${params.toString()}`,
        getAuthHeaders()
      );

      if (response.data.success) {
        setLogs(response.data.logs || []);
        setTotalPages(response.data.pages || 1);
        setTotalLogs(response.data.total || 0);
        if (response.data.actions) {
          setActions(response.data.actions);
        }
      } else {
        setLogs([]);
        setTotalPages(1);
        setTotalLogs(0);
      }
    } catch (error) {
      console.error('Error fetching logs:', error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        const msg = error.response?.data?.message || 'Failed to fetch activity logs';
        setError(msg);
        toast.error(msg);
      }
      setLogs([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filterAction, filterStatus, filterRole, searchTerm]);

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_URL}/admin/activity-logs/stats?days=${dateRange}`,
        getAuthHeaders()
      );
      if (response.data.success) {
        const data = response.data.stats;
        
        const byAction = {};
        data.actionStats?.forEach(item => {
          byAction[item._id] = item.count;
        });

        const byRole = {};
        data.roleStats?.forEach(item => {
          byRole[item._id] = item.count;
        });

        setStats({
          total: data.total || 0,
          today: data.dailyStats?.slice(-1)[0]?.count || 0,
          week: data.dailyStats?.slice(-7).reduce((acc, d) => acc + d.count, 0) || 0,
          month: data.dailyStats?.reduce((acc, d) => acc + d.count, 0) || 0,
          byAction,
          byRole
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  }, [dateRange]);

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
    fetchLogs();
    fetchStats();
  }, [fetchLogs, fetchStats]);

  // ============================================
  // HANDLERS
  // ============================================
  const handleDeleteLog = async (logId) => {
    // ✅ Use toast confirmation instead of alert
    toast((t) => (
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <span className="font-medium text-gray-900 dark:text-white">Delete Activity Log?</span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Are you sure you want to delete this activity log permanently?
        </p>
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => {
              toast.dismiss(t.id);
              confirmDeleteLog(logId);
            }}
            className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
          <button
            onClick={() => toast.dismiss(t.id)}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    ), { duration: 10000 });
  };

  const confirmDeleteLog = async (logId) => {
    try {
      const response = await axios.delete(
        `${API_URL}/admin/activity-logs/${logId}`,
        getAuthHeaders()
      );
      if (response.data.success) {
        toast.success('Activity log deleted successfully! 🗑️');
        fetchLogs();
        fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to delete log');
      }
    } catch (error) {
      console.error('Error deleting log:', error);
      toast.error(error.response?.data?.message || 'Failed to delete log');
    }
  };

  const handleClearAll = () => {
    // ✅ Show modal instead of alert
    setShowClearModal(true);
  };

  const confirmClearAll = async () => {
    setShowClearModal(false);
    try {
      const response = await axios.delete(
        `${API_URL}/admin/activity-logs/clear`,
        { ...getAuthHeaders(), data: { olderThan: clearDays } }
      );
      if (response.data.success) {
        toast.success(`✅ ${response.data.message}`);
        fetchLogs();
        fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to clear logs');
      }
    } catch (error) {
      console.error('Error clearing logs:', error);
      toast.error(error.response?.data?.message || 'Failed to clear logs');
    }
  };

  const handleExport = async () => {
    try {
      toast.loading('Exporting logs...', { id: 'export' });
      const response = await axios.get(
        `${API_URL}/admin/activity-logs/export`,
        { ...getAuthHeaders(), responseType: 'blob' }
      );
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `activity-logs-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('✅ Export completed successfully!', { id: 'export' });
    } catch (error) {
      console.error('Error exporting logs:', error);
      toast.error('Failed to export logs', { id: 'export' });
    }
  };

  const openViewModal = (log) => {
    setSelectedLog(log);
    setShowModal(true);
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
  const formatDate = (dateString) => {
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

  const formatTimeAgo = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diff = now - date;
      const minutes = Math.floor(diff / 60000);
      const hours = Math.floor(diff / 3600000);
      const days = Math.floor(diff / 86400000);

      if (minutes < 1) return 'Just now';
      if (minutes < 60) return `${minutes}m ago`;
      if (hours < 24) return `${hours}h ago`;
      if (days < 7) return `${days}d ago`;
      return formatDate(dateString);
    } catch {
      return 'N/A';
    }
  };

  const getRoleBadge = (role) => {
    const Icon = ROLE_ICONS[role] || User;
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${ROLE_COLORS[role] || ROLE_COLORS.user}`}>
        <Icon className="h-3 w-3" />
        {role || 'user'}
      </span>
    );
  };

  const getActionIcon = (action) => {
    const Icon = ACTION_ICONS[action] || Activity;
    return Icon;
  };

  const getActionColor = (action) => {
    return ACTION_COLORS[action] || 'text-gray-500';
  };

  const getStatusBadge = (status) => {
    const Icon = STATUS_ICONS[status] || CheckCircle;
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status] || STATUS_COLORS.success}`}>
        <Icon className="h-3 w-3" />
        {status || 'success'}
      </span>
    );
  };

  const getDeviceIcon = (deviceType) => {
    switch (deviceType) {
      case 'mobile': return <Smartphone className="h-3 w-3" />;
      case 'tablet': return <Tablet className="h-3 w-3" />;
      case 'desktop': return <Monitor className="h-3 w-3" />;
      default: return <Monitor className="h-3 w-3" />;
    }
  };

  const formatActionName = (action) => {
    if (!action) return 'Unknown';
    return action.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  const getActionGroup = (action) => {
    if (action.includes('login') || action.includes('logout') || action.includes('register')) return 'Auth';
    if (action.includes('job')) return 'Jobs';
    if (action.includes('application')) return 'Applications';
    if (action.includes('company')) return 'Companies';
    if (action.includes('internship')) return 'Internships';
    if (action.includes('blog')) return 'Blog';
    if (action.includes('review')) return 'Reviews';
    if (action.includes('ticket')) return 'Support';
    if (action.includes('user')) return 'Users';
    if (action.includes('admin')) return 'Admin';
    if (action.includes('profile') || action.includes('password')) return 'Profile';
    return 'Other';
  };

  // ============================================
  // LOADING STATE
  // ============================================
  if (loading && logs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Activity Logs...</p>
        </div>
      </div>
    );
  }

  // ============================================
  // ERROR STATE
  // ============================================
  if (error && logs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Error Loading Logs</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <button
            onClick={fetchLogs}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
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
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <Activity className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Activity Logs</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Track all user activities</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                  <Activity className="h-3 w-3" />
                  {totalLogs} Activities
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExport}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm"
                >
                  <Download className="h-4 w-4" />
                  Export
                </button>

                <button
                  onClick={handleClearAll}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear Old Logs
                </button>

                <button 
                  onClick={() => { fetchLogs(); fetchStats(); }} 
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 hover:text-blue-600"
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

        {/* STATS CARDS */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Total Activities</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</p>
                </div>
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                  <Activity className="h-5 w-5 text-blue-500" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Today</p>
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.today}</p>
                </div>
                <div className="p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                  <Calendar className="h-5 w-5 text-emerald-500" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Last 7 Days</p>
                  <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{stats.week}</p>
                </div>
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                  <Clock className="h-5 w-5 text-purple-500" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Last 30 Days</p>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{stats.month}</p>
                </div>
                <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                  <Users className="h-5 w-5 text-orange-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* FILTERS & SEARCH */}
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, email, or action..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
              >
                <FilterIcon className="h-4 w-4" />
                Filters
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </button>

              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterAction('all');
                  setFilterStatus('all');
                  setFilterRole('all');
                  setCurrentPage(1);
                  fetchLogs();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 text-sm"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <select
                      value={filterAction}
                      onChange={(e) => {
                        setFilterAction(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                    >
                      <option value="all">All Actions</option>
                      {actions.map((action) => (
                        <option key={action} value={action}>
                          {formatActionName(action)} ({getActionGroup(action)})
                        </option>
                      ))}
                    </select>

                    <select
                      value={filterStatus}
                      onChange={(e) => {
                        setFilterStatus(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                    >
                      <option value="all">All Status</option>
                      <option value="success">✅ Success</option>
                      <option value="failed">❌ Failed</option>
                      <option value="pending">⏳ Pending</option>
                    </select>

                    <select
                      value={filterRole}
                      onChange={(e) => {
                        setFilterRole(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                    >
                      <option value="all">All Roles</option>
                      <option value="admin">🛡️ Admin</option>
                      <option value="employer">🏢 Employer</option>
                      <option value="jobseeker">🎓 Job Seeker</option>
                      <option value="company">💼 Company</option>
                      <option value="user">👤 User</option>
                    </select>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* LOGS TABLE */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Action</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Device</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {logs.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Activity className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No activity logs found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Activities will appear here</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    logs.map((log, index) => {
                      const ActionIcon = getActionIcon(log.action);
                      return (
                        <motion.tr
                          key={log._id || index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.02 }}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white text-sm">
                                {log.userName || 'Unknown'}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {log.userEmail || ''}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {getRoleBadge(log.userRole)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <ActionIcon className={`h-4 w-4 ${getActionColor(log.action)}`} />
                              <span className="text-sm text-gray-700 dark:text-gray-300">
                                {formatActionName(log.action)}
                              </span>
                              <span className="text-xs text-gray-400 ml-1">
                                ({getActionGroup(log.action)})
                              </span>
                            </div>
                            {log.details?.jobTitle && (
                              <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[150px]">
                                {log.details.jobTitle}
                              </p>
                            )}
                            {log.details?.internshipTitle && (
                              <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[150px]">
                                {log.details.internshipTitle}
                              </p>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            {getStatusBadge(log.status)}
                            {log.errorMessage && (
                              <p className="text-xs text-red-400 mt-0.5 truncate max-w-[120px]">
                                {log.errorMessage}
                              </p>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                              {getDeviceIcon(log.deviceType)}
                              <span>{log.deviceType || 'unknown'}</span>
                              {log.browser && (
                                <span className="text-gray-400">• {log.browser}</span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="text-sm text-gray-700 dark:text-gray-300">
                                {formatTimeAgo(log.createdAt)}
                              </p>
                              <p className="text-xs text-gray-400">
                                {formatDate(log.createdAt)}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openViewModal(log)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                                title="View Details"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteLog(log._id)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-red-600"
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {logs.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {logs.length} of {totalLogs} logs
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-sm text-gray-600 dark:text-gray-400 px-3">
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
        {/* CLEAR LOGS MODAL */}
        {/* ============================================ */}
        <AnimatePresence>
          {showClearModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowClearModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setShowClearModal(false)} 
                  className="absolute top-4 right-4 p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>

                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Clear Old Activity Logs</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                    This will permanently delete all activity logs older than selected days.
                    <br />
                    <span className="text-red-500 font-medium">This action cannot be undone!</span>
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Delete logs older than
                    </label>
                    <select
                      value={clearDays}
                      onChange={(e) => setClearDays(parseInt(e.target.value))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all dark:text-white"
                    >
                      <option value="7">7 days</option>
                      <option value="14">14 days</option>
                      <option value="30">30 days</option>
                      <option value="60">60 days</option>
                      <option value="90">90 days</option>
                      <option value="180">180 days</option>
                      <option value="365">1 year</option>
                    </select>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button
                      onClick={() => setShowClearModal(false)}
                      className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={confirmClearAll}
                      className="flex-1 px-4 py-2.5 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-all flex items-center justify-center gap-2"
                    >
                      <Trash2 className="h-4 w-4" />
                      Clear Logs
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================ */}
        {/* VIEW DETAILS MODAL */}
        {/* ============================================ */}
        <AnimatePresence>
          {showModal && selectedLog && (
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
                className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      {React.createElement(getActionIcon(selectedLog.action), { className: "h-6 w-6 text-white" })}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Activity Details</h2>
                      <div className="flex items-center gap-2 mt-1 text-white/80 text-sm">
                        <span>{formatActionName(selectedLog.action)}</span>
                        <span>•</span>
                        {getStatusBadge(selectedLog.status)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">User</p>
                      <p className="font-semibold text-gray-900 dark:text-white">{selectedLog.userName || 'Unknown'}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{selectedLog.userEmail}</p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Role</p>
                      <div className="mt-1">
                        {getRoleBadge(selectedLog.userRole)}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Action</p>
                      <div className="flex items-center gap-2 mt-1">
                        {React.createElement(getActionIcon(selectedLog.action), { 
                          className: `h-5 w-5 ${getActionColor(selectedLog.action)}` 
                        })}
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formatActionName(selectedLog.action)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Group: {getActionGroup(selectedLog.action)}</p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                      <div className="mt-1">
                        {getStatusBadge(selectedLog.status)}
                      </div>
                      {selectedLog.errorMessage && (
                        <p className="text-sm text-red-500 mt-1">{selectedLog.errorMessage}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Device</p>
                      <div className="flex items-center gap-2 mt-1">
                        {getDeviceIcon(selectedLog.deviceType)}
                        <span className="font-medium text-gray-900 dark:text-white">
                          {selectedLog.deviceType || 'Unknown'}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {selectedLog.browser || 'Unknown'} • {selectedLog.os || 'Unknown'}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Time</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatDate(selectedLog.createdAt)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {formatTimeAgo(selectedLog.createdAt)}
                      </p>
                    </div>
                  </div>

                  {selectedLog.ipAddress && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">IP Address</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Globe className="h-4 w-4 text-gray-400" />
                        <span className="font-medium text-gray-900 dark:text-white">{selectedLog.ipAddress}</span>
                      </div>
                    </div>
                  )}

                  {selectedLog.details && Object.keys(selectedLog.details).length > 0 && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Additional Details</p>
                      <div className="mt-2 space-y-1">
                        {Object.entries(selectedLog.details).map(([key, value]) => (
                          <div key={key} className="flex items-start gap-2">
                            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 min-w-[100px]">
                              {key.replace(/([A-Z])/g, ' $1').trim()}:
                            </span>
                            <span className="text-sm text-gray-900 dark:text-white break-all">
                              {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        setShowModal(false);
                        handleDeleteLog(selectedLog._id);
                      }}
                      className="px-6 py-3 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                    >
                      <Trash2 className="h-4 w-4 inline mr-2" />
                      Delete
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

export default AdminActivityLogs;