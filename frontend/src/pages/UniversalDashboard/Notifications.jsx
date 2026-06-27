// src/pages/UniversalDashboard/Notifications.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  ArrowLeft,
  Loader2,
  Check,
  Trash2,
  BellOff,
  BellRing,
  Briefcase,
  FileText,
  MessageCircle,
  Building,
  Star,
  Award,
  Headphones,
  BookOpen,
  Eye,
  Clock,
  AlertCircle,
  Filter,
  X,
  ChevronDown,
  CheckCircle,
  XCircle,
  RefreshCw,
  Settings,
  User,
  LogOut,
  Menu,
  Home,
  Search,
  Calendar,
  TrendingUp,
  Zap,
  Sparkles
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Notifications = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState([]);
  const [filterType, setFilterType] = useState('all');
  const [filterRead, setFilterRead] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    read: 0,
    today: 0
  });

  // ============================================
  // FETCH NOTIFICATIONS
  // ============================================
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchNotifications();
  }, [user]);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const response = await axios.get('http://localhost:5000/api/notifications', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const data = response.data.notifications || [];
        setNotifications(data);
        
        // Calculate stats
        const now = new Date();
        const today = new Date(now.setHours(0, 0, 0, 0));
        setStats({
          total: data.length,
          unread: data.filter(n => !n.isRead).length,
          read: data.filter(n => n.isRead).length,
          today: data.filter(n => new Date(n.createdAt) >= today).length
        });
      }
    } catch (error) {
      console.error('Error fetching notifications:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
      toast.error('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // HANDLERS
  // ============================================
  const handleMarkAsRead = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `http://localhost:5000/api/notifications/${id}/read`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('✅ Marked as read');
      fetchNotifications();
    } catch (error) {
      console.error('Error marking as read:', error);
      toast.error('Failed to mark as read');
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        'http://localhost:5000/api/notifications/mark-all-read',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('✅ All notifications marked as read');
      fetchNotifications();
    } catch (error) {
      console.error('Error marking all as read:', error);
      toast.error('Failed to mark all as read');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this notification?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/notifications/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('🗑️ Notification deleted');
      fetchNotifications();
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
      const token = localStorage.getItem('token');
      await Promise.all(
        selectedIds.map(id =>
          axios.delete(`http://localhost:5000/api/notifications/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        )
      );
      toast.success(`✅ ${selectedIds.length} notifications deleted`);
      setSelectedIds([]);
      setSelectAll(false);
      fetchNotifications();
    } catch (error) {
      console.error('Error deleting selected:', error);
      toast.error('Failed to delete selected notifications');
    }
  };

  const handleSelectAll = () => {
    if (selectAll) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredNotifications.map(n => n._id));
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

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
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
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeIcon = (type) => {
    const icons = {
      job: Briefcase,
      application: FileText,
      message: MessageCircle,
      company: Building,
      review: Star,
      internship: Award,
      support: Headphones,
      blog: BookOpen,
      system: Bell
    };
    return icons[type] || Bell;
  };

  const getTypeColor = (type) => {
    const colors = {
      job: 'from-blue-500 to-cyan-500',
      application: 'from-purple-500 to-indigo-500',
      message: 'from-emerald-500 to-green-500',
      company: 'from-indigo-500 to-blue-500',
      review: 'from-yellow-500 to-orange-500',
      internship: 'from-fuchsia-500 to-purple-500',
      support: 'from-orange-500 to-amber-500',
      blog: 'from-rose-500 to-pink-500',
      system: 'from-gray-500 to-gray-400'
    };
    return colors[type] || 'from-gray-500 to-gray-400';
  };

  const getTypeBg = (type) => {
    const colors = {
      job: 'bg-blue-50 dark:bg-blue-950/20',
      application: 'bg-purple-50 dark:bg-purple-950/20',
      message: 'bg-emerald-50 dark:bg-emerald-950/20',
      company: 'bg-indigo-50 dark:bg-indigo-950/20',
      review: 'bg-yellow-50 dark:bg-yellow-950/20',
      internship: 'bg-fuchsia-50 dark:bg-fuchsia-950/20',
      support: 'bg-orange-50 dark:bg-orange-950/20',
      blog: 'bg-rose-50 dark:bg-rose-950/20',
      system: 'bg-gray-50 dark:bg-gray-800/50'
    };
    return colors[type] || 'bg-gray-50 dark:bg-gray-800/50';
  };

  // ============================================
  // FILTERS
  // ============================================
  const filteredNotifications = notifications.filter(n => {
    const matchType = filterType === 'all' || n.type === filterType;
    const matchRead = filterRead === 'all' || 
      (filterRead === 'read' && n.isRead) || 
      (filterRead === 'unread' && !n.isRead);
    const matchSearch = n.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        n.message?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchType && matchRead && matchSearch;
  });

  // ============================================
  // STATS CARDS
  // ============================================
  const statsCards = [
    { label: 'Total', value: stats.total, icon: Bell, color: 'from-blue-500 to-cyan-500' },
    { label: 'Unread', value: stats.unread, icon: BellRing, color: 'from-red-500 to-rose-500' },
    { label: 'Read', value: stats.read, icon: Check, color: 'from-emerald-500 to-green-500' },
    { label: 'Today', value: stats.today, icon: Calendar, color: 'from-purple-500 to-indigo-500' },
  ];

  // ============================================
  // LOADING
  // ============================================
  if (loading) {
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/universal/dashboard')}
              className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Bell className="h-6 w-6 text-yellow-500" />
                Notifications
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {stats.unread > 0 ? `${stats.unread} unread notifications` : 'All caught up! 🎉'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {selectedIds.length > 0 && (
              <button
                onClick={handleDeleteSelected}
                className="px-4 py-2 border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Delete ({selectedIds.length})
              </button>
            )}
            {stats.unread > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all text-sm flex items-center gap-2"
              >
                <Check className="h-4 w-4" />
                Mark All Read
              </button>
            )}
            <button
              onClick={fetchNotifications}
              className="p-2 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <RefreshCw className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {statsCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${stat.color} p-2 text-white shadow-lg`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Search & Filters */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400"
            >
              <Filter className="h-4 w-4" />
              Filters
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
                setFilterRead('all');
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
                    onChange={(e) => setFilterType(e.target.value)}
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
                    onChange={(e) => setFilterRead(e.target.value)}
                    className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                  >
                    <option value="all">All Status</option>
                    <option value="unread">🔴 Unread</option>
                    <option value="read">✅ Read</option>
                  </select>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-800">
              <BellOff className="h-16 w-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                {searchTerm || filterType !== 'all' || filterRead !== 'all' 
                  ? 'No matching notifications' 
                  : 'All caught up! 🎉'}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {searchTerm || filterType !== 'all' || filterRead !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'You have no notifications at the moment'}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notif, index) => {
              const Icon = getTypeIcon(notif.type);
              const color = getTypeColor(notif.type);
              const bg = getTypeBg(notif.type);
              const isSelected = selectedIds.includes(notif._id);
              const isUnread = !notif.isRead;

              return (
                <motion.div
                  key={notif._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.02 }}
                  className={`bg-white dark:bg-gray-900 rounded-2xl border transition-all ${
                    isUnread 
                      ? 'border-blue-200 dark:border-blue-800 shadow-md' 
                      : 'border-gray-100 dark:border-gray-800'
                  } ${isSelected ? 'ring-2 ring-blue-500' : ''} hover:shadow-lg`}
                >
                  <div className="p-4">
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <div className="flex-shrink-0 pt-0.5">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectOne(notif._id)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                      </div>

                      {/* Icon */}
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${color} flex items-center justify-center text-white shadow-lg flex-shrink-0`}>
                        <Icon className="h-6 w-6" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className={`text-sm ${isUnread ? 'font-semibold' : 'font-medium'} text-gray-900 dark:text-white`}>
                            {notif.title || 'Notification'}
                          </p>
                          {isUnread && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs rounded-full animate-pulse">
                              New
                            </span>
                          )}
                          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-xs rounded-full">
                            {notif.type || 'system'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                          {notif.message || ''}
                        </p>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="text-xs text-gray-400 flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatTimeAgo(notif.createdAt)}
                          </span>
                          <span className="text-xs text-gray-400">
                            {formatDate(notif.createdAt)}
                          </span>
                          {notif.link && (
                            <a
                              href={notif.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-blue-600 hover:underline flex items-center gap-1"
                            >
                              <Eye className="h-3 w-3" />
                              View
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {isUnread && (
                          <button
                            onClick={() => handleMarkAsRead(notif._id)}
                            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-emerald-600"
                            title="Mark as read"
                          >
                            <Check className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(notif._id)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {filteredNotifications.length > 0 && (
          <div className="mt-6 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <p>
              Showing {filteredNotifications.length} of {notifications.length} notifications
            </p>
            <button
              onClick={() => {
                setSelectedIds([]);
                setSelectAll(false);
              }}
              className="text-blue-600 hover:underline"
            >
              Clear selection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Notifications;