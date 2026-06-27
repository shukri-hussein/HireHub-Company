// src/pages/SalaryGuide.jsx - FIXED FILTERS
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, ChevronRight, DollarSign, 
  TrendingUp, Award, Users, Briefcase, 
  X, Loader2, Sparkles, Calendar, 
  Clock, Eye, Heart, Share2, BookOpen, 
  Star, Building, MapPin, BarChart3,
  ArrowRight, CheckCircle, AlertCircle
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const SalaryGuide = () => {
  const [salaries, setSalaries] = useState([]);
  const [filteredSalaries, setFilteredSalaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalSalaries, setTotalSalaries] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [error, setError] = useState(null);
  const [selectedSalary, setSelectedSalary] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchSalaries();
  }, []);

  // ============================================
  // APPLY FILTERS WHEN DATA CHANGES
  // ============================================
  useEffect(() => {
    applyFilters();
  }, [salaries, searchTerm, selectedIndustry, selectedLevel]);

  // ============================================
  // FETCH FROM BACKEND (Blog API with category=salary)
  // ============================================
  const fetchSalaries = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('category', 'salary');
      params.append('limit', '50');
      
      const url = `http://localhost:5000/api/blog?${params.toString()}`;
      console.log('Fetching salary data:', url);
      
      const response = await axios.get(url);
      console.log('Salary data response:', response.data);
      
      const postsData = response.data.posts || [];
      
      // Transform blog posts to salary guide format
      const transformedSalaries = postsData.map(post => {
        // Extract industry from tags or content
        const industry = extractIndustry(post.tags, post.content, post.title);
        const level = extractLevel(post.tags, post.content, post.title);
        
        return {
          _id: post._id,
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          category: post.category || 'salary',
          industry: industry,
          level: level,
          experience: extractExperience(post.content, level),
          salaryMin: extractSalaryMin(post.content, post.tags),
          salaryMax: extractSalaryMax(post.content, post.tags),
          average: extractAverageSalary(post.content, post.tags),
          location: extractLocation(post.content, post.tags, post.title),
          companies: extractCompanies(post.content, post.tags),
          skills: extractSkills(post.tags, post.content),
          benefits: extractBenefits(post.content, post.tags),
          growth: extractGrowth(post.tags, post.content),
          demand: extractDemand(post.tags, post.content),
          description: post.excerpt || post.content?.substring(0, 200) || '',
          featured: post.featured || false,
          author: post.authorName || 'HireHub Team',
          authorAvatar: post.authorAvatar || 'H',
          role: post.authorRole || 'HR Expert',
          date: post.createdAt,
          readTime: post.readTime || 5,
          views: post.views || 0,
          likes: post.likeCount || 0,
          likeCount: post.likeCount || 0,
          saveCount: post.saveCount || 0,
          shares: post.shares || 0,
          likes: post.likes || [],
          saves: post.saves || [],
          tags: post.tags || [],
          companyName: post.companyName,
          companyLogo: post.companyLogo,
          createdAt: post.createdAt
        };
      });
      
      setSalaries(transformedSalaries);
      setTotalSalaries(transformedSalaries.length);
      
      const views = transformedSalaries.reduce((acc, post) => acc + (post.views || 0), 0);
      setTotalViews(views);
      
    } catch (error) {
      console.error('Error fetching salary data:', error);
      setError(error.response?.data?.message || 'Failed to load salary data');
      setSalaries([]);
      setTotalSalaries(0);
      setTotalViews(0);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // APPLY FILTERS
  // ============================================
  const applyFilters = () => {
    let filtered = [...salaries];
    
    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(s => 
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.excerpt?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.industry.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Industry filter
    if (selectedIndustry !== 'all') {
      filtered = filtered.filter(s => 
        s.industry.toLowerCase() === selectedIndustry.toLowerCase()
      );
    }
    
    // Level filter
    if (selectedLevel !== 'all') {
      filtered = filtered.filter(s => 
        s.level.toLowerCase() === selectedLevel.toLowerCase()
      );
    }
    
    setFilteredSalaries(filtered);
    setTotalSalaries(filtered.length);
  };

  // ============================================
  // HELPER FUNCTIONS TO EXTRACT DATA
  // ============================================
  const extractIndustry = (tags, content, title) => {
    const allText = [title || '', content || '', ...(tags || [])].join(' ').toLowerCase();
    
    const industries = {
      'technology': ['tech', 'software', 'developer', 'programming', 'coding', 'react', 'node', 'python', 'javascript', 'developer', 'engineer'],
      'telecom': ['telecom', 'mobile', 'network', 'communication', 'cellular', 'fiber', '5g', '4g', 'internet'],
      'banking': ['bank', 'finance', 'banking', 'financial', 'accounting', 'accountant', 'audit', 'treasury'],
      'healthcare': ['health', 'medical', 'hospital', 'doctor', 'nurse', 'patient', 'clinic', 'healthcare', 'medicine'],
      'education': ['school', 'university', 'college', 'teacher', 'professor', 'education', 'academic', 'tutor'],
      'construction': ['construction', 'building', 'engineering', 'civil', 'project', 'architecture', 'contractor'],
      'retail': ['retail', 'store', 'shop', 'sales', 'customer', 'merchandise', 'restaurant', 'hotel'],
      'executive': ['ceo', 'director', 'executive', 'chief', 'president', 'vice', 'c-suite']
    };
    
    for (const [industry, keywords] of Object.entries(industries)) {
      for (const keyword of keywords) {
        if (allText.includes(keyword)) {
          return industry.charAt(0).toUpperCase() + industry.slice(1);
        }
      }
    }
    
    return 'Various';
  };

  const extractLevel = (tags, content, title) => {
    const allText = [title || '', content || '', ...(tags || [])].join(' ').toLowerCase();
    
    if (allText.includes('executive') || allText.includes('ceo') || allText.includes('director')) return 'executive';
    if (allText.includes('senior') || allText.includes('lead') || allText.includes('manager') || allText.includes('10+')) return 'senior';
    if (allText.includes('mid') || allText.includes('3-5') || allText.includes('intermediate')) return 'mid';
    if (allText.includes('entry') || allText.includes('junior') || allText.includes('0-2') || allText.includes('fresh')) return 'entry';
    if (allText.includes('lead')) return 'lead';
    
    return 'mid';
  };

  const extractExperience = (content, level) => {
    if (!content) {
      const levels = { 'entry': '0-2 years', 'mid': '3-5 years', 'senior': '6-9 years', 'lead': '10+ years', 'executive': '15+ years' };
      return levels[level] || '3-5 years';
    }
    
    const match = content.match(/\d+\s*[-–]\s*\d+\s*(?:years?|yrs?)/i);
    if (match) return match[0];
    
    const levels = { 'entry': '0-2 years', 'mid': '3-5 years', 'senior': '6-9 years', 'lead': '10+ years', 'executive': '15+ years' };
    return levels[level] || '3-5 years';
  };

  const extractSalaryMin = (content, tags) => {
    const allText = [content || '', ...(tags || [])].join(' ');
    const match = allText.match(/\$(\d{2,4})\s*[-–]\s*\$?(\d{2,4})/);
    if (match) return parseInt(match[1]);
    
    // Check for single numbers
    const singleMatch = allText.match(/\$(\d{2,4})/);
    if (singleMatch) return parseInt(singleMatch[1]);
    
    return 500;
  };

  const extractSalaryMax = (content, tags) => {
    const allText = [content || '', ...(tags || [])].join(' ');
    const match = allText.match(/\$(\d{2,4})\s*[-–]\s*\$?(\d{2,4})/);
    if (match) return parseInt(match[2]);
    
    const singleMatch = allText.match(/\$(\d{2,4})/);
    if (singleMatch) return parseInt(singleMatch[1]) + 200;
    
    return 1000;
  };

  const extractAverageSalary = (content, tags) => {
    const min = extractSalaryMin(content, tags);
    const max = extractSalaryMax(content, tags);
    return Math.round((min + max) / 2);
  };

  const extractLocation = (content, tags, title) => {
    const allText = [title || '', content || '', ...(tags || [])].join(' ');
    const locations = ['Mogadishu', 'Hargeisa', 'Remote', 'Garowe', 'Kismayo', 'Somaliland', 'Puntland'];
    for (const loc of locations) {
      if (allText.includes(loc)) return loc;
    }
    return 'Somalia';
  };

  const extractCompanies = (content, tags) => {
    const allText = [content || '', ...(tags || [])].join(' ');
    const companies = ['Hormuud', 'Premier', 'Dahabshiil', 'Golis', 'Erdoğan', 'Salaam', 'Somtel', 'NationLink'];
    const found = companies.filter(c => allText.includes(c));
    return found.length > 0 ? found : ['Various Companies'];
  };

  const extractSkills = (tags, content) => {
    if (tags && tags.length > 0) {
      const skillTags = tags.filter(t => !['salary', 'career', 'somalia', 'job', 'jobs', 'hiring', 'career'].includes(t.toLowerCase()));
      if (skillTags.length > 0) return skillTags.slice(0, 5);
    }
    if (content) {
      const commonSkills = ['JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Communication', 'Leadership', 'Teamwork', 'Problem Solving'];
      const found = commonSkills.filter(s => content.includes(s));
      if (found.length > 0) return found;
    }
    return ['Communication', 'Leadership', 'Problem Solving', 'Teamwork'];
  };

  const extractBenefits = (content, tags) => {
    const allText = [content || '', ...(tags || [])].join(' ');
    const defaultBenefits = ['Health Insurance', 'Bonus', 'Training'];
    const benefits = ['Health Insurance', 'Bonus', 'Training', 'Remote Work', 'Car Allowance', 'Accommodation', 'Mobile Allowance', 'Stock Options', 'Retirement Plan'];
    const found = benefits.filter(b => allText.includes(b));
    return found.length > 0 ? found : defaultBenefits;
  };

  const extractGrowth = (tags, content) => {
    const allText = [content || '', ...(tags || [])].join(' ');
    const match = allText.match(/\+(\d+)%/);
    if (match) return `+${match[1]}% YoY`;
    return '+10% YoY';
  };

  const extractDemand = (tags, content) => {
    const allText = [content || '', ...(tags || [])].join(' ').toLowerCase();
    if (allText.includes('high demand') || allText.includes('very high')) return 'High';
    if (allText.includes('low demand') || allText.includes('very low')) return 'Low';
    return 'Medium';
  };

  // ============================================
  // LIKE POST
  // ============================================
  const handleLike = async (postId, e) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to like posts');
        return;
      }
      
      const response = await axios.put(
        `http://localhost:5000/api/blog/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        setSalaries(salaries.map(salary => 
          salary._id === postId 
            ? { 
                ...salary, 
                likes: response.data.liked 
                  ? [...(salary.likes || []), 'user'] 
                  : (salary.likes || []).filter(id => id !== 'user'),
                likeCount: response.data.likeCount
              }
            : salary
        ));
        
        if (selectedSalary && selectedSalary._id === postId) {
          setSelectedSalary({
            ...selectedSalary,
            likes: response.data.liked 
              ? [...(selectedSalary.likes || []), 'user'] 
              : (selectedSalary.likes || []).filter(id => id !== 'user'),
            likeCount: response.data.likeCount
          });
        }
        
        toast.success(response.data.liked ? 'Liked! ❤️' : 'Unliked');
      }
    } catch (error) {
      console.error('Error liking post:', error);
      toast.error(error.response?.data?.message || 'Failed to like post');
    }
  };

  // ============================================
  // SAVE POST
  // ============================================
  const handleSave = async (postId, e) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to save posts');
        return;
      }
      
      const response = await axios.put(
        `http://localhost:5000/api/blog/${postId}/save`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        setSalaries(salaries.map(salary => 
          salary._id === postId 
            ? { 
                ...salary, 
                saves: response.data.saved 
                  ? [...(salary.saves || []), 'user'] 
                  : (salary.saves || []).filter(id => id !== 'user'),
                saveCount: response.data.saveCount
              }
            : salary
        ));
        
        toast.success(response.data.saved ? 'Saved! 📌' : 'Unsaved');
      }
    } catch (error) {
      console.error('Error saving post:', error);
      toast.error(error.response?.data?.message || 'Failed to save post');
    }
  };

  // ============================================
  // SHARE POST
  // ============================================
  const handleShare = async (postId, e) => {
    e.stopPropagation();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error('Please login to share posts');
        return;
      }
      
      const response = await axios.put(
        `http://localhost:5000/api/blog/${postId}/share`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        setSalaries(salaries.map(salary => 
          salary._id === postId 
            ? { ...salary, shares: response.data.shares }
            : salary
        ));
        
        const url = `${window.location.origin}/blog/${postId}`;
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard! 📋');
      }
    } catch (error) {
      console.error('Error sharing post:', error);
      toast.error(error.response?.data?.message || 'Failed to share post');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is handled by useEffect
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedIndustry('all');
    setSelectedLevel('all');
  };

  const openModal = (salary) => {
    setSelectedSalary(salary);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSalary(null);
    document.body.style.overflow = 'auto';
  };

  const industries = [
    { value: 'all', label: 'All Industries', icon: Briefcase },
    { value: 'Technology', label: 'Technology', icon: TrendingUp },
    { value: 'Healthcare', label: 'Healthcare', icon: Award },
    { value: 'Banking', label: 'Finance & Banking', icon: DollarSign },
    { value: 'Telecom', label: 'Telecommunications', icon: Users },
    { value: 'Education', label: 'Education', icon: BookOpen },
    { value: 'Construction', label: 'Construction', icon: Building },
    { value: 'Retail', label: 'Retail', icon: Star },
  ];

  const experienceLevels = [
    { value: 'all', label: 'All Levels' },
    { value: 'entry', label: 'Entry Level (0-2 years)' },
    { value: 'mid', label: 'Mid Level (3-5 years)' },
    { value: 'senior', label: 'Senior Level (6-9 years)' },
    { value: 'lead', label: 'Lead/Manager (10+ years)' },
    { value: 'executive', label: 'Executive/C-Suite' },
  ];

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  // Format number
  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // Check if user liked post
  const isLiked = (salary) => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    return salary.likes && salary.likes.length > 0;
  };

  // Check if user saved post
  const isSaved = (salary) => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    return salary.saves && salary.saves.length > 0;
  };

  const getSalaryRange = (min, max) => {
    return `$${min?.toLocaleString() || 0} - $${max?.toLocaleString() || 0}`;
  };

  // Get gradient for category
  const getCategoryGradient = (category) => {
    const gradients = {
      'salary': 'from-yellow-500 to-orange-500',
      'career-advice': 'from-blue-500 to-cyan-500',
      'interview-tips': 'from-orange-500 to-amber-500',
      'resume-tips': 'from-red-500 to-rose-500',
      'job-search': 'from-cyan-500 to-blue-500',
      'workplace': 'from-indigo-500 to-purple-500',
      'success-stories': 'from-pink-500 to-rose-500',
      'company-news': 'from-purple-500 to-indigo-500',
    };
    return gradients[category] || 'from-yellow-500 to-orange-500';
  };

  const featuredSalaries = filteredSalaries.filter(s => s.featured);
  const regularSalaries = filteredSalaries.filter(s => !s.featured);

  // Get display count
  const displayTotalSalaries = filteredSalaries.length;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-black/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <DollarSign className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Know Your Worth</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Salary
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Guide
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Discover current salary trends and compensation data across industries
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{salaries.length}</div>
                <div className="text-white/70 text-sm">Total Reports</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{formatNumber(totalViews)}+</div>
                <div className="text-white/70 text-sm">Total Views</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{salaries.filter(s => s.featured).length}</div>
                <div className="text-white/70 text-sm">Featured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{salaries.length > 0 ? Math.round(salaries.reduce((acc, s) => acc + (s.readTime || 0), 0) / salaries.length) : 0} min</div>
                <div className="text-white/70 text-sm">Avg Read Time</div>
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
            <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
              <div className="flex flex-col md:flex-row gap-3 bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-xl border border-gray-200 dark:border-gray-800">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search job titles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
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
                  `${displayTotalSalaries} Salary Reports Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || selectedIndustry !== 'all' || selectedLevel !== 'all' ? 'Search results' : 'Latest salary data for Somalia'}
              </p>
            </div>
            
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                <Filter className="h-4 w-4" />
                Filters
                <ChevronRight className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
              </button>
              
              {(searchTerm || selectedIndustry !== 'all' || selectedLevel !== 'all') && (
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
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Industry
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {industries.map((industry) => (
                          <button
                            key={industry.value}
                            onClick={() => setSelectedIndustry(industry.value)}
                            className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                              selectedIndustry === industry.value
                                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                            }`}
                          >
                            <industry.icon className="h-4 w-4" />
                            <span>{industry.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Experience Level
                      </label>
                      <div className="space-y-2">
                        {experienceLevels.map((level) => (
                          <button
                            key={level.value}
                            onClick={() => setSelectedLevel(level.value)}
                            className={`w-full flex items-center justify-between px-4 py-2 rounded-lg transition-all text-sm ${
                              selectedLevel === level.value
                                ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                            }`}
                          >
                            <span>{level.label}</span>
                            {selectedLevel === level.value && <CheckCircle className="h-4 w-4" />}
                          </button>
                        ))}
                      </div>
                    </div>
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
                onClick={fetchSalaries}
                className="mt-3 px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Featured Salaries */}
          {!loading && featuredSalaries.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Salary Reports</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                {featuredSalaries.slice(0, 2).map((salary, index) => (
                  <motion.div
                    key={salary._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.1, 0.5) }}
                    whileHover={{ y: -4 }}
                    onClick={() => openModal(salary)}
                    className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                  >
                    <div className={`relative p-6 bg-gradient-to-r ${getCategoryGradient(salary.category)}`}>
                      <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-full">
                        Featured
                      </div>
                      <div className="text-white">
                        <div className="text-4xl font-bold">${salary.average || 0}</div>
                        <div className="text-white/80 text-sm">Average Monthly Salary</div>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
                        {salary.title}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                        <Briefcase className="h-4 w-4" />
                        <span>{salary.industry}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <MapPin className="h-4 w-4" />
                        <span>{salary.location}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Range: {getSalaryRange(salary.salaryMin, salary.salaryMax)}</span>
                        <span className="text-green-600 dark:text-green-400 font-semibold">{salary.growth}</span>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-blue-500" />
                        <span className="text-sm text-gray-600 dark:text-gray-400">Demand: {salary.demand}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* All Salaries Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500">Loading salary data...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularSalaries.map((salary, index) => (
                <motion.div
                  key={salary._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                  whileHover={{ y: -4 }}
                  onClick={() => openModal(salary)}
                  className="group bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {salary.title}
                        </h3>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                          <Briefcase className="h-3 w-3" />
                          <span>{salary.industry}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold text-blue-600 dark:text-blue-400">${salary.average || 0}</div>
                        <div className="text-xs text-gray-400">/month</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                      <MapPin className="h-3 w-3" />
                      <span>{salary.location}</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span>{salary.experience}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-500">Range: {getSalaryRange(salary.salaryMin, salary.salaryMax)}</span>
                      <span className="text-green-600 text-xs">{salary.growth}</span>
                    </div>
                    
                    <div className="mt-3 flex flex-wrap gap-1">
                      {salary.skills && salary.skills.slice(0, 3).map((skill, i) => (
                        <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && regularSalaries.length === 0 && featuredSalaries.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <DollarSign className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No salary data found</h3>
              <p className="text-gray-500">Try adjusting your search or filters</p>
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

      {/* Salary Details Modal - Keep same as before */}
      <AnimatePresence>
        {showModal && selectedSalary && (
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
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`sticky top-0 z-10 bg-gradient-to-r ${getCategoryGradient(selectedSalary.category)} p-6 text-white rounded-t-2xl`}>
                <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                  <X className="h-5 w-5" />
                </button>
                <h2 className="text-2xl font-bold">{selectedSalary.title}</h2>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Briefcase className="h-4 w-4" />
                  <span>{selectedSalary.industry}</span>
                  <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                  <MapPin className="h-4 w-4" />
                  <span>{selectedSalary.location}</span>
                  <span className="w-1 h-1 bg-white/50 rounded-full"></span>
                  <span className="text-white/80 text-sm">{selectedSalary.experience}</span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {/* Salary Range */}
                <div className="bg-blue-50 dark:bg-blue-950/20 rounded-xl p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-blue-500" />
                    Salary Range
                  </h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-sm text-gray-500">Minimum</div>
                      <div className="text-xl font-bold text-gray-900 dark:text-white">${selectedSalary.salaryMin || 0}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Average</div>
                      <div className="text-xl font-bold text-blue-600">${selectedSalary.average || 0}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Maximum</div>
                      <div className="text-xl font-bold text-gray-900 dark:text-white">${selectedSalary.salaryMax || 0}</div>
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <div className="text-xs text-gray-500">Experience</div>
                    <div className="font-medium text-gray-900 dark:text-white">{selectedSalary.experience}</div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <div className="text-xs text-gray-500">Growth Rate</div>
                    <div className="font-medium text-green-600">{selectedSalary.growth}</div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <div className="text-xs text-gray-500">Demand</div>
                    <div className="font-medium text-gray-900 dark:text-white">{selectedSalary.demand}</div>
                  </div>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <div className="text-xs text-gray-500">Level</div>
                    <div className="font-medium text-gray-900 dark:text-white capitalize">{selectedSalary.level}</div>
                  </div>
                </div>

                {/* Skills */}
                {selectedSalary.skills && selectedSalary.skills.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Required Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedSalary.skills.map((skill, i) => (
                        <span key={i} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 text-xs rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Companies */}
                {selectedSalary.companies && selectedSalary.companies.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Top Hiring Companies</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedSalary.companies.map((company, i) => (
                        <span key={i} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 text-xs rounded-full">
                          {company}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Benefits */}
                {selectedSalary.benefits && selectedSalary.benefits.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Common Benefits</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedSalary.benefits.map((benefit, i) => (
                        <span key={i} className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 text-xs rounded-full">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {selectedSalary.description || selectedSalary.excerpt}
                </p>

                <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button 
                    onClick={(e) => handleLike(selectedSalary._id, e)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                      isLiked(selectedSalary) 
                        ? 'bg-red-50 dark:bg-red-950/30 text-red-500' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isLiked(selectedSalary) ? 'fill-red-500' : ''}`} />
                    <span>{selectedSalary.likeCount || 0}</span>
                  </button>
                  <button 
                    onClick={(e) => handleSave(selectedSalary._id, e)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                      isSaved(selectedSalary) 
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-500' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <BookOpen className={`h-5 w-5 ${isSaved(selectedSalary) ? 'fill-blue-500' : ''}`} />
                    <span>{selectedSalary.saveCount || 0}</span>
                  </button>
                  <button 
                    onClick={(e) => handleShare(selectedSalary._id, e)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                    <span>{selectedSalary.shares || 0}</span>
                  </button>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800 p-4 rounded-b-2xl border-t border-gray-200 dark:border-gray-700">
                <button onClick={closeModal} className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all">
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SalaryGuide;