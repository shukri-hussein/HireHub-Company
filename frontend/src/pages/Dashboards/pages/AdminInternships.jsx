// src/pages/Admin/AdminInternships.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  RefreshCw,
  X,
  Loader2,
  Save,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Building,
  MapPin,
  Clock,
  DollarSign,
  Users,
  Star,
  Globe,
  Check,
  PlusCircle,
  AlertTriangle,
  Calendar
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminInternships = () => {
  const { user, logout, token } = useAuth();
  const API_URL = 'http://localhost:5000/api';

  // ============================================
  // STATE
  // ============================================
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalInternships, setTotalInternships] = useState(0);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filterStatus, setFilterStatus] = useState('all');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [internshipToDelete, setInternshipToDelete] = useState(null);

  // ============================================
  // FORM STATE - Matches Internship Model
  // ============================================
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    locationType: 'on-site',
    type: 'Unpaid',
    stipend: {
      amount: 0,
      currency: 'USD',
      isNegotiable: false
    },
    duration: '3 months',
    startDate: '',
    endDate: '',
    description: '',
    requirements: [],
    responsibilities: [],
    skills: [],
    education: 'Not Required',
    fieldOfStudy: '',
    category: 'Technology',
    tags: [],
    status: 'active',
    isFeatured: false,
    deadline: '',
    postedDate: new Date().toISOString().split('T')[0]
  });

  // ============================================
  // STATS STATE
  // ============================================
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    featured: 0,
    applications: 0,
    paid: 0,
    remote: 0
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
    fetchInternships();
    fetchStats();
  }, [currentPage, filterStatus, searchTerm]);

  // ============================================
  // FETCH INTERNSHIPS
  // ============================================
  const fetchInternships = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', currentPage);
      params.append('limit', 10);
      if (searchTerm) params.append('search', searchTerm);
      if (filterStatus !== 'all') params.append('status', filterStatus);

      const response = await axios.get(
        `${API_URL}/admin/internships?${params.toString()}`,
        getAuthHeaders()
      );

      if (response.data.success) {
        const data = response.data.internships || [];
        setInternships(data);
        setTotalPages(response.data.pagination?.pages || 1);
        setTotalInternships(response.data.pagination?.total || data.length);
      } else {
        setInternships([]);
        setTotalPages(1);
        setTotalInternships(0);
      }
    } catch (error) {
      console.error('Error fetching internships:', error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        const msg = error.response?.data?.message || 'Failed to fetch internships';
        setError(msg);
        toast.error(msg);
      }
      setInternships([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH STATS
  // ============================================
  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/internships/stats`, getAuthHeaders());
      if (response.data.success) {
        const data = response.data.stats;
        setStats({
          total: data.total || 0,
          active: data.active || 0,
          featured: data.featured || 0,
          applications: data.applications || 0,
          paid: data.paid || 0,
          remote: data.remote || 0
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // ============================================
  // CREATE INTERNSHIP - SAXAN
  // ============================================
  const handleCreateInternship = async () => {
    // Validate required fields
    const requiredFields = [
      { field: 'title', label: 'Title' },
      { field: 'company', label: 'Company' },
      { field: 'location', label: 'Location' },
      { field: 'description', label: 'Description' },
      { field: 'category', label: 'Category' },
      { field: 'deadline', label: 'Application deadline' },
      { field: 'startDate', label: 'Start date' },
      { field: 'endDate', label: 'End date' },
      { field: 'duration', label: 'Duration' }
    ];

    for (const { field, label } of requiredFields) {
      if (!formData[field] || formData[field] === '') {
        toast.error(`${label} is required`);
        return;
      }
    }

    if (formData.description.length < 50) {
      toast.error('Description must be at least 50 characters');
      return;
    }

    setIsSubmitting(true);
    try {
      const submitData = {
        title: formData.title.trim(),
        company: formData.company.trim(),
        location: formData.location.trim(),
        locationType: formData.locationType || 'on-site',
        type: formData.type || 'Unpaid',
        stipend: {
          amount: formData.stipend?.amount || 0,
          currency: formData.stipend?.currency || 'USD',
          isNegotiable: formData.stipend?.isNegotiable || false
        },
        duration: formData.duration,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description.trim(),
        requirements: formData.requirements || [],
        responsibilities: formData.responsibilities || [],
        skills: formData.skills || [],
        education: formData.education || 'Not Required',
        fieldOfStudy: formData.fieldOfStudy || '',
        category: formData.category,
        tags: formData.tags || [],
        status: formData.status || 'active',
        isFeatured: formData.isFeatured || false,
        deadline: formData.deadline,
        postedDate: formData.postedDate || new Date().toISOString().split('T')[0]
      };

      console.log('📤 Creating internship:', submitData);

      const response = await axios.post(
        `${API_URL}/admin/internships`,
        submitData,
        getAuthHeaders()
      );

      if (response.data.success) {
        toast.success('Internship created successfully! 🎉');
        setShowModal(false);
        resetForm();
        await fetchInternships();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to create internship');
      }
    } catch (error) {
      console.error('❌ Error creating internship:', error);
      if (error.response?.data?.errors) {
        const messages = Object.values(error.response.data.errors).join('\n');
        toast.error(`Validation failed:\n${messages}`);
      } else {
        toast.error(error.response?.data?.message || 'Failed to create internship');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // UPDATE INTERNSHIP - SAXAN
  // ============================================
  const handleUpdateInternship = async () => {
    if (!selectedInternship) return;

    // Validate required fields
    const requiredFields = [
      { field: 'title', label: 'Title' },
      { field: 'company', label: 'Company' },
      { field: 'location', label: 'Location' },
      { field: 'description', label: 'Description' },
      { field: 'category', label: 'Category' },
      { field: 'deadline', label: 'Application deadline' },
      { field: 'startDate', label: 'Start date' },
      { field: 'endDate', label: 'End date' },
      { field: 'duration', label: 'Duration' }
    ];

    for (const { field, label } of requiredFields) {
      if (!formData[field] || formData[field] === '') {
        toast.error(`${label} is required`);
        return;
      }
    }

    if (formData.description.length < 50) {
      toast.error('Description must be at least 50 characters');
      return;
    }

    setIsSubmitting(true);
    try {
      const submitData = {
        title: formData.title.trim(),
        company: formData.company.trim(),
        location: formData.location.trim(),
        locationType: formData.locationType || 'on-site',
        type: formData.type || 'Unpaid',
        stipend: {
          amount: formData.stipend?.amount || 0,
          currency: formData.stipend?.currency || 'USD',
          isNegotiable: formData.stipend?.isNegotiable || false
        },
        duration: formData.duration,
        startDate: formData.startDate,
        endDate: formData.endDate,
        description: formData.description.trim(),
        requirements: formData.requirements || [],
        responsibilities: formData.responsibilities || [],
        skills: formData.skills || [],
        education: formData.education || 'Not Required',
        fieldOfStudy: formData.fieldOfStudy || '',
        category: formData.category,
        tags: formData.tags || [],
        status: formData.status || 'active',
        isFeatured: formData.isFeatured || false,
        deadline: formData.deadline,
        postedDate: formData.postedDate || new Date().toISOString().split('T')[0]
      };

      console.log('📤 Updating internship:', submitData);

      const response = await axios.put(
        `${API_URL}/admin/internships/${selectedInternship._id}`,
        submitData,
        getAuthHeaders()
      );

      if (response.data.success) {
        toast.success('Internship updated successfully! ✅');
        setShowModal(false);
        resetForm();
        await fetchInternships();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to update internship');
      }
    } catch (error) {
      console.error('❌ Error updating internship:', error);
      if (error.response?.data?.errors) {
        const messages = Object.values(error.response.data.errors).join('\n');
        toast.error(`Validation failed:\n${messages}`);
      } else {
        toast.error(error.response?.data?.message || 'Failed to update internship');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // DELETE INTERNSHIP
  // ============================================
  const handleDeleteInternship = async () => {
    if (!internshipToDelete) return;

    setIsSubmitting(true);
    try {
      const response = await axios.delete(
        `${API_URL}/admin/internships/${internshipToDelete._id}`,
        getAuthHeaders()
      );

      if (response.data.success) {
        toast.success('Internship deleted successfully! 🗑️');
        setShowDeleteConfirm(false);
        setInternshipToDelete(null);
        await fetchInternships();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to delete internship');
      }
    } catch (error) {
      console.error('Error deleting internship:', error);
      toast.error(error.response?.data?.message || 'Failed to delete internship');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // TOGGLE FEATURED
  // ============================================
  const handleToggleFeatured = async (internship) => {
    try {
      const response = await axios.put(
        `${API_URL}/admin/internships/${internship._id}/featured`,
        { isFeatured: !internship.isFeatured },
        getAuthHeaders()
      );

      if (response.data.success) {
        toast.success(`Internship ${internship.isFeatured ? 'unfeatured' : 'featured'}!`);
        await fetchInternships();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to toggle featured status');
      }
    } catch (error) {
      console.error('Error toggling featured:', error);
      toast.error(error.response?.data?.message || 'Failed to toggle featured');
    }
  };

  // ============================================
  // TOGGLE ACTIVE
  // ============================================
  const handleToggleActive = async (internship) => {
    try {
      const newStatus = internship.status === 'active' ? 'closed' : 'active';
      const response = await axios.put(
        `${API_URL}/admin/internships/${internship._id}/status`,
        { status: newStatus },
        getAuthHeaders()
      );

      if (response.data.success) {
        toast.success(`Internship ${newStatus === 'active' ? 'activated' : 'deactivated'}!`);
        await fetchInternships();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to toggle status');
      }
    } catch (error) {
      console.error('Error toggling status:', error);
      toast.error(error.response?.data?.message || 'Failed to toggle status');
    }
  };

  // ============================================
  // UTILITY FUNCTIONS
  // ============================================
  const resetForm = () => {
    setFormData({
      title: '',
      company: '',
      location: '',
      locationType: 'on-site',
      type: 'Unpaid',
      stipend: {
        amount: 0,
        currency: 'USD',
        isNegotiable: false
      },
      duration: '3 months',
      startDate: '',
      endDate: '',
      description: '',
      requirements: [],
      responsibilities: [],
      skills: [],
      education: 'Not Required',
      fieldOfStudy: '',
      category: 'Technology',
      tags: [],
      status: 'active',
      isFeatured: false,
      deadline: '',
      postedDate: new Date().toISOString().split('T')[0]
    });
    setSelectedInternship(null);
  };

  const openViewModal = (internship) => {
    setSelectedInternship(internship);
    setFormData({
      title: internship.title || '',
      company: internship.company || '',
      location: internship.location || '',
      locationType: internship.locationType || 'on-site',
      type: internship.type || 'Unpaid',
      stipend: internship.stipend || { amount: 0, currency: 'USD', isNegotiable: false },
      duration: internship.duration || '3 months',
      startDate: internship.startDate ? new Date(internship.startDate).toISOString().split('T')[0] : '',
      endDate: internship.endDate ? new Date(internship.endDate).toISOString().split('T')[0] : '',
      description: internship.description || '',
      requirements: internship.requirements || [],
      responsibilities: internship.responsibilities || [],
      skills: internship.skills || [],
      education: internship.education || 'Not Required',
      fieldOfStudy: internship.fieldOfStudy || '',
      category: internship.category || 'Technology',
      tags: internship.tags || [],
      status: internship.status || 'active',
      isFeatured: internship.isFeatured || false,
      deadline: internship.deadline ? new Date(internship.deadline).toISOString().split('T')[0] : '',
      postedDate: internship.postedDate ? new Date(internship.postedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    });
    setModalType('view');
    setShowModal(true);
  };

  const openEditModal = (internship) => {
    setSelectedInternship(internship);
    setFormData({
      title: internship.title || '',
      company: internship.company || '',
      location: internship.location || '',
      locationType: internship.locationType || 'on-site',
      type: internship.type || 'Unpaid',
      stipend: internship.stipend || { amount: 0, currency: 'USD', isNegotiable: false },
      duration: internship.duration || '3 months',
      startDate: internship.startDate ? new Date(internship.startDate).toISOString().split('T')[0] : '',
      endDate: internship.endDate ? new Date(internship.endDate).toISOString().split('T')[0] : '',
      description: internship.description || '',
      requirements: internship.requirements || [],
      responsibilities: internship.responsibilities || [],
      skills: internship.skills || [],
      education: internship.education || 'Not Required',
      fieldOfStudy: internship.fieldOfStudy || '',
      category: internship.category || 'Technology',
      tags: internship.tags || [],
      status: internship.status || 'active',
      isFeatured: internship.isFeatured || false,
      deadline: internship.deadline ? new Date(internship.deadline).toISOString().split('T')[0] : '',
      postedDate: internship.postedDate ? new Date(internship.postedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]
    });
    setModalType('edit');
    setShowModal(true);
  };

  const openAddModal = () => {
    resetForm();
    setModalType('add');
    setShowModal(true);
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

  const getStatusBadge = (internship) => {
    const status = internship.status || 'draft';
    const colors = {
      active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      closed: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
      draft: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      expired: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    };
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colors[status] || colors.draft}`}>
        {status === 'active' ? <Check className="h-3 w-3" /> : <X className="h-3 w-3" />}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const colors = {
      Paid: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
      Unpaid: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
      Stipend: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
    };
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colors[type] || colors.Unpaid}`}>
        {type || 'Unpaid'}
      </span>
    );
  };

  const getLocationTypeBadge = (locationType) => {
    const colors = {
      'on-site': 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      remote: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      hybrid: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400'
    };
    const icons = {
      'on-site': '🏢',
      remote: '🌍',
      hybrid: '🔄'
    };
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${colors[locationType] || colors['on-site']}`}>
        {icons[locationType] || '🏢'} {locationType || 'On-site'}
      </span>
    );
  };

  // ============================================
  // STATS DISPLAY
  // ============================================
  const statsDisplay = [
    { number: stats.total, label: 'Total Internships', icon: Briefcase, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.active, label: 'Active', icon: Check, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50 dark:bg-emerald-950/20' },
    { number: stats.featured, label: 'Featured', icon: Star, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
    { number: stats.applications, label: 'Applications', icon: Users, color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50 dark:bg-purple-950/20' },
    { number: stats.paid, label: 'Paid Positions', icon: DollarSign, color: 'from-green-500 to-emerald-500', bg: 'bg-green-50 dark:bg-green-950/20' },
    { number: stats.remote, label: 'Remote/Hybrid', icon: Globe, color: 'from-cyan-500 to-blue-500', bg: 'bg-cyan-50 dark:bg-cyan-950/20' }
  ];

  // ============================================
  // RENDER FORM FIELDS
  // ============================================
  const renderFormFields = () => {
    return (
      <div className="space-y-4">
        {/* Title & Company */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Title * <span className="text-red-500">Required</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              placeholder="Software Development Intern"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Company * <span className="text-red-500">Required</span>
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              placeholder="Somalia Tech Solutions"
              required
            />
          </div>
        </div>

        {/* Location & Location Type */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Location * <span className="text-red-500">Required</span>
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              placeholder="Mogadishu, Somalia"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Location Type
            </label>
            <select
              value={formData.locationType}
              onChange={(e) => setFormData({ ...formData, locationType: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            >
              <option value="on-site">On-site</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </div>

        {/* Type & Duration */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Internship Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            >
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Stipend">Stipend</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Duration * <span className="text-red-500">Required</span>
            </label>
            <select
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            >
              <option value="1 month">1 month</option>
              <option value="2 months">2 months</option>
              <option value="3 months">3 months</option>
              <option value="4 months">4 months</option>
              <option value="6 months">6 months</option>
              <option value="1 year">1 year</option>
            </select>
          </div>
        </div>

        {/* Stipend */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Stipend Amount (USD)
          </label>
          <input
            type="number"
            value={formData.stipend.amount}
            onChange={(e) => setFormData({
              ...formData,
              stipend: { ...formData.stipend, amount: parseFloat(e.target.value) || 0 }
            })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            placeholder="250"
            min="0"
          />
        </div>

        {/* Start Date & End Date */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Start Date * <span className="text-red-500">Required</span>
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              End Date * <span className="text-red-500">Required</span>
            </label>
            <input
              type="date"
              value={formData.endDate}
              onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description * <span className="text-red-500">Required (min 50 chars)</span>
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="4"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none"
            placeholder="Detailed description of the internship..."
            required
          />
          <p className={`text-xs mt-1 ${formData.description.length >= 50 ? 'text-green-500' : 'text-red-500'}`}>
            {formData.description.length}/50 characters {formData.description.length >= 50 ? '✅' : '⚠️'}
          </p>
        </div>

        {/* Requirements */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Requirements (comma separated)
          </label>
          <input
            type="text"
            value={formData.requirements.join(', ')}
            onChange={(e) => setFormData({
              ...formData,
              requirements: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
            })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            placeholder="Currently enrolled in CS, Basic programming knowledge"
          />
        </div>

        {/* Responsibilities */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Responsibilities (comma separated)
          </label>
          <input
            type="text"
            value={formData.responsibilities.join(', ')}
            onChange={(e) => setFormData({
              ...formData,
              responsibilities: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
            })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            placeholder="Develop web applications, Write clean code"
          />
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Required Skills (comma separated)
          </label>
          <input
            type="text"
            value={formData.skills.join(', ')}
            onChange={(e) => setFormData({
              ...formData,
              skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
            })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            placeholder="JavaScript, React, Node.js"
          />
        </div>

        {/* Education & Field of Study */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Education Level
            </label>
            <select
              value={formData.education}
              onChange={(e) => setFormData({ ...formData, education: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            >
              <option value="High School">High School</option>
              <option value="Associate">Associate</option>
              <option value="Bachelor">Bachelor</option>
              <option value="Master">Master</option>
              <option value="PhD">PhD</option>
              <option value="Not Required">Not Required</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Field of Study
            </label>
            <input
              type="text"
              value={formData.fieldOfStudy}
              onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              placeholder="Computer Science"
            />
          </div>
        </div>

        {/* Category & Tags */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Category * <span className="text-red-500">Required</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            >
              <option value="Technology">Technology</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Finance">Finance</option>
              <option value="Education">Education</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="HR">HR</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Tags (comma separated)
            </label>
            <input
              type="text"
              value={formData.tags.join(', ')}
              onChange={(e) => setFormData({
                ...formData,
                tags: e.target.value.split(',').map(s => s.trim()).filter(Boolean)
              })}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              placeholder="Tech, Startups, Innovation"
            />
          </div>
        </div>

        {/* Deadline */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Application Deadline * <span className="text-red-500">Required</span>
          </label>
          <input
            type="date"
            value={formData.deadline}
            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
            required
          />
        </div>

        {/* Toggles */}
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={formData.isFeatured}
              onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
              className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              ⭐ Featured
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={formData.status === 'active'}
              onChange={(e) => setFormData({ ...formData, status: e.target.checked ? 'active' : 'closed' })}
              className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            />
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              ✅ Active
            </label>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // LOADING STATE
  // ============================================
  if (loading && internships.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Internships...</p>
        </div>
      </div>
    );
  }

  // ============================================
  // ERROR STATE
  // ============================================
  if (error && internships.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Connection Error</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <button
            onClick={fetchInternships}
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
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <Briefcase className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Internships</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage internship programs</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                  <Briefcase className="h-3 w-3" />
                  {totalInternships} Internships
                </span>
                {stats.active > 0 && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs rounded-full">
                    {stats.active} Active
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 text-sm"
                >
                  <Plus className="h-4 w-4" />
                  New Internship
                </button>

                <button 
                  onClick={fetchInternships} 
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

        {/* STATS ROW */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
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
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by title, company, location..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      fetchInternships();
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
                <option value="active">Active</option>
                <option value="closed">Closed</option>
                <option value="draft">Draft</option>
                <option value="expired">Expired</option>
                <option value="featured">Featured</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('all');
                  setCurrentPage(1);
                  fetchInternships();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                <X className="h-4 w-4 inline mr-1" />
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* INTERNSHIPS TABLE */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Title</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Applications</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {internships.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Briefcase className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No internships found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Create your first internship program</p>
                          <button
                            onClick={openAddModal}
                            className="mt-3 px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                          >
                            <Plus className="h-4 w-4 inline mr-2" />
                            Add Internship
                          </button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    internships.map((internship) => (
                      <tr
                        key={internship._id}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white">
                              {internship.title}
                            </p>
                            {internship.isFeatured && (
                              <span className="inline-flex items-center gap-1 text-xs text-yellow-600 dark:text-yellow-400">
                                <Star className="h-3 w-3 fill-yellow-500" />
                                Featured
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                          {internship.company}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                              <MapPin className="h-3 w-3" />
                              {internship.location}
                            </div>
                            {internship.locationType && (
                              <span className="text-xs">
                                {getLocationTypeBadge(internship.locationType)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            {getTypeBadge(internship.type)}
                            {internship.stipend?.amount > 0 && (
                              <span className="text-xs text-green-600 dark:text-green-400">
                                ${internship.stipend.amount}/month
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            {getStatusBadge(internship)}
                            <span className="text-xs text-gray-500">
                              {formatDate(internship.postedDate)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium">
                            <Users className="h-3 w-3" />
                            {internship.applicationsCount || 0}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openViewModal(internship)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openEditModal(internship)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-yellow-600"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleToggleFeatured(internship)}
                              className={`p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                                internship.isFeatured ? 'text-yellow-500' : 'text-gray-400'
                              }`}
                              title={internship.isFeatured ? 'Unfeature' : 'Feature'}
                            >
                              <Star className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleToggleActive(internship)}
                              className={`p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors ${
                                internship.status === 'active' ? 'text-emerald-500' : 'text-gray-400'
                              }`}
                              title={internship.status === 'active' ? 'Deactivate' : 'Activate'}
                            >
                              {internship.status === 'active' ? (
                                <Check className="h-4 w-4" />
                              ) : (
                                <X className="h-4 w-4" />
                              )}
                            </button>
                            <button
                              onClick={() => {
                                setInternshipToDelete(internship);
                                setShowDeleteConfirm(true);
                              }}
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

            {internships.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {internships.length} of {totalInternships} internships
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
        {/* MODALS */}
        {/* ============================================ */}

        {/* VIEW MODAL */}
        <AnimatePresence>
          {showModal && selectedInternship && modalType === 'view' && (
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
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">Internship</span>
                      {selectedInternship.isFeatured && (
                        <span className="bg-yellow-500/30 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                          <Star className="h-3 w-3" />
                          Featured
                        </span>
                      )}
                      {selectedInternship.status && (
                        <span className={`px-2 py-0.5 rounded-full text-xs ${
                          selectedInternship.status === 'active' ? 'bg-emerald-500/30' :
                          selectedInternship.status === 'closed' ? 'bg-gray-500/30' :
                          selectedInternship.status === 'draft' ? 'bg-yellow-500/30' :
                          'bg-red-500/30'
                        }`}>
                          {selectedInternship.status}
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl font-bold">{selectedInternship.title}</h2>
                    <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                      <div className="flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        {selectedInternship.company}
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {selectedInternship.location}
                      </div>
                      <span>•</span>
                      <span>{selectedInternship.type}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Duration</p>
                      <p className="font-medium text-gray-900 dark:text-white">{selectedInternship.duration || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Stipend</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedInternship.stipend?.amount > 0 
                          ? `$${selectedInternship.stipend.amount}/month` 
                          : 'Unpaid'}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Start Date</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatDate(selectedInternship.startDate)}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">End Date</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {formatDate(selectedInternship.endDate)}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Description</p>
                    <p className="text-sm text-gray-900 dark:text-white mt-1 whitespace-pre-wrap">
                      {selectedInternship.description}
                    </p>
                  </div>

                  {selectedInternship.requirements?.length > 0 && (
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Requirements</p>
                      <ul className="list-disc list-inside text-sm text-gray-900 dark:text-white mt-1">
                        {selectedInternship.requirements.map((req, i) => (
                          <li key={i}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedInternship.responsibilities?.length > 0 && (
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Responsibilities</p>
                      <ul className="list-disc list-inside text-sm text-gray-900 dark:text-white mt-1">
                        {selectedInternship.responsibilities.map((resp, i) => (
                          <li key={i}>{resp}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedInternship.skills?.length > 0 && (
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Required Skills</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedInternship.skills.map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Category</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedInternship.category || 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Education</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {selectedInternship.education || 'Not Required'}
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Application Deadline</p>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {formatDate(selectedInternship.deadline)}
                    </p>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button onClick={() => openEditModal(selectedInternship)} className="flex-1 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-colors flex items-center justify-center gap-2">
                      <Edit className="h-4 w-4" /> Edit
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

        {/* ADD/EDIT MODAL */}
        <AnimatePresence>
          {showModal && (modalType === 'add' || modalType === 'edit') && (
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
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                      {modalType === 'add' ? (
                        <Plus className="h-6 w-6 text-white" />
                      ) : (
                        <Edit className="h-6 w-6 text-white" />
                      )}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold">
                        {modalType === 'add' ? 'Add New Internship' : 'Edit Internship'}
                      </h2>
                      <p className="text-white/80 text-sm">
                        {modalType === 'add' ? 'Create a new internship program' : 'Update internship details'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    modalType === 'add' ? handleCreateInternship() : handleUpdateInternship();
                  }} className="space-y-4">
                    {renderFormFields()}

                    <div className="flex gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                        Cancel
                      </button>
                      <button type="submit" disabled={isSubmitting} className="flex-1 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50">
                        {isSubmitting ? (
                          <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                        ) : (
                          <><Save className="h-4 w-4" /> {modalType === 'add' ? 'Create' : 'Update'}</>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DELETE CONFIRM MODAL */}
        <AnimatePresence>
          {showDeleteConfirm && internshipToDelete && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowDeleteConfirm(false)}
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
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Delete Internship</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Are you sure you want to delete this internship?<br />
                    <span className="font-medium text-gray-800 dark:text-gray-200">"{internshipToDelete.title}"</span>
                    <br />
                    <span className="text-sm text-gray-500">This action cannot be undone.</span>
                  </p>
                  <div className="flex gap-3">
                    <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      Cancel
                    </button>
                    <button onClick={handleDeleteInternship} disabled={isSubmitting} className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center justify-center gap-2">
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

export default AdminInternships;