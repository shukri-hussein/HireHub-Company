// src/pages/Admin/AdminReviews.jsx - WITH DUPLICATE CHECK
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  RefreshCw,
  Filter,
  X,
  Loader2,
  Save,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  Settings,
  Bell,
  Sparkles,
  Send,
  Reply,
  Archive,
  Phone,
  MapPin,
  Globe,
  Link,
  Copy,
  UserPlus,
  Briefcase,
  Activity,
  Headphones,
  ThumbsUp,
  Award,
  ChevronRight as ChevronRightIcon,
  ArrowRight,
  Inbox,
  Clock as ClockIcon,
  MailCheck,
  MailOpen,
  ReplyAll,
  Filter as FilterIcon,
  SlidersHorizontal,
  AlertTriangle,
  FileSpreadsheet,
  PlusCircle,
  DollarSign,
  TrendingUp,
  Building,
  Building2,
  Layers,
  Crown,
  Medal,
  Trophy,
  Verified,
  MessageCircle,
  FileCheck,
  FileX,
  UserCheck,
  UserX,
  PenTool,
  Newspaper,
  Target,
  Lightbulb,
  Rocket,
  Zap,
  Book,
  Home,
  PieChart,
  BarChart3,
  UsersRound,
  Briefcase as BriefcaseIcon,
  CalendarDays,
  Clock8,
  EyeOff,
  BookMarked,
  Share,
  MessageSquare,
  MoreHorizontal,
  
  Check,
  Info,
  HelpCircle,
  LifeBuoy,
  Shield,
  Lock,
  Key,
  Fingerprint,
  UserCircle,
  UserRound,
  UserRoundCog,
  UserRoundX,
  UserRoundPlus,
  ClipboardList,
  FileCheck2,
  FileX2,
  ClockAlert,
  CalendarCheck,
  CalendarX,
  CalendarClock,
  CalendarRange,
  Timer,
  TimerOff,
  AlarmClock,
  AlarmClockCheck,
  AlarmClockPlus,
  BellRing,
  BellOff,
  BellDot,
  BellMinus,
  BellPlus,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Music,
  Radio,
  Video,
  Film,
  Camera,
  Image,
  Images,
  Palette,
  Brush,
  Pencil,
  Pen,
  PenLine,
  Highlighter,
  Eraser,
  Scissors,
  Clipboard,
  ClipboardCheck,
  ClipboardCopy,
  ClipboardPaste,
  ClipboardX,
  ClipboardEdit,
  ClipboardMinus,
  ClipboardPlus,
  File,
  FilePlus,
  FileMinus,
  FileEdit,
  FileSearch,
  Files,
  RotateCcw,
  RotateCw,
  Undo,
  Redo,
  Maximize,
  Minimize,
  ZoomIn,
  ZoomOut,
  Fullscreen,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Pentagon,
  Octagon,
  Diamond,
  ShieldCheck as ShieldCheckIcon,
  ShieldAlert as ShieldAlertIcon,
  ShieldOff as ShieldOffIcon,
  ShieldQuestion as ShieldQuestionIcon,
  ShieldHalf as ShieldHalfIcon,
  ShieldPlus as ShieldPlusIcon,
  ShieldMinus as ShieldMinusIcon,
  ShieldEllipsis as ShieldEllipsisIcon,
  ShieldBan as ShieldBanIcon,
  ShieldClose as ShieldCloseIcon,
  Menu,
  LayoutDashboard,
  Building as BuildingIcon,
  Users as UsersIcon,
  ThumbsUp as ThumbsUpIcon,
  MessageCircle as MessageCircleIcon,
  Heart,
  User,
  Star as StarIcon,
  ThumbsDown,
  Flag,
  ExternalLink
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminReviews = () => {
  const { user, logout, token } = useAuth();
  
  // ============================================
  // REVIEWS STATE
  // ============================================
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalReviews, setTotalReviews] = useState(0);
  const [selectedReview, setSelectedReview] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filterRating, setFilterRating] = useState('all');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    avgRating: 0,
    fiveStar: 0,
    fourStar: 0,
    threeStar: 0,
    twoStar: 0,
    oneStar: 0
  });
  const [formData, setFormData] = useState({
    companyId: '',
    rating: 5,
    title: '',
    pros: '',
    cons: '',
    recommend: 'yes',
    isAnonymous: false
  });
  const [existingReview, setExistingReview] = useState(null);

  // ============================================
  // RATING COLORS
  // ============================================
  const ratingColors = {
    5: 'text-emerald-500',
    4: 'text-green-500',
    3: 'text-yellow-500',
    2: 'text-orange-500',
    1: 'text-red-500'
  };

  const ratingBadges = {
    5: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    4: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    3: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    2: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    1: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  const recommendLabels = {
    yes: '✅ Yes',
    maybe: '🤔 Maybe',
    no: '❌ No'
  };

  const recommendColors = {
    yes: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    maybe: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    no: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  // Create axios instance with token
  const getApi = () => {
    const instance = axios.create({
      baseURL: 'http://localhost:5000/api',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token') || token}`
      }
    });
    return instance;
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken && !token) {
      toast.error('Please login first');
      logout();
      window.location.href = '/login';
      return;
    }
    fetchReviews();
    fetchCompanies();
    fetchStats();
  }, [currentPage, filterRating]);

  // ============================================
  // FETCH COMPANIES
  // ============================================
  const fetchCompanies = async () => {
    try {
      const api = getApi();
      const response = await api.get('/companies?limit=100');
      setCompanies(response.data.companies || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  // ============================================
  // FETCH REVIEWS
  // ============================================
  const fetchReviews = async () => {
    setLoading(true);
    setError(null);
    try {
      const api = getApi();
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm
      };
      
      if (filterRating !== 'all') {
        params.rating = filterRating;
      }

      const response = await api.get('/admin/reviews', { params });
      
      const reviewsData = response.data.reviews || [];
      setReviews(reviewsData);
      setTotalPages(response.data.pagination?.pages || 1);
      setTotalReviews(response.data.pagination?.total || 0);
      
    } catch (error) {
      console.error('Error fetching reviews:', error);
      if (error.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Please make sure the backend server is running on http://localhost:5000');
        toast.error('Server not reachable. Please start the backend server.');
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        setError(error.response?.data?.message || 'Failed to fetch reviews');
        toast.error('Failed to fetch reviews');
      }
      setReviews([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = async () => {
    try {
      const api = getApi();
      const response = await api.get('/admin/reviews/stats');
      if (response.data.success) {
        setStats(response.data.stats || {
          total: 0,
          avgRating: 0,
          fiveStar: 0,
          fourStar: 0,
          threeStar: 0,
          twoStar: 0,
          oneStar: 0
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // ============================================
  // CHECK EXISTING REVIEW
  // ============================================
  const checkExistingReview = async (companyId) => {
    if (!companyId) return;
    
    try {
      const api = getApi();
      const response = await api.get(`/admin/reviews/check?company=${companyId}`);
      if (response.data.success && response.data.exists) {
        setExistingReview(response.data.review);
        toast.info(`You already reviewed this company. We'll update your existing review.`);
        return true;
      } else {
        setExistingReview(null);
        return false;
      }
    } catch (error) {
      console.error('Error checking existing review:', error);
      setExistingReview(null);
      return false;
    }
  };

  // ============================================
  // CREATE OR UPDATE REVIEW
  // ============================================
  const handleCreateOrUpdateReview = async () => {
    if (!formData.companyId || !formData.title || !formData.rating) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      
      // Check if review exists first
      const checkResponse = await api.get(`/admin/reviews/check?company=${formData.companyId}`);
      
      let response;
      if (checkResponse.data.success && checkResponse.data.exists) {
        // Update existing review
        response = await api.put(`/admin/reviews/${checkResponse.data.review._id}`, {
          rating: parseInt(formData.rating),
          title: formData.title,
          pros: formData.pros || '',
          cons: formData.cons || '',
          recommend: formData.recommend || 'yes',
          isAnonymous: formData.isAnonymous || false
        });
        toast.success('Review updated successfully!');
      } else {
        // Create new review
        response = await api.post('/admin/reviews', {
          companyId: formData.companyId,
          rating: parseInt(formData.rating),
          title: formData.title,
          pros: formData.pros || '',
          cons: formData.cons || '',
          recommend: formData.recommend || 'yes',
          isAnonymous: formData.isAnonymous || false
        });
        toast.success('Review created successfully!');
      }
      
      setShowAddModal(false);
      resetForm();
      await fetchReviews();
      await fetchStats();
    } catch (error) {
      console.error('Error saving review:', error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Failed to save review');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // UPDATE REVIEW (Edit Modal)
  // ============================================
  const handleUpdateReview = async () => {
    if (!selectedReview) return;
    
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.put(`/admin/reviews/${selectedReview._id}`, {
        rating: parseInt(selectedReview.rating),
        title: selectedReview.title,
        pros: selectedReview.pros || '',
        cons: selectedReview.cons || '',
        recommend: selectedReview.recommend || 'yes',
        isAnonymous: selectedReview.isAnonymous || false
      });
      
      toast.success('Review updated successfully!');
      setShowModal(false);
      await fetchReviews();
      await fetchStats();
    } catch (error) {
      console.error('Error updating review:', error);
      toast.error(error.response?.data?.message || 'Failed to update review');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // DELETE REVIEW
  // ============================================
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review permanently?')) return;
    
    try {
      const api = getApi();
      await api.delete(`/admin/reviews/${reviewId}`);
      toast.success('Review deleted successfully!');
      setShowModal(false);
      await fetchReviews();
      await fetchStats();
    } catch (error) {
      console.error('Error deleting review:', error);
      toast.error(error.response?.data?.message || 'Failed to delete review');
    }
  };

  const resetForm = () => {
    setFormData({
      companyId: '',
      rating: 5,
      title: '',
      pros: '',
      cons: '',
      recommend: 'yes',
      isAnonymous: false
    });
    setExistingReview(null);
  };

  const openViewModal = (review) => {
    setSelectedReview(review);
    setModalType('view');
    setShowModal(true);
  };

  const openEditModal = (review) => {
    setSelectedReview(review);
    setModalType('edit');
    setShowModal(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderStars = (rating, size = 4) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return [...Array(5)].map((_, i) => {
      if (i < fullStars) {
        return <Star key={i} className={`h-${size} w-${size} text-yellow-500 fill-yellow-500`} />;
      } else if (i === fullStars && hasHalfStar) {
        return <Star key={i} className={`h-${size} w-${size} text-yellow-500 fill-yellow-500 opacity-50`} />;
      } else {
        return <Star key={i} className={`h-${size} w-${size} text-gray-300 dark:text-gray-600`} />;
      }
    });
  };

  const getRatingBadge = (rating) => {
    const colors = {
      5: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      4: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      3: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      2: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
      1: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    };
    return colors[rating] || 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
  };

  const statsDisplay = [
    { number: stats.total, label: 'Total Reviews', icon: StarIcon, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.avgRating ? stats.avgRating.toFixed(1) : '0', label: 'Average Rating', icon: Star, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
    { number: stats.fiveStar, label: '5 Star', icon: Award, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { number: stats.oneStar, label: '1 Star', icon: AlertCircle, color: 'from-red-500 to-rose-500', bg: 'bg-red-50 dark:bg-red-950/20' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      <SideNav />

      <div className="flex-1 min-w-0">
        
        {/* TOP BAR - BLUE/CYAN */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Reviews Manager</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all company reviews</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                    <Star className="h-3 w-3" />
                    {totalReviews} Reviews
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => {
                    resetForm();
                    setShowAddModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all text-sm"
                >
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">New Review</span>
                </button>

                <button 
                  onClick={fetchReviews} 
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 hover:text-blue-600"
                  title="Refresh"
                >
                  <RefreshCw className="h-5 w-5" />
                </button>
                
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mx-2 hidden sm:block"></div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden md:block">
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

        {/* STATS ROW - 4 Cards */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statsDisplay.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`${stat.bg} rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50 hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} p-2 text-white shadow-lg`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{stat.number}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 truncate">{stat.label}</p>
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
                  placeholder="Search by title, company, user..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      fetchReviews();
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                />
              </div>
              <select
                value={filterRating}
                onChange={(e) => {
                  setFilterRating(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterRating('all');
                  setCurrentPage(1);
                  fetchReviews();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* REVIEWS TABLE */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Review</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rating</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Created</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {reviews.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Star className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No reviews found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Reviews will appear here</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    reviews.map((review) => (
                      <tr
                        key={review._id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="px-4 py-4">
                          <div>
                            <p className={`font-medium text-gray-900 dark:text-white truncate max-w-[150px]`}>
                              {review.title}
                            </p>
                            {review.pros && (
                              <p className="text-xs text-green-600 dark:text-green-400 truncate max-w-[150px]">
                                ✅ {review.pros}
                              </p>
                            )}
                            {review.cons && (
                              <p className="text-xs text-red-600 dark:text-red-400 truncate max-w-[150px]">
                                ❌ {review.cons}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                              {review.company?.name?.charAt(0) || 'C'}
                            </div>
                            <span className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[120px]">
                              {review.company?.name || 'Unknown'}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1">
                            {renderStars(review.rating, 3)}
                            <span className={`text-sm font-bold ${ratingColors[review.rating] || 'text-gray-500'}`}>
                              {review.rating}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white truncate max-w-[120px]">
                              {review.isAnonymous ? '🔒 Anonymous' : review.user?.name || 'Unknown'}
                            </p>
                            {!review.isAnonymous && review.user?.email && (
                              <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]">
                                {review.user.email}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                          {formatDate(review.createdAt)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openViewModal(review)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openEditModal(review)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteReview(review._id)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {reviews.length > 0 && (
              <div className="px-4 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {reviews.length} of {totalReviews} reviews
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

        {/* VIEW MODAL */}
        <AnimatePresence>
          {showModal && selectedReview && modalType === 'view' && (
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
                <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="pr-8">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">Review</span>
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                        {selectedReview.isAnonymous ? '🔒 Anonymous' : selectedReview.user?.name}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold">{selectedReview.title}</h2>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                      <div className="flex items-center gap-1">
                        {renderStars(selectedReview.rating, 4)}
                        <span className="font-bold ml-1">{selectedReview.rating}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        {selectedReview.company?.name}
                      </div>
                      <span>•</span>
                      <span>{formatDate(selectedReview.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {selectedReview.pros && (
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Pros</p>
                      <p className="text-sm text-gray-900 dark:text-white">{selectedReview.pros}</p>
                    </div>
                  )}

                  {selectedReview.cons && (
                    <div className="p-3 bg-red-50 dark:bg-red-950/20 rounded-xl border border-red-200 dark:border-red-800">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Cons</p>
                      <p className="text-sm text-gray-900 dark:text-white">{selectedReview.cons}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Recommend</p>
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${recommendColors[selectedReview.recommend] || 'bg-gray-100 text-gray-700'}`}>
                        {recommendLabels[selectedReview.recommend] || selectedReview.recommend}
                      </span>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Rating</p>
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getRatingBadge(selectedReview.rating)}`}>
                        {selectedReview.rating} Stars
                      </span>
                    </div>
                  </div>

                  {selectedReview.company && (
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Company</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
                          {selectedReview.company.name?.charAt(0) || 'C'}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedReview.company.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{selectedReview.company.industry}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button onClick={() => { setModalType('edit'); }} className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-colors flex items-center justify-center gap-2">
                      <Edit className="h-4 w-4" /> Edit Review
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

        {/* EDIT MODAL */}
        <AnimatePresence>
          {showModal && selectedReview && modalType === 'edit' && (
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
                <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Edit className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Edit Review</h2>
                      <p className="text-white/80 text-sm">Update review details</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleUpdateReview(); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                      <input
                        type="text"
                        value={selectedReview.title || ''}
                        onChange={(e) => setSelectedReview({ ...selectedReview, title: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rating *</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setSelectedReview({ ...selectedReview, rating: star })}
                            className="focus:outline-none transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-8 w-8 transition-all ${
                                star <= (selectedReview.rating || 0)
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-sm font-bold text-gray-900 dark:text-white ml-2">
                          {selectedReview.rating || 0}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pros</label>
                      <textarea
                        value={selectedReview.pros || ''}
                        onChange={(e) => setSelectedReview({ ...selectedReview, pros: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="What are the pros?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cons</label>
                      <textarea
                        value={selectedReview.cons || ''}
                        onChange={(e) => setSelectedReview({ ...selectedReview, cons: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="What are the cons?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Recommend</label>
                      <select
                        value={selectedReview.recommend || 'yes'}
                        onChange={(e) => setSelectedReview({ ...selectedReview, recommend: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      >
                        <option value="yes">Yes</option>
                        <option value="maybe">Maybe</option>
                        <option value="no">No</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedReview.isAnonymous || false}
                        onChange={(e) => setSelectedReview({ ...selectedReview, isAnonymous: e.target.checked })}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <label className="text-sm text-gray-700 dark:text-gray-300">Anonymous</label>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => setModalType('view')} className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Back to View
                      </button>
                      <button type="submit" disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : <><Save className="h-4 w-4" /> Save Changes</>}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ADD REVIEW MODAL - WITH DUPLICATE CHECK */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowAddModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Plus className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">
                        {existingReview ? 'Update Review' : 'New Review'}
                      </h2>
                      <p className="text-white/80 text-sm">
                        {existingReview ? 'Update your existing review' : 'Create a new company review'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleCreateOrUpdateReview(); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company *</label>
                      <select
                        value={formData.companyId}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData({ ...formData, companyId: val });
                          if (val) {
                            checkExistingReview(val);
                          } else {
                            setExistingReview(null);
                          }
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        required
                      >
                        <option value="">Select a company...</option>
                        {companies.map((company) => (
                          <option key={company._id} value={company._id}>
                            {company.name} - {company.industry}
                          </option>
                        ))}
                      </select>
                      {existingReview && (
                        <p className="text-sm text-yellow-600 dark:text-yellow-400 mt-1">
                          ⚠️ You already reviewed this company. This will update your existing review.
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Rating *</label>
                      <div className="flex items-center gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setFormData({ ...formData, rating: star })}
                            className="focus:outline-none transition-transform hover:scale-110"
                          >
                            <Star
                              className={`h-8 w-8 transition-all ${
                                star <= formData.rating
                                  ? 'text-yellow-500 fill-yellow-500'
                                  : 'text-gray-300 dark:text-gray-600'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="text-sm font-bold text-gray-900 dark:text-white ml-2">
                          {formData.rating}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="Great place to work!"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Pros</label>
                      <textarea
                        value={formData.pros}
                        onChange={(e) => setFormData({ ...formData, pros: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="What are the pros?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Cons</label>
                      <textarea
                        value={formData.cons}
                        onChange={(e) => setFormData({ ...formData, cons: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="What are the cons?"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Recommend</label>
                      <select
                        value={formData.recommend}
                        onChange={(e) => setFormData({ ...formData, recommend: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      >
                        <option value="yes">Yes</option>
                        <option value="maybe">Maybe</option>
                        <option value="no">No</option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={formData.isAnonymous}
                        onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <label className="text-sm text-gray-700 dark:text-gray-300">Anonymous</label>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => { setShowAddModal(false); resetForm(); }} className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Cancel
                      </button>
                      <button type="submit" disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : <><Save className="h-4 w-4" /> {existingReview ? 'Update Review' : 'Create Review'}</>}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminReviews;