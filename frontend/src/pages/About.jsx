// src/pages/About.jsx - UPDATED with real backend data
import React, { useState, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Rocket,
  Award,
  Heart,
  Globe,
  Shield,
  Briefcase,
  CheckCircle,
  TrendingUp,
  Zap,
  Star,
  Quote,
  ArrowRight,
  Building,
  Target,
  Eye,
  Clock,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Headphones,
  BookOpen,
  Video,
  Coffee,
  Smile,
  Handshake,
  Lightbulb,
  BarChart3,
  ClipboardList,
  UserCheck,
  Sparkles,
  Trophy,
  Medal,
  Crown,
  Gift,
  ThumbsUp,
  Cpu,
  Cloud,
  Search,
  HelpCircle,
  UserPlus,
  Building2,
  ShoppingBag,
  GraduationCap,
  Stethoscope,
  Code,
  Check,
  Loader2,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';

const About = () => {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  // ============================================
  // FETCH DATA FROM BACKEND
  // ============================================
  useEffect(() => {
    fetchAboutData();
  }, []);

  const fetchAboutData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('http://localhost:5000/api/about/all');
      console.log('About data:', response.data);
      
      if (response.data.success) {
        setAboutData(response.data.data);
      } else {
        setError('Failed to load about data');
      }
    } catch (error) {
      console.error('Error fetching about data:', error);
      setError(error.response?.data?.message || 'Failed to load about data');
    } finally {
      setLoading(false);
    }
  };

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

  // Default values while loading
  const defaultStats = {
    totalJobs: 0,
    totalCompanies: 0,
    totalUsers: 0,
    totalEmployers: 0,
    totalApplications: 0,
    successRate: 0
  };

  const stats = aboutData?.stats || defaultStats;

  // Company stats for display
  const statsDisplay = [
    { number: stats.totalJobs > 0 ? `${stats.totalJobs.toLocaleString()}+` : 'Loading...', label: 'Active Jobs', icon: Briefcase, color: 'from-blue-500 to-cyan-500' },
    { number: stats.totalCompanies > 0 ? `${stats.totalCompanies.toLocaleString()}+` : 'Loading...', label: 'Companies', icon: Building2, color: 'from-blue-600 to-cyan-600' },
    { number: stats.totalUsers > 0 ? `${stats.totalUsers.toLocaleString()}+` : 'Loading...', label: 'Job Seekers', icon: Users, color: 'from-blue-400 to-cyan-500' },
    { number: stats.successRate > 0 ? `${stats.successRate}%` : 'Loading...', label: 'Success Rate', icon: ThumbsUp, color: 'from-blue-500 to-cyan-400' },
    { number: stats.totalEmployers > 0 ? `${stats.totalEmployers.toLocaleString()}+` : 'Loading...', label: 'Employers', icon: Building, color: 'from-blue-600 to-cyan-500' },
    { number: stats.totalApplications > 0 ? `${stats.totalApplications.toLocaleString()}+` : 'Loading...', label: 'Applications', icon: ClipboardList, color: 'from-blue-400 to-cyan-600' },
  ];

  // Team from backend
  const team = aboutData?.team || [];

  // Categories from backend
  const categories = aboutData?.categories || [];

  // Milestones from backend
  const milestones = aboutData?.milestones || [];

  // Featured companies
  const featuredCompanies = aboutData?.featuredCompanies || [];

  // ============================================
  // STATIC CONTENT (Values, Services, Why Choose, Testimonials)
  // ============================================
  const values = [
    { 
      icon: Heart, 
      title: 'Trust & Transparency', 
      description: 'We believe in honest communication and building trust with every interaction. Our platform is open and honest about all job opportunities.' 
    },
    { 
      icon: Rocket, 
      title: 'Innovation First', 
      description: 'Constantly evolving with AI-powered matching, smart filters, and cutting-edge technology to bring you the best career opportunities.' 
    },
    { 
      icon: Users, 
      title: 'Community Driven', 
      description: 'Built by and for the community, we prioritize the needs of job seekers and employers, creating a supportive ecosystem for career growth.' 
    },
    { 
      icon: Shield, 
      title: 'Security & Privacy', 
      description: 'Your data is safe with us. We maintain the highest standards of security and comply with global privacy regulations.' 
    },
    { 
      icon: Handshake, 
      title: 'Partnership & Growth', 
      description: 'We partner with leading companies and educational institutions to create pathways for professional development and career advancement.' 
    },
    { 
      icon: Sparkles, 
      title: 'Quality Excellence', 
      description: 'We curate only the best job opportunities, ensuring every listing meets our high standards for quality and legitimacy.' 
    },
  ];

  const services = [
    { 
      icon: Search, 
      title: 'Smart Job Search', 
      description: 'AI-powered search engine with advanced filters to find your perfect job match quickly and efficiently.' 
    },
    { 
      icon: UserCheck, 
      title: 'Resume Builder', 
      description: 'Professional resume creation tools with templates, tips, and AI suggestions to make your application stand out.' 
    },
    { 
      icon: Video, 
      title: 'Virtual Interviews', 
      description: 'Integrated video interview platform with recording, scheduling, and collaborative feedback features.' 
    },
    { 
      icon: BarChart3, 
      title: 'Career Analytics', 
      description: 'Track your job applications, get insights on market trends, and receive personalized career recommendations.' 
    },
    { 
      icon: BookOpen, 
      title: 'Skill Development', 
      description: 'Access to courses, webinars, and learning resources to upgrade your skills and stay competitive in the job market.' 
    },
    { 
      icon: Cloud, 
      title: 'Cloud Collaboration', 
      description: 'Seamless cloud-based platform enabling teams to collaborate on hiring, reviewing, and managing candidates.' 
    },
  ];

  const whyChoose = [
    { 
      icon: CheckCircle, 
      title: 'Verified Employers', 
      description: 'Every company on our platform is thoroughly vetted to ensure legitimate job opportunities.' 
    },
    { 
      icon: Clock, 
      title: '24/7 Support', 
      description: 'Our dedicated support team is available round the clock to assist you with any questions or issues.' 
    },
    { 
      icon: Gift, 
      title: 'Free for Job Seekers', 
      description: 'Complete access to all job listings, resume tools, and career resources at no cost to you.' 
    },
    { 
      icon: TrendingUp, 
      title: 'Career Growth', 
      description: 'Continuous learning opportunities and career path planning to help you achieve your professional goals.' 
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading about page...</p>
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
            onClick={fetchAboutData}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section - Same as before */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-800 dark:from-blue-900 dark:via-blue-950 dark:to-cyan-950 py-20 h-screen lg:py-6">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-10"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              Welcome to HireHub
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-5xl font-bold mb-6 leading-tight"
            >
              About HireHub
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Building Careers, Connecting Futures
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto mb-8"
            >
              We're on a mission to revolutionize the job search experience by connecting talented professionals 
              with amazing companies around the world through innovative technology and human-centered design.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Explore Jobs <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500/30 backdrop-blur-sm text-white rounded-lg font-semibold hover:bg-blue-500/40 hover:-translate-y-1 transition-all border border-white/20"
              >
                Get Started <UserPlus className="h-5 w-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - REAL DATA */}
      <section className="py-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            {statsDisplay.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="text-center p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-all group"
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${stat.color} p-2.5 text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-7 h-7" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-0.5">
                  {stat.number}
                </div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Rest of the page content remains the same but uses backend data */}
      {/* ... (Keep all other sections with the same structure) ... */}
      
      {/* Team Section - REAL DATA */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Leadership Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Dream Team</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Passionate individuals committed to making HireHub the best career platform
            </p>
          </motion.div>

          {team.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-500">No team members found</p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
              className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {team.map((member, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-6 text-center shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="relative inline-block">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white text-3xl font-bold ring-4 ring-blue-100 dark:ring-blue-900/30 group-hover:ring-blue-400 transition-all">
                      {member.avatar}
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full border-4 border-white dark:border-gray-800 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                    {member.role}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {member.bio}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Job Categories - REAL DATA */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Job Categories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Find Jobs in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Every Industry</span>
            </h2>
          </motion.div>

          {categories.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Briefcase className="h-12 w-12 mx-auto mb-2 text-gray-400" />
              <p>No job categories found</p>
            </div>
          ) : (
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerChildren}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {categories.map((category, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="group p-4 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all cursor-pointer border border-transparent hover:border-blue-200 dark:hover:border-blue-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                      {/* Dynamically render icon */}
                      <span className="text-lg font-bold">{category.icon === 'Code' ? '</>' : category.icon === 'BarChart3' ? '📊' : category.icon === 'Users' ? '👥' : category.icon === 'Building' ? '🏢' : category.icon === 'Stethoscope' ? '🏥' : category.icon === 'GraduationCap' ? '🎓' : category.icon === 'ShoppingBag' ? '🛍️' : '💻'}</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                        {category.label}
                      </h4>
                      <p className="text-xs text-blue-600 dark:text-blue-400">
                        {category.count}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Milestones - REAL DATA */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Milestones That Define <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">HireHub</span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-cyan-500 to-blue-500 dark:from-blue-600 dark:via-cyan-600 dark:to-blue-600 hidden md:block"></div>

            <div className="space-y-8 md:space-y-0 relative">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-6 md:gap-12 relative`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`bg-gray-50 dark:bg-gray-700/50 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all max-w-md mx-auto md:mx-0 ${index % 2 === 0 ? 'md:ml-auto' : ''}`}>
                      <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 text-white">
                          <span className="text-lg">{milestone.icon === 'Rocket' ? '🚀' : milestone.icon === 'Users' ? '👥' : milestone.icon === 'Globe' ? '🌍' : milestone.icon === 'Cpu' ? '💻' : '⭐'}</span>
                        </div>
                        <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">{milestone.year}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{milestone.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{milestone.description}</p>
                    </div>
                  </div>

                  <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 text-white font-bold shadow-lg ring-4 ring-blue-100 dark:ring-blue-900/30">
                    {index + 1}
                  </div>

                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Keep all other sections (Values, Services, Why Choose, CTA) as they are */}
      {/* ... (They are static and don't need backend data) ... */}
    </div>
  );
};

export default About;