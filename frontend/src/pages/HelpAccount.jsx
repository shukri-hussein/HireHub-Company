// src/pages/HelpAccount.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Search,
  User,
  Settings,
  Shield,
  Lock,
  Key,
  Mail,
  Phone,
  Globe,
  Clock,
  Star,
  ThumbsUp,
  Heart,
  Zap,
  Award,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Headphones,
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
  UserPlus,
  UserMinus,
  UserCheck,
  Eye,
  EyeOff,
  Smartphone,
  Laptop,
  Tablet,
  Monitor,
  Cpu,
  Wifi,
  Bluetooth,
  Signal,
  Database,
  Server,
  Cloud,
  HardDrive,
  Folder,
  FileText,
  Briefcase,
  Building,
  MapPin,
  DollarSign,
  CreditCard,
  Wallet,
  PiggyBank,
  Receipt,
  FileCheck,
  FileX,
  FileSearch,
  FileLock,
  FileUser,
  FileCog,
  Settings as SettingsIcon,
  Sliders,
  Filter,
  Search as SearchIcon,
  BellRing,
  BellOff
} from 'lucide-react';

const HelpAccount = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openSection, setOpenSection] = useState(null);

  // Account help topics
  const helpTopics = [
    {
      icon: User,
      title: 'Profile Management',
      description: 'Update your personal information, profile picture, and professional details',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Security & Privacy',
      description: 'Password management, two-factor authentication, and privacy settings',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Settings,
      title: 'Account Settings',
      description: 'Email preferences, notification settings, and account preferences',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Lock,
      title: 'Login & Access',
      description: 'Login issues, account recovery, and access management',
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // Security tips
  const securityTips = [
    {
      icon: Key,
      title: 'Use Strong Passwords',
      description: 'Create a password with at least 8 characters, including numbers, symbols, and both uppercase and lowercase letters.'
    },
    {
      icon: Shield,
      title: 'Enable Two-Factor Authentication',
      description: 'Add an extra layer of security to your account by enabling 2FA through authenticator apps or SMS.'
    },
    {
      icon: Eye,
      title: 'Monitor Account Activity',
      description: 'Regularly check your account activity and login history to detect any unauthorized access.'
    },
    {
      icon: Lock,
      title: 'Keep Your Email Secure',
      description: 'Your email is linked to your account. Keep it secure and enable email verification for sensitive actions.'
    }
  ];

  // Account features
  const accountFeatures = [
    {
      icon: UserCheck,
      title: 'Profile Verification',
      description: 'Get your profile verified to build trust with employers and increase your chances of getting hired.'
    },
    {
      icon: BellRing,
      title: 'Smart Notifications',
      description: 'Receive personalized notifications about job matches, application updates, and important announcements.'
    },
    {
      icon: Cloud,
      title: 'Cloud Storage',
      description: 'Securely store your resume, documents, and application materials in the cloud.'
    },
    {
      icon: FileText,
      title: 'Application History',
      description: 'Track all your applications, view status updates, and review your application history.'
    }
  ];

  // Step by step guide
  const steps = [
    {
      number: '01',
      title: 'Create Your Account',
      description: 'Sign up with your email address and create a secure password to get started.',
      icon: UserPlus,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      number: '02',
      title: 'Complete Your Profile',
      description: 'Add your personal information, skills, experience, and professional background.',
      icon: User,
      color: 'from-blue-600 to-cyan-600'
    },
    {
      number: '03',
      title: 'Verify Your Identity',
      description: 'Verify your email address and phone number to unlock all features.',
      icon: Shield,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      number: '04',
      title: 'Secure Your Account',
      description: 'Enable two-factor authentication and review your security settings.',
      icon: Lock,
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // FAQ
  const faqs = [
    {
      question: 'How do I reset my password?',
      answer: 'Go to the login page and click "Forgot Password". Enter your email address and we\'ll send you a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
      question: 'How do I change my email address?',
      answer: 'Go to Settings > Account Settings > Email. Click "Change Email" and follow the verification process. You\'ll need to verify your new email address before the change takes effect.'
    },
    {
      question: 'How do I enable two-factor authentication?',
      answer: 'Go to Settings > Security > Two-Factor Authentication. Choose your preferred method (authenticator app or SMS) and follow the setup instructions. You\'ll be prompted to scan a QR code or enter your phone number.'
    },
    {
      question: 'How do I delete my account?',
      answer: 'Go to Settings > Account Settings > Delete Account. Follow the confirmation process. Please note that deleting your account is permanent and cannot be undone. Your data will be removed within 30 days.'
    },
    {
      question: 'How do I update my profile information?',
      answer: 'Go to your Profile page and click "Edit Profile". You can update your personal information, skills, experience, education, and professional preferences. Don\'t forget to save your changes.'
    }
  ];

  // Resources
  const resources = [
    {
      icon: BookOpen,
      title: 'Account Guide',
      description: 'Complete guide to managing your account',
      link: '/help/account-guide'
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Watch tutorials on account management',
      link: '/help/videos'
    },
    {
      icon: Shield,
      title: 'Security Tips',
      description: 'Best practices for keeping your account safe',
      link: '/help/security-tips'
    },
    {
      icon: MessageCircle,
      title: 'Get Support',
      description: 'Contact our support team for help',
      link: '/contact'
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
      
      {/* Hero Section */}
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
              <User className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Account Help</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                Account
              </span>
              <span className="block">Help Center</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-8 max-w-2xl mx-auto"
            >
              Manage your account, secure your profile, and get the most out of HireHub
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

      {/* Help Topics */}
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

      {/* How It Works */}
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
              Set Up Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Account</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Follow these steps to create and secure your HireHub account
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

      {/* Security Tips */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Security Tips
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Keep Your Account <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Secure</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Follow these best practices to protect your account and personal information
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {securityTips.map((tip, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800"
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

      {/* Account Features */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Account <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Features</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Discover the powerful features available for your HireHub account
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {accountFeatures.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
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
              Account <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">FAQ</span>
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

      {/* Resources */}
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

      {/* Still Need Help */}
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

      {/* Footer */}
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
              <div className="flex gap-3 mt-4">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Share2 className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Globe className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Share2 className="h-4 w-4 text-gray-400" />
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
              <h3 className="font-semibold text-white mb-4">Follow Us</h3>
              <div className="flex gap-3">
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Share2 className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Globe className="h-4 w-4 text-gray-400" />
                </a>
                <a href="#" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-500/50 transition-colors">
                  <Share2 className="h-4 w-4 text-gray-400" />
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

export default HelpAccount;