// src/pages/InterviewTips.jsx - ALL COLORS FIXED (Only Blue/Cyan)

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, ChevronRight, 
  Star, Users, Briefcase, ArrowRight, 
  X, Loader2, Sparkles, Calendar, 
  Clock, Eye, Heart, Share2, BookOpen, 
  TrendingUp, Award, MessageCircle, ChevronDown,
  Lightbulb, Target, Rocket, Zap, GraduationCap,
  Compass, BarChart3, Play, FileText, CheckCircle,
  Mic, Video, ThumbsUp, CheckSquare, Building,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const InterviewTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalTips, setTotalTips] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [error, setError] = useState(null);
  const [selectedTip, setSelectedTip] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchTips();
  }, [searchTerm, selectedCategory]);

  // ============================================
  // FETCH FROM BACKEND (Blog API with category=interview-tips)
  // ============================================
  const fetchTips = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('category', 'interview-tips');
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCategory && selectedCategory !== 'all') params.append('subcategory', selectedCategory);
      params.append('limit', '12');
      
      const url = `http://localhost:5000/api/blog?${params.toString()}`;
      console.log('Fetching interview tips:', url);
      
      const response = await axios.get(url);
      console.log('Interview tips response:', response.data);
      
      const postsData = response.data.posts || [];
      
      const transformedTips = postsData.map(post => ({
        _id: post._id,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        category: post.category || 'general',
        author: post.authorName || 'HireHub Team',
        authorAvatar: post.authorAvatar || 'H',
        role: post.authorRole || 'Interview Coach',
        date: post.createdAt,
        readTime: post.readTime || 5,
        views: post.views || 0,
        likes: post.likeCount || 0,
        likeCount: post.likeCount || 0,
        saveCount: post.saveCount || 0,
        shares: post.shares || 0,
        icon: getIconForCategory(post.category),
        tags: post.tags || ['Interview', 'Tips'],
        featured: post.featured || false,
        companyName: post.companyName,
        companyLogo: post.companyLogo,
        authorName: post.authorName,
        authorAvatar: post.authorAvatar,
        authorRole: post.authorRole,
        likes: post.likes || [],
        saves: post.saves || [],
        createdAt: post.createdAt,
        tips: extractTips(post.content)
      }));
      
      setTips(transformedTips);
      setTotalTips(response.data.pagination?.total || transformedTips.length);
      
      const views = transformedTips.reduce((acc, post) => acc + (post.views || 0), 0);
      setTotalViews(views);
      
    } catch (error) {
      console.error('Error fetching interview tips:', error);
      setError(error.response?.data?.message || 'Failed to load interview tips');
      setTips([]);
      setTotalTips(0);
      setTotalViews(0);
    } finally {
      setLoading(false);
    }
  };

  const extractTips = (content) => {
    if (!content) return ['Prepare thoroughly', 'Practice common questions', 'Be confident'];
    const lines = content.split('\n').filter(line => line.trim().startsWith('-') || line.trim().startsWith('•'));
    if (lines.length > 0) {
      return lines.slice(0, 5).map(line => line.replace(/^[-•]\s*/, '').trim());
    }
    return ['Prepare thoroughly', 'Practice common questions', 'Be confident'];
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
        setTips(tips.map(tip => 
          tip._id === postId 
            ? { 
                ...tip, 
                likes: response.data.liked 
                  ? [...(tip.likes || []), 'user'] 
                  : (tip.likes || []).filter(id => id !== 'user'),
                likeCount: response.data.likeCount
              }
            : tip
        ));
        
        if (selectedTip && selectedTip._id === postId) {
          setSelectedTip({
            ...selectedTip,
            likes: response.data.liked 
              ? [...(selectedTip.likes || []), 'user'] 
              : (selectedTip.likes || []).filter(id => id !== 'user'),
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
        setTips(tips.map(tip => 
          tip._id === postId 
            ? { 
                ...tip, 
                saves: response.data.saved 
                  ? [...(tip.saves || []), 'user'] 
                  : (tip.saves || []).filter(id => id !== 'user'),
                saveCount: response.data.saveCount
              }
            : tip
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
        setTips(tips.map(tip => 
          tip._id === postId 
            ? { ...tip, shares: response.data.shares }
            : tip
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
    fetchTips();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const openModal = (tip) => {
    setSelectedTip(tip);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedTip(null);
    document.body.style.overflow = 'auto';
  };

  // ============================================
  // CATEGORIES
  // ============================================
  const categories = [
    { value: 'all', label: 'All Tips', icon: BookOpen },
    { value: 'general', label: 'General Tips', icon: Lightbulb },
    { value: 'behavioral', label: 'Behavioral', icon: Users },
    { value: 'technical', label: 'Technical', icon: Zap },
    { value: 'phone', label: 'Phone Interview', icon: Mic },
    { value: 'video', label: 'Video Interview', icon: Video },
    { value: 'follow-up', label: 'Follow-up', icon: MessageCircle },
  ];

  const getIconForCategory = (category) => {
    const icons = {
      'interview-tips': MessageCircle,
      'career-advice': Lightbulb,
      'resume-tips': FileText,
      'job-search': Search,
      'workplace': Users,
      'salary': Star,
      'success-stories': Rocket,
      'company-news': Building,
      'general': Lightbulb,
      'behavioral': Users,
      'technical': Zap,
      'phone': Mic,
      'video': Video,
      'follow-up': MessageCircle,
    };
    return icons[category] || MessageCircle;
  };

  // ============================================
  // FIXED: ALL gradients use BLUE/CYAN (No Orange)
  // ============================================
  const getCategoryGradient = (category) => {
    // All categories use Blue/Cyan gradient
    return 'from-blue-500 to-cyan-500';
  };

  const getCategoryEmoji = (category) => {
    const emojis = {
      'interview-tips': '🎯',
      'career-advice': '💡',
      'resume-tips': '📝',
      'job-search': '🔍',
      'workplace': '👥',
      'salary': '💰',
      'success-stories': '🚀',
      'company-news': '🏢',
      'general': '💡',
      'behavioral': '🧠',
      'technical': '⚡',
      'phone': '📞',
      'video': '🎥',
      'follow-up': '✉️',
    };
    return emojis[category] || '🎯';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatNumber = (num) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const isLiked = (tip) => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    return tip.likes && tip.likes.length > 0;
  };

  const isSaved = (tip) => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    return tip.saves && tip.saves.length > 0;
  };

  const featuredTips = tips.filter(tip => tip.featured);
  const regularTips = tips.filter(tip => !tip.featured);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section - Blue/Cyan */}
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
              <Mic className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Ace Your Next Interview</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Interview
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Tips & Tricks
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Expert strategies to help you stand out and land your dream job
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{totalTips}</div>
                <div className="text-white/70 text-sm">Expert Tips</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{formatNumber(totalViews)}+</div>
                <div className="text-white/70 text-sm">Total Views</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{tips.filter(t => t.featured).length}</div>
                <div className="text-white/70 text-sm">Featured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{tips.length > 0 ? Math.round(tips.reduce((acc, t) => acc + (t.readTime || 0), 0) / tips.length) : 0} min</div>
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
                    placeholder="Search interview tips..."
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
                  `${totalTips} Interview Tips Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || selectedCategory !== 'all' ? 'Search results' : 'Expert advice to help you succeed'}
              </p>
            </div>
            
            <div className="flex gap-3 flex-wrap">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                <Filter className="h-4 w-4" />
                Category
                <ChevronRight className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
              </button>
              
              {(searchTerm || selectedCategory !== 'all') && (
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

          {/* Category Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden"
              >
                <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {categories.map((category) => {
                      const IconComponent = category.icon;
                      return (
                        <button
                          key={category.value}
                          onClick={() => setSelectedCategory(category.value)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                            selectedCategory === category.value
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                          }`}
                        >
                          <IconComponent className="h-4 w-4" />
                          <span>{category.label}</span>
                        </button>
                      );
                    })}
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
                onClick={fetchTips}
                className="mt-3 px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Featured Tips - FIXED: All use Blue/Cyan */}
          {!loading && featuredTips.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Tips</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                {featuredTips.slice(0, 2).map((tip, index) => {
                  const IconComponent = tip.icon || Lightbulb;
                  return (
                    <motion.div
                      key={tip._id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(index * 0.1, 0.5) }}
                      whileHover={{ y: -4 }}
                      onClick={() => openModal(tip)}
                      className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                    >
                      <div className={`relative h-48 bg-gradient-to-r ${getCategoryGradient(tip.category)} flex items-center justify-center`}>
                        <IconComponent className="h-16 w-16 text-white/80" />
                        <div className="absolute top-3 left-3 flex gap-2">
                          <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                            ⭐ Featured
                          </span>
                          <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                            {getCategoryEmoji(tip.category)} {tip.category?.replace('-', ' ')}
                          </span>
                        </div>
                        {tip.companyLogo && (
                          <div className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white font-bold text-xl border-2 border-white/30">
                            {tip.companyLogo}
                          </div>
                        )}
                        <div className="absolute bottom-4 left-4 flex items-center gap-4 text-white/90 text-sm">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {formatDate(tip.createdAt || tip.date)}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {tip.readTime} min read
                          </div>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {tip.authorAvatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-900 dark:text-white">{tip.author}</p>
                            <p className="text-xs text-gray-500">{tip.role}</p>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                          {tip.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                          {tip.excerpt}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {tip.tags?.map((tag, i) => (
                            <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* All Tips Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500">Loading interview tips...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularTips.map((tip, index) => {
                const IconComponent = tip.icon || Lightbulb;
                return (
                  <motion.div
                    key={tip._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.05, 0.5) }}
                    whileHover={{ y: -4 }}
                    onClick={() => openModal(tip)}
                    className="group bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                  >
                    <div className={`h-28 bg-gradient-to-r ${getCategoryGradient(tip.category)} flex items-center justify-center relative`}>
                      <IconComponent className="h-10 w-10 text-white/70" />
                      <div className="absolute top-1 right-1">
                        <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded-full">
                          {getCategoryEmoji(tip.category)}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                          {tip.authorAvatar}
                        </div>
                        <span className="text-xs text-gray-500">{tip.author}</span>
                        <span className="text-xs text-gray-300">•</span>
                        <span className="text-xs text-gray-400">{tip.readTime}m read</span>
                      </div>
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                        {tip.title}
                      </h3>
                      <p className="text-gray-500 text-xs line-clamp-2 mb-3">
                        {tip.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <div className="flex items-center gap-2">
                          <Eye className="h-3 w-3" />
                          {formatNumber(tip.views || 0)}
                        </div>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={(e) => handleLike(tip._id, e)}
                            className={`flex items-center gap-1 hover:text-red-500 transition-colors ${isLiked(tip) ? 'text-red-500' : ''}`}
                          >
                            <Heart className={`h-3 w-3 ${isLiked(tip) ? 'fill-red-500' : ''}`} />
                            {tip.likeCount || 0}
                          </button>
                          <button 
                            onClick={(e) => handleSave(tip._id, e)}
                            className={`flex items-center gap-1 hover:text-blue-500 transition-colors ${isSaved(tip) ? 'text-blue-500' : ''}`}
                          >
                            <BookOpen className={`h-3 w-3 ${isSaved(tip) ? 'fill-blue-500' : ''}`} />
                            {tip.saveCount || 0}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* No Results */}
          {!loading && regularTips.length === 0 && featuredTips.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <Mic className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No tips found</h3>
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

      {/* Tip Modal */}
      <AnimatePresence>
        {showModal && selectedTip && (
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
              className="relative max-w-3xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`sticky top-0 z-10 bg-gradient-to-r ${getCategoryGradient(selectedTip.category)} p-6 text-white rounded-t-2xl`}>
                <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                  <X className="h-5 w-5" />
                </button>
                <div className="pr-8">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                      {getCategoryEmoji(selectedTip.category)} {selectedTip.category?.replace('-', ' ')}
                    </span>
                    {selectedTip.companyName && (
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        {selectedTip.companyName}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold">{selectedTip.title}</h2>
                  <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">
                        {selectedTip.authorAvatar}
                      </div>
                      {selectedTip.author}
                    </div>
                    <span>•</span>
                    <span>{selectedTip.role}</span>
                    <span>•</span>
                    <span>{formatDate(selectedTip.createdAt || selectedTip.date)}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {selectedTip.readTime} min read
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {formatNumber(selectedTip.views || 0)} views
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {selectedTip.tags?.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="prose prose-blue max-w-none">
                  <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {selectedTip.content}
                  </div>
                </div>

                {selectedTip.tips && selectedTip.tips.length > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-950/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-blue-500" />
                      Key Takeaways
                    </h3>
                    <ul className="space-y-2">
                      {selectedTip.tips.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <ThumbsUp className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button 
                    onClick={(e) => handleLike(selectedTip._id, e)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                      isLiked(selectedTip) 
                        ? 'bg-red-50 dark:bg-red-950/30 text-red-500' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isLiked(selectedTip) ? 'fill-red-500' : ''}`} />
                    <span>{selectedTip.likeCount || 0}</span>
                  </button>
                  <button 
                    onClick={(e) => handleSave(selectedTip._id, e)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                      isSaved(selectedTip) 
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-500' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <BookOpen className={`h-5 w-5 ${isSaved(selectedTip) ? 'fill-blue-500' : ''}`} />
                    <span>{selectedTip.saveCount || 0}</span>
                  </button>
                  <button 
                    onClick={(e) => handleShare(selectedTip._id, e)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                    <span>{selectedTip.shares || 0}</span>
                  </button>
                </div>

                {/* Related Company */}
                {selectedTip.companyName && (
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 mt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <Building className="h-4 w-4 text-blue-600" />
                      About {selectedTip.companyName}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedTip.companyName} is one of Somalia's leading employers, offering exciting career opportunities across multiple sectors.
                    </p>
                    <Link 
                      to={`/companies?search=${encodeURIComponent(selectedTip.companyName)}`}
                      className="mt-2 inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View open positions at {selectedTip.companyName}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                )}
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

export default InterviewTips;