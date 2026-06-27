// src/pages/PartTimeJobs.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, Search, MapPin, Filter, ChevronRight, 
  Star, Clock, DollarSign, Building, 
  ArrowRight, X, Loader2, Sparkles,
  Award, Globe, Zap, Eye, Calendar, Coffee
} from 'lucide-react';
import axios from 'axios';

const PartTimeJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalJobs, setTotalJobs] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchJobs();
  }, [searchTerm, location, selectedType]);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = 'http://localhost:5000/api/jobs?type=Part-time&';
      if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;
      if (location) url += `location=${encodeURIComponent(location)}&`;
      if (selectedType !== 'all' && selectedType !== 'Part-time') url += `type=${selectedType}&`;
      
      const response = await axios.get(url);
      setJobs(response.data.jobs || []);
      setTotalJobs(response.data.pagination?.total || response.data.jobs?.length || 0);
    } catch (error) {
      console.error('Error fetching part-time jobs:', error);
      setError(error.response?.data?.message || error.message || 'Failed to load part-time jobs');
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

  const jobTypes = [
    { value: 'all', label: 'All Part-Time', icon: Coffee },
    { value: 'Remote', label: 'Remote', icon: Globe },
    { value: 'On-site', label: 'On-site', icon: Building },
    { value: 'Hybrid', label: 'Hybrid', icon: Briefcase },
    { value: 'Weekend', label: 'Weekend Only', icon: Calendar },
    { value: 'Flexible', label: 'Flexible Hours', icon: Clock },
  ];

  // Part-Time Jobs Data (Fallback if API empty)
  const partTimeJobsData = [
    {
      _id: 'part1',
      title: 'Cashier',
      company: 'Al Baik Restaurant',
      type: 'Part-time',
      location: 'Mogadishu',
      salary: { min: 250, max: 400 },
      createdAt: '2026-06-01',
      viewsCount: 345,
      description: 'Friendly cashier needed for busy restaurant. Evening shifts available. Basic math and customer service skills required.',
      skills: ['Cash Handling', 'Customer Service', 'Math', 'Communication'],
      hours: '20-25 hours/week',
      schedule: 'Evening shifts, 4pm - 9pm',
      isFeatured: false
    },
    {
      _id: 'part2',
      title: 'Tutor',
      company: 'Mogadishu Learning Center',
      type: 'Part-time',
      location: 'Mogadishu',
      salary: { min: 300, max: 500 },
      createdAt: '2026-06-02',
      viewsCount: 278,
      description: 'Looking for part-time tutors for elementary and secondary students. Subjects: English, Math, Science.',
      skills: ['Teaching', 'Patience', 'Communication', 'Subject Knowledge'],
      hours: '15-20 hours/week',
      schedule: 'Afternoons, 3pm - 7pm',
      isFeatured: true
    },
    {
      _id: 'part3',
      title: 'Delivery Driver',
      company: 'Hormuud Express',
      type: 'Part-time',
      location: 'Mogadishu',
      salary: { min: 200, max: 350 },
      createdAt: '2026-06-03',
      viewsCount: 456,
      description: 'Delivery driver needed for package and food delivery. Must have valid driver license and own motorcycle/bike.',
      skills: ['Driving', 'Route Planning', 'Time Management', 'Communication'],
      hours: 'Flexible hours',
      schedule: 'Morning or evening shifts available',
      isFeatured: false
    },
    {
      _id: 'part4',
      title: 'Customer Service Representative',
      company: 'Golis Telecom',
      type: 'Part-time',
      location: 'Hargeisa',
      salary: { min: 200, max: 350 },
      createdAt: '2026-06-04',
      viewsCount: 389,
      description: 'Handle customer calls and inquiries. Evening and weekend shifts available. Training provided.',
      skills: ['Communication', 'Problem Solving', 'Patience', 'Computer Skills'],
      hours: '20 hours/week',
      schedule: 'Evening shifts, 5pm - 10pm',
      isFeatured: false
    },
    {
      _id: 'part5',
      title: 'Social Media Assistant',
      company: 'Digital Marketing Somalia',
      type: 'Part-time',
      location: 'Remote',
      salary: { min: 250, max: 450 },
      createdAt: '2026-06-05',
      viewsCount: 512,
      description: 'Help manage social media accounts. Create content, schedule posts, engage with followers.',
      skills: ['Social Media', 'Content Creation', 'Writing', 'Creativity'],
      hours: '15 hours/week',
      schedule: 'Flexible hours',
      isFeatured: true
    },
    {
      _id: 'part6',
      title: 'Data Entry Clerk',
      company: 'Premier Bank',
      type: 'Part-time',
      location: 'Mogadishu',
      salary: { min: 200, max: 300 },
      createdAt: '2026-06-06',
      viewsCount: 234,
      description: 'Data entry position for accurate and fast typist. Basic computer skills required.',
      skills: ['Typing', 'Excel', 'Attention to Detail', 'Organization'],
      hours: '20 hours/week',
      schedule: 'Morning shifts, 9am - 1pm',
      isFeatured: false
    }
  ];

  const displayJobs = jobs.length > 0 ? jobs : partTimeJobsData;
  const displayTotalJobs = jobs.length > 0 ? totalJobs : partTimeJobsData.length;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section - Same Blue/Cyan Colors */}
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
              <Coffee className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">Flexible Work | Great for Students</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Part-Time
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
              ⏰ Flexible hours | 💰 Extra income | 🎓 Perfect for students and side hustles
            </motion.p>

            {/* Different Stats for Part-Time Jobs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-12 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{displayTotalJobs}+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Part-Time Positions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">20+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">$200-$500</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Monthly Income</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">Flexible</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Working Hours</div>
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
                    placeholder="Search part-time jobs..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City (Mogadishu, Hargeisa, Remote)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search Part-Time Jobs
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
                  `${displayTotalJobs} Part-Time Job${displayTotalJobs !== 1 ? 's' : ''} Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'Flexible opportunities for your schedule'}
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
                  Work Type
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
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
              <p className="text-gray-500 dark:text-gray-500">Finding part-time jobs for you...</p>
            </div>
          ) : (
            <div className="space-y-5">
              {displayJobs.map((job, index) => (
                <motion.div
                  key={job._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800"
                >
                  <div className="flex flex-col md:flex-row gap-5">
                    {/* Company Logo */}
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-105 transition-transform duration-300">
                      <Coffee className="h-8 w-8 text-white" />
                    </div>
                    
                    {/* Job Info */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Building className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600 dark:text-gray-400 text-sm">{job.company}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full font-medium">
                            Part-Time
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
                        <div className="flex items-center gap-1 text-gray-500">
                          <MapPin className="h-4 w-4" />
                          <span className="text-sm">{job.location}</span>
                        </div>
                        {job.salary?.min && (
                          <div className="flex items-center gap-1 text-gray-500">
                            <DollarSign className="h-4 w-4" />
                            <span className="text-sm font-medium text-green-600">
                              ${job.salary.min} - ${job.salary.max} / month
                            </span>
                          </div>
                        )}
                        {job.hours && (
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{job.hours}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-1 text-gray-500">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">{new Date(job.createdAt).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <Eye className="h-4 w-4" />
                          <span className="text-sm">{job.viewsCount} views</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                        {job.description}
                      </p>
                      
                      {/* Schedule Info */}
                      {job.schedule && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">⏰ Schedule:</p>
                          <span className="px-2 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs rounded-full">
                            {job.schedule}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex flex-wrap gap-2">
                        {job.skills?.slice(0, 4).map((skill, i) => (
                          <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Apply Button */}
                    <div className="flex flex-col items-end justify-center">
                      <Link
                        to={`/jobs/${job._id}`}
                        className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 inline-flex items-center gap-2"
                      >
                        Apply Now
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <div className="mt-2 flex items-center gap-1">
                        <Zap className="h-3 w-3 text-yellow-500" />
                        <span className="text-xs text-gray-400">Quick Apply</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && displayJobs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Coffee className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No part-time jobs found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 mb-5 max-w-md mx-auto">
                Check back later for flexible opportunities that fit your schedule.
              </p>
              <button
                onClick={clearFilters}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Clear All Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PartTimeJobs;