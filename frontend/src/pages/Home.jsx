// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Briefcase, 
  ArrowRight, 
  Rocket, 
  Zap, 
  Search, 
  Users, 
  Building, 
  Award, 
  Star, 
  TrendingUp,
  Shield,
  Clock,
  MapPin,
  DollarSign,
  CheckCircle,
  Sparkles,
  Heart,
  Globe,
  Headphones,
  Mail,
  Phone,
  MessageCircle,
  Share2,
  Link as LinkIcon,
  Code,
  Loader2,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Home = () => {
  const navigate = useNavigate();
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalCompanies: 0,
    totalUsers: 0,
    satisfaction: 0
  });
  const [categories, setCategories] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    fetchHomeData();
  }, []);

  // ============================================
  // FETCH ALL HOME DATA FROM BACKEND
  // ============================================
  const fetchHomeData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch jobs
      const jobsRes = await axios.get('http://localhost:5000/api/jobs?limit=6&featured=true');
      setFeaturedJobs(jobsRes.data.jobs || []);

      // Fetch stats
      const statsRes = await axios.get('http://localhost:5000/api/companies/stats');
      if (statsRes.data.success) {
        setStats({
          totalJobs: statsRes.data.totalJobs || 0,
          totalCompanies: statsRes.data.totalCompanies || 0,
          totalUsers: statsRes.data.totalUsers || 0,
          satisfaction: statsRes.data.satisfaction || 98
        });
      }

      // Fetch categories (distinct industries from companies)
      const categoriesRes = await axios.get('http://localhost:5000/api/companies/categories');
      if (categoriesRes.data.success) {
        setCategories(categoriesRes.data.categories || []);
      }

      // Fetch testimonials (reviews from companies)
      const reviewsRes = await axios.get('http://localhost:5000/api/reviews/featured?limit=3');
      if (reviewsRes.data.success) {
        setTestimonials(reviewsRes.data.reviews || []);
      }

    } catch (error) {
      console.error('Error fetching home data:', error);
      setError('Failed to load data. Please refresh the page.');
      toast.error('Failed to load home data');
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // FORMAT FUNCTIONS
  // ============================================
  const formatSalary = (salary) => {
    if (!salary) return 'Competitive';
    if (typeof salary === 'object') {
      if (salary.isNegotiable) return 'Negotiable';
      if (salary.min && salary.max) {
        return `${salary.currency || '$'}${salary.min} - ${salary.currency || '$'}${salary.max}`;
      }
      if (salary.amount) return `${salary.currency || '$'}${salary.amount}`;
    }
    if (typeof salary === 'string') return salary;
    return 'Competitive';
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently posted';
    const date = new Date(dateString);
    const now = new Date();
    const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Yesterday';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // ============================================
  // ANIMATION VARIANTS
  // ============================================
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // ============================================
  // STATS DISPLAY - FROM BACKEND
  // ============================================
  const statsDisplay = [
    { number: formatNumber(stats.totalJobs) + '+', label: 'Active Jobs', icon: Briefcase },
    { number: formatNumber(stats.totalCompanies) + '+', label: 'Companies', icon: Building },
    { number: formatNumber(stats.totalUsers) + '+', label: 'Job Seekers', icon: Users },
    { number: stats.satisfaction + '%', label: 'Satisfaction Rate', icon: Star }
  ];

  // ============================================
  // CATEGORIES DISPLAY - FROM BACKEND
  // ============================================
  const categoryColors = [
    'from-blue-500 to-cyan-500',
    'from-blue-600 to-cyan-600',
    'from-blue-400 to-cyan-500',
    'from-blue-500 to-cyan-400',
    'from-blue-600 to-cyan-500',
    'from-blue-400 to-cyan-600'
  ];

  const categoryIcons = [
    Code, TrendingUp, Users, Building, Globe, Shield
  ];

  const displayCategories = categories.length > 0 ? categories.map((cat, index) => ({
    icon: categoryIcons[index % categoryIcons.length] || Briefcase,
    label: cat.label || cat.name || cat.industry || 'Other',
    count: cat.count || cat.jobs || 0,
    color: categoryColors[index % categoryColors.length]
  })) : [];

  // ============================================
  // TESTIMONIALS DISPLAY - FROM BACKEND
  // ============================================
  const displayTestimonials = testimonials.length > 0 ? testimonials.map(review => ({
    name: review.user?.name || 'Anonymous User',
    role: review.user?.role || 'Job Seeker',
    company: review.companyName || review.company?.name || 'HireHub',
    content: review.message || review.comment || review.text || 'Great platform!',
    image: `https://ui-avatars.com/api/?name=${encodeURIComponent(review.user?.name || 'User')}&background=2563EB&color=fff&size=64`,
    rating: review.rating || 5
  })) : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center max-w-md mx-auto p-8">
          <AlertCircle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Something went wrong</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">{error}</p>
          <button
            onClick={fetchHomeData}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-800 dark:from-blue-900 dark:via-blue-950 dark:to-cyan-950 min-h-screen flex items-center">
        {/* Background Decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl"></div>
          
          {/* Floating dots */}
          <div className="absolute top-20 left-10 w-2 h-2 bg-white/30 rounded-full animate-ping"></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-white/20 rounded-full animate-ping delay-300"></div>
          <div className="absolute bottom-40 left-20 w-2 h-2 bg-white/30 rounded-full animate-ping delay-700"></div>
          <div className="absolute top-1/2 right-10 w-4 h-4 bg-white/10 rounded-full animate-ping delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10"
              >
                <Zap className="h-4 w-4 text-yellow-300 animate-pulse" />
                <span className="text-white text-sm font-medium">#1 Job Platform in Somalia</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
              >
                Find Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                  Dream Job
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-blue-100 mb-8 max-w-lg"
              >
                Connect with top employers and discover opportunities that match your skills and career goals.
              </motion.p>

              {/* Search Bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative max-w-lg"
              >
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search jobs..."
                      className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/95 dark:bg-gray-800/95 text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none border border-white/20 dark:border-gray-700"
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          navigate('/jobs');
                        }
                      }}
                    />
                  </div>
                  <button
                    onClick={() => navigate('/jobs')}
                    className="px-6 py-3.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    Search Jobs
                  </button>
                </div>
              </motion.div>

              {/* Stats - REAL DATA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap gap-6 mt-8"
              >
                {statsDisplay.map((stat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <stat.icon className="h-4 w-4 text-blue-300" />
                    </div>
                    <div>
                      <p className="text-xl font-bold text-white">{stat.number}</p>
                      <p className="text-xs text-blue-200">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:flex justify-center items-center"
            >
              <div className="relative">
                <div className="w-96 h-96 bg-white/10 rounded-full blur-3xl absolute -top-20 -right-20"></div>
                <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl flex items-center justify-center shadow-2xl">
                      <Briefcase className="h-16 w-16 text-white" />
                    </div>
                    <h3 className="text-white text-xl font-bold mt-4">Start Your Journey</h3>
                    <p className="text-blue-200 text-sm">Join thousands of successful job seekers</p>
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <div className="flex -space-x-2">
                        <img src="https://ui-avatars.com/api/?name=User1&background=3B82F6&color=fff&size=32" className="w-8 h-8 rounded-full border-2 border-white/20" alt="" />
                        <img src="https://ui-avatars.com/api/?name=User2&background=0891B2&color=fff&size=32" className="w-8 h-8 rounded-full border-2 border-white/20" alt="" />
                        <img src="https://ui-avatars.com/api/?name=User3&background=0284C7&color=fff&size=32" className="w-8 h-8 rounded-full border-2 border-white/20" alt="" />
                      </div>
                      <span className="text-blue-200 text-sm">500+ hired today</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          STATS SECTION - REAL DATA
          ============================================ */}
      <section className="py-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {statsDisplay.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center p-6 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-all group"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 p-3 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <stat.icon className="w-8 h-8" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FEATURED JOBS SECTION - REAL DATA
          ============================================ */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Featured Jobs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Opportunities</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Discover the latest job openings from top companies
            </p>
          </motion.div>

          {featuredJobs.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No jobs found</h3>
              <p className="text-gray-500">Check back later for new opportunities</p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {featuredJobs.slice(0, 6).map((job, index) => (
                <motion.div
                  key={job._id}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100 dark:border-gray-800 group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                        {job.company?.charAt(0) || job.companyName?.charAt(0) || 'J'}
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{job.company || job.companyName}</p>
                      </div>
                    </div>
                    {job.isFeatured && (
                      <span className="text-xs px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <MapPin className="h-3 w-3" />
                      {job.location || 'Remote'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <DollarSign className="h-3 w-3" />
                      {formatSalary(job.salary)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Clock className="h-3 w-3" />
                      {job.type || 'Full-time'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                    {job.description?.substring(0, 120) || 'Great opportunity to join a dynamic team.'}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">{formatDate(job.createdAt)}</span>
                    <Link
                      to={`/jobs/${job._id}`}
                      className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:gap-2 transition-all"
                    >
                      Apply Now <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-10"
          >
            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
            >
              View All Jobs <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          CATEGORIES SECTION - REAL DATA
          ============================================ */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Popular <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Categories</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Browse jobs by category and find your perfect match
            </p>
          </motion.div>

          {displayCategories.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No categories available</p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {displayCategories.slice(0, 4).map((category, index) => {
                const IconComponent = category.icon || Briefcase;
                return (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ y: -5 }}
                    className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:border-blue-200 dark:hover:border-blue-800 text-center"
                  >
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${category.color} p-3 text-white mb-4 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-10 h-10" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                      {category.label}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{category.count} jobs</p>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </div>
      </section>

      {/* ============================================
          TESTIMONIALS SECTION - REAL DATA
          ============================================ */}
      <section className="py-20 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              What Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Users Say</span>
            </h2>
          </motion.div>

          {displayTestimonials.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500">No testimonials available</p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
              className="grid md:grid-cols-3 gap-6"
            >
              {displayTestimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {testimonial.role} at {testimonial.company}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* ============================================
          CTA SECTION
          ============================================ */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-800 dark:from-blue-900 dark:via-blue-950 dark:to-cyan-950">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10">
              <Sparkles className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Ready to Start?</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Dream Career</span>?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Join millions of professionals who have already found their perfect career opportunities through HireHub.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Get Started <Rocket className="h-5 w-5" />
              </Link>
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 px-8 py-3 bg-blue-500/30 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-blue-500/40 hover:-translate-y-1 transition-all border border-white/20"
              >
                Browse Jobs <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FOOTER
          ============================================ */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-2 rounded-lg">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  HireHub
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                The leading job platform connecting talent with opportunity in Somalia and beyond.
              </p>
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Share2 className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Globe className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <MessageCircle className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <LinkIcon className="h-4 w-4 text-gray-400" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Contact</Link></li>
                <li><Link to="/careers" className="hover:text-blue-400 transition-colors">Careers</Link></li>
                <li><Link to="/blog" className="hover:text-blue-400 transition-colors">Blog</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><Link to="/help" className="hover:text-blue-400 transition-colors">Help Center</Link></li>
                <li><Link to="/faq" className="hover:text-blue-400 transition-colors">FAQ</Link></li>
                <li><Link to="/privacy" className="hover:text-blue-400 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-blue-400 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Contact</h3>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-blue-400" />
                  <a href="mailto:support@hirehub.com" className="hover:text-blue-400 transition-colors">
                    support@hirehub.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-blue-400" />
                  <a href="tel:+252612345678" className="hover:text-blue-400 transition-colors">
                    +252 61 2345678
                  </a>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-blue-400 mt-0.5" />
                  <span>Mogadishu, Somalia</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} HireHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
