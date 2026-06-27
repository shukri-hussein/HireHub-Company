// src/pages/UniversalDashboard/SavedJobs.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Heart,
  ArrowLeft,
  Eye,
  Loader2,
  Building,
  MapPin,
  Briefcase,
  Calendar,
  Search,
  X,
  Trash2,
  Clock,
  DollarSign,
  Award,
  GraduationCap
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const SavedJobs = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [savedJobs, setSavedJobs] = useState([]);
  const [allSaved, setAllSaved] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchSavedItems();
  }, [user]);

  const fetchSavedItems = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/login');
        return;
      }

      const headers = { Authorization: `Bearer ${token}` };

      // ✅ Fetch saved jobs
      const jobsRes = await axios.get('http://localhost:5000/api/saved-jobs', { headers });
      const jobs = jobsRes.data.savedJobs || [];
      setSavedJobs(jobs);

      // ✅ Combine saved items (only jobs for now)
      const combined = [
        ...jobs.map(item => ({ ...item, type: 'job' }))
      ];
      setAllSaved(combined);

    } catch (error) {
      console.error('Error fetching saved items:', error);
      if (error.response?.status === 401) {
        navigate('/login');
      }
      toast.error('Failed to load saved items');
    } finally {
      setLoading(false);
    }
  };

  const handleUnsave = async (savedId) => {
    if (!confirm('Remove this from saved list?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:5000/api/saved-jobs/${savedId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Removed from saved list');
      fetchSavedItems();
    } catch (error) {
      console.error('Error unsaving:', error);
      toast.error('Failed to remove');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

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
    return formatDate(date);
  };

  const filteredItems = allSaved.filter(item => {
    // Search filter
    const title = item.job?.title || '';
    const company = item.job?.company || '';
    const matchSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        company.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Type filter
    const matchType = filterType === 'all' || item.type === filterType;
    
    return matchSearch && matchType;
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
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <Heart className="h-6 w-6 text-red-500" />
                Saved Jobs
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {allSaved.length} jobs saved
              </p>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-800 mb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search saved jobs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
              />
            </div>
            <button
              onClick={() => {
                setSearchTerm('');
                setFilterType('all');
              }}
              className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-400 text-sm"
            >
              <X className="h-4 w-4 inline mr-1" />
              Clear
            </button>
          </div>
        </div>

        {/* Saved Items List */}
        <div className="space-y-4">
          {filteredItems.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-12 text-center border border-gray-100 dark:border-gray-800">
              <Heart className="h-16 w-16 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white">No saved jobs</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {searchTerm ? 'Try adjusting your search' : 'Start saving jobs you like!'}
              </p>
              {!searchTerm && (
                <Link to="/jobs" className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                  Browse Jobs
                </Link>
              )}
            </div>
          ) : (
            filteredItems.map((item, index) => {
              const data = item.job;
              const title = data?.title || 'Job Title';
              const company = data?.company || 'Company';
              const location = data?.location || 'Location';
              const type = data?.type || 'Full-time';
              const id = data?._id;

              return (
                <motion.div
                  key={item._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {title}
                        </h3>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-xs rounded-full">
                          💼 Job
                        </span>
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 text-xs rounded-full flex items-center gap-1">
                          <Heart className="h-3 w-3 fill-red-500" />
                          Saved
                        </span>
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
                          <Briefcase className="h-4 w-4" />
                          {type}
                        </span>
                        {data?.salaryMin && (
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-4 w-4" />
                            ${data.salaryMin} - ${data.salaryMax}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Saved {formatTimeAgo(item.createdAt)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/jobs/${id}`}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all text-sm"
                      >
                        <Eye className="h-4 w-4" />
                        View Job
                      </Link>
                      <button
                        onClick={() => handleUnsave(item._id)}
                        className="p-2.5 rounded-xl border border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                        title="Remove from saved"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default SavedJobs;