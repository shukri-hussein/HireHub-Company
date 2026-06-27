// src/pages/CompanyReviews.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Filter, ChevronRight, 
  Star, Building, Users, Briefcase, 
  ArrowRight, X, Loader2, Sparkles,
  Globe, Mail, Phone, Award, TrendingUp,
  CheckCircle, Heart, Share2, Eye,
  Calendar, DollarSign, Clock, ExternalLink,
  ThumbsUp, ThumbsDown, MessageCircle, Flag,
  AlertCircle, Check, Send, PlusCircle
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const CompanyReviews = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalCompanies, setTotalCompanies] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [avgRating, setAvgRating] = useState(0);
  const [error, setError] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedRating, setSelectedRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [companyReviews, setCompanyReviews] = useState([]);
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // Refs for form inputs
  const titleRef = useRef(null);
  const prosRef = useRef(null);
  const consRef = useRef(null);
  const recommendRef = useRef(null);
  const anonymousRef = useRef(null);

  useEffect(() => {
    fetchCompanies();
  }, [searchTerm, location, selectedIndustry]);

  // ============================================
  // FETCH ALL COMPANIES FROM BACKEND
  // ============================================
  const fetchCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      
      if (searchTerm) params.append('search', searchTerm);
      if (location) params.append('location', location);
      if (selectedIndustry && selectedIndustry !== 'all') params.append('industry', selectedIndustry);
      params.append('limit', '20');
      params.append('isVerified', 'true');
      
      // Use the regular companies endpoint to get ALL companies
      const fullUrl = `http://localhost:5000/api/companies?${params.toString()}`;
      console.log('Fetching all companies:', fullUrl);
      
      const response = await axios.get(fullUrl);
      console.log('Companies response:', response.data);
      
      const companiesData = response.data.companies || [];
      setCompanies(companiesData);
      setTotalCompanies(response.data.pagination?.total || companiesData.length);
      
      // Calculate stats from all companies
      let totalRev = 0;
      let totalRatings = 0;
      let ratedCompanies = 0;
      
      companiesData.forEach(company => {
        totalRev += company.reviewsCount || 0;
        if (company.rating > 0) {
          totalRatings += company.rating;
          ratedCompanies++;
        }
      });
      
      setTotalReviews(totalRev);
      setAvgRating(ratedCompanies > 0 ? (totalRatings / ratedCompanies) : 0);
      
      if (companiesData.length === 0) {
        setError('No companies found. Please add companies first.');
      }
      
    } catch (error) {
      console.error('Error fetching companies:', error);
      
      if (error.response?.status === 404) {
        setError('Companies endpoint not found. Please check backend.');
      } else if (error.response?.status === 500) {
        setError('Server error. Please try again later.');
      } else {
        setError(error.response?.data?.message || 'Failed to load companies');
      }
      
      setCompanies([]);
      setTotalCompanies(0);
      setTotalReviews(0);
      setAvgRating(0);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FETCH COMPANY REVIEWS
  // ============================================
  const fetchCompanyReviews = async (companyId) => {
    if (!companyId) {
      toast.error('Invalid company ID');
      return;
    }
    
    setLoadingReviews(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/reviews/company/${companyId}?limit=20`);
      console.log('Company reviews:', response.data);
      setCompanyReviews(response.data.reviews || []);
      setShowReviewsModal(true);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      toast.error(error.response?.data?.message || 'Failed to load reviews');
    } finally {
      setLoadingReviews(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCompanies();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocation('');
    setSelectedIndustry('all');
  };

  const openModal = (company) => {
    if (!company || !company._id) {
      toast.error('Invalid company');
      return;
    }
    setSelectedCompany(company);
    setSelectedRating(0);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
    // Reset form
    if (titleRef.current) titleRef.current.value = '';
    if (prosRef.current) prosRef.current.value = '';
    if (consRef.current) consRef.current.value = '';
    if (recommendRef.current) recommendRef.current.value = 'yes';
    if (anonymousRef.current) anonymousRef.current.checked = false;
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCompany(null);
    document.body.style.overflow = 'auto';
  };

  const closeReviewsModal = () => {
    setShowReviewsModal(false);
    setCompanyReviews([]);
  };

  // ============================================
  // SUBMIT REVIEW
  // ============================================
  const submitReview = async () => {
    if (!selectedCompany || !selectedCompany._id) {
      toast.error('Invalid company');
      return;
    }
    
    // Validate
    if (selectedRating === 0) {
      toast.error('Please select a rating');
      return;
    }
    
    const title = titleRef.current?.value?.trim();
    if (!title) {
      toast.error('Please enter a review title');
      return;
    }
    
    const pros = prosRef.current?.value?.trim() || '';
    const cons = consRef.current?.value?.trim() || '';
    const recommend = recommendRef.current?.value || 'maybe';
    const isAnonymous = anonymousRef.current?.checked || false;
    
    const reviewData = {
      companyId: selectedCompany._id,
      rating: selectedRating,
      title,
      pros,
      cons,
      recommend,
      isAnonymous
    };
    
    setSubmitting(true);
    
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to submit a review');
        return;
      }
      
      const response = await axios.post(
        'http://localhost:5000/api/reviews',
        reviewData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      console.log('Review submitted:', response.data);
      
      toast.success(`✅ Review for ${selectedCompany.name} submitted successfully!`);
      closeModal();
      
      // Refresh companies to update ratings
      fetchCompanies();
      
    } catch (error) {
      console.error('Error submitting review:', error);
      
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.response?.status === 401) {
        toast.error('Please login to submit a review');
      } else {
        toast.error('Failed to submit review. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const industries = [
    { value: 'all', label: 'All Industries', icon: Briefcase },
    { value: 'Technology', label: 'Technology', icon: Globe },
    { value: 'Telecom', label: 'Telecommunications', icon: Users },
    { value: 'Banking', label: 'Banking & Finance', icon: Building },
    { value: 'Healthcare', label: 'Healthcare', icon: Award },
    { value: 'Education', label: 'Education', icon: Star },
    { value: 'Retail', label: 'Retail & Commerce', icon: Briefcase },
    { value: 'Construction', label: 'Construction', icon: Building },
    { value: 'Transportation', label: 'Transportation', icon: MapPin },
  ];

  // Render stars
  const renderStars = (rating, size = 4) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    return [...Array(5)].map((_, i) => {
      if (i < fullStars) {
        return <Star key={i} className={`h-${size} w-${size} text-yellow-500 fill-yellow-500`} />;
      } else if (i === fullStars && hasHalfStar) {
        return <Star key={i} className={`h-${size} w-${size} text-yellow-500 fill-yellow-500 opacity-50`} />;
      } else {
        return <Star key={i} className={`h-${size} w-${size} text-gray-300`} />;
      }
    });
  };

  // Format number
  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-black/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Star className="h-4 w-4 text-yellow-300 fill-yellow-300" />
              <span className="text-white text-sm font-medium">Employee Reviews & Ratings</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Company
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Reviews
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Read real employee reviews and ratings to find the best workplace for you
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{totalCompanies}</div>
                <div className="text-white/70 text-sm">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{avgRating > 0 ? avgRating.toFixed(1) : '0'}</div>
                <div className="text-white/70 text-sm">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{formatNumber(totalReviews)}</div>
                <div className="text-white/70 text-sm">Total Reviews</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{totalCompanies > 0 ? Math.round((totalCompanies / totalCompanies) * 100) : 0}%</div>
                <div className="text-white/70 text-sm">Verified Companies</div>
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
            <form onSubmit={handleSearch} className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row gap-3 bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-xl border border-gray-200 dark:border-gray-800">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20 outline-none"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search
                </button>
              </div>
            </form>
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
                  `${totalCompanies} Companies Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'All companies'}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                <Filter className="h-4 w-4" />
                Industry
                <ChevronRight className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
              </button>
              
              {(searchTerm || location || selectedIndustry !== 'all') && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
                >
                  <X className="h-4 w-4" />
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden"
              >
                <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    {industries.map((industry) => (
                      <button
                        key={industry.value}
                        onClick={() => setSelectedIndustry(industry.value)}
                        className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                          selectedIndustry === industry.value
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <industry.icon className="h-4 w-4" />
                        <span className="text-sm">{industry.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-2xl p-6 mb-8 text-center"
            >
              <AlertCircle className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-yellow-700 dark:text-yellow-400">{error}</p>
              <button
                onClick={fetchCompanies}
                className="mt-3 px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Companies Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500">Loading companies...</p>
            </div>
          ) : companies.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company, index) => (
                <motion.div
                  key={company._id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                  whileHover={{ y: -4 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden"
                >
                  <div className="relative h-24 bg-gradient-to-r from-blue-500 to-cyan-500">
                    <div className="absolute top-3 right-3 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                      <span className="text-white text-xs font-medium">{company.reviewsCount || 0} reviews</span>
                    </div>
                    <button 
                      onClick={() => fetchCompanyReviews(company._id)}
                      className="absolute bottom-3 right-3 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-lg text-white text-xs hover:bg-white/30 transition-colors"
                    >
                      View Reviews
                    </button>
                    {company.isFeatured && (
                      <div className="absolute top-3 left-3 bg-yellow-500/80 backdrop-blur-sm px-2 py-1 rounded-full">
                        <span className="text-white text-xs font-medium">⭐ Featured</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="relative px-6">
                    <div className="absolute -top-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                      <span className="text-white font-bold text-2xl">{company.logo || company.name?.charAt(0) || 'C'}</span>
                    </div>
                  </div>
                  
                  <div className="p-6 pt-10">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {company.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{company.industry}</span>
                        </div>
                      </div>
                      {company.isVerified && (
                        <div className="bg-green-100 dark:bg-green-900/30 rounded-full p-1">
                          <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                      <MapPin className="h-4 w-4" />
                      <span>{company.location}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <Users className="h-4 w-4" />
                      <span>{company.employees} employees</span>
                    </div>
                    
                    {/* Rating Stars */}
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center gap-0.5">
                        {renderStars(company.rating || 0)}
                      </div>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{company.rating || 0}</span>
                      <span className="text-sm text-gray-500">({company.reviewsCount || 0} reviews)</span>
                    </div>
                    
                    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => fetchCompanyReviews(company._id)}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
                      >
                        <Star className="h-4 w-4" />
                        Read Reviews
                      </button>
                      <button 
                        onClick={() => openModal(company)}
                        className="px-4 py-2 border-2 border-blue-600 text-blue-600 rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all inline-flex items-center justify-center gap-2"
                      >
                        <PlusCircle className="h-4 w-4" />
                        Write Review
                      </button>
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
              <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No companies found</h3>
              <p className="text-gray-500">No companies available in the database yet.</p>
              <button
                onClick={clearFilters}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ============================== */}
      {/* REVIEWS MODAL - View Reviews */}
      {/* ============================== */}
      <AnimatePresence>
        {showReviewsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={closeReviewsModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                <button onClick={closeReviewsModal} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                  <X className="h-5 w-5" />
                </button>
                <h2 className="text-xl font-bold">Company Reviews</h2>
                <p className="text-white/80">Read what employees are saying</p>
              </div>

              <div className="p-6">
                {loadingReviews ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                  </div>
                ) : companyReviews.length > 0 ? (
                  <div className="space-y-4">
                    {companyReviews.map((review) => (
                      <div key={review._id} className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-0.5">
                              {renderStars(review.rating, 4)}
                            </div>
                            <span className="font-semibold">{review.rating}</span>
                          </div>
                          <span className="text-xs text-gray-500">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h4 className="font-semibold text-gray-900 dark:text-white">{review.title}</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {review.isAnonymous ? 'Anonymous Employee' : review.user?.name || 'User'}
                        </p>
                        {review.pros && (
                          <div className="mt-2 text-sm text-green-600 dark:text-green-400">
                            ✅ {review.pros}
                          </div>
                        )}
                        {review.cons && (
                          <div className="text-sm text-red-600 dark:text-red-400">
                            ❌ {review.cons}
                          </div>
                        )}
                        <div className="mt-2 flex items-center gap-4 text-xs text-gray-500">
                          <span>Recommend: {review.recommend}</span>
                          <span>👍 {review.helpful || 0} helpful</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">No reviews yet for this company</p>
                    <p className="text-sm text-gray-400 mt-1">Be the first to review!</p>
                  </div>
                )}
              </div>

              <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800 p-4 rounded-b-2xl border-t border-gray-200 dark:border-gray-700">
                <button onClick={closeReviewsModal} className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all">
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ============================== */}
      {/* WRITE REVIEW MODAL */}
      {/* ============================== */}
      <AnimatePresence>
        {showModal && selectedCompany && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="relative max-w-lg w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                  <X className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-2xl">{selectedCompany.logo || selectedCompany.name?.charAt(0) || 'C'}</span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">Write a Review</h2>
                    <p className="text-white/80">{selectedCompany.name}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Rating Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Overall Rating *
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedRating(star)}
                        className="focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-10 w-10 transition-all ${
                            star <= selectedRating
                              ? 'text-yellow-500 fill-yellow-500 scale-110'
                              : 'text-gray-300 hover:text-yellow-400'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  {selectedRating > 0 && (
                    <p className="text-sm text-gray-500 mt-1">
                      {selectedRating === 1 && 'Poor'}
                      {selectedRating === 2 && 'Fair'}
                      {selectedRating === 3 && 'Good'}
                      {selectedRating === 4 && 'Very Good'}
                      {selectedRating === 5 && 'Excellent!'}
                    </p>
                  )}
                </div>

                {/* Review Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Review Title *
                  </label>
                  <input
                    ref={titleRef}
                    type="text"
                    placeholder="e.g., Great place to work!"
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                {/* Pros */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Pros <ThumbsUp className="h-4 w-4 inline text-green-500" />
                  </label>
                  <textarea
                    ref={prosRef}
                    rows={2}
                    placeholder="What do you like about working here?"
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  />
                </div>

                {/* Cons */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Cons <ThumbsDown className="h-4 w-4 inline text-red-500" />
                  </label>
                  <textarea
                    ref={consRef}
                    rows={2}
                    placeholder="What could be improved?"
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  />
                </div>

                {/* Would Recommend */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Would you recommend this company?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="recommend" value="yes" defaultChecked ref={recommendRef} className="text-blue-600" />
                      <span className="text-green-600 font-medium">Yes</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="recommend" value="maybe" ref={recommendRef} className="text-blue-600" />
                      <span className="text-yellow-600 font-medium">Maybe</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="recommend" value="no" ref={recommendRef} className="text-blue-600" />
                      <span className="text-red-600 font-medium">No</span>
                    </label>
                  </div>
                </div>

                {/* Anonymous Option */}
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="anonymous" ref={anonymousRef} className="text-blue-600 rounded" />
                  <label htmlFor="anonymous" className="text-sm text-gray-600 dark:text-gray-400 cursor-pointer">
                    Post anonymously
                  </label>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800 p-4 rounded-b-2xl flex gap-3 border-t border-gray-200 dark:border-gray-700">
                <button 
                  onClick={closeModal} 
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button 
                  onClick={submitReview} 
                  disabled={submitting || selectedRating === 0}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Submit Review
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CompanyReviews;