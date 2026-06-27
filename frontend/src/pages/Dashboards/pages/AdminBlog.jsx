// src/pages/Admin/AdminBlog.jsx - BLUE/CYAN ONLY - WITH SAVES STATS
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  RefreshCw,
  Calendar,
  Clock,
  Heart,
  BookOpen,
  Share2,
  Filter,
  X,
  Loader2,
  Save,
  Building,
  User,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Users,
  Settings,
  Bell,
  Star,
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
  Building2,
  Layers,
  Crown,
  Medal,
  Trophy,
  Verified,
  Mail,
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
  ExternalLink,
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
  ShieldCheck,
  ShieldAlert,
  ShieldOff,
  ShieldQuestion,
  ShieldHalf,
  ShieldPlus,
  ShieldMinus,
  ShieldEllipsis,
  ShieldBan,
  ShieldClose,
  Menu,
  LayoutDashboard
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminBlog = () => {
  const { user, logout, token } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterFeatured, setFilterFeatured] = useState('all');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [companies, setCompanies] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    featured: 0,
    views: 0,
    likes: 0,
    saves: 0,
    shares: 0
  });
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'career-advice',
    companyId: '',
    tags: '',
    featured: false,
    readTime: 5,
    authorRole: 'Contributor'
  });

  const categories = [
    { value: 'all', label: 'All Categories', icon: BookOpen },
    { value: 'company-news', label: 'Company News', icon: Building },
    { value: 'career-advice', label: 'Career Advice', icon: TrendingUp },
    { value: 'interview-tips', label: 'Interview Tips', icon: MessageCircle },
    { value: 'resume-tips', label: 'Resume Tips', icon: Award },
    { value: 'job-search', label: 'Job Search', icon: Search },
    { value: 'workplace', label: 'Workplace Culture', icon: Users },
    { value: 'salary', label: 'Salary & Benefits', icon: Star },
    { value: 'success-stories', label: 'Success Stories', icon: Rocket },
  ];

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
    fetchPosts();
    fetchCompanies();
  }, [currentPage, filterCategory, filterFeatured]);

  const fetchCompanies = async () => {
    try {
      const api = getApi();
      const response = await api.get('/companies?limit=100');
      setCompanies(response.data.companies || []);
    } catch (error) {
      console.error('Error fetching companies:', error);
    }
  };

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const api = getApi();
      
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm
      };
      
      if (filterCategory !== 'all') {
        params.category = filterCategory;
      }
      
      if (filterFeatured !== 'all') {
        params.featured = filterFeatured === 'true';
      }

      const response = await api.get('/admin/blog', { params });
      
      const postsData = response.data.posts || [];
      setPosts(postsData);
      setTotalPages(response.data.pagination?.pages || 1);
      setTotalPosts(response.data.pagination?.total || 0);
      
      const totalViews = postsData.reduce((acc, p) => acc + (p.views || 0), 0);
      const totalLikes = postsData.reduce((acc, p) => acc + (p.likeCount || 0), 0);
      const totalSaves = postsData.reduce((acc, p) => acc + (p.saveCount || 0), 0);
      const totalShares = postsData.reduce((acc, p) => acc + (p.shares || 0), 0);
      const featuredCount = postsData.filter(p => p.featured).length;
      
      setStats({
        total: postsData.length || 0,
        featured: featuredCount,
        views: totalViews,
        likes: totalLikes,
        saves: totalSaves,
        shares: totalShares
      });
      
    } catch (error) {
      console.error('Error fetching posts:', error);
      if (error.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Please make sure the backend server is running on http://localhost:5000');
        toast.error('Server not reachable. Please start the backend server.');
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        setError(error.response?.data?.message || 'Failed to fetch posts');
        toast.error('Failed to fetch posts');
      }
      setPosts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!formData.title || !formData.excerpt || !formData.content || !formData.category) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.post('/blog', {
        ...formData,
        tags: formData.tags ? formData.tags.split(',').map(t => t.trim()) : []
      });
      
      toast.success('Blog post created successfully!');
      setShowAddModal(false);
      resetForm();
      await fetchPosts();
    } catch (error) {
      console.error('Error creating post:', error);
      toast.error(error.response?.data?.message || 'Failed to create post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdatePost = async () => {
    if (!selectedPost) return;
    
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.put(`/blog/${selectedPost._id}`, {
        ...selectedPost,
        tags: selectedPost.tags || []
      });
      
      toast.success('Blog post updated successfully!');
      setShowModal(false);
      await fetchPosts();
    } catch (error) {
      console.error('Error updating post:', error);
      toast.error(error.response?.data?.message || 'Failed to update post');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this blog post permanently?')) return;
    
    try {
      const api = getApi();
      await api.delete(`/blog/${postId}`);
      toast.success('Blog post deleted successfully!');
      setShowModal(false);
      await fetchPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
      toast.error(error.response?.data?.message || 'Failed to delete post');
    }
  };

  const handleToggleFeatured = async (postId, currentFeatured) => {
    try {
      const api = getApi();
      const response = await api.put(`/blog/${postId}`, {
        featured: !currentFeatured
      });
      
      toast.success(`Post ${!currentFeatured ? 'featured' : 'unfeatured'} successfully!`);
      await fetchPosts();
    } catch (error) {
      console.error('Error toggling featured:', error);
      toast.error(error.response?.data?.message || 'Failed to toggle featured');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      category: 'career-advice',
      companyId: '',
      tags: '',
      featured: false,
      readTime: 5,
      authorRole: 'Contributor'
    });
  };

  const openViewModal = (post) => {
    setSelectedPost(post);
    setModalType('view');
    setShowModal(true);
  };

  const openEditModal = (post) => {
    setSelectedPost(post);
    setModalType('edit');
    setShowModal(true);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      'company-news': '🏢',
      'career-advice': '📈',
      'interview-tips': '🎯',
      'resume-tips': '📝',
      'job-search': '🔍',
      'workplace': '👥',
      'salary': '💰',
      'success-stories': '🚀',
    };
    return emojis[category] || '📰';
  };

  const getCategoryBadge = (category) => {
    const colors = {
      'company-news': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'career-advice': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      'interview-tips': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'resume-tips': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      'job-search': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'workplace': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      'salary': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      'success-stories': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    };
    return colors[category] || 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-400';
  };

  const getCategoryGradient = () => 'from-blue-500 to-cyan-500';

  const statsDisplay = [
    { number: stats.total, label: 'Total Posts', icon: FileText, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.featured, label: 'Featured', icon: Star, color: 'from-amber-500 to-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
    { number: formatNumber(stats.views), label: 'Total Views', icon: Eye, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: formatNumber(stats.likes), label: 'Total Likes', icon: Heart, color: 'from-rose-500 to-pink-500', bg: 'bg-rose-50 dark:bg-rose-950/20' },
    { number: formatNumber(stats.saves), label: 'Total Saves', icon: BookOpen, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { number: formatNumber(stats.shares), label: 'Total Shares', icon: Share2, color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50 dark:bg-purple-950/20' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Blog Posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      <SideNav />

      <div className="flex-1">
        
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Blog Manager</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all blog posts</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                  <FileText className="h-3 w-3" />
                  {totalPosts} Posts
                </span>
                {stats.featured > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-xs rounded-full">
                    <Star className="h-3 w-3" />
                    {stats.featured} Featured
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    resetForm();
                    setShowAddModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 text-sm"
                >
                  <Plus className="h-4 w-4" />
                  New Post
                </button>

                <button 
                  onClick={fetchPosts} 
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

        {/* STATS ROW - 6 Cards */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {statsDisplay.map((stat, index) => (
              <div
                key={index}
                className={`${stat.bg} rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50 group hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} p-2 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xl font-bold text-gray-900 dark:text-white">{stat.number}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{stat.label}</p>
              </div>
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
                  placeholder="Search posts by title, author..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      fetchPosts();
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => {
                  setFilterCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Categories</option>
                {categories.filter(c => c.value !== 'all').map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
              <select
                value={filterFeatured}
                onChange={(e) => {
                  setFilterFeatured(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Posts</option>
                <option value="true">Featured Only</option>
                <option value="false">Not Featured</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterCategory('all');
                  setFilterFeatured('all');
                  setCurrentPage(1);
                  fetchPosts();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* POSTS TABLE */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Post</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Stats</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Featured</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Published</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {posts.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <FileText className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No blog posts found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Create your first blog post</p>
                          <button
                            onClick={() => {
                              resetForm();
                              setShowAddModal(true);
                            }}
                            className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            <Plus className="h-4 w-4 inline mr-2" />
                            Create Post
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    posts.map((post) => (
                      <tr
                        key={post._id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white line-clamp-1">{post.title}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                                {post.authorAvatar || 'A'}
                              </div>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{post.authorName}</span>
                              <span className="text-xs text-gray-300">•</span>
                              <span className="text-xs text-gray-400">{post.readTime || 5}m read</span>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getCategoryBadge(post.category)}`}>
                            {getCategoryEmoji(post.category)} {post.category?.replace('-', ' ')}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Eye className="h-3 w-3" />
                              {formatNumber(post.views || 0)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Heart className="h-3 w-3" />
                              {formatNumber(post.likeCount || 0)}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-3 w-3" />
                              {formatNumber(post.saveCount || 0)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Share2 className="h-3 w-3" />
                              {formatNumber(post.shares || 0)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleToggleFeatured(post._id, post.featured)}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                              post.featured
                                ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 hover:bg-yellow-200'
                                : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200'
                            }`}
                          >
                            {post.featured ? '⭐ Featured' : 'Not Featured'}
                          </button>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                          {formatDate(post.createdAt)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openViewModal(post)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openEditModal(post)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeletePost(post._id)}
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

            {posts.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {posts.length} of {totalPosts} posts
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

        {/* VIEW MODAL - Like Frontend Blog.jsx */}
        <AnimatePresence>
          {showModal && selectedPost && modalType === 'view' && (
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
                <div className={`sticky top-0 z-10 bg-gradient-to-r ${getCategoryGradient()} p-6 text-white rounded-t-2xl`}>
                  <button
                    onClick={() => setShowModal(false)}
                    className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                  <div className="pr-8">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                        {getCategoryEmoji(selectedPost.category)} {selectedPost.category?.replace('-', ' ')}
                      </span>
                      {selectedPost.companyName && (
                        <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                          <Building className="h-3 w-3" />
                          {selectedPost.companyName}
                        </span>
                      )}
                      {selectedPost.featured && (
                        <span className="bg-yellow-500/30 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold">{selectedPost.title}</h2>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                      <div className="flex items-center gap-1">
                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">
                          {selectedPost.authorAvatar || 'A'}
                        </div>
                        {selectedPost.authorName}
                      </div>
                      <span>•</span>
                      <span>{formatDate(selectedPost.createdAt)}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {selectedPost.readTime || 5} min read
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {formatNumber(selectedPost.views || 0)} views
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selectedPost.tags?.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="prose prose-blue max-w-none">
                    <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                      {selectedPost.content}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Heart className="h-4 w-4 text-rose-500" />
                      <span>{formatNumber(selectedPost.likeCount || 0)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <BookOpen className="h-4 w-4 text-emerald-500" />
                      <span>{formatNumber(selectedPost.saveCount || 0)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Share2 className="h-4 w-4 text-purple-500" />
                      <span>{formatNumber(selectedPost.shares || 0)}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <Eye className="h-4 w-4 text-blue-500" />
                      <span>{formatNumber(selectedPost.views || 0)}</span>
                    </div>
                  </div>

                  {selectedPost.companyName && (
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 mt-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                        <Building className="h-4 w-4 text-blue-600" />
                        About {selectedPost.companyName}
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {selectedPost.companyName} is one of Somalia's leading employers, offering exciting career opportunities across multiple sectors.
                      </p>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      onClick={() => setModalType('edit')}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <Edit className="h-4 w-4" /> Edit Post
                    </button>
                    <button
                      onClick={() => setShowModal(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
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
          {showModal && selectedPost && modalType === 'edit' && (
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
                <div className={`sticky top-0 z-10 bg-gradient-to-r ${getCategoryGradient()} p-6 text-white rounded-t-2xl`}>
                  <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Edit className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Edit Post</h2>
                      <p className="text-white/80 text-sm">Update blog post details</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleUpdatePost(); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                      <input
                        type="text"
                        value={selectedPost.title || ''}
                        onChange={(e) => setSelectedPost({ ...selectedPost, title: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Excerpt *</label>
                      <textarea
                        value={selectedPost.excerpt || ''}
                        onChange={(e) => setSelectedPost({ ...selectedPost, excerpt: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content *</label>
                      <textarea
                        value={selectedPost.content || ''}
                        onChange={(e) => setSelectedPost({ ...selectedPost, content: e.target.value })}
                        rows="6"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category *</label>
                        <select
                          value={selectedPost.category || 'career-advice'}
                          onChange={(e) => setSelectedPost({ ...selectedPost, category: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          {categories.filter(c => c.value !== 'all').map((cat) => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Read Time (min)</label>
                        <input
                          type="number"
                          value={selectedPost.readTime || 5}
                          onChange={(e) => setSelectedPost({ ...selectedPost, readTime: parseInt(e.target.value) })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="1"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tags (comma separated)</label>
                      <input
                        type="text"
                        value={selectedPost.tags ? selectedPost.tags.join(', ') : ''}
                        onChange={(e) => setSelectedPost({ ...selectedPost, tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean) })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="career, growth, tips"
                      />
                    </div>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={selectedPost.featured || false}
                          onChange={(e) => setSelectedPost({ ...selectedPost, featured: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <Star className="h-4 w-4 text-yellow-500" /> Featured Post
                      </label>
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

        {/* ADD POST MODAL */}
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
                <div className={`sticky top-0 z-10 bg-gradient-to-r ${getCategoryGradient()} p-6 text-white rounded-t-2xl`}>
                  <button onClick={() => setShowAddModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Plus className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Create New Post</h2>
                      <p className="text-white/80 text-sm">Share career insights with your audience</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleCreatePost(); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="What is the future of remote work?"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Excerpt *</label>
                      <textarea
                        value={formData.excerpt}
                        onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                        rows="2"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="A brief summary of your post..."
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Content *</label>
                      <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        rows="6"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="Write your full article here..."
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          {categories.filter(c => c.value !== 'all').map((cat) => (
                            <option key={cat.value} value={cat.value}>{cat.label}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company (Optional)</label>
                        <select
                          value={formData.companyId}
                          onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          <option value="">No Company</option>
                          {companies.map((company) => (
                            <option key={company._id} value={company._id}>{company.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Read Time (min)</label>
                        <input
                          type="number"
                          value={formData.readTime}
                          onChange={(e) => setFormData({ ...formData, readTime: parseInt(e.target.value) || 5 })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Author Role</label>
                        <input
                          type="text"
                          value={formData.authorRole}
                          onChange={(e) => setFormData({ ...formData, authorRole: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          placeholder="Contributor"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Tags (comma separated)</label>
                      <input
                        type="text"
                        value={formData.tags}
                        onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="career, growth, remote work"
                      />
                    </div>

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={formData.featured}
                          onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <Star className="h-4 w-4 text-yellow-500" /> Feature this post
                      </label>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Cancel
                      </button>
                      <button type="submit" disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating...</> : <><Plus className="h-4 w-4" /> Create Post</>}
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

export default AdminBlog;