// src/pages/HelpJobSeekers.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Users,
  Briefcase,
  FileText,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Headphones,
  Mail,
  Phone,
  Globe,
  Clock,
  Star,
  ThumbsUp,
  Heart,
  Zap,
  Award,
  Shield,
  UserPlus,
  Send,
  MessageCircle,
  HelpCircle,
  BookOpen,
  Video,
  Calendar,
  Download,
  Upload,
  Share2,
  Link as LinkIcon,
  AlertCircle,
  Loader2,
  ChevronRight,
  ChevronDown,
  GraduationCap,
  Target,
  Eye,
  Lightbulb,
  Rocket,
  TrendingUp,
  BarChart3,
  PieChart,
  Settings,
  User,
  Building,
  MapPin,
  DollarSign,
  Clock as ClockIcon,
  Calendar as CalendarIcon,
  CheckCircle as CheckCircleIcon
} from 'lucide-react';

const HelpJobSeekers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openSection, setOpenSection] = useState(null);

  // Job seeker help topics
  const helpTopics = [
    {
      icon: Search,
      title: 'Finding Jobs',
      description: 'Learn how to search for jobs, use filters, and find the perfect opportunity',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FileText,
      title: 'Resume Builder',
      description: 'Create professional resumes with our AI-powered resume builder tool',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Video,
      title: 'Interview Tips',
      description: 'Prepare for interviews with expert tips and video practice sessions',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Award,
      title: 'Career Growth',
      description: 'Advance your career with learning resources and skill development',
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // Step by step guide
  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Sign up and complete your profile with your skills, experience, and preferences.',
      icon: UserPlus,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '02',
      title: 'Build Your Resume',
      description: 'Use our AI-powered resume builder to create a professional resume that stands out.',
      icon: FileText,
      color: 'from-blue-600 to-cyan-600'
    },
    {
      number: '03',
      title: 'Search & Apply',
      description: 'Browse thousands of jobs, use smart filters, and apply with one click.',
      icon: Search,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      number: '04',
      title: 'Track & Follow Up',
      description: 'Track your applications, get interview invitations, and follow up with employers.',
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // Tips for job seekers
  const tips = [
    {
      icon: Lightbulb,
      title: 'Optimize Your Profile',
      description: 'Complete your profile with detailed information about your skills, experience, and career goals to attract more employers.'
    },
    {
      icon: Target,
      title: 'Use Smart Filters',
      description: 'Use our advanced filters to find jobs that match your skills, experience level, and location preferences.'
    },
    {
      icon: Rocket,
      title: 'Apply Early',
      description: 'New jobs are posted daily. Apply early to increase your chances of getting an interview.'
    },
    {
      icon: Heart,
      title: 'Save Your Favorites',
      description: 'Save interesting jobs to your favorites list and apply later when you have time to tailor your application.'
    },
    {
      icon: TrendingUp,
      title: 'Track Your Progress',
      description: 'Monitor your application status, track responses, and get insights on your job search performance.'
    },
    {
      icon: Star,
      title: 'Get Notified',
      description: 'Set up job alerts to get notified when new positions matching your criteria are posted.'
    }
  ];

  // FAQ
  const faqs = [
    {
      question: 'How do I create a job alert?',
      answer: 'You can create job alerts by searching for jobs with your preferred filters, then clicking the "Save Search" button. You\'ll receive email notifications when new jobs matching your criteria are posted.'
    },
    {
      question: 'How do I apply for a job?',
      answer: 'Simply browse job listings, click on a job that interests you, and click the "Apply Now" button. You can apply using your saved resume or create a new one with our resume builder.'
    },
    {
      question: 'Can I edit my application after submitting?',
      answer: 'You can edit your application only if the employer hasn\'t reviewed it yet. Visit your "My Applications" page to see the status of your applications.'
    },
    {
      question: 'How do I get interview tips?',
      answer: 'Visit our Interview Tips section for expert advice, common questions, and practice sessions. You can also access video resources and mock interview tools.'
    },
    {
      question: 'How can I track my applications?',
      answer: 'Go to your Dashboard and click on "My Applications". You\'ll see the status of all your applications including submitted, viewed, interview scheduled, and more.'
    }
  ];

  // Resources
  const resources = [
    {
      icon: BookOpen,
      title: 'Interview Guide',
      description: 'Comprehensive guide to ace your interviews',
      link: '/help/interview-guide'
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Watch step-by-step video tutorials',
      link: '/help/videos'
    },
    {
      icon: FileText,
      title: 'Resume Templates',
      description: 'Professional resume templates for every industry',
      link: '/help/resume-templates'
    },
    {
      icon: Calendar,
      title: 'Webinars',
      description: 'Join live webinars with career experts',
      link: '/help/webinars'
    }
  ];

  const toggleSection = (id) => {
    setOpenSection(openSection === id ? null : id);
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

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 pt-16">
      
      {/* ============================================
          HERO SECTION
          ============================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-800 dark:from-blue-900 dark:via-blue-950 dark:to-cyan-950 py-20 lg:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/10"
            >
              <Users className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Help for Job Seekers</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Job Seeker
              </span>
              <span className="block">Help Center</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-8 max-w-2xl mx-auto"
            >
              Everything you need to know about finding your dream job on HireHub
            </motion.p>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative max-w-2xl mx-auto"
            >
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search for help..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm text-gray-900 dark:text-white placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500/50 focus:outline-none shadow-lg border border-white/20 dark:border-gray-700"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============================================
          HELP TOPICS
          ============================================ */}
      <section className="py-12 -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {helpTopics.map((topic, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-800 group hover:-translate-y-1"
              >
                <div className={`w-14 h-14 mx-auto bg-gradient-to-br ${topic.color} rounded-xl flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                  <topic.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {topic.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                  {topic.description}
                </p>
                <button className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline transition-all group-hover:gap-2">
                  Learn more <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          HOW IT WORKS - STEP BY STEP
          ============================================ */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Getting Started
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Works</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Follow these simple steps to start your job search journey on HireHub
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative group"
              >
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} p-2.5 text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <step.icon className="w-7 h-7" />
                    </div>
                    <span className="text-2xl font-bold text-gray-300 dark:text-gray-600">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-blue-300 dark:text-blue-700" />
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          TIPS FOR JOB SEEKERS
          ============================================ */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Expert Tips
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Tips for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Success</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Proven strategies to help you stand out and land your dream job
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {tips.map((tip, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4 group-hover:scale-110 transition-transform">
                  <tip.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {tip.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Questions</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-white dark:bg-gray-900 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all"
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group"
                >
                  <span className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {faq.question}
                  </span>
                  <span className={`p-1 rounded-lg transition-colors ${
                    openSection === index
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-500'
                  }`}>
                    {openSection === index ? (
                      <ChevronDown className="h-5 w-5" />
                    ) : (
                      <ChevronRight className="h-5 w-5" />
                    )}
                  </span>
                </button>
                {openSection === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4"
                  >
                    <div className="border-t border-gray-100 dark:border-gray-800 pt-3">
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          RESOURCES
          ============================================ */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Resources
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Helpful <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Resources</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {resources.map((resource, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800 text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-3 text-white mb-4 group-hover:scale-110 transition-transform">
                  <resource.icon className="w-8 h-8" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                  {resource.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  {resource.description}
                </p>
                <Link
                  to={resource.link}
                  className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline transition-all group-hover:gap-2"
                >
                  Access Now <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          STILL NEED HELP?
          ============================================ */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border-t border-blue-100 dark:border-blue-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-2xl text-white mb-6">
              <Headphones className="h-8 w-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Still Need <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Help</span>?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              Our support team is here to help you. Contact us and we'll get back to you within 24 hours.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                Contact Support
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/faq"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blue-600 dark:border-blue-400 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all hover:-translate-y-0.5"
              >
                <HelpCircle className="h-5 w-5" />
                Browse FAQ
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600 dark:text-gray-400">
              <a href="mailto:support@hirehub.com" className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Mail className="h-4 w-4" />
                support@hirehub.com
              </a>
              <a href="tel:+252612345678" className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <Phone className="h-4 w-4" />
                +252 61 2345678
              </a>
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Mon-Fri, 9AM-6PM
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FOOTER
          ============================================ */}
      <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12 border-t border-gray-800">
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
              <h3 className="font-semibold text-white mb-4">Follow Us</h3>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Share2 className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Globe className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Send className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <LinkIcon className="h-4 w-4 text-gray-400" />
                </a>
              </div>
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

export default HelpJobSeekers;