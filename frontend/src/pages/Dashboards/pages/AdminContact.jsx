// src/pages/Admin/AdminContact.jsx - BLUE/CYAN - RESPONSIVE
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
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
  User
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminContact = () => {
  const { user, logout, token } = useAuth();
  
  // ============================================
  // MESSAGES STATE
  // ============================================
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalMessages, setTotalMessages] = useState(0);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filterStatus, setFilterStatus] = useState('all');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    status: 'unread'
  });

  // ============================================
  // CONTACT INFO STATE
  // ============================================
  const [contactInfo, setContactInfo] = useState({
    email: 'kafiadoyow@gmail.com',
    phone: '+252 61 2345678',
    address: 'Mogadishu, Somalia',
    workingHours: 'Mon - Fri: 9AM - 6PM'
  });
  const [showContactModal, setShowContactModal] = useState(false);
  const [contactFormData, setContactFormData] = useState({
    email: '',
    phone: '',
    address: '',
    workingHours: ''
  });

  // ============================================
  // FAQ STATE
  // ============================================
  const [faqs, setFaqs] = useState([]);
  const [showFaqModal, setShowFaqModal] = useState(false);
  const [faqFormData, setFaqFormData] = useState({
    question: '',
    answer: '',
    icon: 'HelpCircle',
    category: 'general'
  });
  const [editingFaq, setEditingFaq] = useState(null);
  const [showFaqDeleteConfirm, setShowFaqDeleteConfirm] = useState(false);
  const [faqToDelete, setFaqToDelete] = useState(null);

  // ============================================
  // STATS STATE
  // ============================================
  const [stats, setStats] = useState({
    total: 0,
    read: 0,
    unread: 0,
    replied: 0,
    totalCompanies: 0,
    totalUsers: 0,
    satisfaction: '98%'
  });

  const statusColors = {
    unread: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    read: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    replied: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    archived: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
  };

  const statusIcons = {
    unread: Mail,
    read: MailCheck,
    replied: ReplyAll,
    archived: Archive
  };

  const statusLabels = {
    unread: 'Unread',
    read: 'Read',
    replied: 'Replied',
    archived: 'Archived'
  };

  const faqIconOptions = [
    'HelpCircle', 'User', 'Shield', 'Building', 'Rocket', 'Heart', 'Sparkles',
    'MessageCircle', 'Users', 'Briefcase', 'Award', 'Star', 'Zap', 'Globe'
  ];

  const categoryOptions = [
    'general', 'job-seekers', 'employers', 'account', 'billing', 'technical', 'support'
  ];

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
    fetchMessages();
    fetchContactInfo();
    fetchFaqs();
    fetchStats();
  }, [currentPage, filterStatus]);

  // ============================================
  // FETCH MESSAGES
  // ============================================
  const fetchMessages = async () => {
    setLoading(true);
    setError(null);
    try {
      const api = getApi();
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm
      };
      
      if (filterStatus !== 'all') {
        params.status = filterStatus;
      }

      const response = await api.get('/admin/contact-messages', { params });
      
      const messagesData = response.data.messages || [];
      setMessages(messagesData);
      setTotalPages(response.data.pagination?.pages || 1);
      setTotalMessages(response.data.pagination?.total || 0);
      
      const readCount = messagesData.filter(m => m.status === 'read').length;
      const unreadCount = messagesData.filter(m => m.status === 'unread').length;
      const repliedCount = messagesData.filter(m => m.status === 'replied').length;
      
      setStats(prev => ({
        ...prev,
        total: messagesData.length || 0,
        read: readCount,
        unread: unreadCount,
        replied: repliedCount
      }));
      
    } catch (error) {
      console.error('Error fetching messages:', error);
      if (error.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Please make sure the backend server is running on http://localhost:5000');
        toast.error('Server not reachable. Please start the backend server.');
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        setError(error.response?.data?.message || 'Failed to fetch messages');
        toast.error('Failed to fetch messages');
      }
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH CONTACT INFO
  // ============================================
  const fetchContactInfo = async () => {
    try {
      const api = getApi();
      const response = await api.get('/contact/info');
      if (response.data.success) {
        const data = response.data.data;
        setContactInfo({
          email: data.email || 'kafiadoyow@gmail.com',
          phone: data.phone || '+252 61 2345678',
          address: data.address || 'Mogadishu, Somalia',
          workingHours: data.workingHours || 'Mon - Fri: 9AM - 6PM'
        });
      }
    } catch (error) {
      console.error('Error fetching contact info:', error);
    }
  };

  // ============================================
  // UPDATE CONTACT INFO
  // ============================================
  const handleUpdateContactInfo = async () => {
    if (!contactFormData.email || !contactFormData.phone || !contactFormData.address || !contactFormData.workingHours) {
      toast.error('Please fill all fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.put('/admin/contact/info', contactFormData);
      if (response.data.success) {
        toast.success('Contact information updated successfully!');
        setContactInfo(contactFormData);
        setShowContactModal(false);
      }
    } catch (error) {
      console.error('Error updating contact info:', error);
      toast.error(error.response?.data?.message || 'Failed to update contact information');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // FETCH FAQS
  // ============================================
  const fetchFaqs = async () => {
    try {
      const api = getApi();
      const response = await api.get('/admin/faqs');
      if (response.data.success) {
        setFaqs(response.data.faqs || []);
      }
    } catch (error) {
      console.error('Error fetching FAQs:', error);
    }
  };

  // ============================================
  // CREATE FAQ
  // ============================================
  const handleCreateFaq = async () => {
    if (!faqFormData.question || !faqFormData.answer) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.post('/admin/faqs', faqFormData);
      if (response.data.success) {
        toast.success('FAQ created successfully!');
        setShowFaqModal(false);
        resetFaqForm();
        await fetchFaqs();
      }
    } catch (error) {
      console.error('Error creating FAQ:', error);
      toast.error(error.response?.data?.message || 'Failed to create FAQ');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // UPDATE FAQ
  // ============================================
  const handleUpdateFaq = async () => {
    if (!editingFaq) return;
    
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.put(`/admin/faqs/${editingFaq._id}`, faqFormData);
      if (response.data.success) {
        toast.success('FAQ updated successfully!');
        setShowFaqModal(false);
        resetFaqForm();
        await fetchFaqs();
      }
    } catch (error) {
      console.error('Error updating FAQ:', error);
      toast.error(error.response?.data?.message || 'Failed to update FAQ');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // DELETE FAQ
  // ============================================
  const handleDeleteFaq = async () => {
    if (!faqToDelete) return;
    
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.delete(`/admin/faqs/${faqToDelete._id}`);
      if (response.data.success) {
        toast.success('FAQ deleted successfully!');
        setShowFaqDeleteConfirm(false);
        setFaqToDelete(null);
        await fetchFaqs();
      }
    } catch (error) {
      console.error('Error deleting FAQ:', error);
      toast.error(error.response?.data?.message || 'Failed to delete FAQ');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditFaqModal = (faq) => {
    setEditingFaq(faq);
    setFaqFormData({
      question: faq.question,
      answer: faq.answer,
      icon: faq.icon || 'HelpCircle',
      category: faq.category || 'general'
    });
    setShowFaqModal(true);
  };

  const resetFaqForm = () => {
    setFaqFormData({
      question: '',
      answer: '',
      icon: 'HelpCircle',
      category: 'general'
    });
    setEditingFaq(null);
  };

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = async () => {
    try {
      const api = getApi();
      const response = await api.get('/admin/stats');
      if (response.data.success) {
        const statsData = response.data.stats;
        setStats(prev => ({
          ...prev,
          totalCompanies: statsData.totalCompanies || 0,
          totalUsers: statsData.totalUsers || 0
        }));
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // ============================================
  // CREATE MESSAGE
  // ============================================
  const handleCreateMessage = async () => {
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.post('/admin/contact-messages', {
        ...formData,
        status: formData.status || 'unread'
      });
      
      toast.success('Message created successfully!');
      setShowAddModal(false);
      resetForm();
      await fetchMessages();
    } catch (error) {
      console.error('Error creating message:', error);
      toast.error(error.response?.data?.message || 'Failed to create message');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // UPDATE MESSAGE STATUS
  // ============================================
  const handleUpdateStatus = async (messageId, newStatus) => {
    try {
      const api = getApi();
      await api.put(`/admin/contact-messages/${messageId}`, {
        status: newStatus
      });
      
      toast.success(`Message ${newStatus} successfully!`);
      await fetchMessages();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  // ============================================
  // REPLY TO MESSAGE
  // ============================================
  const handleReply = async () => {
    if (!replyText || replyText.trim() === '') {
      toast.error('Please enter a reply message');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      await api.post(`/admin/contact-messages/${selectedMessage._id}/reply`, {
        reply: replyText
      });
      
      toast.success('Reply sent successfully!');
      setShowReplyModal(false);
      setReplyText('');
      await fetchMessages();
    } catch (error) {
      console.error('Error sending reply:', error);
      toast.error(error.response?.data?.message || 'Failed to send reply');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // DELETE MESSAGE
  // ============================================
  const handleDeleteMessage = async (messageId) => {
    if (!window.confirm('Are you sure you want to delete this message permanently?')) return;
    
    try {
      const api = getApi();
      await api.delete(`/admin/contact-messages/${messageId}`);
      toast.success('Message deleted successfully!');
      setShowModal(false);
      await fetchMessages();
    } catch (error) {
      console.error('Error deleting message:', error);
      toast.error(error.response?.data?.message || 'Failed to delete message');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      status: 'unread'
    });
  };

  const openViewModal = (message) => {
    setSelectedMessage(message);
    setModalType('view');
    setShowModal(true);
    if (message.status === 'unread') {
      handleUpdateStatus(message._id, 'read');
    }
  };

  const openReplyModal = (message) => {
    setSelectedMessage(message);
    setReplyText('');
    setShowReplyModal(true);
  };

  const openContactModal = () => {
    setContactFormData({
      email: contactInfo.email,
      phone: contactInfo.phone,
      address: contactInfo.address,
      workingHours: contactInfo.workingHours
    });
    setShowContactModal(true);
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

  const getStatusBadge = (status) => {
    const StatusIcon = statusIcons[status] || Mail;
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusColors[status] || statusColors.unread}`}>
        <StatusIcon className="h-3 w-3" />
        {statusLabels[status] || status}
      </span>
    );
  };

  const getFaqIcon = (iconName) => {
    const icons = {
      HelpCircle: HelpCircle,
      User: User,
      Shield: Shield,
      Building: Building,
      Rocket: Rocket,
      Heart: Heart,
      Sparkles: Sparkles,
      MessageCircle: MessageCircle,
      Users: Users,
      Briefcase: Briefcase,
      Award: Award,
      Star: Star,
      Zap: Zap,
      Globe: Globe
    };
    return icons[iconName] || HelpCircle;
  };

  // ============================================
  // STATS DISPLAY - 6 CARDS
  // ============================================
  const statsDisplay = [
    { number: stats.total, label: 'Total Messages', icon: Mail, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.unread, label: 'Unread', icon: MailOpen, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
    { number: stats.read, label: 'Read', icon: MailCheck, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { number: stats.replied, label: 'Replied', icon: ReplyAll, color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50 dark:bg-purple-950/20' },
    { number: stats.totalCompanies || 0, label: 'Verified Companies', icon: BuildingIcon, color: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-50 dark:bg-cyan-950/20' },
    { number: stats.totalUsers || 0, label: 'Active Users', icon: UsersIcon, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' }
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
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Messages...</p>
        </div>
      </div>
    );
  }

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      {/* Sidebar */}
      <SideNav />

      {/* Main Content - w-full responsive */}
      <div className="flex-1 min-w-0">
        
        {/* TOP BAR - BLUE/CYAN */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <Mail className="h-5 w-5 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Contact Manager</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage messages & contact info</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                    <Mail className="h-3 w-3" />
                    {totalMessages} Messages
                  </span>
                  {stats.unread > 0 && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-xs rounded-full animate-pulse">
                      {stats.unread} Unread
                    </span>
                  )}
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
                  <span className="hidden sm:inline">New Message</span>
                </button>

                <button
                  onClick={openContactModal}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm"
                >
                  <Settings className="h-4 w-4" />
                  <span className="hidden lg:inline">Contact Info</span>
                </button>

                <button
                  onClick={() => {
                    resetFaqForm();
                    setEditingFaq(null);
                    setShowFaqModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span className="hidden lg:inline">Add FAQ</span>
                </button>

                <button 
                  onClick={fetchMessages} 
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

        {/* STATS ROW - 6 Cards - Responsive */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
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
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    {typeof stat.number === 'string' ? stat.number : stat.number || 0}
                  </span>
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
                  placeholder="Search by name, email, subject..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      fetchMessages();
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                />
              </div>
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('all');
                  setCurrentPage(1);
                  fetchMessages();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* MESSAGES TABLE - Responsive */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">From</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Subject</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Received</th>
                    <th className="text-left px-4 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {messages.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Mail className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No messages found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Messages will appear here</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    messages.map((message) => (
                      <tr
                        key={message._id}
                        className={`hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${message.status === 'unread' ? 'bg-blue-50/30 dark:bg-blue-950/10' : ''}`}
                      >
                        <td className="px-4 py-4">
                          <div>
                            <p className={`font-medium text-gray-900 dark:text-white ${message.status === 'unread' ? 'font-bold' : ''}`}>
                              {message.name}
                            </p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]">{message.email}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <p className={`text-gray-800 dark:text-gray-200 ${message.status === 'unread' ? 'font-bold' : ''} truncate max-w-[150px]`}>
                            {message.subject || 'No subject'}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[150px]">{message.message}</p>
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(message.status)}
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                          {formatDate(message.createdAt)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openViewModal(message)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openReplyModal(message)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-emerald-600"
                              title="Reply"
                            >
                              <Reply className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteMessage(message._id)}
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

            {messages.length > 0 && (
              <div className="px-4 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {messages.length} of {totalMessages} messages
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

        {/* FAQ SECTION - Responsive */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="px-4 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-5 w-5 text-blue-500" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">FAQs</h2>
                <span className="text-xs text-gray-500 dark:text-gray-400">({faqs.length} questions)</span>
              </div>
              <button
                onClick={() => {
                  resetFaqForm();
                  setEditingFaq(null);
                  setShowFaqModal(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                <Plus className="h-3 w-3" />
                Add FAQ
              </button>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-800">
              {faqs.length === 0 ? (
                <div className="text-center py-8">
                  <HelpCircle className="h-12 w-12 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
                  <p className="text-gray-500 dark:text-gray-400">No FAQs added yet</p>
                </div>
              ) : (
                faqs.slice(0, 5).map((faq) => {
                  const IconComponent = getFaqIcon(faq.icon);
                  return (
                    <div key={faq._id} className="px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 p-1.5 text-white flex-shrink-0">
                          <IconComponent className="h-4 w-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{faq.question}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{faq.answer}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        <button
                          onClick={() => openEditFaqModal(faq)}
                          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                          title="Edit"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setFaqToDelete(faq);
                            setShowFaqDeleteConfirm(true);
                          }}
                          className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-red-600"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
              {faqs.length > 5 && (
                <div className="px-4 py-3 text-center">
                  <span className="text-xs text-gray-500 dark:text-gray-400">+ {faqs.length - 5} more FAQs</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CONTACT INFO SECTION - Responsive */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="px-4 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-blue-500" />
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">Contact Information</h2>
              </div>
              <button
                onClick={openContactModal}
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
              >
                <Edit className="h-3 w-3" />
                Edit Info
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4">
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <Mail className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{contactInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <Phone className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{contactInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <MapPin className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Address</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{contactInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <ClockIcon className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Working Hours</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{contactInfo.workingHours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================
            MODALS - All Modals remain the same
            ============================================ */}
        {/* VIEW MODAL */}
        <AnimatePresence>
          {showModal && selectedMessage && modalType === 'view' && (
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
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">Message</span>
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                        {selectedMessage.status}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold">{selectedMessage.name}</h2>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                      <div className="flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {selectedMessage.email}
                      </div>
                      <span>•</span>
                      <span>{formatDate(selectedMessage.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Subject</p>
                    <p className="font-medium text-gray-900 dark:text-white">{selectedMessage.subject || 'No subject'}</p>
                  </div>

                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Message</p>
                    <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap">{selectedMessage.message}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                      {getStatusBadge(selectedMessage.status)}
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Received</p>
                      <p className="font-medium text-gray-900 dark:text-white">{formatDate(selectedMessage.createdAt)}</p>
                    </div>
                  </div>

                  {selectedMessage.reply && (
                    <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Reply</p>
                      <p className="text-sm text-gray-900 dark:text-white whitespace-pre-wrap">{selectedMessage.reply}</p>
                    </div>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button onClick={() => openReplyModal(selectedMessage)} className="flex-1 px-4 py-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg hover:shadow-lg transition-colors flex items-center justify-center gap-2">
                      <Reply className="h-4 w-4" /> Reply
                    </button>
                    <button onClick={() => { const newStatus = selectedMessage.status === 'archived' ? 'unread' : 'archived'; handleUpdateStatus(selectedMessage._id, newStatus); }} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
                      <Archive className="h-4 w-4" />
                      {selectedMessage.status === 'archived' ? 'Unarchive' : 'Archive'}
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

        {/* REPLY MODAL */}
        <AnimatePresence>
          {showReplyModal && selectedMessage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowReplyModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Reply Modal Content - same as before */}
                <div className="sticky top-0 z-10 bg-gradient-to-r from-emerald-600 to-green-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowReplyModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Reply className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Reply to {selectedMessage.name}</h2>
                      <p className="text-white/80 text-sm">{selectedMessage.email}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl mb-4">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Original Message</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{selectedMessage.message}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Your Reply *</label>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows="6"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all dark:text-white resize-none"
                      placeholder="Write your reply here..."
                      required
                    />
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                    <button onClick={() => setShowReplyModal(false)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      Cancel
                    </button>
                    <button onClick={handleReply} disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                      {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : <><Send className="h-4 w-4" /> Send Reply</>}
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ADD MESSAGE MODAL */}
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
                      <h2 className="text-xl font-bold">New Message</h2>
                      <p className="text-white/80 text-sm">Create a new contact message</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleCreateMessage(); }} className="space-y-4">
                    {/* Form fields - same as before */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          placeholder="John Doe"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Subject</label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="Inquiry about jobs"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message *</label>
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows="4"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="Write your message..."
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      >
                        <option value="unread">Unread</option>
                        <option value="read">Read</option>
                        <option value="replied">Replied</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => setShowAddModal(false)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Cancel
                      </button>
                      <button type="submit" disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Creating...</> : <><Plus className="h-4 w-4" /> Create Message</>}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CONTACT INFO MODAL */}
        <AnimatePresence>
          {showContactModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowContactModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Contact Info Modal - same as before */}
                <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowContactModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <Settings className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">Edit Contact Info</h2>
                      <p className="text-white/80 text-sm">Update contact information</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleUpdateContactInfo(); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email *</label>
                      <input
                        type="email"
                        value={contactFormData.email}
                        onChange={(e) => setContactFormData({ ...contactFormData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="support@hirehub.com"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone *</label>
                      <input
                        type="text"
                        value={contactFormData.phone}
                        onChange={(e) => setContactFormData({ ...contactFormData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="+252 61 2345678"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Address *</label>
                      <input
                        type="text"
                        value={contactFormData.address}
                        onChange={(e) => setContactFormData({ ...contactFormData, address: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="Mogadishu, Somalia"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Working Hours *</label>
                      <input
                        type="text"
                        value={contactFormData.workingHours}
                        onChange={(e) => setContactFormData({ ...contactFormData, workingHours: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="Mon - Fri: 9AM - 6PM"
                        required
                      />
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => setShowContactModal(false)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Cancel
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

        {/* FAQ MODAL */}
        <AnimatePresence>
          {showFaqModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowFaqModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                  <button onClick={() => setShowFaqModal(false)} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                    <X className="h-5 w-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      <HelpCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">{editingFaq ? 'Edit FAQ' : 'Add New FAQ'}</h2>
                      <p className="text-white/80 text-sm">{editingFaq ? 'Update FAQ details' : 'Create a new FAQ'}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); editingFaq ? handleUpdateFaq() : handleCreateFaq(); }} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Question *</label>
                      <input
                        type="text"
                        value={faqFormData.question}
                        onChange={(e) => setFaqFormData({ ...faqFormData, question: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        placeholder="What is HireHub?"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Answer *</label>
                      <textarea
                        value={faqFormData.answer}
                        onChange={(e) => setFaqFormData({ ...faqFormData, answer: e.target.value })}
                        rows="3"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                        placeholder="HireHub is a leading job platform..."
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Icon</label>
                        <select
                          value={faqFormData.icon}
                          onChange={(e) => setFaqFormData({ ...faqFormData, icon: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          {faqIconOptions.map((icon) => (
                            <option key={icon} value={icon}>{icon}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
                        <select
                          value={faqFormData.category}
                          onChange={(e) => setFaqFormData({ ...faqFormData, category: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          {categoryOptions.map((cat) => (
                            <option key={cat} value={cat}>{cat.replace('-', ' ')}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => setShowFaqModal(false)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Cancel
                      </button>
                      <button type="submit" disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                        {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : <><Save className="h-4 w-4" /> {editingFaq ? 'Update' : 'Create'} FAQ</>}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FAQ DELETE CONFIRM */}
        <AnimatePresence>
          {showFaqDeleteConfirm && faqToDelete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowFaqDeleteConfirm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 50 }}
                className="relative max-w-md w-full bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertTriangle className="h-8 w-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Delete FAQ</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Are you sure you want to delete this FAQ?<br />
                    <span className="font-medium text-gray-800 dark:text-gray-200">"{faqToDelete.question}"</span>
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => setShowFaqDeleteConfirm(false)} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      Cancel
                    </button>
                    <button onClick={handleDeleteFaq} disabled={isSubmitting} className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
                      {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Deleting...</> : <><Trash2 className="h-4 w-4" /> Delete</>}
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

export default AdminContact;