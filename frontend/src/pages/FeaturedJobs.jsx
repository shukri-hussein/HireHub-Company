// src/pages/FeaturedJobs.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, Search, MapPin, Filter, ChevronRight, 
  Star, Clock, DollarSign, Building, 
  ArrowRight, X, Loader2, Sparkles,
  Award, Globe, Zap, Eye, Calendar, TrendingUp,
  Crown, Trophy, Users, Heart
} from 'lucide-react';
import axios from 'axios';

const FeaturedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalJobs, setTotalJobs] = useState(0);
  const [error, setError] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, [searchTerm, location, selectedType]);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = 'http://localhost:5000/api/jobs?isFeatured=true&';
      if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;
      if (location) url += `location=${encodeURIComponent(location)}&`;
      if (selectedType !== 'all') url += `type=${selectedType}&`;
      
      const response = await axios.get(url);
      console.log('Featured Jobs from backend:', response.data);
      
      setJobs(response.data.jobs || []);
      setTotalJobs(response.data.pagination?.total || response.data.jobs?.length || 0);
    } catch (error) {
      console.error('Error fetching featured jobs:', error);
      setError(error.response?.data?.message || error.message || 'Failed to load featured jobs');
      setJobs([]);
      setTotalJobs(0);
    } finally {
      setLoading(false);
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
  };

  const toggleSaveJob = (jobId) => {
    if (savedJobs.includes(jobId)) {
      setSavedJobs(savedJobs.filter(id => id !== jobId));
    } else {
      setSavedJobs([...savedJobs, jobId]);
    }
  };

  const jobTypes = [
    { value: 'all', label: 'All Premium', icon: Crown },
    { value: 'Full-time', label: 'Full Time', icon: Clock },
    { value: 'Remote', label: 'Remote', icon: Globe },
    { value: 'Contract', label: 'Contract', icon: Briefcase },
    { value: 'Executive', label: 'Executive', icon: Trophy },
  ];

  // REAL TOP 5 COMPANIES - Fixed list
  const topCompanies = [
    {
      name: 'Dahabshiil Group',
      logo: 'D',
      industry: 'Banking',
      jobs: 32,
      rating: 4.6,
      link: '/companies'
    },
    {
      name: 'Somalia Tech Solutions',
      logo: 'S',
      industry: 'Technology',
      jobs: 7,
      rating: 4.8,
      link: '/companies'
    },
    {
      name: 'Erdoğan Hospital',
      logo: 'E',
      industry: 'Healthcare',
      jobs: 18,
      rating: 4.7,
      link: '/companies'
    },
    {
      name: 'Premier Bank',
      logo: 'P',
      industry: 'Banking',
      jobs: 12,
      rating: 4.3,
      link: '/companies'
    },
    {
      name: 'Hormuud Telecom',
      logo: 'H',
      industry: 'Telecom',
      jobs: 24,
      rating: 4.5,
      link: '/companies'
    }
  ];

  const totalTopCompanies = topCompanies.length;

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
              className="inline-flex items-center gap-2 bg-blue-100/80 backdrop-blur-sm dark:bg-blue-900/30 px-4 py-2 rounded-full mb-6"
            >
              <Crown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">Premium Opportunities</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Featured
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
                Jobs
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-600 dark:text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
            >
              Discover the most exciting premium opportunities from top companies
            </motion.p>

            {/* Stats Row - Dynamic from Backend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-12 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalJobs}</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Featured Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalTopCompanies}</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Top Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  ${jobs.length > 0 ? Math.round(jobs.reduce((acc, job) => acc + (job.salary?.max || 0), 0) / jobs.length / 1000) : '0'}K
                </div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Avg Salary</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {jobs.reduce((acc, job) => acc + (job.viewsCount || 0), 0)}+
                </div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Total Views</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Companies Section - 5 Real Companies */}
      {topCompanies.length > 0 && (
        <section className="py-12 bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Top Companies Hiring</h2>
                <p className="text-gray-500 dark:text-gray-500 mt-1">Highest rated employers</p>
              </div>
              <Link 
                to="/companies/top" 
                className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1"
              >
                View All <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {topCompanies.map((company, i) => (
                <Link
                  key={i}
                  to={company.link}
                  className="block"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 text-center cursor-pointer border border-gray-100 dark:border-gray-800 group hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                  >
                    <div className="w-16 h-16 mx-auto bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-3 group-hover:scale-110 transition-transform shadow-sm">
                      {company.logo}
                    </div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm group-hover:text-blue-600 transition-colors">
                      {company.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-500">{company.jobs} jobs</p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      <span className="text-xs text-gray-600">{company.rating.toFixed(1)}</span>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Content - Jobs List */}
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
                    placeholder="Search featured jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search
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
                  `${totalJobs} Featured Job${totalJobs !== 1 ? 's' : ''} Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'Premium opportunities from top companies'}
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
              
              {(searchTerm || location || selectedType !== 'all') && (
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
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Job Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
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
              <p className="text-gray-500 dark:text-gray-500">Finding featured jobs...</p>
            </div>
          ) : jobs.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.map((job, index) => (
                <motion.div
                  key={job._id || job.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                >
                  <div className="relative h-24 bg-gradient-to-r from-blue-500 to-cyan-500">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveJob(job._id || job.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"
                    >
                      <Heart className={`h-4 w-4 ${savedJobs.includes(job._id || job.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                    </button>
                    <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                      <Crown className="h-3 w-3 text-yellow-400" />
                      <span className="text-white text-xs font-medium">Featured</span>
                    </div>
                  </div>
                  
                  <div className="relative px-6">
                    <div className="absolute -top-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                      <span className="text-white font-bold text-2xl">{job.company?.charAt(0) || 'C'}</span>
                    </div>
                  </div>
                  
                  <div className="p-6 pt-10">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{job.company}</span>
                        </div>
                      </div>
                      {job.type && (
                        <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full font-medium">
                          {job.type}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                      <MapPin className="h-4 w-4" />
                      <span>{job.location}</span>
                    </div>
                    
                    {job.salary?.min && (
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <DollarSign className="h-4 w-4" />
                        <span className="text-green-600 font-medium">${job.salary.min} - ${job.salary.max}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(job.createdAt).toLocaleDateString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        {job.viewsCount || 0} views
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 line-clamp-2">
                      {job.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      {job.skills?.slice(0, 3).map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Briefcase className="h-4 w-4" />
                        <span className="font-semibold">Apply Now</span>
                      </div>
                      <Link
                        to={`/jobs/${job._id || job.id}`}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all inline-flex items-center gap-2"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Crown className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No featured jobs found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 mb-5 max-w-md mx-auto">
                {error ? `Error: ${error}` : 'No featured jobs available in the database.'}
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
    </div>
  );
};

export default FeaturedJobs;