// src/pages/Internships.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, Search, MapPin, Filter, ChevronRight, 
  Star, Clock, DollarSign, Building, 
  ArrowRight, X, Loader2, Sparkles,
  Award, Globe, Zap, Eye, Calendar, GraduationCap,
  Users, BookOpen, Target, Heart
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:5000/api';

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalInternships, setTotalInternships] = useState(0);
  const [error, setError] = useState(null);
  const [savedInternships, setSavedInternships] = useState([]);
  const [retryCount, setRetryCount] = useState(0);
  const timeoutRef = useRef(null);
  const abortControllerRef = useRef(null);

  // Fetch internships from backend
  const fetchInternships = useCallback(async (isRetry = false) => {
    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();

    // Clear timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setLoading(true);
    setError(null);

    try {
      // Add delay to prevent rate limiting
      if (isRetry) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }

      let url = `${API_URL}/internships?`;
      if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;
      if (location) url += `location=${encodeURIComponent(location)}&`;
      if (selectedType !== 'all') url += `type=${selectedType}&`;
      url += `limit=20&page=1`;
      
      console.log('📡 Fetching internships from:', url);
      
      // ✅ REMOVED Cache-Control header to fix CORS
      const response = await axios.get(url, {
        timeout: 10000,
        signal: abortControllerRef.current.signal
      });
      
      console.log('✅ Internships received:', response.data);
      
      const internshipsData = response.data.internships || [];
      setInternships(internshipsData);
      setTotalInternships(response.data.pagination?.total || internshipsData.length || 0);
      setRetryCount(0);
      setError(null);
    } catch (error) {
      // Don't show error if request was aborted
      if (error.name === 'AbortError' || error.code === 'ERR_CANCELED') {
        return;
      }
      
      console.error('❌ Error fetching internships:', error);
      
      if (error.response?.status === 429) {
        // Rate limit - wait and retry
        if (retryCount < 3) {
          setRetryCount(prev => prev + 1);
          const waitTime = (retryCount + 1) * 2000;
          toast.error(`Too many requests. Retrying in ${waitTime/1000} seconds...`);
          
          timeoutRef.current = setTimeout(() => {
            fetchInternships(true);
          }, waitTime);
          return;
        } else {
          setError('Too many requests. Please wait a moment and try again.');
          toast.error('Rate limit exceeded. Please wait a moment.');
        }
      } else if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        setError('Cannot connect to backend server. Please make sure the backend is running on http://localhost:5000');
        toast.error('⚠️ Backend server not reachable. Please start the backend server.');
      } else {
        setError(error.response?.data?.message || error.message || 'Failed to load internships');
        toast.error('Failed to load internships');
      }
      
      setInternships([]);
      setTotalInternships(0);
    } finally {
      if (error?.response?.status !== 429 || retryCount >= 3) {
        setLoading(false);
      }
    }
  }, [searchTerm, location, selectedType, retryCount]);

  // Initial fetch and when filters change
  useEffect(() => {
    // Debounce search to prevent too many requests
    const debounceTimer = setTimeout(() => {
      fetchInternships();
    }, 500);

    return () => {
      clearTimeout(debounceTimer);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [searchTerm, location, selectedType]);

  const handleSearch = (e) => {
    e.preventDefault();
    setRetryCount(0);
    fetchInternships();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocation('');
    setSelectedType('all');
    setRetryCount(0);
    setTimeout(() => fetchInternships(), 300);
  };

  const toggleSaveInternship = (id) => {
    if (savedInternships.includes(id)) {
      setSavedInternships(savedInternships.filter(i => i !== id));
    } else {
      setSavedInternships([...savedInternships, id]);
    }
  };

  const internshipTypes = [
    { value: 'all', label: 'All Types', icon: GraduationCap },
    { value: 'Paid', label: 'Paid', icon: DollarSign },
    { value: 'Unpaid', label: 'Unpaid', icon: Award },
    { value: 'Stipend', label: 'Stipend', icon: Target },
  ];

  const locationTypes = [
    { value: 'all', label: 'All Locations' },
    { value: 'on-site', label: 'On-site' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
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
              className="inline-flex items-center gap-2 bg-blue-100/80 backdrop-blur-sm dark:bg-blue-900/30 px-4 py-2 rounded-full mb-6"
            >
              <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">Start Your Career Journey</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Internships
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
                & Graduate Programs
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-600 dark:text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
            >
              🎓 Gain valuable experience | 💼 Build your resume | 🚀 Launch your career
            </motion.p>

            {/* Stats Row - Dynamic from Backend */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-12 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalInternships}</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Internships</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {internships.filter(i => i.type === 'Paid' || i.type === 'Stipend').length}
                </div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Paid Positions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {internships.filter(i => i.locationType === 'remote' || i.locationType === 'hybrid').length}
                </div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Remote/Hybrid</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {internships.reduce((acc, i) => acc + (i.applicationsCount || 0), 0)}
                </div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Total Applicants</div>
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
                    placeholder="Search internships by role or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City or Remote"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search Internships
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
                  `${totalInternships} Internship${totalInternships !== 1 ? 's' : ''} Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'Launch your career with hands-on experience'}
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
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Internship Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {internshipTypes.map((type) => (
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
                    Location Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {locationTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setSelectedType(type.value)}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                          selectedType === type.value
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <span className="text-sm">{type.label}</span>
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
              {retryCount > 0 && retryCount < 3 && (
                <p className="text-sm text-red-500 mt-2">Retry {retryCount}/3...</p>
              )}
              <button
                onClick={() => {
                  setRetryCount(0);
                  fetchInternships();
                }}
                className="mt-3 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Internships Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500 dark:text-gray-500">
                {retryCount > 0 ? 'Retrying...' : 'Finding internships for you...'}
              </p>
            </div>
          ) : internships.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {internships.map((internship, index) => (
                <motion.div
                  key={internship._id || internship.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden"
                >
                  {/* Header with Gradient */}
                  <div className="relative h-24 bg-gradient-to-r from-blue-500 to-cyan-500">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveInternship(internship._id || internship.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"
                    >
                      <Heart className={`h-4 w-4 ${savedInternships.includes(internship._id || internship.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                    </button>
                    {internship.isFeatured && (
                      <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                        <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                        <span className="text-white text-xs font-medium">Featured</span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white/80 text-xs">
                      <Calendar className="h-3 w-3" />
                      {new Date(internship.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  {/* Logo */}
                  <div className="relative px-6">
                    <div className="absolute -top-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                      <span className="text-white font-bold text-2xl">{internship.company?.charAt(0) || 'C'}</span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6 pt-10">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-1">
                          {internship.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{internship.company}</span>
                        </div>
                      </div>
                      <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full font-medium whitespace-nowrap">
                        {internship.type || 'Internship'}
                      </span>
                    </div>
                    
                    {/* Location & Duration */}
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                      <MapPin className="h-4 w-4" />
                      <span>{internship.location}</span>
                    </div>
                    
                    {internship.duration && (
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <Clock className="h-4 w-4" />
                        <span>{internship.duration}</span>
                      </div>
                    )}
                    
                    {internship.stipend?.amount > 0 && (
                      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                        <DollarSign className="h-4 w-4" />
                        <span className="text-green-600 font-medium">${internship.stipend.amount}/month</span>
                      </div>
                    )}
                    
                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 line-clamp-2">
                      {internship.description}
                    </p>
                    
                    {/* Skills */}
                    {internship.skills && internship.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {internship.skills.slice(0, 3).map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                            {skill}
                          </span>
                        ))}
                        {internship.skills.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs rounded-full">
                            +{internship.skills.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                    
                    {/* Footer */}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Users className="h-4 w-4" />
                        <span className="font-semibold">{internship.applicationsCount || 0} applied</span>
                      </div>
                      <Link
                        to={`/internships/${internship._id || internship.id}`}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all inline-flex items-center gap-2"
                      >
                        Apply Now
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
                <GraduationCap className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No internships found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 mb-5 max-w-md mx-auto">
                {error ? `Error: ${error}` : 'No internships available in the database.'}
              </p>
              <button
                onClick={() => {
                  setRetryCount(0);
                  fetchInternships();
                }}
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

export default Internships;