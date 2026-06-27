// src/pages/Privacy.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Shield,
  Lock,
  Key,
  Eye,
  EyeOff,
  User,
  Users,
  Mail,
  Phone,
  MapPin,
  Globe,
  Database,
  Server,
  Cloud,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Info,
  AlertCircle,
  ThumbsUp,
  Heart,
  Star,
  Calendar,
  Clock,
  Building,
  Briefcase,
  Award,
  TrendingUp,
  BadgeCheck,
  Verified,
  Sparkles,
  Crown,
  Medal,
  HelpCircle,
  FileText,
  Printer,
  Download,
  Share2,
  Link as LinkIcon,
  Settings,
  Sliders,
  Filter,
  Search,
  UserCheck,
  UserPlus,
  UserMinus,
  Fingerprint,
  Scan,
  QrCode,
  Barcode,
  Smartphone,
  Laptop,
  Tablet,
  Monitor,
  Cpu,
  Wifi,
  Bluetooth,
  Signal,
  Satellite,
  Lock as LockIcon,
  Key as KeyIcon,
  Shield as ShieldIcon,
  Eye as EyeIcon,
  EyeOff as EyeOffIcon
} from 'lucide-react';

const Privacy = () => {
  // Privacy sections
  const privacySections = [
    {
      icon: Shield,
      title: 'Information We Collect',
      description: 'We collect information that you provide directly, such as when you create an account, update your profile, apply for jobs, or contact our support team. This includes your name, email address, phone number, resume, and employment history.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Database,
      title: 'How We Use Your Information',
      description: 'We use your information to provide and improve our services, match you with job opportunities, send you relevant job alerts, personalize your experience, and communicate with you about your account and updates.',
      color: 'from-blue-600 to-cyan-600'
    },
    {
      icon: Shield,
      title: 'How We Protect Your Data',
      description: 'We implement industry-standard security measures including encryption, secure servers, regular security audits, and access controls. Your data is protected with bank-level security and we continuously monitor for potential threats.',
      color: 'from-blue-400 to-cyan-500'
    },
    {
      icon: Users,
      title: 'Sharing Your Information',
      description: 'We share your information with potential employers when you apply for jobs, with service providers who help us operate our platform, and as required by law. We never sell your personal information to third parties.',
      color: 'from-blue-500 to-cyan-400'
    },
    {
      icon: Clock,
      title: 'Data Retention',
      description: 'We retain your personal information for as long as your account is active or as needed to provide you services. You can request deletion of your data at any time through your account settings or by contacting our support team.',
      color: 'from-blue-600 to-cyan-500'
    },
    {
      icon: Globe,
      title: 'International Data Transfers',
      description: 'Your information may be transferred to and processed in countries other than your own. We ensure that appropriate safeguards are in place to protect your data in accordance with applicable privacy laws.',
      color: 'from-blue-400 to-cyan-600'
    }
  ];

  // Your rights
  const yourRights = [
    {
      icon: Eye,
      title: 'Right to Access',
      description: 'You have the right to access and receive a copy of your personal data that we hold.'
    },
    {
      icon: CheckCircle,
      title: 'Right to Rectification',
      description: 'You have the right to correct any inaccurate or incomplete personal data we hold about you.'
    },
    {
      icon: UserMinus,
      title: 'Right to Deletion',
      description: 'You have the right to request the deletion of your personal data when it is no longer necessary.'
    },
    {
      icon: Settings,
      title: 'Right to Object',
      description: 'You have the right to object to the processing of your personal data for certain purposes.'
    },
    {
      icon: Download,
      title: 'Right to Data Portability',
      description: 'You have the right to receive your personal data in a structured, commonly used format.'
    },
    {
      icon: Lock,
      title: 'Right to Restrict Processing',
      description: 'You have the right to restrict the processing of your personal data under certain circumstances.'
    }
  ];

  // FAQ
  const faqs = [
    {
      question: 'What personal information does HireHub collect?',
      answer: 'We collect information you provide directly, including your name, email address, phone number, resume, employment history, education, skills, and job preferences. We also collect technical information about your device and how you interact with our platform.'
    },
    {
      question: 'How does HireHub protect my data?',
      answer: 'We use encryption, secure servers, regular security audits, and access controls to protect your data. We also comply with industry standards and regulations to ensure your information is safe and secure.'
    },
    {
      question: 'Does HireHub share my information with third parties?',
      answer: 'We share your information with employers when you apply for jobs, with service providers who help us operate, and as required by law. We never sell your personal information to third parties.'
    },
    {
      question: 'How can I delete my account and data?',
      answer: 'You can delete your account at any time through your account settings. You can also contact our support team to request deletion of your data. We will process your request within 30 days.'
    },
    {
      question: 'How long does HireHub keep my data?',
      answer: 'We retain your data for as long as your account is active or as needed to provide services. You can request deletion at any time. Some data may be retained for legal compliance purposes.'
    },
    {
      question: 'Is my data shared with employers without my consent?',
      answer: 'No. Your data is only shared with employers when you actively apply for a job or when you give explicit consent. You have full control over who sees your information.'
    }
  ];

  // Contact information
  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'privacy@hirehub.com' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567' },
    { icon: MapPin, label: 'Address', value: '123 Tech Park, Silicon Valley, CA 94105' },
    { icon: Clock, label: 'Hours', value: 'Monday - Friday, 9AM - 6PM PST' }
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
              <Shield className="h-4 w-4" />
              Privacy Policy
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
            >
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">Privacy</span> Matters
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto"
            >
              We are committed to protecting your privacy and being transparent about how we handle your data.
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
              <Link to="/terms" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Terms of Service
              </Link>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <Link to="/cookies" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Sections */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Privacy Policy
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              How We Handle <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Your Data</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              We take your privacy seriously. Learn how we collect, use, and protect your personal information.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {privacySections.map((section, index) => (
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

      {/* Your Rights Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
              Your Rights
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
              Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Privacy</span> Rights
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Under data protection laws, you have the following rights regarding your personal data
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerChildren}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {yourRights.map((right, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="p-6 rounded-2xl bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-600 p-2.5 text-white mb-4">
                  <right.icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                  {right.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                  {right.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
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
                Contact Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mt-2">
                Have Questions About <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Privacy</span>?
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
                If you have any questions about our privacy practices or would like to exercise your privacy rights, please contact us
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-center hover:shadow-lg transition-all"
                >
                  <div className="w-10 h-10 mx-auto rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 p-2 text-white mb-2">
                    <info.icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{info.label}</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white mt-1">{info.value}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mt-8"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
              >
                Contact Our Privacy Team <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>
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
              Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">FAQ</span>
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              Common questions about privacy on HireHub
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

      {/* Data Security Badge */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-200 dark:border-gray-700 text-center">
              <div className="inline-flex items-center gap-3 bg-gradient-to-br from-blue-500 to-cyan-600 p-4 rounded-2xl text-white mb-6">
                <Shield className="h-10 w-10" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Your Data is <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600">Secure</span> with Us
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
                We implement enterprise-grade security measures to protect your personal information. 
                Your privacy and trust are our top priorities.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Lock className="h-5 w-5 text-blue-500" />
                  <span>256-bit Encryption</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <BadgeCheck className="h-5 w-5 text-blue-500" />
                  <span>GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <Server className="h-5 w-5 text-blue-500" />
                  <span>Secure Servers</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                  <UserCheck className="h-5 w-5 text-blue-500" />
                  <span>Access Control</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-1.5 rounded-lg">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                HireHub
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
              © 2024 HireHub. All rights reserved. | Privacy Policy v2.0
            </p>
            <div className="flex items-center gap-4">
              <Link to="/terms" className="text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                Terms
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

export default Privacy;