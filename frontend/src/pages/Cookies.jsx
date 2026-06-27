// src/pages/Cookie.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Cookie,
  Shield,
  CheckCircle,
  XCircle,
  Info,
  Settings,
  Sliders,
  Eye,
  EyeOff,
  Globe,
  Clock,
  Database,
  Server,
  Cloud,
  Lock,
  Key,
  User,
  Users,
  Briefcase,
  ArrowRight,
  ChevronRight,
  Check,
  AlertCircle,
  ThumbsUp,
  Heart,
  Zap,
  Star,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Building,
  Award,
  TrendingUp,
  BadgeCheck,
  Verified,
  Sparkles,
  Crown,
  Medal,
  HelpCircle,
  BarChart3,
  Megaphone,
  CreditCard
} from 'lucide-react';

const CookiePolicy = () => {
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    functional: false,
    analytics: false,
    marketing: false
  });
  const [showPreferences, setShowPreferences] = useState(false);
  const [saved, setSaved] = useState(false);

  const handlePreferenceChange = (type) => {
    setCookiePreferences({
      ...cookiePreferences,
      [type]: !cookiePreferences[type]
    });
  };

  const savePreferences = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  // Cookie types
  const cookieTypes = [
    {
      id: 'essential',
      icon: Shield,
      title: 'Essential Cookies',
      description: 'These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.',
      required: true,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'functional',
      icon: Settings,
      title: 'Functional Cookies',
      description: 'These cookies enable the website to provide enhanced functionality and personalization. They may be set by us or by third-party providers whose services we have added to our pages.',
      required: false,
      color: 'from-blue-600 to-cyan-600'
    },
    {
      id: 'analytics',
      icon: BarChart3,
      title: 'Analytics Cookies',
      description: 'These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and services.',
      required: false,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      id: 'marketing',
      icon: Megaphone,
      title: 'Marketing Cookies',
      description: 'These cookies are used to track visitors across websites to display relevant advertisements and measure the effectiveness of marketing campaigns.',
      required: false,
      color: 'from-blue-500 to-cyan-400'
    }
  ];

  // FAQ about cookies
  const faqs = [
    {
      question: 'What are cookies?',
      answer: 'Cookies are small text files that are placed on your device when you visit a website. They help the website remember your preferences, understand how you use the site, and deliver personalized content.'
    },
    {
      question: 'How do we use cookies?',
      answer: 'We use cookies to enhance your experience, remember your preferences, analyze website traffic, and deliver relevant content. We also use cookies to improve our services and provide you with personalized job recommendations.'
    },
    {
      question: 'Can I control my cookie preferences?',
      answer: 'Yes, you can manage your cookie preferences at any time through our cookie settings. You can choose to accept or reject different types of cookies, except for essential cookies which are required for the website to function.'
    },
    {
      question: 'How long do cookies last?',
      answer: 'The duration of cookies varies. Session cookies last only for your current browsing session and are deleted when you close your browser. Persistent cookies remain on your device for a set period or until you delete them.'
    }
  ];

  // Third-party services
  const thirdPartyServices = [
    { name: 'Google Analytics', purpose: 'Website analytics and performance tracking', icon: BarChart3 },
    { name: 'Cloudflare', purpose: 'Security and performance optimization', icon: Cloud },
    { name: 'Stripe', purpose: 'Payment processing for premium services', icon: CreditCard },
    { name: 'SendGrid', purpose: 'Email notifications and communications', icon: Mail }
  ];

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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-800 dark:from-blue-900 dark:via-blue-950 dark:to-cyan-950 py-20 lg:py-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center text-white"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6"
            >
              <Cookie className="h-4 w-4" />
              Cookie Policy
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            >
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Cookie</span> Policy
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto"
            >
              We use cookies to improve your experience on HireHub. Learn about how we use cookies and how you can control them.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Cookie Banner Preview */}
      <section className="py-12 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 md:p-8 rounded-2xl border border-blue-100 dark:border-blue-800">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white flex-shrink-0">
                    <Cookie className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      🍪 We Value Your Privacy
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      We use cookies to enhance your experience, personalize content, and analyze our traffic. 
                      By clicking "Accept All", you consent to our use of cookies.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 flex-shrink-0">
                  <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5">
                    Accept All
                  </button>
                  <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                    Decline
                  </button>
                  <button 
                    onClick={() => setShowPreferences(!showPreferences)}
                    className="px-4 py-2 border border-blue-300 dark:border-blue-700 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
                  >
                    Preferences
                  </button>
                </div>
              </div>

              {/* Cookie Preferences Panel */}
              {showPreferences && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 pt-6 border-t border-blue-200 dark:border-blue-800"
                >
                  <div className="space-y-4">
                    {cookieTypes.map((type) => (
                      <div key={type.id} className="flex items-start gap-3 p-3 bg-white dark:bg-gray-800 rounded-xl">
                        <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${type.color} p-2 text-white flex-shrink-0`}>
                          <type.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                                {type.title}
                                {type.required && (
                                  <span className="ml-2 text-xs text-blue-600 dark:text-blue-400 font-normal">
                                    (Required)
                                  </span>
                                )}
                              </h4>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                {type.description}
                              </p>
                            </div>
                            <div className="flex-shrink-0 ml-4">
                              <button
                                onClick={() => handlePreferenceChange(type.id)}
                                disabled={type.required}
                                className={`relative w-12 h-6 rounded-full transition-colors ${
                                  cookiePreferences[type.id] 
                                    ? 'bg-gradient-to-r from-blue-500 to-cyan-600' 
                                    : 'bg-gray-300 dark:bg-gray-600'
                                } ${type.required ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                              >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                                  cookiePreferences[type.id] ? 'right-1' : 'left-1'
                                }`} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={savePreferences}
                        className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all hover:-translate-y-0.5"
                      >
                        Save Preferences
                      </button>
                    </div>
                    {saved && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg"
                      >
                        <CheckCircle className="h-5 w-5" />
                        <span>Your preferences have been saved successfully!</span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What Are Cookies */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                Understanding Cookies
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
                What Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Cookies</span>?
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white flex-shrink-0">
                    <Info className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      What Are Cookies?
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      Cookies are small text files that websites store on your device to remember information about you, 
                      such as your preferences, login details, and browsing behavior. They help websites function properly 
                      and provide a personalized experience.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-600 p-2.5 text-white flex-shrink-0">
                    <Shield className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Why We Use Cookies
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                      We use cookies to enhance your experience on HireHub, remember your preferences, 
                      analyze website traffic, and deliver personalized content. This helps us provide you 
                      with the best possible service.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 p-2 text-white flex-shrink-0">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                    Your Privacy Matters
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    We are committed to protecting your privacy and ensuring transparency in how we use cookies. 
                    You have full control over your cookie preferences and can change them at any time.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Types of Cookies */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Cookie Types
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              How We Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Cookies</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Learn about the different types of cookies we use and their purposes
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {cookieTypes.map((type, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${type.color} p-2.5 text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <type.icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        {type.title}
                      </h3>
                      {type.required ? (
                        <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                          Required
                        </span>
                      ) : (
                        <button
                          onClick={() => handlePreferenceChange(type.id)}
                          className={`text-xs px-2 py-1 rounded-full transition-colors ${
                            cookiePreferences[type.id] 
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' 
                              : 'bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-400'
                          }`}
                        >
                          {cookiePreferences[type.id] ? 'Enabled' : 'Disabled'}
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {type.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
              Cookie <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">FAQ</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Common questions about our cookie policy and practices
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="max-w-3xl mx-auto space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2 text-white flex-shrink-0">
                    <HelpCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      {faq.question}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Third Party Services */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Third Party Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Services We <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Use</span>
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {thirdPartyServices.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 text-center rounded-2xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-3 text-white mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                  {service.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {service.purpose}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Manage Cookie Preferences */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-2xl text-white mb-6">
              <Settings className="h-8 w-8" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Manage Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Cookie</span> Preferences
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-8">
              You can change your cookie preferences at any time. Your choices will be respected across your browsing experience.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setShowPreferences(!showPreferences)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                <Settings className="h-5 w-5" />
                Manage Preferences
              </button>
              <Link
                to="/privacy"
                className="inline-flex items-center gap-2 px-6 py-3 border border-blue-300 dark:border-blue-700 text-blue-600 dark:text-blue-400 rounded-lg font-semibold hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all"
              >
                Privacy Policy <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer Note */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-1.5 rounded-lg">
                <Cookie className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                HireHub
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
              © 2024 HireHub. All rights reserved. | Cookie Policy v2.0
            </p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Privacy
              </Link>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <Link to="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Terms
              </Link>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <button 
                onClick={() => setShowPreferences(!showPreferences)}
                className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CookiePolicy;