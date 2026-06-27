// src/pages/UniversalDashboard/MyApplications.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  FileText,
  ArrowLeft,
  Eye,
  Loader2,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Search,
  Filter,
  Building,
  MapPin,
  Calendar,
  Briefcase,
  Star,
  ChevronDown,
  X,
  ExternalLink,
  MessageCircle,
  Award,
  ChevronRight,
  UserCheck,
  CalendarDays,
  Mail,
  Phone,
  MapPin as MapPinIcon,
  GraduationCap,
  Code,
  Sparkles,
  Globe,
  FileText as FileTextIcon,
  MessageSquare,
  User,
  AtSign,
  Hash,
  Clock as ClockIcon
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const MyApplications = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [jobApplications, setJobApplications] = useState([]);
  const [internshipApplications, setInternshipApplications] = useState([]);
  const [allApplications, setAllApplications] = useState([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchApplications();
  }, [user]);

  const fetchApplications = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.log('No token found, redirecting to login');
        navigate('/login');
        return;
      }

      const headers = { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      let jobs = [];
      let internships = [];

      // ✅ Fetch job applications
      try {
        console.log('📡 Fetching job applications...');
        const jobsRes = await axios.get('http://localhost:5000/api/applications/my-applications', { headers });
        console.log('✅ Job applications response:', jobsRes.data);
        jobs = jobsRes.data.applications || [];
        
        // ✅ Log each job application's notes
        jobs.forEach((app, index) => {
          console.log(`📝 Job App ${index + 1}:`, {
            id: app._id,
            status: app.status,
            notes: app.notes
          });
        });
      } catch (jobError) {
        console.error('❌ Error fetching job applications:', jobError);
        if (jobError.response?.status === 401) {
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
      }

      // ✅ Fetch internship applications
      try {
        console.log('📡 Fetching internship applications...');
        const internshipRes = await axios.get('http://localhost:5000/api/internships/my-applications', { headers });
        console.log('✅ Internship applications response:', internshipRes.data);
        internships = internshipRes.data.applications || [];
        
        // ✅ Log each internship application's notes
        internships.forEach((app, index) => {
          console.log(`📝 Internship App ${index + 1}:`, {
            id: app._id,
            status: app.status,
            notes: app.notes
          });
        });
      } catch (internshipError) {
        console.error('❌ Error fetching internship applications:', internshipError);
        if (internshipError.response?.status === 401) {
          toast.error('Session expired. Please login again.');
          navigate('/login');
          return;
        }
      }

      // ✅ Combine applications - Kaliya 'notes'
      const combined = [
        ...jobs.map(app => ({ 
          ...app, 
          type: 'job',
          responseText: app.notes || null,
          hasResponse: !!app.notes
        })),
        ...internships.map(app => ({ 
          ...app, 
          type: 'internship',
          responseText: app.notes || null,
          hasResponse: !!app.notes
        }))
      ];
      
      // Sort by createdAt (newest first)
      combined.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setJobApplications(jobs);
      setInternshipApplications(internships);
      setAllApplications(combined);
      
      console.log(`📊 Combined applications: ${combined.length} (${jobs.length} jobs, ${internships.length} internships)`);
      console.log('📝 Response fields summary:', combined.map(app => ({
        id: app._id,
        type: app.type,
        status: app.status,
        hasResponse: app.hasResponse,
        responseText: app.responseText
      })));

    } catch (error) {
      console.error('❌ Error fetching applications:', error);
      setError(error.response?.data?.message || 'Failed to load applications');
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch single application details
  const handleViewDetails = async (app) => {
    try {
      setLoadingDetails(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        toast.error('Please login again');
        return;
      }

      const headers = { 
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      };

      let response;
      
      if (app.type === 'job') {
        response = await axios.get(`http://localhost:5000/api/applications/${app._id}`, { headers });
      } else {
        response = await axios.get(`http://localhost:5000/api/internships/my-applications/${app._id}`, { headers });
      }

      const fullApp = response.data.application || response.data;
      
      // ✅ Log notes
      console.log('✅ Full application details:', fullApp);
      console.log('✅ Notes:', fullApp.notes);
      
      setSelectedApp({
        ...fullApp,
        type: app.type,
        responseText: fullApp.notes || null,
        hasResponse: !!fullApp.notes
      });
      
      setShowDetailsModal(true);
      
    } catch (error) {
      console.error('❌ Error fetching application details:', error);
      toast.error('Failed to load application details');
    } finally {
      setLoadingDetails(false);
    }
  };

  // ✅ Function to close modal
  const closeModal = () => {
    setShowDetailsModal(false);
    setSelectedApp(null);
  };

  const getStatusBadge = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
      reviewed: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      shortlisted: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      interview: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
      accepted: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      rejected: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
      withdrawn: 'bg-gray-100 text-gray-700 dark:bg-gray-800'
    };
    const icons = {
      pending: Clock,
      reviewed: Eye,
      shortlisted: Star,
      interview: Calendar,
      accepted: CheckCircle,
      rejected: XCircle,
      withdrawn: X
    };
    const Icon = icons[status] || Clock;
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100 text-gray-700'}`}>
        <Icon className="h-3 w-3" />
        {status || 'Pending'}
      </span>
    );
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTimeAgo = (date) => {
    if (!date) return 'N/A';
    const now = new Date();
    const diff = now - new Date(date);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return formatDate(date);
  };

  const filteredApplications = allApplications.filter(app => {
    const matchStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchType = filterType === 'all' || app.type === filterType;
    const matchSearch = searchTerm === '' || 
      (app.type === 'job' 
        ? app.job?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.job?.company?.toLowerCase().includes(searchTerm.toLowerCase())
        : app.internship?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          app.internship?.company?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchStatus && matchType && matchSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <Loader2 className="h-12 w-12 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/universal/dashboard')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Applications</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {allApplications.length} applications total
                {jobApplications.length > 0 && ` (${jobApplications.length} jobs`}
                {internshipApplications.length > 0 && `, ${internshipApplications.length} internships`}
                {jobApplications.length > 0 || internshipApplications.length > 0 ? ')' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-950/20 rounded-2xl border border-red-200 dark:border-red-800 flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-700 dark:text-red-400">Error</p>
              <p className="text-sm text-red-600 dark:text-red-300">{error}</p>
              <button
                onClick={fetchApplications}
                className="mt-2 text-sm text-red-600 hover:underline dark:text-red-400"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Search & Filters */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by job title or company..."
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
                setFilterStatus('all');
                setFilterType('all');
              }}
              className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 text-sm"
            >
              <X className="h-4 w-4 inline mr-1" />
              Clear
            </button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="pending">⏳ Pending</option>
                  <option value="reviewed">👀 Reviewed</option>
                  <option value="shortlisted">⭐ Shortlisted</option>
                  <option value="interview">📅 Interview</option>
                  <option value="accepted">✅ Accepted</option>
                  <option value="rejected">❌ Rejected</option>
                </select>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                >
                  <option value="all">All Types</option>
                  <option value="job">💼 Jobs</option>
                  <option value="internship">🎓 Internships</option>
                </select>
              </div>
            </motion.div>
          )}
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-800">
              <FileText className="h-16 w-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">No applications found</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {searchTerm || filterStatus !== 'all' || filterType !== 'all' 
                  ? 'Try adjusting your search or filters' 
                  : 'Start applying to jobs and internships!'}
              </p>
              {!searchTerm && filterStatus === 'all' && filterType === 'all' && (
                <div className="flex flex-col sm:flex-row gap-3 justify-center mt-4">
                  <Link to="/jobs" className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                    Browse Jobs
                  </Link>
                  <Link to="/internships" className="inline-flex items-center gap-2 px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                    Browse Internships
                  </Link>
                </div>
              )}
            </div>
          ) : (
            filteredApplications.map((app, index) => {
              const title = app.type === 'job' 
                ? app.job?.title || 'Job Title'
                : app.internship?.title || 'Internship Title';
              const company = app.type === 'job' 
                ? app.job?.company || 'Company'
                : app.internship?.company || 'Company';
              const location = app.type === 'job'
                ? app.job?.location || 'Location'
                : app.internship?.location || 'Location';

              return (
                <motion.div
                  key={app._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => handleViewDetails(app)}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {title}
                        </h3>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          app.type === 'internship' 
                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}>
                          {app.type === 'internship' ? '🎓 Internship' : '💼 Job'}
                        </span>
                        {getStatusBadge(app.status)}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <Building className="h-4 w-4" />
                          {company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Applied {formatTimeAgo(app.createdAt)}
                        </span>
                      </div>

                      {/* ✅ ADMIN RESPONSE - Kaliya notes */}
                      {app.hasResponse && app.responseText && (
                        <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                          <p className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                            <MessageCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span>
                              <span className="font-medium text-emerald-600 dark:text-emerald-400">📝 Response:</span> 
                              {app.responseText}
                            </span>
                          </p>
                        </div>
                      )}

                      {/* ✅ INTERVIEW DETAILS */}
                      {app.interviewDate && (
                        <div className="mt-2 p-2 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-800">
                          <p className="text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            Interview: {formatDate(app.interviewDate)}
                            {app.interviewType && ` (${app.interviewType})`}
                            {app.interviewLink && (
                              <a href={app.interviewLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                                <ExternalLink className="h-3 w-3" />
                                Join
                              </a>
                            )}
                          </p>
                        </div>
                      )}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleViewDetails(app);
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all text-sm whitespace-nowrap"
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      {/* ✅ DETAILS MODAL - Kaliya notes */}
      {showDetailsModal && selectedApp && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={closeModal}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {loadingDetails ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
              </div>
            ) : (
              <>
                {/* Modal Header */}
                <div className="flex items-center justify-between mb-6 border-b border-gray-200 dark:border-gray-700 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                      <FileTextIcon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                        Application Details
                      </h2>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {selectedApp.type === 'job' ? 'Job Application' : 'Internship Application'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={closeModal}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <X className="h-5 w-5 text-gray-500" />
                  </button>
                </div>

                {/* Application Info */}
                <div className="space-y-5">
                  {/* Title & Type & Status */}
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {selectedApp.type === 'job' 
                        ? selectedApp.job?.title || 'Job Title'
                        : selectedApp.internship?.title || 'Internship Title'}
                    </h3>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      selectedApp.type === 'internship' 
                        ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {selectedApp.type === 'internship' ? '🎓 Internship' : '💼 Job'}
                    </span>
                    {getStatusBadge(selectedApp.status)}
                  </div>

                  {/* Company & Location */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        Company
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">
                        {selectedApp.type === 'job' 
                          ? selectedApp.job?.company || 'N/A'
                          : selectedApp.internship?.company || 'N/A'}
                      </p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <MapPinIcon className="h-3 w-3" />
                        Location
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">
                        {selectedApp.type === 'job' 
                          ? selectedApp.job?.location || 'N/A'
                          : selectedApp.internship?.location || 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Personal Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <User className="h-3 w-3" />
                        Full Name
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">{selectedApp.fullName || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <AtSign className="h-3 w-3" />
                        Email
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">{selectedApp.email || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <Phone className="h-3 w-3" />
                        Phone
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">{selectedApp.phone || 'N/A'}</p>
                    </div>
                    <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                      <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                        <ClockIcon className="h-3 w-3" />
                        Applied Date
                      </p>
                      <p className="font-medium text-gray-900 dark:text-white mt-1">{formatDate(selectedApp.createdAt)}</p>
                    </div>
                  </div>

                  {/* ✅ ADMIN RESPONSE - Kaliya notes */}
                  {selectedApp.notes ? (
                    <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border-2 border-emerald-300 dark:border-emerald-700">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="p-1.5 bg-emerald-500 rounded-lg">
                          <MessageCircle className="h-4 w-4 text-white" />
                        </div>
                        <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                          Admin Response
                        </p>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{selectedApp.notes}</p>
                    </div>
                  ) : (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="h-4 w-4 text-gray-400" />
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          No admin response yet. Your application is being reviewed.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Interview Details */}
                  {selectedApp.interviewDate && (
                    <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center gap-2 mb-2">
                        <CalendarDays className="h-4 w-4 text-blue-500" />
                        <p className="text-sm font-medium text-blue-700 dark:text-blue-400">Interview Details</p>
                      </div>
                      <div className="space-y-1 text-sm">
                        <p className="text-gray-700 dark:text-gray-300">
                          <span className="text-gray-500">Date:</span> {formatDate(selectedApp.interviewDate)}
                        </p>
                        {selectedApp.interviewType && (
                          <p className="text-gray-700 dark:text-gray-300">
                            <span className="text-gray-500">Type:</span> {selectedApp.interviewType}
                          </p>
                        )}
                        {selectedApp.interviewLink && (
                          <a 
                            href={selectedApp.interviewLink} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-blue-600 hover:underline flex items-center gap-1 mt-1"
                          >
                            <ExternalLink className="h-4 w-4" />
                            Join Interview
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Application ID */}
                  <div className="text-xs text-gray-400 dark:text-gray-500 pt-2 border-t border-gray-100 dark:border-gray-800 flex items-center gap-2">
                    <Hash className="h-3 w-3" />
                    Application ID: {selectedApp._id}
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Close
                </button>
              </>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default MyApplications;