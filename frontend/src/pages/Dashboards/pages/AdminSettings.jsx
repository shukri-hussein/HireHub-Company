// src/pages/Admin/AdminSettings.jsx - MODERN DASHBOARD - BLUE/CYAN
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings,
  Globe,
  Mail,
  Phone,
  MapPin,
  Clock,
  DollarSign,
  Users,
  Building,
  Briefcase,
  Shield,
  Lock,
  Key,
  Eye,
  EyeOff,
  Save,
  RefreshCw,
  X,
  Loader2,
  CheckCircle,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Bell,
  Star,
  Sparkles,
  Send,
  Reply,
  Archive,
  Link,
  Copy,
  UserPlus,
  Activity,
  Headphones,
  ThumbsUp,
  Award,
  ChevronRight as ChevronRightIcon,
  ArrowRight,
  Inbox,
  Clock as ClockIcon,
  MailCheck,
  MailOpen,
  ReplyAll,
  Filter as FilterIcon,
  SlidersHorizontal,
  AlertTriangle,
  FileSpreadsheet,
  PlusCircle,
  TrendingUp,
  Building2,
  Layers,
  Crown,
  Medal,
  Trophy,
  Verified,
  MessageCircle,
  FileCheck,
  FileX,
  UserCheck,
  UserX,
  PenTool,
  Newspaper,
  Target,
  Lightbulb,
  Rocket,
  Zap,
  Book,
  Home,
  PieChart,
  BarChart3,
  UsersRound,
  Briefcase as BriefcaseIcon,
  CalendarDays,
  Clock8,
  EyeOff as EyeOffIcon,
  BookMarked,
  Share,
  MessageSquare,
  MoreHorizontal,
  ExternalLink,
  Check,
  Info,
  HelpCircle,
  LifeBuoy,
  Shield as ShieldIcon,
  Lock as LockIcon,
  Key as KeyIcon,
  Fingerprint,
  UserCircle,
  UserRound,
  UserRoundCog,
  UserRoundX,
  UserRoundPlus,
  ClipboardList,
  FileCheck2,
  FileX2,
  ClockAlert,
  CalendarCheck,
  CalendarX,
  CalendarClock,
  CalendarRange,
  Timer,
  TimerOff,
  AlarmClock,
  AlarmClockCheck,
  AlarmClockPlus,
  BellRing,
  BellOff,
  BellDot,
  BellMinus,
  BellPlus,
  Volume2,
  VolumeX,
  Mic,
  MicOff,
  Music,
  Radio,
  Video,
  Film,
  Camera,
  Image,
  Images,
  Palette,
  Brush,
  Pencil,
  Pen,
  PenLine,
  Highlighter,
  Eraser,
  Scissors,
  Clipboard,
  ClipboardCheck,
  ClipboardCopy,
  ClipboardPaste,
  ClipboardX,
  ClipboardEdit,
  ClipboardMinus,
  ClipboardPlus,
  File,
  FilePlus,
  FileMinus,
  FileEdit,
  FileSearch,
  Files,
  RotateCcw,
  RotateCw,
  Undo,
  Redo,
  Maximize,
  Minimize,
  ZoomIn,
  ZoomOut,
  Fullscreen,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Pentagon,
  Octagon,
  Diamond,
  ShieldCheck as ShieldCheckIcon,
  ShieldAlert as ShieldAlertIcon,
  ShieldOff as ShieldOffIcon,
  ShieldQuestion as ShieldQuestionIcon,
  ShieldHalf as ShieldHalfIcon,
  ShieldPlus as ShieldPlusIcon,
  ShieldMinus as ShieldMinusIcon,
  ShieldEllipsis as ShieldEllipsisIcon,
  ShieldBan as ShieldBanIcon,
  ShieldClose as ShieldCloseIcon,
  Menu,
  LayoutDashboard,
  KeyRound,
  UserCog,
  UserMinus,
  UserPlus as UserPlusIcon,
  Users as UsersIcon,
  Building as BuildingIcon,
  Mail as MailIcon,
  Phone as PhoneIcon,
  MapPin as MapPinIcon,
  Briefcase as BriefcaseIcon2,
  UserX as UserXIcon,
  UserCheck as UserCheckIcon
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../../../context/AuthContext';
import SideNav from '../../../components/SideNav';

const AdminSettings = () => {
  const { user, logout, token } = useAuth();
  
  // ============================================
  // SETTINGS STATE
  // ============================================
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [showPassword, setShowPassword] = useState(false);
  
  // ============================================
  // GENERAL SETTINGS
  // ============================================
  const [generalSettings, setGeneralSettings] = useState({
    siteName: 'HireHub',
    siteDescription: 'The leading job platform connecting talent with opportunity',
    siteEmail: 'info@hirehub.com',
    sitePhone: '+252 61 2345678',
    siteAddress: 'Mogadishu, Somalia',
    workingHours: 'Mon - Fri: 9AM - 6PM',
    timezone: 'Africa/Mogadishu',
    currency: 'USD',
    language: 'en'
  });

  // ============================================
  // EMAIL SETTINGS
  // ============================================
  const [emailSettings, setEmailSettings] = useState({
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpSecure: false,
    smtpUser: '',
    smtpPass: '',
    fromEmail: 'noreply@hirehub.com',
    fromName: 'HireHub',
    welcomeEmail: true,
    applicationEmail: true,
    statusEmail: true,
    newsletterEmail: true
  });

  // ============================================
  // SECURITY SETTINGS
  // ============================================
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    passwordMinLength: 8,
    requireSpecialChar: true,
    requireNumber: true,
    requireUppercase: true,
    sessionTimeout: 60,
    maxLoginAttempts: 5,
    lockoutDuration: 30
  });

  // ============================================
  // JOB SETTINGS
  // ============================================
  const [jobSettings, setJobSettings] = useState({
    autoApproveJobs: false,
    maxJobApplications: 100,
    jobListingDuration: 30,
    featuredJobPrice: 49.99,
    urgentJobPrice: 29.99,
    enableJobAlerts: true,
    enableSavedJobs: true
  });

  // ============================================
  // USER SETTINGS
  // ============================================
  const [userSettings, setUserSettings] = useState({
    allowRegistration: true,
    requireEmailVerification: true,
    defaultUserRole: 'jobseeker',
    allowEmployerRegistration: true,
    allowAdminRegistration: false,
    enableUserProfiles: true,
    enableUserReviews: true
  });

  // ============================================
  // APP SETTINGS
  // ============================================
  const [appSettings, setAppSettings] = useState({
    maintenanceMode: false,
    debugMode: false,
    enableAnalytics: true,
    enableBlog: true,
    enableFaq: true,
    enableContact: true,
    enableReviews: true,
    enableSupport: true
  });

  // Create axios instance with token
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
    fetchSettings();
  }, []);

  // ============================================
  // FETCH SETTINGS
  // ============================================
  const fetchSettings = async () => {
    setLoading(true);
    try {
      const api = getApi();
      const response = await api.get('/settings');
      if (response.data.success) {
        const data = response.data.data || {};
        if (data.general) setGeneralSettings(data.general);
        if (data.email) setEmailSettings(data.email);
        if (data.security) setSecuritySettings(data.security);
        if (data.jobs) setJobSettings(data.jobs);
        if (data.users) setUserSettings(data.users);
        if (data.app) setAppSettings(data.app);
      }
    } catch (error) {
      console.error('Error fetching settings:', error);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SAVE SETTINGS
  // ============================================
  const handleSaveSettings = async () => {
    setIsSubmitting(true);
    try {
      const api = getApi();
      const payload = {
        general: generalSettings,
        email: emailSettings,
        security: securitySettings,
        jobs: jobSettings,
        users: userSettings,
        app: appSettings
      };

      const response = await api.put('/settings', payload);
      
      if (response.data.success) {
        toast.success('Settings saved successfully! 🎉');
        await fetchSettings();
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error(error.response?.data?.message || 'Failed to save settings');
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================
  // RESET SETTINGS
  // ============================================
  const handleResetSettings = async () => {
    if (!window.confirm('Are you sure you want to reset all settings to default?')) return;
    
    setIsSubmitting(true);
    try {
      const api = getApi();
      const response = await api.post('/settings/reset');
      if (response.data.success) {
        toast.success('Settings reset successfully! 🔄');
        await fetchSettings();
      }
    } catch (error) {
      console.error('Error resetting settings:', error);
      toast.error('Failed to reset settings');
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings, color: 'from-blue-500 to-cyan-500' },
    { id: 'email', label: 'Email', icon: Mail, color: 'from-purple-500 to-pink-500' },
    { id: 'security', label: 'Security', icon: Shield, color: 'from-emerald-500 to-green-500' },
    { id: 'jobs', label: 'Jobs', icon: Briefcase, color: 'from-yellow-500 to-orange-500' },
    { id: 'users', label: 'Users', icon: Users, color: 'from-rose-500 to-red-500' },
    { id: 'app', label: 'App', icon: Globe, color: 'from-indigo-500 to-blue-500' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      
      <SideNav />

      <div className="flex-1 min-w-0">
        
        {/* TOP BAR - MODERN */}
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg shadow-blue-500/25">
                    <Settings className="h-5 w-5 text-white" />
                  </div>
                  <div className="hidden sm:block">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      System Settings
                    </h1>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Manage all system configurations</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={handleSaveSettings}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                  ) : (
                    <><Save className="h-4 w-4" /> Save Changes</>
                  )}
                </button>

                <button
                  onClick={handleResetSettings}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all hover:-translate-y-0.5 text-sm"
                >
                  <RefreshCw className="h-4 w-4" />
                  Reset
                </button>

                <button 
                  onClick={fetchSettings} 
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

        {/* TABS - MODERN */}
        <div className="px-4 sm:px-6 lg:px-8 py-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? `bg-gradient-to-r ${tab.color} text-white shadow-lg shadow-blue-500/25 scale-105`
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:scale-105'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  {isActive && (
                    <span className="ml-1 text-xs bg-white/20 px-1.5 py-0.5 rounded-full">Active</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* SETTINGS CONTENT */}
        <div className="px-4 sm:px-6 lg:px-8 py-6 pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 overflow-hidden"
            >
              <div className="p-6 md:p-8">
                
                {/* ============================================
                    GENERAL SETTINGS
                    ============================================ */}
                {activeTab === 'general' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl text-white">
                        <Globe className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">General Settings</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Configure basic site information</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Site Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={generalSettings.siteName}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, siteName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          Site Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          value={generalSettings.siteEmail}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, siteEmail: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Site Description</label>
                      <textarea
                        value={generalSettings.siteDescription}
                        onChange={(e) => setGeneralSettings({ ...generalSettings, siteDescription: e.target.value })}
                        rows="3"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white resize-none placeholder:text-gray-400"
                        placeholder="Describe your site..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Site Phone</label>
                        <input
                          type="text"
                          value={generalSettings.sitePhone}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, sitePhone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="+252 61 2345678"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Site Address</label>
                        <input
                          type="text"
                          value={generalSettings.siteAddress}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, siteAddress: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="Mogadishu, Somalia"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Working Hours</label>
                        <input
                          type="text"
                          value={generalSettings.workingHours}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, workingHours: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="Mon - Fri: 9AM - 6PM"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Currency</label>
                        <select
                          value={generalSettings.currency}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, currency: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          <option value="USD">🇺🇸 USD ($)</option>
                          <option value="EUR">🇪🇺 EUR (€)</option>
                          <option value="GBP">🇬🇧 GBP (£)</option>
                          <option value="SOS">🇸🇴 SOS (Sh)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Language</label>
                        <select
                          value={generalSettings.language}
                          onChange={(e) => setGeneralSettings({ ...generalSettings, language: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          <option value="en">🇬🇧 English</option>
                          <option value="so">🇸🇴 Somali</option>
                          <option value="ar">🇸🇦 Arabic</option>
                          <option value="fr">🇫🇷 French</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ============================================
                    EMAIL SETTINGS
                    ============================================ */}
                {activeTab === 'email' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl text-white">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Email Settings</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Configure email server and notifications</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                          SMTP Host <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={emailSettings.smtpHost}
                          onChange={(e) => setEmailSettings({ ...emailSettings, smtpHost: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="smtp.gmail.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">SMTP Port</label>
                        <input
                          type="text"
                          value={emailSettings.smtpPort}
                          onChange={(e) => setEmailSettings({ ...emailSettings, smtpPort: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="587"
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-200 dark:border-blue-800">
                      <input
                        type="checkbox"
                        checked={emailSettings.smtpSecure}
                        onChange={(e) => setEmailSettings({ ...emailSettings, smtpSecure: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <label className="text-sm text-gray-700 dark:text-gray-300">
                        🔒 Use SSL/TLS (Secure connection)
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">SMTP Username</label>
                        <input
                          type="text"
                          value={emailSettings.smtpUser}
                          onChange={(e) => setEmailSettings({ ...emailSettings, smtpUser: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="email@example.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">SMTP Password</label>
                        <div className="relative">
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={emailSettings.smtpPass}
                            onChange={(e) => setEmailSettings({ ...emailSettings, smtpPass: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                            placeholder="••••••••"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">From Email</label>
                        <input
                          type="email"
                          value={emailSettings.fromEmail}
                          onChange={(e) => setEmailSettings({ ...emailSettings, fromEmail: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="noreply@hirehub.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">From Name</label>
                        <input
                          type="text"
                          value={emailSettings.fromName}
                          onChange={(e) => setEmailSettings({ ...emailSettings, fromName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white placeholder:text-gray-400"
                          placeholder="HireHub"
                        />
                      </div>
                    </div>

                    <div className="space-y-3 pt-2">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <Bell className="h-4 w-4 text-blue-500" />
                        Email Notifications
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={emailSettings.welcomeEmail}
                            onChange={(e) => setEmailSettings({ ...emailSettings, welcomeEmail: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>👋 Welcome Email</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={emailSettings.applicationEmail}
                            onChange={(e) => setEmailSettings({ ...emailSettings, applicationEmail: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>📄 Application Emails</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={emailSettings.statusEmail}
                            onChange={(e) => setEmailSettings({ ...emailSettings, statusEmail: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>📊 Status Updates</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={emailSettings.newsletterEmail}
                            onChange={(e) => setEmailSettings({ ...emailSettings, newsletterEmail: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span>📰 Newsletter</span>
                        </label>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ============================================
                    SECURITY SETTINGS
                    ============================================ */}
                {activeTab === 'security' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="p-2 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl text-white">
                        <Shield className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Security Settings</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Configure security and authentication</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-200 dark:border-emerald-800">
                      <input
                        type="checkbox"
                        checked={securitySettings.twoFactorAuth}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, twoFactorAuth: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                      />
                      <label className="text-sm text-gray-700 dark:text-gray-300">
                        🔐 Enable Two-Factor Authentication
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Min Password Length</label>
                        <input
                          type="number"
                          value={securitySettings.passwordMinLength}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, passwordMinLength: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="4"
                          max="20"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Max Login Attempts</label>
                        <input
                          type="number"
                          value={securitySettings.maxLoginAttempts}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, maxLoginAttempts: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="3"
                          max="10"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Lockout Duration (min)</label>
                        <input
                          type="number"
                          value={securitySettings.lockoutDuration}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, lockoutDuration: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="5"
                          max="120"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={securitySettings.requireSpecialChar}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, requireSpecialChar: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>🔣 Special Character</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={securitySettings.requireNumber}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, requireNumber: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>🔢 Number</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={securitySettings.requireUppercase}
                          onChange={(e) => setSecuritySettings({ ...securitySettings, requireUppercase: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>🔠 Uppercase</span>
                      </label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Session Timeout (minutes)</label>
                      <input
                        type="number"
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, sessionTimeout: parseInt(e.target.value) })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        min="15"
                        max="480"
                      />
                    </div>
                  </motion.div>
                )}

                {/* ============================================
                    JOB SETTINGS
                    ============================================ */}
                {activeTab === 'jobs' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="p-2 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl text-white">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Job Settings</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Configure job posting and application settings</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                      <input
                        type="checkbox"
                        checked={jobSettings.autoApproveJobs}
                        onChange={(e) => setJobSettings({ ...jobSettings, autoApproveJobs: e.target.checked })}
                        className="w-4 h-4 rounded border-gray-300 text-yellow-600 focus:ring-yellow-500"
                      />
                      <label className="text-sm text-gray-700 dark:text-gray-300">
                        ✅ Auto-approve job listings
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Max Applications Per Job</label>
                        <input
                          type="number"
                          value={jobSettings.maxJobApplications}
                          onChange={(e) => setJobSettings({ ...jobSettings, maxJobApplications: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="10"
                          max="500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Listing Duration (days)</label>
                        <input
                          type="number"
                          value={jobSettings.jobListingDuration}
                          onChange={(e) => setJobSettings({ ...jobSettings, jobListingDuration: parseInt(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="7"
                          max="90"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Featured Job Price ($)</label>
                        <input
                          type="number"
                          value={jobSettings.featuredJobPrice}
                          onChange={(e) => setJobSettings({ ...jobSettings, featuredJobPrice: parseFloat(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="0"
                          step="0.01"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Urgent Job Price ($)</label>
                        <input
                          type="number"
                          value={jobSettings.urgentJobPrice}
                          onChange={(e) => setJobSettings({ ...jobSettings, urgentJobPrice: parseFloat(e.target.value) })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                          min="0"
                          step="0.01"
                        />
                      </div>
                      <div className="flex items-center gap-4 pt-2">
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={jobSettings.enableJobAlerts}
                            onChange={(e) => setJobSettings({ ...jobSettings, enableJobAlerts: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          🔔 Job Alerts
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={jobSettings.enableSavedJobs}
                            onChange={(e) => setJobSettings({ ...jobSettings, enableSavedJobs: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          💾 Saved Jobs
                        </label>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ============================================
                    USER SETTINGS
                    ============================================ */}
                {activeTab === 'users' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="p-2 bg-gradient-to-br from-rose-500 to-red-500 rounded-xl text-white">
                        <Users className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">User Settings</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Configure user registration and management</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={userSettings.allowRegistration}
                          onChange={(e) => setUserSettings({ ...userSettings, allowRegistration: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>📝 Allow Registration</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={userSettings.requireEmailVerification}
                          onChange={(e) => setUserSettings({ ...userSettings, requireEmailVerification: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>📧 Require Email Verification</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={userSettings.allowEmployerRegistration}
                          onChange={(e) => setUserSettings({ ...userSettings, allowEmployerRegistration: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>🏢 Employer Registration</span>
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={userSettings.allowAdminRegistration}
                          onChange={(e) => setUserSettings({ ...userSettings, allowAdminRegistration: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>🛡️ Admin Registration</span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Default User Role</label>
                        <select
                          value={userSettings.defaultUserRole}
                          onChange={(e) => setUserSettings({ ...userSettings, defaultUserRole: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all dark:text-white"
                        >
                          <option value="jobseeker">👤 Job Seeker</option>
                          <option value="employer">🏢 Employer</option>
                          <option value="user">👤 User</option>
                        </select>
                      </div>
                      <div className="flex items-center gap-4 pt-2">
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={userSettings.enableUserProfiles}
                            onChange={(e) => setUserSettings({ ...userSettings, enableUserProfiles: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          📋 User Profiles
                        </label>
                        <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                          <input
                            type="checkbox"
                            checked={userSettings.enableUserReviews}
                            onChange={(e) => setUserSettings({ ...userSettings, enableUserReviews: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          ⭐ User Reviews
                        </label>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ============================================
                    APP SETTINGS
                    ============================================ */}
                {activeTab === 'app' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                      <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-500 rounded-xl text-white">
                        <Globe className="h-5 w-5" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white">App Settings</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Configure application features and modules</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <Settings className="h-4 w-4 text-blue-500" />
                          System Status
                        </h3>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={appSettings.maintenanceMode}
                            onChange={(e) => setAppSettings({ ...appSettings, maintenanceMode: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          🔧 Maintenance Mode
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={appSettings.debugMode}
                            onChange={(e) => setAppSettings({ ...appSettings, debugMode: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          🐛 Debug Mode
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={appSettings.enableAnalytics}
                            onChange={(e) => setAppSettings({ ...appSettings, enableAnalytics: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          📊 Analytics
                        </label>
                      </div>

                      <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          Features
                        </h3>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={appSettings.enableBlog}
                            onChange={(e) => setAppSettings({ ...appSettings, enableBlog: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          📝 Blog
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={appSettings.enableFaq}
                            onChange={(e) => setAppSettings({ ...appSettings, enableFaq: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          ❓ FAQ
                        </label>
                        <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                          <input
                            type="checkbox"
                            checked={appSettings.enableContact}
                            onChange={(e) => setAppSettings({ ...appSettings, enableContact: e.target.checked })}
                            className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          📧 Contact
                        </label>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={appSettings.enableReviews}
                          onChange={(e) => setAppSettings({ ...appSettings, enableReviews: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        ⭐ Reviews
                      </label>
                      <label className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        <input
                          type="checkbox"
                          checked={appSettings.enableSupport}
                          onChange={(e) => setAppSettings({ ...appSettings, enableSupport: e.target.checked })}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        🎧 Support
                      </label>
                    </div>

                    {appSettings.maintenanceMode && (
                      <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-800 rounded-xl">
                        <div className="flex items-start gap-3">
                          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-yellow-700 dark:text-yellow-400">
                            ⚠️ <strong>Maintenance mode is enabled.</strong> Only admins can access the site. Regular users will see a maintenance page.
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* Save Footer */}
                <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    Changes are saved automatically when you click Save
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={handleResetSettings}
                      disabled={isSubmitting}
                      className="px-6 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-all hover:-translate-y-0.5 disabled:opacity-50"
                    >
                      <RefreshCw className="h-4 w-4 inline mr-2" />
                      Reset Defaults
                    </button>
                    <button
                      onClick={handleSaveSettings}
                      disabled={isSubmitting}
                      className="px-6 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5 disabled:opacity-50 flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</>
                      ) : (
                        <><Save className="h-4 w-4" /> Save All Changes</>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;