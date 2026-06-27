// src/components/SideNav.jsx - SAXAN - WAX LAGA BADALIN
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Briefcase,
  Users,
  FileText,
  MessageCircle,
  Heart,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
  User,
  Building,
  Award,
  Star,
  TrendingUp,
  Clock,
  MapPin,
  DollarSign,
  CheckCircle,
  AlertCircle,
  PlusCircle,
  Search,
  Filter,
  ArrowRight,
  Eye,
  Edit,
  Trash2,
  Mail,
  Phone,
  Calendar,
  Download,
  Upload,
  FileCheck,
  ClipboardList,
  BarChart3,
  PieChart,
  Activity,
  Settings as SettingsIcon,
  HelpCircle as HelpCircleIcon,
  LogOut as LogOutIcon,
  Loader2,
  Sparkles,
  Zap,
  Home,
  BookOpen,
  Globe,
  Shield,
  CreditCard,
  Bell,
  Server,
  Database,
  Cpu,
  Code,
  Terminal,
  Layers,
  Grid,
  List,
  Columns,
  Gift,
  Crown,
  Medal,
  Trophy,
  Diamond,
  Gem,
  UserPlus,
  Compass,
  Flag,
  Rocket,
  Target,
  UserCog,
  Headphones,
  PieChart as PieChartIcon
} from 'lucide-react';

// ============================================
// CUSTOM SOCIAL ICONS (Not in lucide-react)
// ============================================
const TwitterIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const FacebookIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
  </svg>
);

const InstagramIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YoutubeIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const GithubIcon = ({ className = "h-5 w-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.15 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.62.24 2.85.12 3.15.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

// ============================================
// ADMIN NAVIGATION ITEMS
// ============================================
const adminNavItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, path: '/admin' },
  { id: 'users', label: 'Users', icon: Users, path: '/admin/users' },
  { id: 'jobs', label: 'Jobs', icon: Briefcase, path: '/admin/jobs' },
  { id: 'companies', label: 'Companies', icon: Building, path: '/admin/companies' },
  { id: 'applications', label: 'Applications', icon: ClipboardList, path: '/admin/applications' },
  { id: 'activity-logs', label: 'Activity Logs', icon: Activity, path: '/admin/activity-logs' },
  { id: 'blog', label: 'Blog Posts', icon: BookOpen, path: '/admin/blog' },
  { id: 'faqs', label: 'FAQs', icon: HelpCircle, path: '/admin/faqs' },
  { id: 'career-applications', label: 'Career Apps', icon: UserPlus, path: '/admin/career-applications' },
  { id: 'internships', label: 'Internships', icon: Award, path: '/admin/internships' },
  { id: 'internship-apps', label: 'Internship Apps', icon: FileText, path: '/admin/internship-apps' },
  { id: 'contact-messages', label: 'Contact Messages', icon: Mail, path: '/admin/contact' },
  { id: 'support-tickets', label: 'Support Tickets', icon: Headphones, path: '/admin/support' },
  { id: 'notifications', label: 'Notifications', icon: Bell, path: '/admin/notifications' },
  { id: 'reviews', label: 'Reviews', icon: Star, path: '/admin/reviews' },
  { id: 'reports', label: 'Reports', icon: PieChartIcon, path: '/admin/reports' },
  { id: 'profile', label: 'Profile', icon: UserCog, path: '/admin/profile' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/admin/settings' },
];

const SideNav = ({ isOpen = false, onClose, activeTab, onTabChange }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    if (onClose) onClose();
  };

  const handleTabChange = (tabId, path) => {
    if (onTabChange) {
      onTabChange(tabId);
    }
    navigate(path);
    if (onClose) onClose();
  };

  const isActive = (item) => {
    if (activeTab) {
      return activeTab === item.id;
    }
    return location.pathname === item.path || location.pathname.startsWith(item.path + '/');
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && isMobile && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
      )}

      <AnimatePresence>
        {(isOpen || !isMobile) && (
          <motion.aside
            initial={isMobile ? { x: -300 } : false}
            animate={isMobile ? { x: 0 } : false}
            exit={isMobile ? { x: -300 } : false}
            transition={{ duration: 0.3 }}
            className={`fixed lg:sticky top-0 left-0 z-40 w-64 lg:w-56 h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 overflow-y-auto flex-shrink-0 ${
              !isOpen && isMobile ? '-translate-x-full' : 'translate-x-0'
            } lg:translate-x-0`}
          >
            <div className="p-4">
              {/* Close button for mobile */}
              {isMobile && (
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
                >
                  <X className="h-5 w-5 text-gray-500" />
                </button>
              )}

              {/* Logo */}
              <div className="flex items-center gap-2 mb-6">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  HireHub
                </span>
                <span className="ml-auto text-[10px] font-medium text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded-full">
                  Admin
                </span>
              </div>

              {/* User Info */}
              <div className="mb-6 p-3 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 rounded-xl border border-blue-100 dark:border-blue-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-cyan-600 flex items-center justify-center text-white font-bold text-sm shadow-md flex-shrink-0">
                    {user?.name?.charAt(0)?.toUpperCase() || 'A'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 dark:text-white truncate text-sm">
                      {user?.name || 'Admin'}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {user?.email || 'admin@hirehub.com'}
                    </p>
                    <span className="inline-block mt-1 px-2 py-0.5 text-xs rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 capitalize">
                      {user?.role || 'Admin'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <nav className="space-y-1">
                {adminNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item);

                  return (
                    <button
                      key={item.id}
                      onClick={() => handleTabChange(item.id, item.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        active
                          ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md shadow-blue-500/25'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${active ? 'text-white' : ''}`} />
                      <span className="flex-1 text-left">{item.label}</span>
                      {active && <div className="w-1.5 h-6 bg-white rounded-full"></div>}
                    </button>
                  );
                })}
              </nav>

              {/* Logout */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
                >
                  <LogOut className="h-5 w-5" />
                  <span>Logout</span>
                </button>
              </div>

              <div className="mt-4 text-center">
                <p className="text-xs text-gray-400 dark:text-gray-500">HireHub v2.0</p>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};

export default SideNav;