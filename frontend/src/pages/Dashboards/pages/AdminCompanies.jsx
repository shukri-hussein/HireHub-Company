// src/pages/Admin/AdminCompanies.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import * as XLSX from 'xlsx';
import {
  Building,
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
  Download as DownloadIcon,
  Verified,
  Crown,
  Medal,
  Trophy,
  Heart,
  Star as StarIcon,
  Plus as PlusIcon
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminCompanies = () => {
  const { user, logout, token } = useAuth();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCompanies, setTotalCompanies] = useState(0);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('view');
  const [filterIndustry, setFilterIndustry] = useState('all');
  const [filterVerified, setFilterVerified] = useState('all');
  const [stats, setStats] = useState({
    total: 0,
    verified: 0,
    featured: 0,
    active: 0
  });
  const [error, setError] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    logo: '',
    industry: 'Technology',
    location: '',
    founded: '',
    employees: '',
    description: '',
    benefits: [''],
    website: '',
    email: '',
    phone: '',
    isVerified: false,
    isFeatured: false
  });

  // Industries list
  const industries = [
    'Technology', 'Telecom', 'Banking', 'Healthcare', 
    'Education', 'Retail', 'Construction', 'Transportation', 'Other'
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
    fetchCompanies();
    fetchStats();
  }, [currentPage, filterIndustry, filterVerified]);

  // ============================================
  // FETCH COMPANIES - Using Admin Route
  // ============================================
  const fetchCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      const api = getApi();
      
      const params = {
        page: currentPage,
        limit: 10,
        search: searchTerm
      };
      
      if (filterIndustry !== 'all') {
        params.industry = filterIndustry;
      }
      if (filterVerified !== 'all') {
        params.isVerified = filterVerified === 'true';
      }

      const response = await api.get('/admin/companies', { params });
      
      setCompanies(response.data.companies || []);
      setTotalPages(response.data.pagination?.pages || 1);
      setTotalCompanies(response.data.pagination?.total || 0);
      
    } catch (error) {
      console.error('Error fetching companies:', error);
      if (error.code === 'ERR_NETWORK') {
        setError('Cannot connect to server. Please make sure the backend server is running on http://localhost:5000');
        toast.error('Server not reachable. Please start the backend server.');
      } else if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        setError(error.response?.data?.message || 'Failed to fetch companies');
        toast.error('Failed to fetch companies');
      }
      setCompanies([]);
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
      const response = await api.get('/admin/companies/stats');
      if (response.data.success) {
        setStats({
          total: response.data.stats?.total || 0,
          verified: response.data.stats?.verified || 0,
          featured: response.data.stats?.featured || 0,
          active: response.data.stats?.active || 0
        });
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // ============================================
  // CREATE COMPANY
  // ============================================
  const handleCreateCompany = async () => {
    if (!formData.name || !formData.industry || !formData.location || !formData.description) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);
    try {
      const api = getApi();
      
      const companyData = {
        name: formData.name,
        logo: formData.logo || formData.name.charAt(0).toUpperCase(),
        industry: formData.industry,
        location: formData.location,
        founded: parseInt(formData.founded) || new Date().getFullYear() - 10,
        employees: formData.employees || '10+',
        description: formData.description,
        benefits: formData.benefits.filter(b => b.trim() !== ''),
        website: formData.website || '',
        email: formData.email || '',
        phone: formData.phone || '',
        isVerified: formData.isVerified || false,
        isFeatured: formData.isFeatured || false
      };

      const response = await api.post('/admin/companies', companyData);
      
      if (response.data.success) {
        toast.success('Company created successfully!');
        setShowAddModal(false);
        resetForm();
        await fetchCompanies();
        await fetchStats();
      } else {
        toast.error(response.data.message || 'Failed to create company');
      }
    } catch (error) {
      console.error('Error creating company:', error);
      toast.error(error.response?.data?.message || 'Failed to create company');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // UPDATE COMPANY
  // ============================================
  const handleUpdateCompany = async () => {
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.put(`/admin/companies/${selectedCompany._id}`, formData);
      toast.success('Company updated successfully!');
      setShowModal(false);
      await fetchCompanies();
      await fetchStats();
    } catch (error) {
      console.error('Error updating company:', error);
      toast.error(error.response?.data?.message || 'Failed to update company');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // DELETE COMPANY
  // ============================================
  const handleDeleteCompany = async (companyId) => {
    if (!window.confirm('Are you sure you want to delete this company permanently?')) return;
    
    try {
      const api = getApi();
      await api.delete(`/admin/companies/${companyId}`);
      toast.success('Company deleted successfully!');
      setShowModal(false);
      await fetchCompanies();
      await fetchStats();
    } catch (error) {
      console.error('Error deleting company:', error);
      toast.error(error.response?.data?.message || 'Failed to delete company');
    }
  };

  // ============================================
  // BULK DELETE
  // ============================================
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) {
      toast.error('Please select companies to delete');
      return;
    }
    if (!window.confirm(`Are you sure you want to delete ${selectedIds.length} company(ies) permanently?`)) return;

    try {
      const api = getApi();
      await api.delete('/admin/companies/bulk', { data: { companyIds: selectedIds } });
      toast.success(`${selectedIds.length} company(ies) deleted successfully!`);
      setSelectedIds([]);
      await fetchCompanies();
      await fetchStats();
    } catch (error) {
      console.error('Error bulk deleting companies:', error);
      toast.error(error.response?.data?.message || 'Failed to delete companies');
    }
  };

  // ============================================
  // TOGGLE VERIFIED
  // ============================================
  const handleToggleVerified = async (companyId) => {
    try {
      const api = getApi();
      const company = companies.find(c => c._id === companyId);
      const response = await api.put(`/admin/companies/${companyId}/verify`, {
        verified: !company.isVerified
      });
      toast.success(`Company ${company.isVerified ? 'unverified' : 'verified'} successfully!`);
      await fetchCompanies();
      await fetchStats();
    } catch (error) {
      console.error('Error toggling verified:', error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  // ============================================
  // TOGGLE FEATURED
  // ============================================
  const handleToggleFeatured = async (companyId) => {
    try {
      const api = getApi();
      const company = companies.find(c => c._id === companyId);
      const response = await api.put(`/admin/companies/${companyId}/featured`, {
        featured: !company.isFeatured
      });
      toast.success(`Company ${company.isFeatured ? 'unfeatured' : 'featured'} successfully!`);
      await fetchCompanies();
      await fetchStats();
    } catch (error) {
      console.error('Error toggling featured:', error);
      toast.error(error.response?.data?.message || 'Failed to update status');
    }
  };

  // ============================================
  // EXPORT TO EXCEL
  // ============================================
  const exportToExcel = () => {
    if (companies.length === 0) {
      toast.error('No companies to export');
      return;
    }

    setIsExporting(true);
    try {
      const exportData = companies.map(company => ({
        'Name': company.name,
        'Industry': company.industry,
        'Location': company.location,
        'Founded': company.founded,
        'Employees': company.employees,
        'Rating': company.rating || 0,
        'Reviews': company.reviews || 0,
        'Jobs': company.jobs || 0,
        'Verified': company.isVerified ? 'Yes' : 'No',
        'Featured': company.isFeatured ? 'Yes' : 'No',
        'Website': company.website || '',
        'Email': company.email || '',
        'Phone': company.phone || ''
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Companies');
      
      ws['!cols'] = [
        { wch: 25 }, { wch: 20 }, { wch: 20 }, { wch: 10 },
        { wch: 15 }, { wch: 10 }, { wch: 10 }, { wch: 10 },
        { wch: 10 }, { wch: 10 }, { wch: 25 }, { wch: 25 }, { wch: 15 }
      ];

      const fileName = `companies_${new Date().toISOString().split('T')[0]}.xlsx`;
      XLSX.writeFile(wb, fileName);
      toast.success(`Exported ${companies.length} companies successfully!`);
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export companies');
    } finally {
      setIsExporting(false);
    }
  };

  const exportAllToExcel = async () => {
    setIsExporting(true);
    try {
      const api = getApi();
      const response = await api.get('/admin/companies', {
        params: {
          page: 1,
          limit: 10000,
          search: '',
          industry: filterIndustry !== 'all' ? filterIndustry : undefined
        }
      });
      
      const allCompanies = response.data.companies || [];
      if (allCompanies.length === 0) {
        toast.error('No companies to export');
        setIsExporting(false);
        return;
      }

      const exportData = allCompanies.map(company => ({
        'Name': company.name,
        'Industry': company.industry,
        'Location': company.location,
        'Founded': company.founded,
        'Employees': company.employees,
        'Rating': company.rating || 0,
        'Reviews': company.reviews || 0,
        'Jobs': company.jobs || 0,
        'Verified': company.isVerified ? 'Yes' : 'No',
        'Featured': company.isFeatured ? 'Yes' : 'No',
        'Website': company.website || '',
        'Email': company.email || '',
        'Phone': company.phone || ''
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'All Companies');
      
      ws['!cols'] = [
        { wch: 25 }, { wch: 20 }, { wch: 20 }, { wch: 10 },
        { wch: 15 }, { wch: 10 }, { wch: 10 }, { wch: 10 },
        { wch: 10 }, { wch: 10 }, { wch: 25 }, { wch: 25 }, { wch: 15 }
      ];

      const fileName = `all_companies_${new Date().toISOString().split('T')[0]}.xlsx`;
      XLSX.writeFile(wb, fileName);
      toast.success(`Exported ${allCompanies.length} companies successfully!`);
    } catch (error) {
      console.error('Export all error:', error);
      toast.error('Failed to export all companies');
    } finally {
      setIsExporting(false);
    }
  };

  const toggleSelect = (companyId) => {
    setSelectedIds(prev => 
      prev.includes(companyId) 
        ? prev.filter(id => id !== companyId)
        : [...prev, companyId]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === companies.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(companies.map(c => c._id));
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      logo: '',
      industry: 'Technology',
      location: '',
      founded: '',
      employees: '',
      description: '',
      benefits: [''],
      website: '',
      email: '',
      phone: '',
      isVerified: false,
      isFeatured: false
    });
  };

  const openEditModal = (company) => {
    setSelectedCompany(company);
    setFormData({
      name: company.name || '',
      logo: company.logo || '',
      industry: company.industry || 'Technology',
      location: company.location || '',
      founded: company.founded || '',
      employees: company.employees || '',
      description: company.description || '',
      benefits: company.benefits || [''],
      website: company.website || '',
      email: company.email || '',
      phone: company.phone || '',
      isVerified: company.isVerified || false,
      isFeatured: company.isFeatured || false
    });
    setModalType('edit');
    setShowModal(true);
  };

  const openViewModal = (company) => {
    setSelectedCompany(company);
    setModalType('view');
    setShowModal(true);
  };

  const getIndustryBadge = (industry) => {
    const colors = {
      'Technology': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
      'Telecom': 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      'Banking': 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
      'Healthcare': 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
      'Education': 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
      'Retail': 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400',
      'Construction': 'bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400',
      'Transportation': 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400',
      'Other': 'bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400'
    };
    return colors[industry] || colors['Other'];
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
    { number: stats.total || 0, label: 'Total Companies', icon: Building, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50 dark:bg-blue-950/20' },
    { number: stats.verified || 0, label: 'Verified', icon: CheckCircle, color: 'from-green-500 to-emerald-500', bg: 'bg-green-50 dark:bg-green-950/20' },
    { number: stats.featured || 0, label: 'Featured', icon: Star, color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-50 dark:bg-yellow-950/20' },
    { number: stats.active || 0, label: 'Active Jobs', icon: Briefcase, color: 'from-purple-500 to-violet-500', bg: 'bg-purple-50 dark:bg-purple-950/20' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Companies...</p>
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
              fetchCompanies();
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
                    <Building className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Companies</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all companies</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                    <Building className="h-3 w-3" />
                    {totalCompanies} Total
                  </span>
                  {stats.verified > 0 && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-xs rounded-full">
                      {stats.verified} Verified
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Add Company Button */}
                <button
                  onClick={() => {
                    resetForm();
                    setModalType('create');
                    setShowAddModal(true);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/25 transition-all hover:-translate-y-0.5 text-sm"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Company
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
                      <span className="text-xs text-gray-400 ml-auto">({companies.length})</span>
                    </button>
                    <button
                      onClick={exportAllToExcel}
                      disabled={isExporting}
                      className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors rounded-b-xl flex items-center gap-2 disabled:opacity-50"
                    >
                      <FileSpreadsheet className="h-4 w-4 text-blue-500" />
                      <span>Export All Companies</span>
                      <span className="text-xs text-gray-400 ml-auto">({totalCompanies})</span>
                    </button>
                  </div>
                </div>

                <button 
                  onClick={fetchCompanies} 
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
                  placeholder="Search companies by name, industry..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      fetchCompanies();
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                />
              </div>
              <select
                value={filterIndustry}
                onChange={(e) => {
                  setFilterIndustry(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Industries</option>
                {industries.map(industry => (
                  <option key={industry} value={industry}>{industry}</option>
                ))}
              </select>
              <select
                value={filterVerified}
                onChange={(e) => {
                  setFilterVerified(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
              >
                <option value="all">All Status</option>
                <option value="true">Verified</option>
                <option value="false">Unverified</option>
              </select>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setFilterIndustry('all');
                  setFilterVerified('all');
                  setCurrentPage(1);
                  fetchCompanies();
                }}
                className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* ============================================
            COMPANIES TABLE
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
                        checked={companies.length > 0 && selectedIds.length === companies.length}
                        onChange={toggleSelectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Company</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Industry</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Location</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Jobs</th>
                    <th className="text-left px-6 py-4 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {companies.length === 0 ? (
                    <tr>
                      <td colSpan="7" className="text-center py-16">
                        <div className="flex flex-col items-center gap-3">
                          <Building className="h-16 w-16 text-gray-300 dark:text-gray-600" />
                          <p className="text-gray-600 dark:text-gray-400 font-medium">No companies found</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Try adjusting your search or filter</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    companies.map((company) => (
                      <motion.tr
                        key={company._id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.05 }}
                        className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        <td className="px-4 py-4">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(company._id)}
                            onChange={() => toggleSelect(company._id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                              {company.logo || company.name?.charAt(0).toUpperCase() || 'C'}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 dark:text-white">{company.name}</p>
                              {company.isVerified && (
                                <span className="inline-flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                                  <CheckCircle className="h-3 w-3" />
                                  Verified
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getIndustryBadge(company.industry)}`}>
                            {company.industry}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
                            <MapPin className="h-3 w-3" />
                            {company.location}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-1">
                            {company.isVerified && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full">
                                <CheckCircle className="h-3 w-3" />
                                Verified
                              </span>
                            )}
                            {company.isFeatured && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 text-xs rounded-full">
                                <Star className="h-3 w-3" />
                                Featured
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {company.jobs || 0}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openViewModal(company)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="View"
                            >
                              <Eye className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => openEditModal(company)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-blue-600"
                              title="Edit"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleToggleVerified(company._id)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-green-600"
                              title={company.isVerified ? 'Unverify' : 'Verify'}
                            >
                              {company.isVerified ? <XCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
                            </button>
                            <button
                              onClick={() => handleToggleFeatured(company._id)}
                              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-400 hover:text-yellow-600"
                              title={company.isFeatured ? 'Unfeature' : 'Feature'}
                            >
                              {company.isFeatured ? <XCircle className="h-4 w-4" /> : <Star className="h-4 w-4" />}
                            </button>
                            <button
                              onClick={() => handleDeleteCompany(company._id)}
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

            {/* Pagination */}
            {companies.length > 0 && (
              <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {companies.length} of {totalCompanies} companies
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
            ADD COMPANY MODAL - WITH BENEFITS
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
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Add New Company</h2>
                  <button
                    onClick={() => setShowAddModal(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                <div className="p-6">
                  <form onSubmit={(e) => { e.preventDefault(); handleCreateCompany(); }} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Name *</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. Google"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Logo (letter)</label>
                        <input
                          type="text"
                          value={formData.logo}
                          onChange={(e) => setFormData({ ...formData, logo: e.target.value.toUpperCase() })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. G"
                          maxLength="1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Industry *</label>
                        <select
                          value={formData.industry}
                          onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          required
                        >
                          {industries.map(industry => (
                            <option key={industry} value={industry}>{industry}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Location *</label>
                        <input
                          type="text"
                          value={formData.location}
                          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. Mogadishu, Somalia"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Founded Year</label>
                        <input
                          type="number"
                          value={formData.founded}
                          onChange={(e) => setFormData({ ...formData, founded: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. 2010"
                          min="1800"
                          max={new Date().getFullYear()}
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Employees</label>
                        <input
                          type="text"
                          value={formData.employees}
                          onChange={(e) => setFormData({ ...formData, employees: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="e.g. 100+"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description *</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows="3"
                        className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white resize-none"
                        placeholder="Company description..."
                        required
                      />
                    </div>

                    {/* ============================================
                        BENEFITS & PERKS - COMPLETE SECTION
                        ============================================ */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Benefits & Perks
                      </label>
                      
                      {/* Quick Add Benefits Buttons */}
                      <div className="flex flex-wrap gap-2 mb-3">
                        {['Caymis Caafimaad', 'Guri Bilaash', 'Gaadiid Bilaash', 'Tababarka Joogtada', 'Mushar Dheeri ah', 'Gunta Sannadeed', 'Safar Caalami', 'Cunto Bilaash'].map((benefit) => (
                          <button
                            key={benefit}
                            type="button"
                            onClick={() => {
                              if (!formData.benefits.includes(benefit)) {
                                setFormData({
                                  ...formData,
                                  benefits: [...formData.benefits.filter(b => b !== ''), benefit]
                                });
                              }
                            }}
                            className="px-3 py-1.5 text-xs bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-all border border-blue-200 dark:border-blue-800"
                          >
                            + {benefit}
                          </button>
                        ))}
                      </div>
                      
                      {/* Benefits Input Fields */}
                      {formData.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 mb-2">
                          <input
                            type="text"
                            value={benefit}
                            onChange={(e) => {
                              const newBenefits = [...formData.benefits];
                              newBenefits[index] = e.target.value;
                              setFormData({ ...formData, benefits: newBenefits });
                            }}
                            className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                            placeholder="e.g. Health Insurance"
                          />
                          {formData.benefits.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const newBenefits = formData.benefits.filter((_, i) => i !== index);
                                setFormData({ ...formData, benefits: newBenefits });
                              }}
                              className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          )}
                        </div>
                      ))}
                      
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({
                            ...formData,
                            benefits: [...formData.benefits, '']
                          });
                        }}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1 mt-1"
                      >
                        <PlusIcon className="h-4 w-4" />
                        Add Benefit
                      </button>
                    </div>

                    {/* Contact Information */}
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Website</label>
                        <input
                          type="text"
                          value={formData.website}
                          onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="www.example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="company@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone</label>
                        <input
                          type="text"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                          placeholder="+252 61 2345678"
                        />
                      </div>
                    </div>

                    {/* Verified & Featured */}
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={formData.isVerified}
                          onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        Verified Company
                      </label>
                      <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                        <input
                          type="checkbox"
                          checked={formData.isFeatured}
                          onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        Featured Company
                      </label>
                    </div>

                    {/* Buttons */}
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
                            Create Company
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
          {showModal && selectedCompany && (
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
                    {modalType === 'edit' ? 'Edit Company' : 'Company Details'}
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
                          {selectedCompany.logo || selectedCompany.name?.charAt(0).toUpperCase() || 'C'}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedCompany.name}</h3>
                          <p className="text-gray-600 dark:text-gray-400">{selectedCompany.industry}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                              <MapPin className="h-3 w-3" />
                              {selectedCompany.location}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400">
                              Founded: {selectedCompany.founded}
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
                              {selectedCompany.employees} employees
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Verified</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {selectedCompany.isVerified ? 'Yes' : 'No'}
                          </p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Featured</p>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {selectedCompany.isFeatured ? 'Yes' : 'No'}
                          </p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Jobs</p>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedCompany.jobs || 0}</p>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Rating</p>
                          <p className="font-medium text-gray-900 dark:text-white">{selectedCompany.rating || 0} ★</p>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <p className="text-xs text-gray-500 dark:text-gray-400">Description</p>
                        <p className="text-sm text-gray-900 dark:text-white mt-1">{selectedCompany.description}</p>
                      </div>

                      {selectedCompany.benefits?.length > 0 && (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Benefits</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {selectedCompany.benefits.map((benefit, i) => (
                              <span key={i} className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded-full">
                                {benefit}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Website</p>
                          <a href={`https://${selectedCompany.website}`} target="_blank" rel="noopener" className="text-sm text-blue-600 hover:underline">
                            {selectedCompany.website || 'N/A'}
                          </a>
                        </div>
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                          <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                          <p className="text-sm text-gray-900 dark:text-white">{selectedCompany.email || 'N/A'}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Name *</label>
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Logo</label>
                          <input
                            type="text"
                            value={formData.logo}
                            onChange={(e) => setFormData({ ...formData, logo: e.target.value.toUpperCase() })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            maxLength="1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Industry *</label>
                          <select
                            value={formData.industry}
                            onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                            className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                            required
                          >
                            {industries.map(industry => (
                              <option key={industry} value={industry}>{industry}</option>
                            ))}
                          </select>
                        </div>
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
                      </div>

                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={formData.isVerified}
                            onChange={(e) => setFormData({ ...formData, isVerified: e.target.checked })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          Verified
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={formData.isFeatured}
                            onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          Featured
                        </label>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description *</label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows="3"
                          className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white resize-none"
                          required
                        />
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
                          onClick={handleUpdateCompany}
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
                              Update Company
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
                {selectedIds.length} company{selectedIds.length > 1 ? 'ies' : ''} selected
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

export default AdminCompanies;