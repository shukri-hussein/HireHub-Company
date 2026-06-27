// src/pages/Dashboards/AdminDashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import SideNav from '../../components/SideNav';
import { 
  LayoutDashboard, Users, Briefcase, Building, 
  FileText, MessageCircle, Bell, Settings, 
  LogOut, Menu, X, PlusCircle, Search,
  Eye, Edit, Trash2, ChevronRight, ArrowRight,
  Loader2, AlertCircle, CheckCircle, Star,
  TrendingUp, Clock, Calendar, DollarSign,
  Award, Shield, UserPlus, FileCheck,
  ClipboardList, BarChart3, PieChart,
  Activity, Mail, Phone, MapPin,
  Filter, Download, Upload, RefreshCw,
  BookOpen, HelpCircle, Tag, Layers,
  Grid, List, Columns, Zap, Sparkles,
  Crown, Medal, Trophy, Gift, Coffee,
  Globe,  Copy, Share2, Send,
  Reply, Archive, Inbox, Clock as ClockIcon,
  MailCheck, MailOpen, ReplyAll, Filter as FilterIcon,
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
  FileCheck as FileCheckIcon,
  Save
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalCompanies: 0,
    totalApplications: 0,
    totalBlogPosts: 0,
    totalFaqs: 0,
    totalContactMessages: 0,
    totalSupportTickets: 0
  });
  const [data, setData] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [formData, setFormData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterStatus, setFilterStatus] = useState('all');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalItems, setTotalItems] = useState(0);

  const API_URL = 'http://localhost:5000/api/admin';

  // Get auth headers
  const getAuthHeaders = () => {
    const token = localStorage.getItem('token');
    return {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    };
  };

  useEffect(() => {
    // Check if user is admin
    if (user && user.role !== 'admin') {
      toast.error('Access denied. Admin only.');
      navigate('/dashboard');
      return;
    }

    // Check token
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch data when tab or page changes
    fetchDashboardData();
  }, [activeTab, currentPage, searchTerm, filterStatus]);

  // ============================================
  // TAB CONFIGURATIONS
  // ============================================
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, color: 'from-blue-500 to-cyan-500' },
    { id: 'users', label: 'Users', icon: Users, color: 'from-purple-500 to-indigo-500' },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, color: 'from-green-500 to-emerald-500' },
    { id: 'companies', label: 'Companies', icon: Building, color: 'from-blue-500 to-cyan-500' },
    { id: 'applications', label: 'Applications', icon: ClipboardList, color: 'from-orange-500 to-red-500' },
    { id: 'blog', label: 'Blog Posts', icon: BookOpen, color: 'from-pink-500 to-rose-500' },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle, color: 'from-yellow-500 to-orange-500' },
    { id: 'career-applications', label: 'Career Apps', icon: UserPlus, color: 'from-indigo-500 to-purple-500' },
    { id: 'internships', label: 'Internships', icon: Award, color: 'from-teal-500 to-cyan-500' },
    { id: 'internship-apps', label: 'Internship Apps', icon: FileCheck, color: 'from-cyan-500 to-blue-500' },
    { id: 'contact-messages', label: 'Contact Messages', icon: MessageCircle, color: 'from-red-500 to-pink-500' },
    { id: 'support-tickets', label: 'Support Tickets', icon: HelpCircle, color: 'from-blue-500 to-indigo-500' },
    { id: 'notifications', label: 'Notifications', icon: Bell, color: 'from-yellow-500 to-amber-500' },
    { id: 'reviews', label: 'Reviews', icon: Star, color: 'from-purple-500 to-pink-500' },
  ];

  // ============================================
  // FETCH DASHBOARD DATA
  // ============================================
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        setLoading(false);
        return;
      }

      const headers = getAuthHeaders();

      if (activeTab === 'overview') {
        // Fetch all stats for overview
        await fetchOverviewData(headers);
      } else {
        // Fetch specific tab data
        await fetchTabData(headers);
      }

    } catch (error) {
      console.error('Error fetching admin data:', error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        navigate('/login');
      } else if (error.response?.status === 403) {
        toast.error('Access denied. Admin privileges required.');
        navigate('/dashboard');
      } else {
        toast.error(error.response?.data?.message || 'Failed to load data');
      }
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH OVERVIEW DATA
  // ============================================
  const fetchOverviewData = async (headers) => {
    try {
      // Fetch main stats
      const statsRes = await axios.get(`${API_URL}/stats`, headers);
      if (statsRes.data.success) {
        setStats(statsRes.data.stats);
      }

      // Fetch recent items (limit 5 each)
      const [usersRes, jobsRes, appsRes] = await Promise.all([
        axios.get(`${API_URL}/users?limit=5`, headers).catch(() => ({ data: { users: [] } })),
        axios.get(`${API_URL}/jobs?limit=5`, headers).catch(() => ({ data: { jobs: [] } })),
        axios.get(`${API_URL}/applications?limit=5`, headers).catch(() => ({ data: { applications: [] } }))
      ]);

      const recentItems = [
        ...(usersRes.data.users || []).map(u => ({ ...u, _type: 'user' })),
        ...(jobsRes.data.jobs || []).map(j => ({ ...j, _type: 'job' })),
        ...(appsRes.data.applications || []).map(a => ({ ...a, _type: 'application' }))
      ];
      
      // Sort by createdAt and get latest 10
      const sorted = recentItems.sort((a, b) => 
        new Date(b.createdAt) - new Date(a.createdAt)
      ).slice(0, 10);
      
      setData(sorted);

    } catch (error) {
      console.log('Overview data fetch error:', error);
      // Use default stats if fetch fails
      setStats({
        totalUsers: 0,
        totalJobs: 0,
        totalCompanies: 0,
        totalApplications: 0,
        totalBlogPosts: 0,
        totalFaqs: 0,
        totalContactMessages: 0,
        totalSupportTickets: 0
      });
      setData([]);
    }
  };

  // ============================================
  // FETCH TAB DATA
  // ============================================
  const fetchTabData = async (headers) => {
    const endpoint = getEndpoint(activeTab);
    if (!endpoint) {
      setData([]);
      setTotalPages(1);
      return;
    }

    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (filterStatus && filterStatus !== 'all') params.append('status', filterStatus);
      params.append('page', currentPage);
      params.append('limit', 10);

      const res = await axios.get(`${API_URL}/${endpoint}?${params.toString()}`, headers);
      
      if (res.data.success) {
        // Handle different response structures
        let items = [];
        let pagination = {};

        if (res.data.data) {
          items = res.data.data;
          pagination = res.data.pagination || {};
        } else if (res.data.items) {
          items = res.data.items;
          pagination = res.data.pagination || {};
        } else if (res.data.users) {
          items = res.data.users;
          pagination = res.data.pagination || {};
        } else if (res.data.jobs) {
          items = res.data.jobs;
          pagination = res.data.pagination || {};
        } else if (res.data.applications) {
          items = res.data.applications;
          pagination = res.data.pagination || {};
        } else if (res.data.faqs) {
          items = res.data.faqs;
          pagination = res.data.pagination || {};
        } else if (res.data.messages) {
          items = res.data.messages;
          pagination = res.data.pagination || {};
        } else if (res.data.tickets) {
          items = res.data.tickets;
          pagination = res.data.pagination || {};
        } else if (res.data.notifications) {
          items = res.data.notifications;
          pagination = res.data.pagination || {};
        } else if (res.data.reviews) {
          items = res.data.reviews;
          pagination = res.data.pagination || {};
        } else if (res.data.blogPosts) {
          items = res.data.blogPosts;
          pagination = res.data.pagination || {};
        } else if (res.data.companies) {
          items = res.data.companies;
          pagination = res.data.pagination || {};
        } else if (Array.isArray(res.data)) {
          items = res.data;
        }

        setData(items || []);
        setTotalPages(pagination.pages || 1);
        setTotalItems(pagination.total || items?.length || 0);
      } else {
        setData([]);
        setTotalPages(1);
        setTotalItems(0);
      }

    } catch (error) {
      console.error(`Error fetching ${activeTab}:`, error);
      setData([]);
      setTotalPages(1);
      setTotalItems(0);
    }
  };

  // ============================================
  // GET ENDPOINT FOR TAB
  // ============================================
  const getEndpoint = (tab) => {
    const endpoints = {
      'users': 'users',
      'jobs': 'jobs',
      'companies': 'companies',
      'applications': 'applications',
      'blog': 'blog',
      'faqs': 'faqs',
      'career-applications': 'career-applications',
      'internships': 'internships',
      'internship-apps': 'internship-applications',
      'contact-messages': 'contact-messages',
      'support-tickets': 'tickets',
      'notifications': 'notifications',
      'reviews': 'reviews'
    };
    return endpoints[tab];
  };

  // ============================================
  // CRUD OPERATIONS
  // ============================================
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item permanently?')) return;

    try {
      const endpoint = getEndpoint(activeTab);
      const res = await axios.delete(`${API_URL}/${endpoint}/${id}`, getAuthHeaders());
      
      if (res.data.success) {
        toast.success('Deleted successfully! 🗑️');
        await fetchDashboardData();
      } else {
        toast.error(res.data.message || 'Failed to delete');
      }
    } catch (error) {
      console.error('Error deleting:', error);
      toast.error(error.response?.data?.message || 'Failed to delete');
    }
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      const endpoint = getEndpoint(activeTab);
      let url = `${API_URL}/${endpoint}/${id}/status`;
      
      // Some endpoints use different URLs for status updates
      if (activeTab === 'companies') {
        url = `${API_URL}/companies/${id}/verify`;
        status = status === 'active' ? true : false;
      } else if (activeTab === 'jobs') {
        url = `${API_URL}/jobs/${id}/featured`;
        status = status === 'active' ? true : false;
      }

      const res = await axios.put(url, { status }, getAuthHeaders());
      
      if (res.data.success) {
        toast.success(`Status updated successfully! ✅`);
        await fetchDashboardData();
      } else {
        toast.error(res.data.message || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  // ============================================
  // MODAL HANDLERS
  // ============================================
  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setFormData({});
    setIsSubmitting(false);
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const endpoint = getEndpoint(activeTab);
      let url = `${API_URL}/${endpoint}`;
      let method = 'post';

      if (modalType === 'edit' && selectedItem?._id) {
        url = `${API_URL}/${endpoint}/${selectedItem._id}`;
        method = 'put';
      }

      // Prepare data based on tab
      let submitData = { ...formData };
      
      // Remove _id if present
      delete submitData._id;
      delete submitData.__v;
      delete submitData.createdAt;
      delete submitData.updatedAt;

      const res = await axios({
        method,
        url,
        data: submitData,
        ...getAuthHeaders()
      });

      if (res.data.success) {
        toast.success(modalType === 'add' ? 'Created successfully! 🎉' : 'Updated successfully! ✅');
        closeModal();
        await fetchDashboardData();
      } else {
        toast.error(res.data.message || 'Failed to save');
      }
    } catch (error) {
      console.error('Error saving:', error);
      toast.error(error.response?.data?.message || 'Failed to save');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // RENDER HELPERS
  // ============================================
  const renderTableRows = () => {
    if (data.length === 0) {
      return (
        <tr>
          <td colSpan="10" className="px-6 py-12 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <AlertCircle className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">No data found</p>
              <p className="text-sm text-gray-400 dark:text-gray-500">Try adjusting your search or filters</p>
            </div>
          </td>
        </tr>
      );
    }

    return data.map((item, index) => {
      const fields = getTableFields(item);
      const isActive = item.status === 'active' || item.status === 'published' || 
                       item.isVerified === true || item.isActive !== false;

      return (
        <motion.tr
          key={item._id || index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.03 }}
          className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
        >
          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-500 dark:text-gray-400">
            {index + 1 + (currentPage - 1) * 10}
          </td>
          {fields.map((field, i) => (
            <td key={i} className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
              {field}
            </td>
          ))}
          <td className="px-6 py-4 whitespace-nowrap">
            <span 
              className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 cursor-pointer transition-all hover:scale-105 ${
                isActive 
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 hover:bg-emerald-200' 
                  : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400 hover:bg-gray-200'
              }`}
              onClick={() => handleStatusUpdate(item._id, isActive ? 'inactive' : 'active')}
            >
              {isActive ? <CheckCircle className="h-3 w-3" /> : <X className="h-3 w-3" />}
              {isActive ? 'Active' : 'Inactive'}
            </span>
          </td>
          <td className="px-6 py-4 whitespace-nowrap">
            <div className="flex items-center gap-1">
              <button
                onClick={() => openModal('view', item)}
                className="p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors text-gray-400 hover:text-blue-600"
                title="View"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                onClick={() => openModal('edit', item)}
                className="p-2 rounded-lg hover:bg-yellow-50 dark:hover:bg-yellow-900/20 transition-colors text-gray-400 hover:text-yellow-600"
                title="Edit"
              >
                <Edit className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(item._id)}
                className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-gray-400 hover:text-red-600"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </td>
        </motion.tr>
      );
    });
  };

  const getTableFields = (item) => {
    const fields = {
      'users': [item.name || item.username || 'N/A', item.email || 'N/A', item.role || 'user'],
      'jobs': [item.title || 'N/A', item.company?.name || item.company || 'N/A', item.location || 'N/A', item.type || 'Full-time'],
      'companies': [item.name || 'N/A', item.industry || 'N/A', item.location || 'N/A'],
      'applications': [item.user?.name || item.name || 'User', item.job?.title || item.job || 'Job', item.status || 'pending'],
      'blog': [item.title || 'N/A', item.author?.name || item.authorName || 'Admin', item.category || 'general'],
      'faqs': [item.question || 'N/A', item.category || 'general'],
      'career-applications': [item.name || 'N/A', item.position || 'N/A', item.experience || 'N/A'],
      'internships': [item.title || 'N/A', item.company?.name || item.company || 'N/A', item.location || 'N/A'],
      'internship-apps': [item.name || 'N/A', item.internship?.title || item.internship || 'N/A'],
      'contact-messages': [item.name || 'N/A', item.email || 'N/A', item.subject || 'N/A'],
      'support-tickets': [item.name || 'N/A', item.subject || 'N/A', item.status || 'new'],
      'notifications': [item.title || 'N/A', item.message?.substring(0, 30) || 'N/A'],
      'reviews': [item.user?.name || item.name || 'User', `⭐ ${item.rating || 0}`, item.title || 'N/A']
    };
    return fields[activeTab] || ['Data not available'];
  };

  // ============================================
  // STAT CARDS
  // ============================================
  const statCards = [
    { label: 'Total Users', value: stats.totalUsers || 0, icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Jobs', value: stats.totalJobs || 0, icon: Briefcase, color: 'from-green-500 to-emerald-500' },
    { label: 'Total Companies', value: stats.totalCompanies || 0, icon: Building, color: 'from-purple-500 to-indigo-500' },
    { label: 'Total Applications', value: stats.totalApplications || 0, icon: ClipboardList, color: 'from-orange-500 to-red-500' },
    { label: 'Blog Posts', value: stats.totalBlogPosts || 0, icon: BookOpen, color: 'from-pink-500 to-rose-500' },
    { label: 'FAQs', value: stats.totalFaqs || 0, icon: HelpCircle, color: 'from-yellow-500 to-orange-500' },
    { label: 'Contact Messages', value: stats.totalContactMessages || 0, icon: MessageCircle, color: 'from-red-500 to-pink-500' },
    { label: 'Support Tickets', value: stats.totalSupportTickets || 0, icon: HelpCircle, color: 'from-blue-500 to-indigo-500' },
  ];

  // ============================================
  // FORM FIELDS RENDERER
  // ============================================
  const renderFormFields = () => {
    switch(activeTab) {
      case 'users':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name *</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Role</label>
              <select
                value={formData.role || 'jobseeker'}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="jobseeker">Job Seeker</option>
                <option value="employer">Employer</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </>
        );
      case 'jobs':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Job Title *</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Company *</label>
              <input
                type="text"
                value={formData.company || ''}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Location</label>
              <input
                type="text"
                value={formData.location || ''}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Job Type</label>
              <select
                value={formData.type || 'Full-time'}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Remote">Remote</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>
          </>
        );
      case 'faqs':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Question *</label>
              <input
                type="text"
                value={formData.question || ''}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Answer *</label>
              <textarea
                value={formData.answer || ''}
                onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                rows="4"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Category</label>
              <select
                value={formData.category || 'general'}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="general">General</option>
                <option value="job-seekers">Job Seekers</option>
                <option value="employers">Employers</option>
                <option value="account">Account</option>
                <option value="billing">Billing</option>
              </select>
            </div>
          </>
        );
      case 'contact-messages':
        return (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Name *</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
              <input
                type="email"
                value={formData.email || ''}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject</label>
              <input
                type="text"
                value={formData.subject || ''}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Message *</label>
              <textarea
                value={formData.message || ''}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="4"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
                required
              />
            </div>
          </>
        );
      default:
        return (
          <div className="text-center py-8 text-gray-500">
            <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Form fields for {activeTab} coming soon</p>
          </div>
        );
    }
  };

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
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Admin Dashboard
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage all aspects of HireHub platform
              </p>
            </div>
            {activeTab !== 'overview' && (
              <button
                onClick={() => openModal('add')}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 flex items-center gap-2 text-sm"
              >
                <PlusCircle className="h-4 w-4" />
                Add New
              </button>
            )}
          </div>

          {/* Tabs Navigation */}
          <div className="flex flex-wrap gap-2 pb-2 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? `bg-gradient-to-r ${tab.color} text-white shadow-lg shadow-blue-500/25 scale-105`
                      : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:scale-105'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  {isActive && (
                    <span className="ml-1 text-xs bg-white/20 px-1.5 py-0.5 rounded-full">Active</span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Stats Cards */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {statCards.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                      </div>
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} p-2.5 text-white shadow-lg`}>
                        <Icon className="w-7 h-7" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Recent Activity - Overview */}
          {activeTab === 'overview' && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-500" />
                  Recent Activity
                </h2>
                <span className="text-xs text-gray-500 dark:text-gray-400">Last {data.length} items</span>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {data.slice(0, 10).map((item, index) => (
                  <div key={index} className="px-6 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold ${
                        item._type === 'user' ? 'bg-blue-500' :
                        item._type === 'job' ? 'bg-green-500' :
                        'bg-orange-500'
                      }`}>
                        {item._type === 'user' ? 'U' : item._type === 'job' ? 'J' : 'A'}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {item.name || item.title || item.email || 'Item'}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{item._type}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      item.status === 'active' || item.isVerified || item.status === 'published'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                    }`}>
                      {item.status || 'Active'}
                    </span>
                  </div>
                ))}
                {data.length === 0 && (
                  <div className="px-6 py-8 text-center text-gray-500">
                    <p>No recent activity</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Search and Filters */}
          {activeTab !== 'overview' && (
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex-1 relative w-full sm:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                {activeTab !== 'overview' && (
                  <select
                    value={filterStatus}
                    onChange={(e) => {
                      setFilterStatus(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-blue-500 dark:text-white"
                  >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="pending">Pending</option>
                  </select>
                )}
                <button
                  onClick={() => {
                    setFilterStatus('all');
                    setSearchTerm('');
                    setCurrentPage(1);
                    fetchDashboardData();
                  }}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  <RefreshCw className="h-4 w-4" />
                  Reset
                </button>
              </div>
            </div>
          )}

          {/* Data Table */}
          {activeTab !== 'overview' && (
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-800/50 border-b border-gray-200 dark:border-gray-700">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">#</th>
                      {activeTab === 'users' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Role</th>
                        </>
                      )}
                      {activeTab === 'jobs' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                        </>
                      )}
                      {activeTab === 'companies' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Industry</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                        </>
                      )}
                      {activeTab === 'applications' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Applicant</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Job</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                        </>
                      )}
                      {activeTab === 'blog' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Author</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                        </>
                      )}
                      {activeTab === 'faqs' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Question</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                        </>
                      )}
                      {activeTab === 'career-applications' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Position</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Experience</th>
                        </>
                      )}
                      {activeTab === 'internships' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                        </>
                      )}
                      {activeTab === 'internship-apps' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Internship</th>
                        </>
                      )}
                      {activeTab === 'contact-messages' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Email</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Subject</th>
                        </>
                      )}
                      {activeTab === 'support-tickets' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Name</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Subject</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                        </>
                      )}
                      {activeTab === 'notifications' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Message</th>
                        </>
                      )}
                      {activeTab === 'reviews' && (
                        <>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">User</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rating</th>
                          <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                        </>
                      )}
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                    {loading ? (
                      <tr>
                        <td colSpan="10" className="px-6 py-12 text-center">
                          <Loader2 className="h-8 w-8 text-blue-600 animate-spin mx-auto" />
                          <p className="text-sm text-gray-500 mt-2">Loading data...</p>
                        </td>
                      </tr>
                    ) : (
                      renderTableRows()
                    )}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Showing page {currentPage} of {totalPages} ({totalItems} total items)
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Previous
                    </button>
                    <span className="text-sm text-gray-600 dark:text-gray-400 px-3">
                      {currentPage} / {totalPages}
                    </span>
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* MODAL */}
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
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    {modalType === 'add' ? (
                      <PlusCircle className="h-6 w-6 text-white" />
                    ) : modalType === 'edit' ? (
                      <Edit className="h-6 w-6 text-white" />
                    ) : (
                      <Eye className="h-6 w-6 text-white" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">
                      {modalType === 'add' ? 'Add New' : modalType === 'edit' ? 'Edit' : 'View'} {activeTab}
                    </h2>
                    <p className="text-white/80 text-sm">
                      {modalType === 'add' ? 'Create a new entry' : modalType === 'edit' ? 'Update existing entry' : 'View details'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6">
                {modalType === 'view' ? (
                  <div className="space-y-4">
                    {Object.entries(formData)
                      .filter(([key]) => !['_id', '__v', 'createdAt', 'updatedAt', 'password'].includes(key))
                      .map(([key, value]) => (
                        <div key={key} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">{key}</p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white mt-0.5">
                            {typeof value === 'object' ? JSON.stringify(value) : value || 'N/A'}
                          </p>
                        </div>
                      ))}
                    <button
                      onClick={closeModal}
                      className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                    >
                      Close
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleModalSubmit} className="space-y-4">
                    {renderFormFields()}

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Status</label>
                      <select
                        value={formData.status || 'active'}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="pending">Pending</option>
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
                        disabled={isSubmitting}
                        className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                        ) : (
                          <><Save className="h-4 w-4" /> {modalType === 'add' ? 'Create' : 'Update'}</>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;