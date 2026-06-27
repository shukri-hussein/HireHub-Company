// src/pages/Admin/AdminNotifications.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Search,
  RefreshCw,
  X,
  Loader2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  Settings,
  Eye,
  Trash2,
  Check,
  CheckCircle,
  Clock,
  Mail,
  MessageCircle,
  Briefcase,
  Building,
  Star,
  Award,
  Heart,
  TrendingUp,
  Calendar,
  UserPlus,
  FileText,
  Headphones,
  BookOpen,
  Filter as FilterIcon,
  ChevronDown,
  AlertTriangle,
  Info,
  BellRing,
  BellOff,
  BellDot,
  BellMinus,
  BellPlus,
  Volume2,
  VolumeX,
  Mic,
  MicOff
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

// ============================================
// CONSTANTS
// ============================================
const API_URL = 'http://localhost:5000/api';

const NOTIFICATION_TYPES = {
  job: { icon: Briefcase, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
  application: { icon: FileText, color: 'from-purple-500 to-indigo-500', bg: 'bg-purple-50 dark:bg-purple-950/20' },
  message: { icon: MessageCircle, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
  company: { icon: Building, color: 'from-indigo-500 to-blue-500', bg: 'bg-indigo-50 dark:bg-indigo-950/20' },
  review: { icon: Star, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
  internship: { icon: Award, color: 'from-fuchsia-500 to-purple-500', bg: 'bg-fuchsia-50 dark:bg-fuchsia-950/20' },
  support: { icon: Headphones, color: 'from-orange-500 to-amber-500', bg: 'bg-orange-50 dark:bg-orange-950/20' },
  blog: { icon: BookOpen, color: 'from-rose-500 to-pink-500', bg: 'bg-rose-50 dark:bg-rose-950/20' },
  system: { icon: Bell, color: 'from-gray-500 to-gray-400', bg: 'bg-gray-50 dark:bg-gray-800/50' }
};

const AdminNotifications = () => {
  const { user, logout, token } = useAuth();
  
  // ============================================
  // STATE
  // ============================================
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalNotifications, setTotalNotifications] = useState(0);
  const [filterType, setFilterType] = useState('all');
  const [filterRead, setFilterRead] = useState('all');
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    read: 0,
    today: 0,
    week: 0
  });
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectAll, setSelectAll] = useState(false);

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
  // FETCH NOTIFICATIONS
  // ============================================
  const fetchNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', currentPage);
      params.append('limit', 20);
      if (searchTerm) params.append('search', searchTerm);
      if (filterType !== 'all') params.append('type', filterType);
      if (filterRead !== 'all') params.append('isRead', filterRead === 'read');

      const response = await axios.get(
        `${API_URL}/admin/notifications?${params.toString()}`,
        getAuthHeaders()
      );

      if (response.data.success) {
        setNotifications(response.data.notifications || []);
        setTotalPages(response.data.pagination?.pages || 1);
        setTotalNotifications(response.data.pagination?.total || 0);
      } else {
        setNotifications([]);
        setTotalPages(1);
        setTotalNotifications(0);
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        const msg = error.response?.data?.message || 'Failed to fetch notifications';
        setError(msg);
        toast.error(msg);
      }
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filterType, filterRead, searchTerm]);

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = useCallback(async () => {
    try {
      // Calculate stats from notifications
      const response = await axios.get(
        `${API_URL}/admin/notifications?limit=1000`,
        getAuthHeaders()
      );
      if (response.data.success) {
        const all = response.data.notifications || [];
        const now = new Date();
        const today = new Date(now.setHours(0, 0, 0, 0));
        const weekAgo = new Date(now.setDate(now.getDate() - 7));

        setStats({
          total: all.length,
          unread: all.filter(n => !n.isRead).length,
          read: all.filter(n => n.isRead).length,
          today: all.filter(n => new Date(n.createdAt) >= today).length,
          week: all.filter(n => new Date(n.createdAt) >= weekAgo).length
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  }, []);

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
    fetchNotifications();
    fetchStats();
  }, [fetchNotifications, fetchStats]);

  // ============================================
  // HANDLERS
  // ============================================
  const handleMarkAsRead = async (notificationId) => {
    try {
      const response = await axios.put(
        `${API_URL}/admin/notifications/${notificationId}/read`,
        {},
        getAuthHeaders()
      );
      if (response.data.success) {
        toast.success('Notification marked as read');
        fetchNotifications();
        fetchStats();
      }
    } catch (error) {
      console.error('Error marking as read:', error);
      toast.error('Failed to mark as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const response = await axios.put(
        `${API_URL}/admin/notifications/mark-all-read`,
        {},
        getAuthHeaders()
      );
      if (response.data.success) {
        toast.success('All notifications marked as read');
        fetchNotifications();
        fetchStats();
      }
    } catch (error) {
      console.error('Error marking all as read:', error);
      toast.error('Failed to mark all as read');
    }
  };

  const handleDeleteNotification = async (notificationId) => {
    if (!window.confirm('Are you sure you want to delete this notification?')) return;
    try {
      const response = await axios.delete(
        `${API_URL}/admin/notifications/${notificationId}`,
        getAuthHeaders()
      );
      if (response.data.success) {
        toast.success('Notification deleted successfully');
        fetchNotifications();
        fetchStats();
      }
    } catch (error) {
      console.error('Error deleting notification:', error);
      toast.error('Failed to delete notification');
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      toast.error('Please select notifications to delete');
      return;
    }
    if (!window.confirm(`Delete ${selectedIds.length} notifications?`)) return;
    
    try {
      await Promise.all(
        selectedIds.map(id =>
          axios.delete(`${API_URL}/admin/notifications/${id}`, getAuthHeaders())
        )
      );
      toast.success(`${selectedIds.length} notifications deleted`);
      setSelectedIds([]);
      setSelectAll(false);
      fetchNotifications();
      fetchStats();
    } catch (error) {
      console.error('Error deleting selected:', error);
      toast.error('Failed to delete selected notifications');
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedIds([]);
    } else {
      setSelectedIds(notifications.map(n => n._id));
    }
    setSelectAll(!selectAll);
  };

  const handleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const openViewModal = (notification) => {
    setSelectedNotification(notification);
    setShowModal(true);
    if (!notification.isRead) {
      handleMarkAsRead(notification._id);
    }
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

  const getNotificationIcon = (type) => {
    const config = NOTIFICATION_TYPES[type] || NOTIFICATION_TYPES.system;
    return config.icon;
  };

  const getNotificationColor = (type) => {
    const config = NOTIFICATION_TYPES[type] || NOTIFICATION_TYPES.system;
    return config.color;
  };

  const getNotificationBg = (type) => {
    const config = NOTIFICATION_TYPES[type] || NOTIFICATION_TYPES.system;
    return config.bg;
  };

  // ============================================
  // STATS CARDS
  // ============================================
  const statsDisplay = [
    { number: stats.total, label: 'Total', icon: Bell, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.unread, label: 'Unread', icon: BellRing, color: 'from-red-500 to-rose-500', bg: 'bg-red-50 dark:bg-red-950/20' },
    { number: stats.read, label: 'Read', icon: BellOff, color: 'from-gray-500 to-gray-400', bg: 'bg-gray-50 dark:bg-gray-800/50' },
    { number: stats.today, label: 'Today', icon: Calendar, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { number: stats.week, label: 'This Week', icon: TrendingUp, color: 'from-purple-500 to-indigo-500', bg: 'bg-purple-50 dark:bg-purple-950/20' }
  ];

  // ============================================
  // LOADING STATE
  // ============================================
  if (loading && notifications.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Notifications...</p>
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
                    <Bell className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Notifications</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all system notifications</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                  <Bell className="h-3 w-3" />
                  {totalNotifications} Notifications
                </span>
                {stats.unread > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded-full animate-pulse">
                    {stats.unread} Unread
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {selectedIds.length > 0 && (
                  <button
                    onClick={handleDeleteSelected}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete Selected ({selectedIds.length})
                  </button>
                )}
                <button
                  onClick={handleMarkAllAsRead}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm"
                >
                  <CheckCircle className="h-4 w-4" />
                  Mark All Read
                </button>
                <button 
                  onClick={() => { fetchNotifications(); fetchStats(); }} 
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
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {statsDisplay.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`${stat.bg} rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50 group hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} p-2 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    {stat.number || 0}
                  </span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
              </motion.div>
            ))}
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
                  placeholder="Search notifications..."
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
                  setFilterType('all');
                  setFilterRead('all');
                  setCurrentPage(1);
                  fetchNotifications();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 text-sm"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>

            {/* Expandable Filters */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <select
                      value={filterType}
                      onChange={(e) => {
                        setFilterType(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                    >
                      <option value="all">All Types</option>
                      <option value="job">💼 Job</option>
                      <option value="application">📄 Application</option>
                      <option value="message">💬 Message</option>
                      <option value="company">🏢 Company</option>
                      <option value="review">⭐ Review</option>
                      <option value="internship">🎓 Internship</option>
                      <option value="support">🎧 Support</option>
                      <option value="blog">📝 Blog</option>
                      <option value="system">⚙️ System</option>
                    </select>

                    <select
                      value={filterRead}
                      onChange={(e) => {
                        setFilterRead(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                    >
                      <option value="all">All Status</option>
                      <option value="read">✅ Read</option>
                      <option value="unread">🔴 Unread</option>
                    </select>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* NOTIFICATIONS TABLE */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={selectAll}
                        onChange={handleSelectAll}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Message</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Time</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {notifications.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Bell className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No notifications found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Notifications will appear here</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    notifications.map((notification) => {
                      const Icon = getNotificationIcon(notification.type);
                      const color = getNotificationColor(notification.type);
                      const bg = getNotificationBg(notification.type);
                      const isSelected = selectedIds.includes(notification._id);
                      const isUnread = !notification.isRead;

                      return (
                        <motion.tr
                          key={notification._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${isUnread ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''}`}
                        >
                          <td className="px-4 py-4">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => handleSelectOne(notification._id)}
                              className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-4 py-4">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} p-2 text-white shadow-lg`}>
                              <Icon className="w-5 h-5" />
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div>
                              <p className={`text-sm ${isUnread ? 'font-semibold text-gray-900 dark:text-white' : 'text-gray-700 dark:text-gray-300'}`}>
                                {notification.title || 'Notification'}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate max-w-xs">
                                {notification.message || ''}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                              isUnread
                                ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                            }`}>
                              {isUnread ? (
                                <BellRing className="h-3 w-3" />
                              ) : (
                                <Check className="h-3 w-3" />
                              )}
                              {isUnread ? 'Unread' : 'Read'}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div>
                              <p className="text-sm font-medium text-gray-900 dark:text-white">
                                {notification.user?.name || 'System'}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {notification.user?.email || ''}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div>
                              <p className="text-sm text-gray-700 dark:text-gray-300">
                                {formatTimeAgo(notification.createdAt)}
                              </p>
                              <p className="text-xs text-gray-400">
                                {formatDate(notification.createdAt)}
                              </p>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openViewModal(notification)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                                title="View"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              {!isUnread && (
                                <button
                                  onClick={() => handleMarkAsRead(notification._id)}
                                  className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-emerald-600"
                                  title="Mark as Read"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                              )}
                              <button
                                onClick={() => handleDeleteNotification(notification._id)}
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

            {notifications.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {notifications.length} of {totalNotifications} notifications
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
        {/* VIEW DETAILS MODAL */}
        {/* ============================================ */}
        <AnimatePresence>
          {showModal && selectedNotification && (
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
                className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className={`sticky top-0 z-10 bg-gradient-to-r ${getNotificationColor(selectedNotification.type)} p-6 text-white rounded-t-2xl`}>
                  <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      {React.createElement(getNotificationIcon(selectedNotification.type), { className: "h-6 w-6 text-white" })}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{selectedNotification.title || 'Notification'}</h2>
                      <div className="flex items-center gap-2 mt-1 text-white/80 text-sm">
                        <span>{selectedNotification.type || 'system'}</span>
                        <span>•</span>
                        <span>{formatDate(selectedNotification.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                      {selectedNotification.message || 'No message content'}
                    </p>
                  </div>

                  {selectedNotification.link && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Link</p>
                      <a
                        href={selectedNotification.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline text-sm flex items-center gap-1 mt-1"
                      >
                        {selectedNotification.link}
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium mt-1 ${
                        selectedNotification.isRead
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {selectedNotification.isRead ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <BellRing className="h-3 w-3" />
                        )}
                        {selectedNotification.isRead ? 'Read' : 'Unread'}
                      </span>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">User</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedNotification.user?.name || 'System'}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {selectedNotification.user?.email || ''}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      Close
                    </button>
                    {!selectedNotification.isRead && (
                      <button
                        onClick={() => {
                          handleMarkAsRead(selectedNotification._id);
                          setShowModal(false);
                        }}
                        className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                      >
                        <Check className="h-4 w-4 inline mr-2" />
                        Mark as Read
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setShowModal(false);
                        handleDeleteNotification(selectedNotification._id);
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

export default AdminNotifications;