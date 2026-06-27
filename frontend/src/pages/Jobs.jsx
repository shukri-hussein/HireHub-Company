// src/pages/Jobs.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, Search, MapPin, Filter, ChevronRight, 
  Star, Clock, DollarSign, Building, 
  ArrowRight, X, Loader2, Sparkles,
  Award, Globe, Zap, Eye, Calendar, Users,
  Heart
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalJobs, setTotalJobs] = useState(0);
  const [error, setError] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [savingJob, setSavingJob] = useState(null);

  // Fetch saved jobs on mount
  useEffect(() => {
    fetchSavedJobs();
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [searchTerm, location, selectedType, selectedCategory]);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = 'http://localhost:5000/api/jobs?';
      if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;
      if (location) url += `location=${encodeURIComponent(location)}&`;
      if (selectedType !== 'all') url += `type=${selectedType}&`;
      if (selectedCategory !== 'all') url += `category=${selectedCategory}&`;
      
      const response = await axios.get(url);
      console.log('Jobs from backend:', response.data);
      
      setJobs(response.data.jobs || []);
      setTotalJobs(response.data.pagination?.total || response.data.jobs?.length || 0);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      setError(error.response?.data?.message || error.message || 'Failed to load jobs');
      setJobs([]);
      setTotalJobs(0);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;

      const response = await axios.get('http://localhost:5000/api/saved-jobs', {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.success) {
        const saved = response.data.savedJobs || [];
        setSavedJobs(saved.map(s => s.job?._id || s.job).filter(Boolean));
      }
    } catch (error) {
      console.log('Error fetching saved jobs:', error);
    }
  };

  const handleToggleSave = async (jobId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      toast.error('Please login first to save jobs');
      return;
    }

    setSavingJob(jobId);
    try {
      const isSaved = savedJobs.includes(jobId);
      
      if (isSaved) {
        // Find the saved job ID
        const savedItem = await axios.get('http://localhost:5000/api/saved-jobs', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const savedId = savedItem.data.savedJobs?.find(s => s.job?._id === jobId || s.job === jobId)?._id;
        
        if (savedId) {
          await axios.delete(`http://localhost:5000/api/saved-jobs/${savedId}`, {
            headers: { Authorization: `Bearer ${token}` }
          });
          setSavedJobs(savedJobs.filter(id => id !== jobId));
          toast.success('Job removed from saved list');
        }
      } else {
        await axios.post('http://localhost:5000/api/saved-jobs', 
          { jobId },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setSavedJobs([...savedJobs, jobId]);
        toast.success('Job saved successfully! ❤️');
      }
    } catch (error) {
      console.error('Error toggling save:', error);
      toast.error(error.response?.data?.message || 'Failed to save job');
    } finally {
      setSavingJob(null);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchJobs();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocation('');
    setSelectedType('all');
    setSelectedCategory('all');
  };

  const jobTypes = [
    { value: 'all', label: 'All Jobs', icon: Briefcase },
    { value: 'Full-time', label: 'Full Time', icon: Clock },
    { value: 'Part-time', label: 'Part Time', icon: Clock },
    { value: 'Remote', label: 'Remote', icon: Globe },
    { value: 'Contract', label: 'Contract', icon: Briefcase },
    { value: 'Internship', label: 'Internship', icon: Award },
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Technology', label: 'Technology' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Finance', label: 'Finance' },
    { value: 'Education', label: 'Education' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Sales', label: 'Sales' },
    { value: 'Engineering', label: 'Engineering' },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-100 dark:border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-cyan-50/20 dark:from-blue-950/20 dark:via-transparent dark:to-cyan-950/10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-gray-100/80 backdrop-blur-sm dark:bg-gray-800/50 px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">Jobs in Somalia</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Find Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
                Dream Job in Somalia
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-600 dark:text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
            >
              Find real job opportunities from top employers across Somalia
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-12 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">{totalJobs}+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">45+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 dark:text-white">92%</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Placement Rate</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search Bar */}
          <div className="mb-10">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSearch}
              className="max-w-5xl mx-auto"
            >
              <div className="flex flex-col md:flex-row gap-3 bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-xl border border-gray-200 dark:border-gray-800">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City (Mogadishu, Hargeisa, etc.)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search Jobs
                </button>
              </div>
            </motion.form>
          </div>
          
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Loading...
                  </span>
                ) : (
                  `${totalJobs} Job${totalJobs !== 1 ? 's' : ''} Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'Latest opportunities in Somalia'}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                <Filter className="h-4 w-4" />
                Filters
                <ChevronRight className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
              </button>
              
              {(searchTerm || location || selectedType !== 'all' || selectedCategory !== 'all') && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
                >
                  <X className="h-4 w-4" />
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Job Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {jobTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setSelectedType(type.value)}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                          selectedType === type.value
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <type.icon className="h-4 w-4" />
                        <span className="text-sm">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Category
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map((category) => (
                      <button
                        key={category.value}
                        onClick={() => setSelectedCategory(category.value)}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                          selectedCategory === category.value
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <span className="text-sm">{category.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-8 text-center"
            >
              <p className="text-red-600 dark:text-red-400">{error}</p>
              <button
                onClick={fetchJobs}
                className="mt-3 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Jobs List */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500 dark:text-gray-500">Finding jobs for you...</p>
            </div>
          ) : jobs.length > 0 ? (
            <div className="space-y-5">
              {jobs.map((job, index) => {
                const isSaved = savedJobs.includes(job._id || job.id);
                const isSaving = savingJob === (job._id || job.id);

                return (
                  <motion.div
                    key={job._id || job.id || index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800"
                  >
                    <div className="flex flex-col md:flex-row gap-5">
                      {/* Company Logo */}
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                        <Building className="h-8 w-8 text-white" />
                      </div>
                      
                      {/* Job Info */}
                      <div className="flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {job.title}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Building className="h-4 w-4 text-gray-400" />
                              <span className="text-gray-600 dark:text-gray-400 text-sm">{job.company}</span>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full font-medium">
                              {job.type}
                            </span>
                            {job.isFeatured && (
                              <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-xs rounded-full font-medium flex items-center gap-1">
                                <Star className="h-3 w-3" />
                                Featured
                              </span>
                            )}
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 mb-3">
                          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">{job.location}</span>
                          </div>
                          {job.salary?.min && (
                            <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
                              <DollarSign className="h-4 w-4" />
                              <span className="text-sm font-medium text-green-600 dark:text-green-400">
                                ${job.salary.min} - ${job.salary.max}
                              </span>
                            </div>
                          )}
                          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
                            <Calendar className="h-4 w-4" />
                            <span className="text-sm">{new Date(job.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-1 text-gray-500 dark:text-gray-500">
                            <Eye className="h-4 w-4" />
                            <span className="text-sm">{job.viewsCount || 0} views</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-3 line-clamp-2">
                          {job.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2">
                          {job.skills?.slice(0, 4).map((skill, i) => (
                            <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex flex-col items-end justify-center gap-2">
                        <div className="flex items-center gap-2">
                          {/* Save Button */}
                          <button
                            onClick={() => handleToggleSave(job._id || job.id)}
                            disabled={isSaving}
                            className={`p-2 rounded-xl border transition-all ${
                              isSaved
                                ? 'bg-red-50 border-red-300 dark:bg-red-900/20 dark:border-red-700 text-red-500'
                                : 'border-gray-200 dark:border-gray-600 text-gray-400 hover:border-red-300 hover:text-red-500'
                            } ${isSaving ? 'opacity-50 cursor-not-allowed' : ''}`}
                            title={isSaved ? 'Remove from saved' : 'Save job'}
                          >
                            {isSaving ? (
                              <Loader2 className="h-5 w-5 animate-spin" />
                            ) : (
                              <Heart className={`h-5 w-5 ${isSaved ? 'fill-red-500' : ''}`} />
                            )}
                          </button>

                          <Link
                            to={`/jobs/${job._id || job.id}`}
                            className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
                          >
                            Apply Now
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-yellow-500" />
                          <span className="text-xs text-gray-400">Easy Apply</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No jobs found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 mb-5 max-w-md mx-auto">
                {error ? `Error: ${error}` : 'No jobs available in the database.'}
              </p>
              <button
                onClick={fetchJobs}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Refresh
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Companies Section */}
      <section className="py-12 bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Top Companies Hiring in Somalia</h2>
            <p className="text-gray-500 dark:text-gray-500 mt-1">Join leading employers across the country</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-center cursor-pointer border border-gray-100 dark:border-gray-800"
            >
              <div className="w-12 h-12 mx-auto bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-sm">
                H
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Hormuud Telecom</h3>
              <p className="text-xs text-gray-500 dark:text-gray-500">24+ jobs</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-center cursor-pointer border border-gray-100 dark:border-gray-800"
            >
              <div className="w-12 h-12 mx-auto bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-sm">
                P
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Premier Bank</h3>
              <p className="text-xs text-gray-500 dark:text-gray-500">12+ jobs</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-center cursor-pointer border border-gray-100 dark:border-gray-800"
            >
              <div className="w-12 h-12 mx-auto bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-sm">
                E
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Erdoğan Hospital</h3>
              <p className="text-xs text-gray-500 dark:text-gray-500">18+ jobs</p>
            </motion.div>
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-center cursor-pointer border border-gray-100 dark:border-gray-800"
            >
              <div className="w-12 h-12 mx-auto bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-lg mb-2 shadow-sm">
                G
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Golis Telecom</h3>
              <p className="text-xs text-gray-500 dark:text-gray-500">9+ jobs</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Jobs;