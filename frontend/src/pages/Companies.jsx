// src/pages/Companies.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Filter, ChevronRight, 
  Star, Building, Users, Briefcase, 
  ArrowRight, X, Loader2, Sparkles,
  Globe, Mail, Phone, Award, TrendingUp,
  CheckCircle, Heart, Share2, Eye,
  Calendar, DollarSign, Clock, ExternalLink
} from 'lucide-react';
import axios from 'axios';

// Custom ShoppingBag icon
const ShoppingBag = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [totalCompanies, setTotalCompanies] = useState(0);
  const [error, setError] = useState(null);
  const [savedCompanies, setSavedCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchCompanies();
  }, [searchTerm, location, selectedIndustry]);

  const fetchCompanies = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = 'http://localhost:5000/api/companies?';
      if (searchTerm) url += `search=${encodeURIComponent(searchTerm)}&`;
      if (location) url += `location=${encodeURIComponent(location)}&`;
      if (selectedIndustry !== 'all') url += `industry=${selectedIndustry}&`;
      
      const response = await axios.get(url);
      console.log('Companies from backend:', response.data);
      
      // Only use backend data - NO MOCK DATA
      setCompanies(response.data.companies || []);
      setTotalCompanies(response.data.pagination?.total || response.data.companies?.length || 0);
    } catch (error) {
      console.error('Error fetching companies:', error);
      setError(error.response?.data?.message || error.message || 'Failed to load companies');
      // Set empty array - NO MOCK DATA
      setCompanies([]);
      setTotalCompanies(0);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchCompanies();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setLocation('');
    setSelectedIndustry('all');
  };

  const toggleSaveCompany = (companyId) => {
    if (savedCompanies.includes(companyId)) {
      setSavedCompanies(savedCompanies.filter(id => id !== companyId));
    } else {
      setSavedCompanies([...savedCompanies, companyId]);
    }
  };

  const openModal = (company) => {
    setSelectedCompany(company);
    setShowModal(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCompany(null);
    document.body.style.overflow = 'auto';
  };

  const industries = [
    { value: 'all', label: 'All Industries', icon: Briefcase },
    { value: 'Technology', label: 'Technology', icon: Globe },
    { value: 'Telecom', label: 'Telecommunications', icon: Users },
    { value: 'Banking', label: 'Banking & Finance', icon: Building },
    { value: 'Healthcare', label: 'Healthcare', icon: Award },
    { value: 'Education', label: 'Education', icon: Star },
    { value: 'Retail', label: 'Retail & Commerce', icon: ShoppingBag },
    { value: 'Construction', label: 'Construction', icon: Building },
    { value: 'Transportation', label: 'Transportation', icon: MapPin },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-100 dark:border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-cyan-50/20 dark:from-blue-950/20 dark:via-transparent dark:to-cyan-950/10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-blue-100/80 backdrop-blur-sm dark:bg-blue-900/30 px-4 py-2 rounded-full mb-6"
            >
              <Building className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">Top Employers in Somalia</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4"
            >
              Top
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400">
                Companies
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-gray-600 dark:text-gray-400 text-lg mb-10 max-w-2xl mx-auto"
            >
              Discover top employers hiring in Somalia | Find your dream workplace
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-12 mt-12 pt-8 border-t border-gray-100 dark:border-gray-800"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{totalCompanies}+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">150+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">4.5+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">10K+</div>
                <div className="text-gray-500 dark:text-gray-500 text-sm">Employees</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Search Bar */}
          <div className="mb-10">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onSubmit={handleSearch}
              className="max-w-5xl mx-auto"
            >
              <div className="flex flex-col md:flex-row gap-3 bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-xl border border-gray-200 dark:border-gray-800">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search companies by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="City (Mogadishu, Hargeisa, etc.)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search Companies
                </button>
              </div>
            </motion.form>
          </div>
          
          {/* Results Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {loading ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Loading...
                  </span>
                ) : (
                  `${totalCompanies} Company${totalCompanies !== 1 ? 'ies' : ''} Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'Top employers hiring now'}
              </p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all"
              >
                <Filter className="h-4 w-4" />
                Industry
                <ChevronRight className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-90' : ''}`} />
              </button>
              
              {(searchTerm || location || selectedIndustry !== 'all') && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-all"
                >
                  <X className="h-4 w-4" />
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Industry Filters Panel */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Select Industry
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                  {industries.map((industry) => (
                    <button
                      key={industry.value}
                      onClick={() => setSelectedIndustry(industry.value)}
                      className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg transition-all ${
                        selectedIndustry === industry.value
                          ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-md'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      <industry.icon className="h-4 w-4" />
                      <span className="text-sm">{industry.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-2xl p-6 mb-8 text-center"
            >
              <p className="text-red-600 dark:text-red-400">{error}</p>
              <button
                onClick={fetchCompanies}
                className="mt-3 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Try Again
              </button>
            </motion.div>
          )}

          {/* Companies Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500 dark:text-gray-500">Loading companies...</p>
            </div>
          ) : companies.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company, index) => (
                <motion.div
                  key={company._id || company.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                  onClick={() => openModal(company)}
                >
                  {/* Company Header */}
                  <div className="relative h-24 bg-gradient-to-r from-blue-500 to-cyan-500">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSaveCompany(company._id || company.id);
                      }}
                      className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"
                    >
                      <Heart className={`h-4 w-4 ${savedCompanies.includes(company._id || company.id) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                    </button>
                  </div>
                  
                  {/* Company Logo */}
                  <div className="relative px-6">
                    <div className="absolute -top-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                      <span className="text-white font-bold text-2xl">{company.logo}</span>
                    </div>
                  </div>
                  
                  {/* Company Info */}
                  <div className="p-6 pt-10">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {company.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Building className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-600 dark:text-gray-400 text-sm">{company.industry}</span>
                        </div>
                      </div>
                      {company.isVerified && (
                        <div className="bg-green-100 dark:bg-green-900/30 rounded-full p-1">
                          <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                      <MapPin className="h-4 w-4" />
                      <span>{company.location}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                      <Users className="h-4 w-4" />
                      <span>{company.employees} employees</span>
                      <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                      <span>Founded {company.founded}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{company.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({company.reviews} reviews)</span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 line-clamp-2">
                      {company.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-3">
                      {company.benefits?.slice(0, 3).map((benefit, i) => (
                        <span key={i} className="px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 text-xs rounded-full">
                          {benefit}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Briefcase className="h-4 w-4" />
                        <span className="font-semibold">{company.jobs || 0} open positions</span>
                      </div>
                      <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all inline-flex items-center gap-2">
                        View Details
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No companies found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 mb-5 max-w-md mx-auto">
                {error ? `Error: ${error}` : 'No companies available in the database.'}
              </p>
              <button
                onClick={fetchCompanies}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                Refresh
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Company Details Modal */}
      <AnimatePresence>
        {showModal && selectedCompany && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: 'spring', duration: 0.3 }}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-blue-600 font-bold text-3xl">{selectedCompany.logo}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold">{selectedCompany.name}</h2>
                      {selectedCompany.isVerified && (
                        <CheckCircle className="h-5 w-5 text-green-400" />
                      )}
                    </div>
                    <p className="text-white/80">{selectedCompany.industry}</p>
                  </div>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-6">
                {/* Rating & Location */}
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold text-gray-900 dark:text-white">{selectedCompany.rating}</span>
                    <span className="text-gray-500">({selectedCompany.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedCompany.location}</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Users className="h-4 w-4" />
                    <span>{selectedCompany.employees} employees</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-500">
                    <Calendar className="h-4 w-4" />
                    <span>Founded {selectedCompany.founded}</span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About</h3>
                  <p className="text-gray-600 dark:text-gray-400">{selectedCompany.description}</p>
                </div>

                {/* Benefits */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Benefits & Perks</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompany.benefits?.map((benefit, i) => (
                      <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm rounded-full">
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Contact Information</h3>
                  <div className="space-y-2">
                    {selectedCompany.website && (
                      <a href={`https://${selectedCompany.website}`} target="_blank" rel="noopener noreferrer" 
                         className="flex items-center gap-2 text-blue-600 hover:text-blue-700">
                        <Globe className="h-4 w-4" />
                        <span>{selectedCompany.website}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                    {selectedCompany.email && (
                      <a href={`mailto:${selectedCompany.email}`} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Mail className="h-4 w-4" />
                        <span>{selectedCompany.email}</span>
                      </a>
                    )}
                    {selectedCompany.phone && (
                      <a href={`tel:${selectedCompany.phone}`} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Phone className="h-4 w-4" />
                        <span>{selectedCompany.phone}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Open Positions */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Open Positions ({selectedCompany.jobs || 0})
                  </h3>
                  <Link
                    to={`/jobs?company=${selectedCompany.name}`}
                    className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700"
                    onClick={closeModal}
                  >
                    View all positions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800 p-4 rounded-b-2xl flex gap-3">
                <button
                  onClick={() => toggleSaveCompany(selectedCompany._id || selectedCompany.id)}
                  className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all"
                >
                  <Heart className={`h-4 w-4 inline mr-2 ${savedCompanies.includes(selectedCompany._id || selectedCompany.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  {savedCompanies.includes(selectedCompany._id || selectedCompany.id) ? 'Saved' : 'Save Company'}
                </button>
                <button
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Companies;