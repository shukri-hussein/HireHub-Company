// src/pages/HelpEmployers.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  Briefcase,
  Users,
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
  Building,
  Target,
  Eye,
  Lightbulb,
  Rocket,
  TrendingUp,
  BarChart3,
  PieChart,
  Settings,
  User,
  MapPin,
  DollarSign,
  Clock as ClockIcon,
  Calendar as CalendarIcon,
  CheckCircle as CheckCircleIcon,
  Megaphone,
  Filter,
  Sliders,
  LayoutDashboard,
  ClipboardList,
  UserCheck,
  Users as UsersIcon
} from 'lucide-react';

const HelpEmployers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openSection, setOpenSection] = useState(null);

  // Employer help topics
  const helpTopics = [
    {
      icon: Megaphone,
      title: 'Post Jobs',
      description: 'Learn how to create and post job listings that attract top talent',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Candidate Management',
      description: 'Manage applications, screen candidates, and track hiring progress',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Filter,
      title: 'Smart Screening',
      description: 'Use AI-powered filters to find the best candidates quickly',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: TrendingUp,
      title: 'Analytics & Insights',
      description: 'Track your hiring performance with detailed analytics',
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // Step by step guide for employers
  const steps = [
    {
      number: '01',
      title: 'Create Company Profile',
      description: 'Set up your company profile with details about your business, culture, and values.',
      icon: Building,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '02',
      title: 'Post Job Openings',
      description: 'Create detailed job listings with descriptions, requirements, and benefits.',
      icon: Megaphone,
      color: 'from-blue-600 to-cyan-600'
    },
    {
      number: '03',
      title: 'Review Applications',
      description: 'Review applications, screen candidates, and shortlist top talent.',
      icon: ClipboardList,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      number: '04',
      title: 'Hire & Onboard',
      description: 'Make offers, schedule interviews, and onboard new employees.',
      icon: UserCheck,
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // Benefits for employers
  const benefits = [
    {
      icon: Users,
      title: 'Access to Top Talent',
      description: 'Connect with qualified professionals from diverse backgrounds and industries.'
    },
    {
      icon: Zap,
      title: 'Fast Hiring Process',
      description: 'Streamline your hiring process with AI-powered candidate matching and screening.'
    },
    {
      icon: Shield,
      title: 'Verified Candidates',
      description: 'All candidates are verified for authenticity and qualifications.'
    },
    {
      icon: BarChart3,
      title: 'Detailed Analytics',
      description: 'Get insights into your hiring performance and optimize your recruitment strategy.'
    },
    {
      icon: Award,
      title: 'Employer Branding',
      description: 'Showcase your company culture and attract the right talent.'
    },
    {
      icon: DollarSign,
      title: 'Cost-Effective',
      description: 'Reduce recruitment costs with our efficient and affordable hiring solutions.'
    }
  ];

  // FAQ
  const faqs = [
    {
      question: 'How do I post a job on HireHub?',
      answer: 'To post a job, log in to your employer dashboard, click "Post Job", fill in the job details including title, description, requirements, and benefits, then publish. Your job will be visible to thousands of qualified candidates.'
    },
    {
      question: 'How do I manage applications?',
      answer: 'You can manage all applications from your employer dashboard. Review candidate profiles, shortlist applicants, schedule interviews, and track progress all in one place.'
    },
    {
      question: 'How does candidate screening work?',
      answer: 'Our AI-powered screening filters candidates based on skills, experience, and qualifications. You can also use custom filters to find candidates that match your specific requirements.'
    },
    {
      question: 'How much does it cost to post jobs?',
      answer: 'We offer flexible pricing plans including free basic listings and premium packages with additional features like highlighted jobs, advanced analytics, and priority support.'
    },
    {
      question: 'How do I contact candidates?',
      answer: 'You can contact candidates through our messaging system. Schedule interviews, send offers, and communicate directly within the platform.'
    }
  ];

  // Resources for employers
  const resources = [
    {
      icon: BookOpen,
      title: 'Hiring Guide',
      description: 'Complete guide to hiring on HireHub',
      link: '/help/hiring-guide'
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Watch tutorials on how to use HireHub',
      link: '/help/videos'
    },
    {
      icon: FileText,
      title: 'Job Posting Templates',
      description: 'Professional templates for job postings',
      link: '/help/job-templates'
    },
    {
      icon: Calendar,
      title: 'Webinars',
      description: 'Join live webinars on recruitment best practices',
      link: '/help/webinars'
    }
  ];

  // Pricing plans
  const pricingPlans = [
    {
      name: 'Basic',
      price: 'Free',
      features: [
        '1 Job Posting',
        'Basic Candidate Search',
        'Email Support',
        '30 Days Active'
      ],
      popular: false,
      color: 'from-gray-500 to-gray-600'
    },
    {
      name: 'Pro',
      price: '$49/mo',
      features: [
        '10 Job Postings',
        'Advanced Candidate Search',
        'AI Candidate Screening',
        'Analytics Dashboard',
        'Priority Support',
        'Highlighted Jobs'
      ],
      popular: true,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      features: [
        'Unlimited Job Postings',
        'Custom Branding',
        'Dedicated Account Manager',
        'API Access',
        'Advanced Analytics',
        '24/7 Priority Support'
      ],
      popular: false,
      color: 'from-purple-500 to-pink-500'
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
              <Briefcase className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Help for Employers</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Employer
              </span>
              <span className="block">Help Center</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-8 max-w-2xl mx-auto"
            >
              Everything you need to know about hiring top talent on HireHub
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
              How to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Hire</span> on HireHub
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Follow these simple steps to start hiring top talent on HireHub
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
          BENEFITS FOR EMPLOYERS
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
              Benefits
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Why Hire on <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">HireHub</span>?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Discover the advantages of using HireHub for your recruitment needs
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          PRICING PLANS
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
              Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Plan</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Flexible pricing plans designed to meet your hiring needs
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className={`relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border ${
                  plan.popular 
                    ? 'border-blue-500 dark:border-blue-400 shadow-blue-100 dark:shadow-blue-900/20' 
                    : 'border-gray-200 dark:border-gray-700'
                } hover:shadow-xl transition-all hover:-translate-y-1`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{plan.name}</h3>
                  <div className="mt-2">
                    <span className="text-3xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                    {plan.price !== 'Free' && plan.price !== 'Custom' && (
                      <span className="text-gray-500 dark:text-gray-400 text-sm">/mo</span>
                    )}
                  </div>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <CheckCircle className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2.5 rounded-lg font-semibold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5'
                    : 'border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 hover:-translate-y-0.5'
                }`}>
                  {plan.price === 'Free' ? 'Get Started' : plan.price === 'Custom' ? 'Contact Sales' : 'Choose Plan'}
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================
          FAQ SECTION
          ============================================ */}
      <section className="py-16 bg-white dark:bg-gray-950">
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
                className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-all"
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors group"
                >
                  <span className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {faq.question}
                  </span>
                  <span className={`p-1 rounded-lg transition-colors ${
                    openSection === index
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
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
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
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
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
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
                className="group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800 text-center"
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

export default HelpEmployers;