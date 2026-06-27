// src/pages/Terms.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FileText,
  Shield,
  CheckCircle,
  AlertCircle,
  Users,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  Clock,
  Calendar,
  Globe,
  Lock,
  User,
  UserCheck,
  UserMinus,
  Building,
  Award,
  Star,
  ThumbsUp,
  Heart,
  BadgeCheck,
  Crown,
  Medal,
  Trophy,
  ArrowRight,
  HelpCircle,
  Scale,
  Gavel,
  Handshake,
  AlertTriangle,
  MessageCircle,
  Headphones,
  Settings,
  Download,
  Share2,
  Link as LinkIcon,
  Save,
  Copy,
  Clipboard,
  Folder,
  FolderOpen,
  File,
  FilePlus,
  FileMinus,
  FileCheck,
  FileX
} from 'lucide-react';

const Terms = () => {
  // Terms sections
  const termsSections = [
    {
      icon: FileText,
      title: 'Acceptance of Terms',
      description: 'By using HireHub, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform. We reserve the right to update these terms at any time.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: User,
      title: 'Account Registration',
      description: 'You must create an account to use certain features. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must provide accurate and complete information.',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Briefcase,
      title: 'Job Applications',
      description: 'When you apply for jobs through HireHub, you authorize us to share your application materials with employers. You represent that all information you provide is accurate, complete, and truthful.',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'User Conduct',
      description: 'You agree to use HireHub responsibly and not to engage in any activity that could harm the platform, its users, or violate applicable laws. Prohibited activities include spamming, fraud, harassment, and unauthorized access.',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Users,
      title: 'Content Ownership',
      description: 'You retain ownership of the content you post, but you grant HireHub a license to use, store, and display it in connection with our services. We do not claim ownership of your content.',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      icon: Globe,
      title: 'Third-Party Links',
      description: 'Our platform may contain links to third-party websites. We are not responsible for the content, privacy policies, or practices of any third-party sites. Your interactions with third-party sites are at your own risk.',
      color: 'from-blue-400 to-cyan-600'
    }
  ];

  // User obligations
  const userObligations = [
    {
      icon: CheckCircle,
      title: 'Provide Accurate Information',
      description: 'You must provide true, accurate, and complete information when creating your account and when using our services.'
    },
    {
      icon: Lock,
      title: 'Maintain Account Security',
      description: 'You are responsible for keeping your password secure and for any activities that occur under your account.'
    },
    {
      icon: UserCheck,
      title: 'Use Responsibly',
      description: 'You must use HireHub in accordance with all applicable laws and regulations.'
    },
    {
      icon: MessageCircle,
      title: 'Communicate Professionally',
      description: 'You must maintain professional and respectful communication with employers and other users on the platform.'
    }
  ];

  // Prohibited activities
  const prohibitedActivities = [
    {
      icon: AlertTriangle,
      title: 'Fraudulent Activity',
      description: 'Creating fake accounts, submitting false information, or engaging in any form of deception.'
    },
    {
      icon: AlertTriangle,
      title: 'Harassment',
      description: 'Harassing, abusing, or threatening other users or employers on the platform.'
    },
    {
      icon: AlertTriangle,
      title: 'Spam',
      description: 'Sending unsolicited messages, posting irrelevant content, or engaging in spam activities.'
    },
    {
      icon: AlertTriangle,
      title: 'Unauthorized Access',
      description: 'Attempting to access accounts, data, or systems without proper authorization.'
    }
  ];

  // Termination conditions
  const terminationConditions = [
    {
      icon: UserMinus,
      title: 'By You',
      description: 'You can terminate your account at any time through your account settings or by contacting support.'
    },
    {
      icon: Gavel,
      title: 'By HireHub',
      description: 'We may suspend or terminate your account if you violate these terms or engage in harmful activities.'
    },
    {
      icon: FileX,
      title: 'Effect of Termination',
      description: 'Upon termination, your access to the platform will be disabled, and your data may be deleted.'
    }
  ];

  // Governing law
  const governingLaw = [
    {
      icon: Scale,
      title: 'Governing Law',
      description: 'These terms are governed by the laws of the State of California, without regard to its conflict of law provisions.'
    },
    {
      icon: Gavel,
      title: 'Dispute Resolution',
      description: 'Any disputes arising from these terms shall be resolved through binding arbitration in San Francisco, California.'
    },
    {
      icon: Handshake,
      title: 'Severability',
      description: 'If any provision of these terms is found to be unenforceable, the remaining provisions shall remain in full force and effect.'
    }
  ];

  // FAQ
  const faqs = [
    {
      question: 'What happens to my data if I terminate my account?',
      answer: 'When you terminate your account, your personal data will be deleted in accordance with our privacy policy. Some data may be retained for legal compliance purposes. You can request deletion of your data at any time.'
    },
    {
      question: 'Can I use HireHub for commercial purposes?',
      answer: 'Yes, businesses can use HireHub to post jobs and recruit candidates. Commercial use must comply with our terms and applicable laws. Premium features may require a subscription.'
    },
    {
      question: 'What if I encounter issues with an employer?',
      answer: 'If you experience issues with an employer, please report it to our support team. We take all complaints seriously and will investigate and take appropriate action.'
    },
    {
      question: 'Are my job applications confidential?',
      answer: 'Your job applications are shared with employers you apply to. We treat your information with confidentiality and only share it for the purpose of job applications.'
    },
    {
      question: 'How can I report a violation of these terms?',
      answer: 'You can report violations by contacting our support team at support@hirehub.com or through the report feature on the platform.'
    }
  ];

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'legal@hirehub.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: MapPin, label: 'Address', value: '123 Tech Park, Silicon Valley, CA 94105' }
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
              <FileText className="h-4 w-4" />
              Terms of Service
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            >
              Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Service</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto"
            >
              By using HireHub, you agree to these terms. Please read them carefully before using our platform.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-4 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
              <Calendar className="h-4 w-4 text-blue-500" />
              <span>Last Updated: December 1, 2024</span>
            </div>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <Link to="/cookies" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Terms of Service
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Agreement</span> with You
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              These terms govern your use of HireHub and our relationship with you
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {termsSections.map((section, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${section.color} p-2.5 text-white flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <section.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
                      {section.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                      {section.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* User Obligations */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Your Responsibilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              User <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Obligations</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              As a user of HireHub, you have certain responsibilities to maintain a safe and professional environment
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto"
          >
            {userObligations.map((obligation, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4">
                  <obligation.icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  {obligation.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {obligation.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Prohibited Activities */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Prohibited Actions
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Prohibited</span> Activities
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              The following activities are strictly prohibited on HireHub
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto"
          >
            {prohibitedActivities.map((activity, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 border-l-4 border-red-500 hover:shadow-lg transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/20 p-2 text-red-600 dark:text-red-400 flex-shrink-0">
                    <activity.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                      {activity.title}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Termination */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Account Termination
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Termination</span> &amp; Suspension
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {terminationConditions.map((condition, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4">
                  <condition.icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  {condition.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {condition.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Governing Law */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Legal
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Governing</span> Law
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {governingLaw.map((law, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4">
                  <law.icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  {law.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {law.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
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
              Terms <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">FAQ</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Common questions about our terms of service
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
                className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all"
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

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-2xl text-white mb-6">
              <Headphones className="h-8 w-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Have Questions About Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Terms</span>?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Our legal team is here to help. Contact us for any questions about our terms of service.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-center">
                  <div className="w-10 h-10 mx-auto rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 p-2 text-white mb-2">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{info.label}</p>
                  <p className="text-xs font-medium text-gray-900 dark:text-white mt-1">{info.value}</p>
                </div>
              ))}
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
            >
              Contact Legal Team <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-1.5 rounded-lg">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                HireHub
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
              © 2024 HireHub. All rights reserved. | Terms of Service v2.0
            </p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Privacy
              </Link>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <Link to="/cookies" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Cookies
              </Link>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <Link to="/contact" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Terms;