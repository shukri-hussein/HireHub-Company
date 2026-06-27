// src/pages/Admin/AdminReports.jsx - MODERN WITH 2 CHARTS
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  RefreshCw,
  LogOut,
  Users,
  Star,
  Briefcase,
  Award,
  Mail,
  PieChart as PieChartIcon,
  BarChart3,
  TrendingUp,
  Building,
  AlertCircle,
  Loader2,
  Headphones,
  BookOpen,
  FileCheck,
  Calendar,
  Download,
  Eye,
  ThumbsUp,
  MessageCircle,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

// Register ChartJS
ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const AdminReports = () => {
  const { user, logout, token } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState('30');
  
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    totalCompanies: 0,
    totalApplications: 0,
    totalBlogPosts: 0,
    totalFaqs: 0,
    totalContactMessages: 0,
    totalSupportTickets: 0,
    totalReviews: 0,
    totalInternships: 0,
    totalInternshipApplications: 0
  });
  
  const [detailedStats, setDetailedStats] = useState({
    users: { total: 0, jobSeekers: 0, employers: 0, admin: 0 },
    jobs: { total: 0, active: 0, featured: 0, urgent: 0, closed: 0, draft: 0, expired: 0 },
    applications: { total: 0, pending: 0, reviewed: 0, accepted: 0, rejected: 0 },
    companies: { total: 0, verified: 0, featured: 0 },
    blog: { total: 0, views: 0, likes: 0, saves: 0, shares: 0 },
    tickets: { total: 0, new: 0, inProgress: 0, resolved: 0, closed: 0 },
    reviews: { total: 0, avgRating: 0, fiveStar: 0, fourStar: 0, threeStar: 0, twoStar: 0, oneStar: 0 },
    internships: { total: 0, active: 0, featured: 0, applications: 0, paid: 0, remote: 0 },
    internshipApps: { total: 0, pending: 0, reviewed: 0, shortlisted: 0, interview: 0, accepted: 0, rejected: 0, withdrawn: 0 }
  });

  const getApi = () => {
    const instance = axios.create({
      baseURL: 'http://localhost:5000/api',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token') || token}`
      }
    });
    return instance;
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken && !token) {
      toast.error('Please login first');
      logout();
      window.location.href = '/login';
      return;
    }
    fetchAllStats();
  }, [dateRange]);

  const fetchAllStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const api = getApi();

      const statsRes = await api.get('/admin/stats');
      if (statsRes.data.success) {
        const data = statsRes.data.stats;
        setStats({
          totalUsers: data.totalUsers || 0,
          totalJobs: data.totalJobs || 0,
          totalCompanies: data.totalCompanies || 0,
          totalApplications: data.totalApplications || 0,
          totalBlogPosts: data.totalBlogPosts || 0,
          totalFaqs: data.totalFaqs || 0,
          totalContactMessages: data.totalContactMessages || 0,
          totalSupportTickets: data.totalSupportTickets || 0,
          totalReviews: data.totalReviews || 0,
          totalInternships: data.totalInternships || 0,
          totalInternshipApplications: data.totalInternshipApplications || 0
        });
      }

      const jobStatsRes = await api.get('/admin/jobs/stats');
      if (jobStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          jobs: {
            total: jobStatsRes.data.stats.total || 0,
            active: jobStatsRes.data.stats.active || 0,
            featured: jobStatsRes.data.stats.featured || 0,
            urgent: jobStatsRes.data.stats.urgent || 0,
            closed: jobStatsRes.data.stats.closed || 0,
            draft: jobStatsRes.data.stats.draft || 0,
            expired: jobStatsRes.data.stats.expired || 0
          }
        }));
      }

      const appStatsRes = await api.get('/admin/applications/stats');
      if (appStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          applications: {
            total: appStatsRes.data.stats.total || 0,
            pending: appStatsRes.data.stats.pending || 0,
            reviewed: appStatsRes.data.stats.reviewed || 0,
            accepted: appStatsRes.data.stats.accepted || 0,
            rejected: appStatsRes.data.stats.rejected || 0
          }
        }));
      }

      const companyStatsRes = await api.get('/admin/companies/stats');
      if (companyStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          companies: {
            total: companyStatsRes.data.stats.total || 0,
            verified: companyStatsRes.data.stats.verified || 0,
            featured: companyStatsRes.data.stats.featured || 0
          }
        }));
      }

      const usersRes = await api.get('/admin/users?limit=1000');
      if (usersRes.data.success) {
        const users = usersRes.data.users || [];
        const jobSeekers = users.filter(u => u.role === 'jobseeker' || u.role === 'user').length;
        const employers = users.filter(u => u.role === 'employer' || u.role === 'company').length;
        const admin = users.filter(u => u.role === 'admin').length;
        
        setDetailedStats(prev => ({
          ...prev,
          users: {
            total: users.length || 0,
            jobSeekers: jobSeekers || 0,
            employers: employers || 0,
            admin: admin || 0
          }
        }));
      }

      const ticketStatsRes = await api.get('/admin/tickets/stats');
      if (ticketStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          tickets: {
            total: ticketStatsRes.data.stats.total || 0,
            new: ticketStatsRes.data.stats.new || 0,
            inProgress: ticketStatsRes.data.stats['in-progress'] || 0,
            resolved: ticketStatsRes.data.stats.resolved || 0,
            closed: ticketStatsRes.data.stats.closed || 0
          }
        }));
      }

      const reviewStatsRes = await api.get('/admin/reviews/stats');
      if (reviewStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          reviews: {
            total: reviewStatsRes.data.stats.total || 0,
            avgRating: reviewStatsRes.data.stats.avgRating || 0,
            fiveStar: reviewStatsRes.data.stats.fiveStar || 0,
            fourStar: reviewStatsRes.data.stats.fourStar || 0,
            threeStar: reviewStatsRes.data.stats.threeStar || 0,
            twoStar: reviewStatsRes.data.stats.twoStar || 0,
            oneStar: reviewStatsRes.data.stats.oneStar || 0
          }
        }));
      }

      const internshipStatsRes = await api.get('/admin/internships/stats');
      if (internshipStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          internships: {
            total: internshipStatsRes.data.stats.total || 0,
            active: internshipStatsRes.data.stats.active || 0,
            featured: internshipStatsRes.data.stats.featured || 0,
            applications: internshipStatsRes.data.stats.applications || 0,
            paid: internshipStatsRes.data.stats.paid || 0,
            remote: internshipStatsRes.data.stats.remote || 0
          }
        }));
      }

      const internshipAppStatsRes = await api.get('/admin/internship-applications/stats');
      if (internshipAppStatsRes.data.success) {
        setDetailedStats(prev => ({
          ...prev,
          internshipApps: {
            total: internshipAppStatsRes.data.stats.total || 0,
            pending: internshipAppStatsRes.data.stats.pending || 0,
            reviewed: internshipAppStatsRes.data.stats.reviewed || 0,
            shortlisted: internshipAppStatsRes.data.stats.shortlisted || 0,
            interview: internshipAppStatsRes.data.stats.interview || 0,
            accepted: internshipAppStatsRes.data.stats.accepted || 0,
            rejected: internshipAppStatsRes.data.stats.rejected || 0,
            withdrawn: internshipAppStatsRes.data.stats.withdrawn || 0
          }
        }));
      }

      const blogRes = await api.get('/admin/blog?limit=1000');
      if (blogRes.data.success) {
        const posts = blogRes.data.posts || [];
        const totalViews = posts.reduce((acc, p) => acc + (p.views || 0), 0);
        const totalLikes = posts.reduce((acc, p) => acc + (p.likeCount || 0), 0);
        const totalSaves = posts.reduce((acc, p) => acc + (p.saveCount || 0), 0);
        const totalShares = posts.reduce((acc, p) => acc + (p.shares || 0), 0);

        setDetailedStats(prev => ({
          ...prev,
          blog: {
            total: posts.length || 0,
            views: totalViews,
            likes: totalLikes,
            saves: totalSaves,
            shares: totalShares
          }
        }));
      }

    } catch (error) {
      console.error('Error fetching stats:', error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again.');
        logout();
        window.location.href = '/login';
      } else {
        setError(error.response?.data?.message || 'Failed to fetch stats');
        toast.error('Failed to fetch stats');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  // ============================================
  // CHART 1: PIE CHART - Platform Overview
  // ============================================
  const pieData = {
    labels: ['Job Seekers', 'Employers', 'Admin'],
    datasets: [{
      data: [
        detailedStats.users.jobSeekers || 1,
        detailedStats.users.employers || 1,
        detailedStats.users.admin || 1
      ],
      backgroundColor: ['#3B82F6', '#8B5CF6', '#10B981'],
      borderColor: ['#2563EB', '#7C3AED', '#059669'],
      borderWidth: 3,
      hoverOffset: 15
    }]
  };

  const pieOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 13, weight: '500' },
          color: '#6B7280'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        padding: 12,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            let label = context.label || '';
            let value = context.raw || 0;
            let total = context.dataset.data.reduce((a, b) => a + b, 0);
            let percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    },
    cutout: '0%'
  };

  // ============================================
  // CHART 2: BAR CHART - Platform Activity
  // ============================================
  const barData = {
    labels: ['Jobs', 'Applications', 'Companies', 'Internships', 'Reviews', 'Tickets'],
    datasets: [
      {
        label: 'Total',
        data: [
          detailedStats.jobs.total || 0,
          detailedStats.applications.total || 0,
          detailedStats.companies.total || 0,
          detailedStats.internships.total || 0,
          detailedStats.reviews.total || 0,
          detailedStats.tickets.total || 0
        ],
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: '#3B82F6',
        borderWidth: 2,
        borderRadius: 8,
        barPercentage: 0.6
      },
      {
        label: 'Active',
        data: [
          detailedStats.jobs.active || 0,
          detailedStats.applications.pending || 0,
          detailedStats.companies.verified || 0,
          detailedStats.internships.active || 0,
          detailedStats.reviews.fiveStar || 0,
          detailedStats.tickets.inProgress || 0
        ],
        backgroundColor: 'rgba(34, 197, 94, 0.7)',
        borderColor: '#22C55E',
        borderWidth: 2,
        borderRadius: 8,
        barPercentage: 0.6
      }
    ]
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          padding: 20,
          usePointStyle: true,
          pointStyle: 'circle',
          font: { size: 13, weight: '500' },
          color: '#6B7280'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0,0,0,0.8)',
        titleFont: { size: 14, weight: 'bold' },
        bodyFont: { size: 13 },
        padding: 12,
        cornerRadius: 8
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0,0,0,0.05)'
        },
        ticks: {
          stepSize: 1,
          font: { size: 12 }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: { size: 12 }
        }
      }
    }
  };

  // ============================================
  // LOADING & ERROR
  // ============================================
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Reports...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 mx-auto bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-4">
            <AlertCircle className="h-10 w-10 text-red-500" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Error Loading Reports</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
          <button
            onClick={fetchAllStats}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      <SideNav />

      <div className="flex-1 min-w-0">
        
        {/* TOP BAR */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <PieChartIcon className="h-5 w-5 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-xl font-bold text-gray-900 dark:text-white">Analytics Reports</h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Platform insights & statistics</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white text-sm"
                >
                  <option value="7">Last 7 Days</option>
                  <option value="30">Last 30 Days</option>
                  <option value="90">Last 90 Days</option>
                  <option value="365">Last Year</option>
                </select>

                <button 
                  onClick={fetchAllStats} 
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500 hover:text-blue-600"
                  title="Refresh"
                >
                  <RefreshCw className="h-5 w-5" />
                </button>
                
                <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mx-2 hidden sm:block"></div>
                <div className="flex items-center gap-3">
                  <div className="text-right hidden md:block">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{user?.name || 'Admin'}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{user?.email || 'admin@hirehub.com'}</p>
                  </div>
                  <button 
                    onClick={() => {
                      logout();
                      window.location.href = '/login';
                    }}
                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-gray-400 hover:text-red-600"
                    title="Logout"
                  >
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* STATS CARDS */}
        <div className="px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {[
              { number: stats.totalUsers, label: 'Total Users', icon: Users, color: 'from-blue-500 to-cyan-500' },
              { number: stats.totalJobs, label: 'Total Jobs', icon: Briefcase, color: 'from-indigo-500 to-blue-500' },
              { number: stats.totalCompanies, label: 'Companies', icon: Building, color: 'from-purple-500 to-violet-500' },
              { number: stats.totalApplications, label: 'Applications', icon: FileText, color: 'from-emerald-500 to-green-500' },
              { number: stats.totalReviews, label: 'Reviews', icon: Star, color: 'from-yellow-500 to-orange-500' },
              { number: stats.totalBlogPosts, label: 'Blog Posts', icon: BookOpen, color: 'from-rose-500 to-pink-500' },
              { number: stats.totalSupportTickets, label: 'Support Tickets', icon: Headphones, color: 'from-orange-500 to-amber-500' },
              { number: stats.totalContactMessages, label: 'Contact Messages', icon: Mail, color: 'from-cyan-500 to-teal-500' },
              { number: stats.totalInternships, label: 'Internships', icon: Award, color: 'from-fuchsia-500 to-purple-500' },
              { number: stats.totalInternshipApplications, label: 'Internship Apps', icon: FileCheck, color: 'from-pink-500 to-rose-500' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.02 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all hover:-translate-y-1 group"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} p-2 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(stat.number)}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1 truncate">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TWO CHARTS */}
        <div className="px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* CHART 1: PIE CHART */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg text-white">
                    <PieChartIcon className="h-4 w-4" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">User Distribution</h2>
                </div>
                <span className="text-xs text-gray-400">Total: {detailedStats.users.total}</span>
              </div>
              <div className="p-6">
                <div className="h-[320px] flex items-center justify-center">
                  <Pie data={pieData} options={pieOptions} />
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{detailedStats.users.jobSeekers}</p>
                    <p className="text-xs text-blue-500">Job Seekers</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 dark:bg-purple-950/20 rounded-xl">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{detailedStats.users.employers}</p>
                    <p className="text-xs text-purple-500">Employers</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl">
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{detailedStats.users.admin}</p>
                    <p className="text-xs text-emerald-500">Admin</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CHART 2: BAR CHART */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg text-white">
                    <BarChart3 className="h-4 w-4" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">Platform Activity</h2>
                </div>
                <span className="text-xs text-gray-400">Total & Active</span>
              </div>
              <div className="p-6">
                <div className="h-[320px] flex items-center justify-center">
                  <Bar data={barData} options={barOptions} />
                </div>
              </div>
            </motion.div>
          </div>

          {/* SUMMARY STATS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6"
          >
            <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl p-4 text-white">
              <p className="text-sm opacity-80">Total Users</p>
              <p className="text-3xl font-bold">{formatNumber(stats.totalUsers)}</p>
            </div>
            <div className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl p-4 text-white">
              <p className="text-sm opacity-80">Active Jobs</p>
              <p className="text-3xl font-bold">{formatNumber(detailedStats.jobs.active)}</p>
            </div>
            <div className="bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl p-4 text-white">
              <p className="text-sm opacity-80">Total Applications</p>
              <p className="text-3xl font-bold">{formatNumber(stats.totalApplications)}</p>
            </div>
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-4 text-white">
              <p className="text-sm opacity-80">Avg Rating</p>
              <p className="text-3xl font-bold">{detailedStats.reviews.avgRating.toFixed(1)} ⭐</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;