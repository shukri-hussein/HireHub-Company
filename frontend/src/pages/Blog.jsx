// src/pages/Blog.jsx - ALL COLORS FIXED (Only Blue/Cyan)

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, ChevronRight, 
  Star, Building, Users, Briefcase, 
  ArrowRight, X, Loader2, Sparkles,
  Calendar, Clock, Eye, Heart, Share2,
  BookOpen, TrendingUp, Award, MessageCircle,
  ChevronDown, Globe, Mail, Phone, MapPin,
  CheckCircle, Trophy, Crown, Zap,
  Newspaper, PenTool, Video, Podcast,
  UserPlus, Target, Lightbulb, Rocket,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalPosts, setTotalPosts] = useState(0);
  const [totalViews, setTotalViews] = useState(0);
  const [error, setError] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, [searchTerm, selectedCategory]);

  // ============================================
  // FETCH POSTS FROM BACKEND ONLY
  // ============================================
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (selectedCategory && selectedCategory !== 'all') params.append('category', selectedCategory);
      params.append('limit', '12');
      
      const url = `http://localhost:5000/api/blog?${params.toString()}`;
      console.log('Fetching blog posts:', url);
      
      const response = await axios.get(url);
      console.log('Blog posts response:', response.data);
      
      const postsData = response.data.posts || [];
      setPosts(postsData);
      setTotalPosts(response.data.pagination?.total || postsData.length);
      
      const views = postsData.reduce((acc, post) => acc + (post.views || 0), 0);
      setTotalViews(views);
      
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      setError(error.response?.data?.message || 'Failed to load blog posts');
      setPosts([]);
      setTotalPosts(0);
      setTotalViews(0);
    } finally {
      setLoading(false);
    }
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
        setPosts(posts.map(post => 
          post._id === postId 
            ? { 
                ...post, 
                likes: response.data.liked 
                  ? [...(post.likes || []), 'user'] 
                  : (post.likes || []).filter(id => id !== 'user'),
                likeCount: response.data.likeCount
              }
            : post
        ));
        
        if (selectedPost && selectedPost._id === postId) {
          setSelectedPost({
            ...selectedPost,
            likes: response.data.liked 
              ? [...(selectedPost.likes || []), 'user'] 
              : (selectedPost.likes || []).filter(id => id !== 'user'),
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
        setPosts(posts.map(post => 
          post._id === postId 
            ? { 
                ...post, 
                saves: response.data.saved 
                  ? [...(post.saves || []), 'user'] 
                  : (post.saves || []).filter(id => id !== 'user'),
                saveCount: response.data.saveCount
              }
            : post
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
        setPosts(posts.map(post => 
          post._id === postId 
            ? { ...post, shares: response.data.shares }
            : post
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
    fetchPosts();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
  };

  const openModal = (post) => {
    setSelectedPost(post);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPost(null);
    document.body.style.overflow = 'auto';
  };

  // ============================================
  // CATEGORIES - ALL WORKING
  // ============================================
  const categories = [
    { value: 'all', label: 'All Posts', icon: BookOpen },
    { value: 'company-news', label: 'Company News', icon: Building },
    { value: 'career-advice', label: 'Career Advice', icon: TrendingUp },
    { value: 'interview-tips', label: 'Interview Tips', icon: MessageCircle },
    { value: 'resume-tips', label: 'Resume Tips', icon: Award },
    { value: 'job-search', label: 'Job Search', icon: Search },
    { value: 'workplace', label: 'Workplace Culture', icon: Users },
    { value: 'salary', label: 'Salary & Benefits', icon: Star },
    { value: 'success-stories', label: 'Success Stories', icon: Rocket },
  ];

  // ============================================
  // FIXED: ALL gradients use BLUE/CYAN only
  // ============================================
  const getCategoryGradient = (category) => {
    // All categories use Blue/Cyan gradient
    return 'from-blue-500 to-cyan-500';
  };

  // Get emoji for category
  const getCategoryEmoji = (category) => {
    const emojis = {
      'company-news': '🏢',
      'career-advice': '📈',
      'interview-tips': '🎯',
      'resume-tips': '📝',
      'job-search': '🔍',
      'workplace': '👥',
      'salary': '💰',
      'success-stories': '🚀',
    };
    return emojis[category] || '📰';
  };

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
  const isLiked = (post) => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    return post.likes && post.likes.length > 0;
  };

  // Check if user saved post
  const isSaved = (post) => {
    const token = localStorage.getItem('token');
    if (!token) return false;
    return post.saves && post.saves.length > 0;
  };

  // Get featured posts
  const featuredPosts = posts.filter(post => post.featured);
  const regularPosts = posts.filter(post => !post.featured);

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
              <Newspaper className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Career Insights & Company News</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Career
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Blog
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Expert advice, company insights, and tips to help you advance your career
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{totalPosts}</div>
                <div className="text-white/70 text-sm">Articles</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{formatNumber(totalViews)}+</div>
                <div className="text-white/70 text-sm">Total Views</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{posts.filter(p => p.featured).length}</div>
                <div className="text-white/70 text-sm">Featured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{posts.length > 0 ? Math.round(posts.reduce((acc, p) => acc + (p.readTime || 0), 0) / posts.length) : 0} min</div>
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
                    placeholder="Search articles..."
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
                  `${totalPosts} Articles Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || selectedCategory !== 'all' ? 'Search results' : 'Latest career insights'}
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
                    {categories.map((category) => (
                      <button
                        key={category.value}
                        onClick={() => setSelectedCategory(category.value)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                          selectedCategory === category.value
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                        }`}
                      >
                        <category.icon className="h-4 w-4" />
                        <span>{category.label}</span>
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
                onClick={fetchPosts}
                className="mt-3 px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Featured Posts - FIXED: All use Blue/Cyan */}
          {!loading && featuredPosts.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="h-5 w-5 text-yellow-500" />
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Featured Articles</h2>
              </div>
              <div className="grid lg:grid-cols-2 gap-6">
                {featuredPosts.slice(0, 2).map((post, index) => (
                  <motion.div
                    key={post._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.1, 0.5) }}
                    whileHover={{ y: -4 }}
                    onClick={() => openModal(post)}
                    className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                  >
                    <div className={`relative h-56 bg-gradient-to-r ${getCategoryGradient(post.category)}`}>
                      <div className="absolute inset-0 bg-black/20"></div>
                      <div className="absolute top-3 left-3 flex gap-2">
                        <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                          ⭐ Featured
                        </span>
                        <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                          {getCategoryEmoji(post.category)} {post.category.replace('-', ' ')}
                        </span>
                      </div>
                      {post.companyLogo && (
                        <div className="absolute top-3 right-3 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white font-bold text-2xl border-2 border-white/30">
                          {post.companyLogo}
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4 flex items-center gap-4 text-white/90 text-sm">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {formatDate(post.createdAt)}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {post.readTime} min read
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {post.authorAvatar}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{post.authorName}</p>
                          <p className="text-xs text-gray-500">{post.authorRole}</p>
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                        {post.excerpt}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {post.tags?.map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* All Posts Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500">Loading articles...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post._id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: Math.min(index * 0.05, 0.5) }}
                  whileHover={{ y: -4 }}
                  onClick={() => openModal(post)}
                  className="group bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                >
                  <div className={`h-40 bg-gradient-to-r ${getCategoryGradient(post.category)} relative`}>
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="absolute top-2 left-2 flex gap-1">
                      <span className="bg-black/30 backdrop-blur-sm text-white text-xs px-2 py-0.5 rounded-full">
                        {getCategoryEmoji(post.category)} {post.category.replace('-', ' ')}
                      </span>
                    </div>
                    {post.companyLogo && (
                      <div className="absolute top-2 right-2 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center text-white font-bold text-xl border-2 border-white/30">
                        {post.companyLogo}
                      </div>
                    )}
                    <div className="absolute bottom-2 left-2 flex items-center gap-2 text-white/80 text-xs">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.createdAt)}
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                        {post.authorAvatar}
                      </div>
                      <span className="text-xs text-gray-500">{post.authorName}</span>
                      <span className="text-xs text-gray-300">•</span>
                      <span className="text-xs text-gray-400">{post.readTime}m read</span>
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 text-xs line-clamp-2 mb-3">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center gap-2">
                        <Eye className="h-3 w-3" />
                        {formatNumber(post.views || 0)}
                      </div>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={(e) => handleLike(post._id, e)}
                          className={`flex items-center gap-1 hover:text-red-500 transition-colors ${isLiked(post) ? 'text-red-500' : ''}`}
                        >
                          <Heart className={`h-3 w-3 ${isLiked(post) ? 'fill-red-500' : ''}`} />
                          {post.likeCount || 0}
                        </button>
                        <button 
                          onClick={(e) => handleSave(post._id, e)}
                          className={`flex items-center gap-1 hover:text-blue-500 transition-colors ${isSaved(post) ? 'text-blue-500' : ''}`}
                        >
                          <BookOpen className={`h-3 w-3 ${isSaved(post) ? 'fill-blue-500' : ''}`} />
                          {post.saveCount || 0}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && regularPosts.length === 0 && featuredPosts.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No articles found</h3>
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

      {/* Article Modal */}
      <AnimatePresence>
        {showModal && selectedPost && (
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
              <div className={`sticky top-0 z-10 bg-gradient-to-r ${getCategoryGradient(selectedPost.category)} p-6 text-white rounded-t-2xl`}>
                <button onClick={closeModal} className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                  <X className="h-5 w-5" />
                </button>
                <div className="pr-8">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                      {getCategoryEmoji(selectedPost.category)} {selectedPost.category.replace('-', ' ')}
                    </span>
                    {selectedPost.companyName && (
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs flex items-center gap-1">
                        <Building className="h-3 w-3" />
                        {selectedPost.companyName}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold">{selectedPost.title}</h2>
                  <div className="flex items-center gap-3 mt-2 text-white/80 text-sm flex-wrap">
                    <div className="flex items-center gap-1">
                      <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">
                        {selectedPost.authorAvatar}
                      </div>
                      {selectedPost.authorName}
                    </div>
                    <span>•</span>
                    <span>{formatDate(selectedPost.createdAt)}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {selectedPost.readTime} min read
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Eye className="h-3 w-3" />
                      {formatNumber(selectedPost.views || 0)} views
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {selectedPost.tags?.map((tag, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="prose prose-blue max-w-none">
                  <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {selectedPost.content}
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button 
                    onClick={(e) => handleLike(selectedPost._id, e)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                      isLiked(selectedPost) 
                        ? 'bg-red-50 dark:bg-red-950/30 text-red-500' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isLiked(selectedPost) ? 'fill-red-500' : ''}`} />
                    <span>{selectedPost.likeCount || 0}</span>
                  </button>
                  <button 
                    onClick={(e) => handleSave(selectedPost._id, e)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors ${
                      isSaved(selectedPost) 
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-500' 
                        : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <BookOpen className={`h-5 w-5 ${isSaved(selectedPost) ? 'fill-blue-500' : ''}`} />
                    <span>{selectedPost.saveCount || 0}</span>
                  </button>
                  <button 
                    onClick={(e) => handleShare(selectedPost._id, e)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                    <span>{selectedPost.shares || 0}</span>
                  </button>
                </div>

                {/* Related Company */}
                {selectedPost.companyName && (
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 mt-4">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                      <Building className="h-4 w-4 text-blue-600" />
                      About {selectedPost.companyName}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {selectedPost.companyName} is one of Somalia's leading employers, offering exciting career opportunities across multiple sectors.
                    </p>
                    <Link 
                      to={`/companies?search=${encodeURIComponent(selectedPost.companyName)}`}
                      className="mt-2 inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                      onClick={(e) => e.stopPropagation()}
                    >
                      View open positions at {selectedPost.companyName}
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

export default Blog;