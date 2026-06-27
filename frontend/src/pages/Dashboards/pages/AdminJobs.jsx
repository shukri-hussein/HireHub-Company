// src/pages/Admin/AdminJobs.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import * as XLSX from 'xlsx';
import {
  Briefcase,
  Search,
  Plus,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle,
  RefreshCw,
  Download,
  ChevronLeft,
  ChevronRight,
  User,
  Calendar,
  Filter,
  MoreHorizontal,
  LayoutDashboard,
  Users as UsersIcon,
  Settings,
  LogOut,
  Bell,
  Star,
  Sparkles,
  Send,
  Reply,
  Archive,
  FileText,
  Phone,
  MapPin,
  Globe,
  Link as LinkIcon,
  Share2,
  Copy,
  Save,
  X,
  Loader2,
  UserPlus,
  Building,
  Briefcase as BriefcaseIcon,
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
  Users,
  Building2,
  Layers,
  Tag,
  Calendar as CalendarIcon,
  MapPin as MapPinIcon,
  Clock as ClockIcon2,
  CheckCircle as CheckCircleIcon,
  XCircle as XCircleIcon,
  Eye as EyeIcon,
  Edit as EditIcon,
  Trash2 as Trash2Icon,
  RefreshCw as RefreshCwIcon,
  Download as DownloadIcon
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminJobs = () => {
  const { user, logout, token } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    closed: 0,
    draft: 0,
    expired: 0
  });
  const [error, setError] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    type: 'Full-time',
    category: 'Technology',
    salary: { min: '', max: '', currency: 'USD', isNegotiable: false },
    description: '',
    requirements: [''],
    responsibilities: [''],
    skills: [''],
    experience: { level: 'Entry', min: 0, max: 5 },
    education: 'Bachelor',
    deadline: '',
    status: 'active',
    isFeatured: false,
    isUrgent: false,
    benefits: ['']
  });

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
    fetchJobs();
  }, [currentPage, filterStatus, filterType]);

  // ============================================
  // FETCH JOBS - USING ADMIN ROUTE
  // ============================================
  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const api = getApi();
      
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm,
        type: filterType !== 'all' ? filterType : undefined
      };
      
      if (filterStatus !== 'all') {
        params.status = filterStatus;
      }

      const response = await api.get('/admin/jobs', { params });
      
      console.log('📊 Admin Jobs Response:', response.data);
      
      setJobs(response.data.jobs || []);
      setTotalPages(response.data.pagination?.pages || 1);
      setTotalJobs(response.data.pagination?.total || 0);
      
      // ============================================
      // UPDATE STATS FROM RESPONSE
      // ============================================
      if (response.data.stats) {
        setStats({
          total: response.data.stats.total || 0,
          active: response.data.stats.active || 0,
          closed: response.data.stats.closed || 0,
          draft: response.data.stats.draft || 0,
          expired: response.data.stats.expired || 0
        });
      } else {
        // Fallback: calculate from jobs
        const allJobs = response.data.jobs || [];
        setStats({
          total: response.data.pagination?.total || 0,
          active: allJobs.filter(j => j.status === 'active').length,
          closed: allJobs.filter(j => j.status === 'closed').length,
          draft: allJobs.filter(j => j.status === 'draft').length,
          expired: allJobs.filter(j => j.status === 'expired').length
        });
      }
      
    } catch (error) {
      console.error('Error fetching jobs:', error);
      if (error.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Please make sure the backend server is running on http://localhost:5000');
        toast.error('Server not reachable. Please start the backend server.');
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        setError(error.response?.data?.message || 'Failed to fetch jobs');
        toast.error('Failed to fetch jobs');
      }
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // TOGGLE JOB STATUS
  // ============================================
  const handleToggleStatus = async (jobId) => {
    try {
      const api = getApi();
      
      // Get current job
      const jobResponse = await api.get(`/jobs/${jobId}`);
      const currentJob = jobResponse.data.job;
      
      if (!currentJob) {
        toast.error('Job not found');
        return;
      }
      
      const newStatus = currentJob.status === 'active' ? 'closed' : 'active';
      
      const updatedData = {
        title: currentJob.title,
        company: currentJob.company,
        location: currentJob.location,
        type: currentJob.type,
        category: currentJob.category,
        salary: {
          min: currentJob.salary?.min || 0,
          max: currentJob.salary?.max || 0,
          currency: currentJob.salary?.currency || 'USD',
          isNegotiable: currentJob.salary?.isNegotiable || false
        },
        description: currentJob.description,
        requirements: currentJob.requirements || [],
        responsibilities: currentJob.responsibilities || [],
        skills: currentJob.skills || [],
        experience: {
          level: currentJob.experience?.level || 'Entry',
          min: currentJob.experience?.min || 0,
          max: currentJob.experience?.max || 5
        },
        education: currentJob.education || 'Bachelor',
        deadline: currentJob.deadline,
        status: newStatus,
        isFeatured: currentJob.isFeatured || false,
        isUrgent: currentJob.isUrgent || false,
        benefits: currentJob.benefits || []
      };
      
      const response = await api.put(`/jobs/${jobId}`, updatedData);
      
      if (response.data.success) {
        toast.success(`Job ${newStatus === 'active' ? 'activated' : 'closed'} successfully!`);
        await fetchJobs();
      } else {
        toast.error(response.data.message || 'Failed to update status');
      }
    } catch (error) {
      console.error('Error toggling status:', error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  // ============================================
  // DELETE JOB
  // ============================================
  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job permanently?')) return;
    
    try {
      const api = getApi();
      await api.delete(`/admin/jobs/${jobId}`);
      toast.success('Job deleted successfully!');
      setShowModal(false);
      await fetchJobs();
    } catch (error) {
      console.error('Error deleting job:', error);
      toast.error(error.response?.data?.message || 'Failed to delete job');
    }
  };

  // ============================================
  // BULK DELETE
  // ============================================
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) {
      toast.error('Please select jobs to delete');
      return;
    }
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} job(s) permanently?`)) return;

    try {
      const api = getApi();
      await api.delete('/admin/jobs/bulk', { data: { jobIds: selectedIds } });
      toast.success(`${selectedIds.length} job(s) deleted successfully!`);
      setSelectedIds([]);
      await fetchJobs();
    } catch (error) {
      console.error('Error bulk deleting jobs:', error);
      toast.error(error.response?.data?.message || 'Failed to delete jobs');
    }
  };

  // ============================================
  // CREATE JOB
  // ============================================
  const handleCreateJob = async () => {
    if (!formData.title || !formData.company || !formData.location || !formData.description || !formData.deadline) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      
      const jobData = {
        title: formData.title,
        company: formData.company,
        location: formData.location,
        type: formData.type,
        category: formData.category,
        salary: {
          min: parseInt(formData.salary.min) || 0,
          max: parseInt(formData.salary.max) || 0,
          currency: 'USD',
          isNegotiable: formData.salary.isNegotiable || false
        },
        description: formData.description,
        requirements: formData.requirements.filter(r => r.trim() !== ''),
        responsibilities: formData.responsibilities.filter(r => r.trim() !== ''),
        skills: formData.skills.filter(s => s.trim() !== ''),
        experience: {
          level: formData.experience.level,
          min: parseInt(formData.experience.min) || 0,
          max: parseInt(formData.experience.max) || 5
        },
        education: formData.education,
        deadline: formData.deadline,
        status: formData.status,
        isFeatured: formData.isFeatured || false,
        isUrgent: formData.isUrgent || false,
        benefits: formData.benefits.filter(b => b.trim() !== '')
      };

      const response = await api.post('/admin/jobs', jobData);
      
      if (response.data.success) {
        toast.success('Job created successfully!');
        setShowAddModal(false);
        resetForm();
        await fetchJobs();
      } else {
        toast.error(response.data.message || 'Failed to create job');
      }
    } catch (error) {
      console.error('Error creating job:', error);
      toast.error(error.response?.data?.message || 'Failed to create job');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // UPDATE JOB
  // ============================================
  const handleUpdateJob = async () => {
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.put(`/admin/jobs/${selectedJob._id}`, formData);
      toast.success('Job updated successfully!');
      setShowModal(false);
      await fetchJobs();
    } catch (error) {
      console.error('Error updating job:', error);
      toast.error(error.response?.data?.message || 'Failed to update job');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // EXPORT TO EXCEL
  // ============================================
  const exportToExcel = () => {
    if (jobs.length === 0) {
      toast.error('No jobs to export');
      return;
    }

    setIsExporting(true);
    try {
      const exportData = jobs.map(job => ({
        'Title': job.title,
        'Company': job.company,
        'Location': job.location,
        'Type': job.type,
        'Category': job.category,
        'Salary': job.salary?.min ? `$${job.salary.min} - $${job.salary.max}` : 'Negotiable',
        'Status': job.status,
        'Applications': job.applicationsCount || 0,
        'Views': job.viewsCount || 0,
        'Deadline': new Date(job.deadline).toLocaleDateString(),
        'Posted': new Date(job.createdAt).toLocaleDateString()
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Jobs');
      
      ws['!cols'] = [
        { wch: 30 }, { wch: 25 }, { wch: 20 }, { wch: 15 },
        { wch: 20 }, { wch: 20 }, { wch: 15 }, { wch: 12 },
        { wch: 12 }, { wch: 15 }, { wch: 15 }
      ];

      const fileName = `jobs_${new Date().toISOString().split('T')[0]}.xlsx`;
      XLSX.writeFile(wb, fileName);
      toast.success(`Exported ${jobs.length} jobs successfully!`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export jobs');
    } finally {
      setIsExporting(false);
    }
  };

  const exportAllToExcel = async () => {
    setIsExporting(true);
    try {
      const api = getApi();
      const response = await api.get('/admin/jobs', {
        params: {
          page: 1,
          limit: 10000,
          search: '',
          status: filterStatus !== 'all' ? filterStatus : undefined
        }
      });
      
      const allJobs = response.data.jobs || [];
      if (allJobs.length === 0) {
        toast.error('No jobs to export');
        setIsExporting(false);
        return;
      }

      const exportData = allJobs.map(job => ({
        'Title': job.title,
        'Company': job.company,
        'Location': job.location,
        'Type': job.type,
        'Category': job.category,
        'Salary': job.salary?.min ? `$${job.salary.min} - $${job.salary.max}` : 'Negotiable',
        'Status': job.status,
        'Applications': job.applicationsCount || 0,
        'Views': job.viewsCount || 0,
        'Deadline': new Date(job.deadline).toLocaleDateString(),
        'Posted': new Date(job.createdAt).toLocaleDateString()
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'All Jobs');
      
      ws['!cols'] = [
        { wch: 30 }, { wch: 25 }, { wch: 20 }, { wch: 15 },
        { wch: 20 }, { wch: 20 }, { wch: 15 }, { wch: 12 },
        { wch: 12 }, { wch: 15 }, { wch: 15 }
      ];

      const fileName = `all_jobs_${new Date().toISOString().split('T')[0]}.xlsx`;
      XLSX.writeFile(wb, fileName);
      toast.success(`Exported ${allJobs.length} jobs successfully!`);
    } catch (error) {
      console.error('Export all error:', error);
      toast.error('Failed to export all jobs');
    } finally {
      setIsExporting(false);
    }
  };

  const toggleSelect = (jobId) => {
    setSelectedIds(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === jobs.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(jobs.map(j => j._id));
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      company: '',
      location: '',
      type: 'Full-time',
      category: 'Technology',
      salary: { min: '', max: '', currency: 'USD', isNegotiable: false },
      description: '',
      requirements: [''],
      responsibilities: [''],
      skills: [''],
      experience: { level: 'Entry', min: 0, max: 5 },
      education: 'Bachelor',
      deadline: '',
      status: 'active',
      isFeatured: false,
      isUrgent: false,
      benefits: ['']
    });
  };

  const openEditModal = (job) => {
    setSelectedJob(job);
    setFormData({
      title: job.title || '',
      company: job.company || '',
      location: job.location || '',
      type: job.type || 'Full-time',
      category: job.category || 'Technology',
      salary: job.salary || { min: '', max: '', currency: 'USD', isNegotiable: false },
      description: job.description || '',
      requirements: job.requirements || [''],
      responsibilities: job.responsibilities || [''],
      skills: job.skills || [''],
      experience: job.experience || { level: 'Entry', min: 0, max: 5 },
      education: job.education || 'Bachelor',
      deadline: job.deadline ? new Date(job.deadline).toISOString().split('T')[0] : '',
      status: job.status || 'active',
      isFeatured: job.isFeatured || false,
      isUrgent: job.isUrgent || false,
      benefits: job.benefits || ['']
    });
    setModalType('edit');
    setShowModal(true);
  };

  const openViewModal = (job) => {
    setSelectedJob(job);
    setModalType('view');
    setShowModal(true);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'closed':
        return 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400';
      case 'draft':
        return 'bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400';
      case 'expired':
        return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400';
      default:
        return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return CheckCircle;
      case 'closed': return XCircle;
      case 'draft': return Clock;
      case 'expired': return AlertCircle;
      default: return Clock;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  // Stats for display
  const statsDisplay = [
    { number: stats.total || 0, label: 'Total Jobs', icon: Briefcase, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.active || 0, label: 'Active', icon: CheckCircle, color: 'from-green-500 to-emerald-500', bg: 'bg-green-50 dark:bg-green-950/20' },
    { number: stats.closed || 0, label: 'Closed', icon: XCircle, color: 'from-red-500 to-rose-500', bg: 'bg-red-50 dark:bg-red-950/20' },
    { number: stats.draft || 0, label: 'Draft', icon: Clock, color: 'from-gray-500 to-gray-600', bg: 'bg-gray-50 dark:bg-gray-800/50' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Jobs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center max-w-md mx-auto p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
          <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Connection Error</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={() => {
              setError(null);
              fetchJobs();
            }}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
          <p className="text-xs text-gray-500 mt-4">
            Make sure backend server is running: <code className="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">npm run server</code>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      {/* Sidebar */}
      <SideNav />

      {/* Main Content */}
      <div className="flex-1">
        
        {/* ============================================
            TOP BAR
            ============================================ */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <Briefcase className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Jobs</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all job listings</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                    <Briefcase className="h-3 w-3" />
                    {totalJobs} Total
                  </span>
                  {stats.active > 0 && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded-full">
                      {stats.active} Active
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Add Job Button */}
                <button
                  onClick={() => {
                    resetForm();
                    setModalType('create');
                    setShowAddModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all hover:-translate-y-0.5 text-sm"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Job
                </button>

                {/* Export Dropdown */}
                <div className="relative group">
                  <button 
                    disabled={isExporting}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-sm disabled:opacity-50"
                  >
                    {isExporting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" />
                    )}
                    {isExporting ? 'Exporting...' : 'Export'}
                  </button>
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                    <button
                      onClick={exportToExcel}
                      disabled={isExporting}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-t-xl flex items-center gap-2 disabled:opacity-50"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-green-500" />
                      <span>Export Current Page</span>
                      <span className="text-xs text-gray-400 ml-auto">({jobs.length})</span>
                    </button>
                    <button
                      onClick={exportAllToExcel}
                      disabled={isExporting}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-b-xl flex items-center gap-2 disabled:opacity-50"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-blue-500" />
                      <span>Export All Jobs</span>
                      <span className="text-xs text-gray-400 ml-auto">({totalJobs})</span>
                    </button>
                  </div>
                </div>

                <button 
                  onClick={fetchJobs} 
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 hover:text-blue-600"
                  title="Refresh"
                >
                  <RefreshCw className="h-5 w-5" />
                </button>
                
                {/* Delete Selected Button */}
                {selectedIds.length > 0 && (
                  <button 
                    onClick={handleBulkDelete}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl font-medium hover:bg-red-600 transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete Selected ({selectedIds.length})
                  </button>
                )}
                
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

        {/* ============================================
            STATS ROW
            ============================================ */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {statsDisplay.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`${stat.bg} rounded-2xl p-4 border border-gray-200/50 dark:border-gray-700/50 group hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} p-2.5 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-7 h-7" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{stat.number}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ============================================
            FILTERS & SEARCH
            ============================================ */}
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
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      fetchJobs();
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
              </select>
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
                <option value="Freelance">Freelance</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterStatus('all');
                  setFilterType('all');
                  setCurrentPage(1);
                  fetchJobs();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* ============================================
            JOBS TABLE
            ============================================ */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <th className="px-4 py-4">
                      <input
                        type="checkbox"
                        checked={jobs.length > 0 && selectedIds.length === jobs.length}
                        onChange={toggleSelectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Job</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Applications</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Deadline</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {jobs.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Briefcase className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No jobs found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Try adjusting your search or filter</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => {
                      const StatusIcon = getStatusIcon(job.status);
                      return (
                        <motion.tr
                          key={job._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.05 }}
                          className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                        >
                          <td className="px-4 py-4">
                            <input
                              type="checkbox"
                              checked={selectedIds.includes(job._id)}
                              onChange={() => toggleSelect(job._id)}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{job.title}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {job.location}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-900 dark:text-white">{job.company}</p>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400">
                              {job.type}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(job.status)}`}>
                              <StatusIcon className="h-3 w-3" />
                              {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                            {job.applicationsCount || 0}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                            {formatDate(job.deadline)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => openViewModal(job)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                                title="View"
                              >
                                <Eye className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => openEditModal(job)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                                title="Edit"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleToggleStatus(job._id)}
                                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-yellow-600"
                                title={job.status === 'active' ? 'Close' : 'Activate'}
                              >
                                {job.status === 'active' ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                              </button>
                              <button
                                onClick={() => handleDeleteJob(job._id)}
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

            {/* Pagination */}
            {jobs.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {jobs.length} of {totalJobs} jobs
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

        {/* ============================================
            ADD JOB MODAL
            ============================================ */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowAddModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white dark:bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Job</h2>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleCreateJob(); }} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Title *</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. Software Engineer"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company *</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. Google"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location *</label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. Mogadishu, Remote"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Type *</label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          required
                        >
                          <option value="Full-time">Full-time</option>
                          <option value="Part-time">Part-time</option>
                          <option value="Contract">Contract</option>
                          <option value="Internship">Internship</option>
                          <option value="Remote">Remote</option>
                          <option value="Freelance">Freelance</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category *</label>
                        <select
                          value={formData.category}
                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          required
                        >
                          <option value="Technology">Technology</option>
                          <option value="Healthcare">Healthcare</option>
                          <option value="Finance">Finance</option>
                          <option value="Education">Education</option>
                          <option value="Marketing">Marketing</option>
                          <option value="Sales">Sales</option>
                          <option value="Engineering">Engineering</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                        <select
                          value={formData.status}
                          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                        >
                          <option value="active">Active</option>
                          <option value="closed">Closed</option>
                          <option value="draft">Draft</option>
                          <option value="expired">Expired</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Min Salary (USD)</label>
                        <input
                          type="number"
                          value={formData.salary.min}
                          onChange={(e) => setFormData({ ...formData, salary: { ...formData.salary, min: e.target.value } })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="0"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Max Salary (USD)</label>
                        <input
                          type="number"
                          value={formData.salary.max}
                          onChange={(e) => setFormData({ ...formData, salary: { ...formData.salary, max: e.target.value } })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="0"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-wrap">
                      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={formData.salary.isNegotiable}
                          onChange={(e) => setFormData({ ...formData, salary: { ...formData.salary, isNegotiable: e.target.checked } })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        Salary Negotiable
                      </label>
                      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={formData.isFeatured}
                          onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        Featured Job
                      </label>
                      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={formData.isUrgent}
                          onChange={(e) => setFormData({ ...formData, isUrgent: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        Urgent Hiring
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description *</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows="4"
                        className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white resize-none"
                        placeholder="Job description..."
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Deadline *</label>
                        <input
                          type="date"
                          value={formData.deadline}
                          onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Experience Level</label>
                        <select
                          value={formData.experience.level}
                          onChange={(e) => setFormData({ ...formData, experience: { ...formData.experience, level: e.target.value } })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                        >
                          <option value="Entry">Entry</option>
                          <option value="Junior">Junior</option>
                          <option value="Mid">Mid</option>
                          <option value="Senior">Senior</option>
                          <option value="Lead">Lead</option>
                          <option value="Executive">Executive</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Skills (comma separated)</label>
                      <input
                        type="text"
                        value={formData.skills.join(', ')}
                        onChange={(e) => setFormData({ ...formData, skills: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                        className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                        placeholder="e.g. React, Node.js, MongoDB"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                      <button
                        type="button"
                        onClick={() => setShowAddModal(false)}
                        className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center gap-2 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Creating...
                          </>
                        ) : (
                          <>
                            <PlusCircle className="h-4 w-4" />
                            Create Job
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================
            VIEW/EDIT MODAL
            ============================================ */}
        <AnimatePresence>
          {showModal && selectedJob && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white dark:bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    {modalType === 'edit' ? 'Edit Job' : 'Job Details'}
                  </h2>
                  <button
                    onClick={() => setShowModal(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <div className="p-6">
                  {modalType === 'view' ? (
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                          {selectedJob.title?.charAt(0).toUpperCase() || 'J'}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedJob.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400">{selectedJob.company}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                              <MapPin className="h-3 w-3" />
                              {selectedJob.location}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400">
                              {selectedJob.type}
                            </span>
                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusBadge(selectedJob.status)}`}>
                              {selectedJob.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Salary</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {selectedJob.salary?.isNegotiable ? 'Negotiable' : 
                              `$${selectedJob.salary?.min} - $${selectedJob.salary?.max}`}
                          </p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Category</p>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedJob.category}</p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Applications</p>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedJob.applicationsCount || 0}</p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Views</p>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedJob.viewsCount || 0}</p>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Description</p>
                        <p className="text-sm text-gray-900 dark:text-white mt-1">{selectedJob.description}</p>
                      </div>

                      {selectedJob.skills?.length > 0 && (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Skills</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedJob.skills.map((skill, i) => (
                              <span key={i} className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs rounded-full">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <form className="space-y-4">
                      {/* Edit form - same as add */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Title *</label>
                          <input
                            type="text"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company *</label>
                          <input
                            type="text"
                            value={formData.company}
                            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location *</label>
                          <input
                            type="text"
                            value={formData.location}
                            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Job Type *</label>
                          <select
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          >
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Contract">Contract</option>
                            <option value="Internship">Internship</option>
                            <option value="Remote">Remote</option>
                            <option value="Freelance">Freelance</option>
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category *</label>
                          <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          >
                            <option value="Technology">Technology</option>
                            <option value="Healthcare">Healthcare</option>
                            <option value="Finance">Finance</option>
                            <option value="Education">Education</option>
                            <option value="Marketing">Marketing</option>
                            <option value="Sales">Sales</option>
                            <option value="Engineering">Engineering</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
                          <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          >
                            <option value="active">Active</option>
                            <option value="closed">Closed</option>
                            <option value="draft">Draft</option>
                            <option value="expired">Expired</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-800">
                        <button
                          type="button"
                          onClick={() => setShowModal(false)}
                          className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleUpdateJob}
                          disabled={isSubmitting}
                          className="px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center gap-2 disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="h-4 w-4" />
                              Update Job
                            </>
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

        {/* ============================================
            BULK DELETE MODAL
            ============================================ */}
        <AnimatePresence>
          {selectedIds.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 z-50 flex items-center gap-4"
            >
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {selectedIds.length} job{selectedIds.length > 1 ? 's' : ''} selected
              </span>
              <button
                onClick={() => setSelectedIds([])}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 hover:text-gray-700"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>
              <button
                onClick={handleBulkDelete}
                className="px-4 py-1.5 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors flex items-center gap-2"
              >
                <Trash2 className="h-4 w-4" />
                Delete All
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdminJobs;