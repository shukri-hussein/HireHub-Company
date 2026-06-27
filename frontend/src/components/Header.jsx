// src/components/Header.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase,
  Search,
  Moon,
  Sun,
  User,
  LogOut,
  Settings,
  Menu,
  X,
  Home,
  FileText,
  Users,
  BarChart3,
  ChevronDown,
  UserCircle,
  Award,
  MessageCircle,
  Heart,
  Shield,
  PlusCircle,
  ClipboardList,
  LayoutDashboard,
  Globe,
  BookOpen,
  HelpCircle,
  ShoppingBag,
  Calendar,
  Video,
  Download,
  Star,
  Zap,
  Info,
  Coffee,
  ChevronRight,
  Building,
  Eye,
  TrendingUp,
  Clock,
  Cookie
} from 'lucide-react';

// Custom icons
const BriefcaseIcon = Briefcase;

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // Track which dropdown is open
  
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const dropdownRefs = useRef({}); // Refs for each dropdown

  // Theme initialization
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    setIsDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close user menu
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
      // Close search
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
      // Close mobile menu
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target) && isMenuOpen) {
        setIsMenuOpen(false);
      }
      // Close dropdowns when clicking outside
      if (openDropdown !== null) {
        const dropdownElement = dropdownRefs.current[openDropdown];
        if (dropdownElement && !dropdownElement.contains(event.target)) {
          setOpenDropdown(null);
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen, openDropdown]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsUserMenuOpen(false);
  };

  // Toggle dropdown - only one open at a time
  const toggleDropdown = (dropdownName) => {
    if (openDropdown === dropdownName) {
      setOpenDropdown(null); // Close if already open
    } else {
      setOpenDropdown(dropdownName); // Open the clicked one, close others
    }
  };

  // Close all dropdowns
  const closeAllDropdowns = () => {
    setOpenDropdown(null);
  };

  // Dropdown menus
  const findJobsDropdown = [
    { path: '/jobs', label: 'All Jobs', icon: BriefcaseIcon },
    { path: '/jobs/remote', label: 'Remote Jobs', icon: Globe },
    { path: '/jobs/featured', label: 'Featured Jobs', icon: Star },
    { path: '/jobs/part-time', label: 'Part Time', icon: Clock },
    { path: '/jobs/internships', label: 'Internships', icon: Award },
  ];

  const companiesDropdown = [
    { path: '/companies', label: 'All Companies', icon: Building },
    { path: '/companies/top', label: 'Top Companies', icon: Award },
    { path: '/companies/reviews', label: 'Reviews', icon: MessageCircle },
  ];

  const resourcesDropdown = [
    { path: '/blog', label: 'Blog', icon: BookOpen },
    { path: '/career-advice', label: 'Career Advice', icon: UserCircle },
    { path: '/interview-tips', label: 'Interview Tips', icon: Video },
  ];

  const aboutDropdown = [
    { path: '/about', label: 'About Us', icon: Info },
    { path: '/contact', label: 'Contact', icon: MessageCircle },
    { path: '/careers', label: 'Careers', icon: Briefcase },
  ];

  const supportDropdown = [
    { path: '/help', label: 'Help Center', icon: HelpCircle },
    { path: '/faq', label: 'FAQ', icon: MessageCircle },
    { path: '/privacy', label: 'Privacy Policy', icon: Shield },
    { path: '/terms', label: 'Terms of Service', icon: FileText },
    { path: '/cookies', label: 'Cookie Policy', icon: Cookie }
  ];

  const renderDropdown = (items, dropdownName) => {
    const isOpen = openDropdown === dropdownName;
    
    return (
      <div 
        ref={el => dropdownRefs.current[dropdownName] = el}
        className={`absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl z-50 border border-gray-100 dark:border-gray-700 transition-all duration-200 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="py-2">
          {items.map((item, idx) => (
            <Link
              key={idx}
              to={item.path}
              onClick={() => {
                closeAllDropdowns();
                // Close mobile menu if open
                if (isMenuOpen) setIsMenuOpen(false);
              }}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
            >
              <item.icon className="h-4 w-4 text-blue-500" />
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  const navLinks = [
    { 
      label: 'Home', 
      path: '/', 
      hasDropdown: false,
      dropdownName: null
    },
    { 
      label: 'Find Jobs', 
      dropdown: findJobsDropdown, 
      hasDropdown: true, 
      path: '/jobs',
      dropdownName: 'findJobs'
    },
    { 
      label: 'Companies', 
      dropdown: companiesDropdown, 
      hasDropdown: true, 
      path: '/companies',
      dropdownName: 'companies'
    },
    { 
      label: 'Resources', 
      dropdown: resourcesDropdown, 
      hasDropdown: true, 
      path: '/blog',
      dropdownName: 'resources'
    },
    { 
      label: 'About', 
      dropdown: aboutDropdown, 
      hasDropdown: true, 
      path: '/about',
      dropdownName: 'about'
    },
    { 
      label: 'Support', 
      dropdown: supportDropdown, 
      hasDropdown: true, 
      path: '/help',
      dropdownName: 'support'
    },

  ];

  const getDashboardLinks = () => {
    if (!user) return [];
    return [
      { path: '/universal/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { path: '/profile', label: 'Profile', icon: UserCircle },
      { path: '/settings', label: 'Settings', icon: Settings },
    ];
  };

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg' 
          : 'bg-white dark:bg-gray-900 shadow-sm'
      }`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo - Blue/Cyan Theme (matches backend) */}
            <Link to="/" className="flex items-center space-x-2 group shrink-0">
              <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-1.5 rounded-lg shadow-md group-hover:shadow-lg transition-all">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                HireHub
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <div key={link.label} className="relative group">
                  {link.hasDropdown ? (
                    // Dropdown toggle
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleDropdown(link.dropdownName);
                      }}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1 ${
                        location.pathname.startsWith(link.path)
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                          : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10'
                      }`}
                    >
                      {link.label}
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        openDropdown === link.dropdownName ? 'rotate-180' : ''
                      }`} />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        location.pathname === link.path
                          ? 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
                          : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                  {link.hasDropdown && renderDropdown(link.dropdown, link.dropdownName)}
                </div>
              ))}
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-sm mx-6" ref={searchRef}>
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search jobs..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-1.5 text-sm rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white"
                  />
                  <Search className="absolute left-3 top-2 h-4 w-4 text-gray-400" />
                </div>
              </form>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              {/* Mobile search button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="md:hidden p-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50"
              >
                <Search className="h-4 w-4" />
              </button>

              {isAuthenticated ? (
                // User Menu
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={() => {
                      setIsUserMenuOpen(!isUserMenuOpen);
                      closeAllDropdowns(); // Close dropdowns when opening user menu
                    }}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                  >
                    <div className="h-7 w-7 rounded-full bg-gradient-to-r from-blue-500 to-cyan-600 flex items-center justify-center text-white text-sm font-medium shadow-sm">
                      {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <ChevronDown className={`h-3.5 w-3.5 text-gray-500 transition-transform ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {isUserMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 z-50"
                      >
                        <div className="p-3 border-b dark:border-gray-700">
                          <p className="font-medium text-sm text-gray-900 dark:text-white">{user?.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{user?.email}</p>
                          <span className="inline-block mt-1.5 px-2 py-0.5 text-xs rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 capitalize">
                            {user?.role}
                          </span>
                        </div>
                        <div className="py-1">
                          {getDashboardLinks().map(link => (
                            <Link
                              key={link.path}
                              to={link.path}
                              onClick={() => {
                                setIsUserMenuOpen(false);
                                closeAllDropdowns();
                              }}
                              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                            >
                              <link.icon className="h-4 w-4 text-blue-500" />
                              <span>{link.label}</span>
                            </Link>
                          ))}
                        </div>
                        <div className="border-t dark:border-gray-700 py-1">
                          <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                          >
                            <LogOut className="h-4 w-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                // Auth buttons - Blue/Cyan theme
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="px-4 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-lg hover:shadow-md hover:shadow-blue-500/25 transition-all hover:-translate-y-0.5"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => {
                  setIsMenuOpen(!isMenuOpen);
                  closeAllDropdowns(); // Close dropdowns when opening mobile menu
                }}
                className="md:hidden p-2 rounded-lg text-gray-500 hover:text-blue-600 hover:bg-blue-50"
              >
                {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 z-50 shadow-xl md:hidden"
            >
              <div className="p-4">
                <div className="flex items-center justify-between mb-6 pb-4 border-b dark:border-gray-700">
                  <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-1.5 rounded-lg">
                      <Briefcase className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                      HireHub
                    </span>
                  </Link>
                </div>

                <div className="space-y-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                      <span>{link.label}</span>
                      {link.hasDropdown && <ChevronRight className="h-4 w-4 text-gray-400" />}
                    </Link>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t dark:border-gray-700">
                  {!isAuthenticated && (
                    <div className="space-y-2">
                      <Link
                        to="/login"
                        onClick={() => setIsMenuOpen(false)}
                        className="block w-full text-center px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/register"
                        onClick={() => setIsMenuOpen(false)}
                        className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Sign Up
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Mobile Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed inset-x-0 top-0 z-50 bg-white dark:bg-gray-900 shadow-lg p-4"
          >
            <form onSubmit={handleSearch} className="flex gap-2">
              <input
                type="text"
                placeholder="Search jobs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button type="submit" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Search
              </button>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;