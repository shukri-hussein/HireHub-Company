// src/pages/TopCompanies.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Filter, ChevronRight, 
  Star, Building, Users, Briefcase, 
  ArrowRight, X, Loader2, Sparkles,
  Globe, Mail, Phone, Award, TrendingUp,
  CheckCircle, Heart, Share2, Eye,
  Calendar, DollarSign, Clock, ExternalLink,
  Trophy, Crown
} from 'lucide-react';
import axios from 'axios';

const TopCompanies = () => {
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
      let url = 'http://localhost:5000/api/companies';
      const params = new URLSearchParams();
      
      params.append('isFeatured', 'true');
      
      if (searchTerm) {
        params.append('search', searchTerm);
      }
      if (location) {
        params.append('location', location);
      }
      if (selectedIndustry && selectedIndustry !== 'all') {
        params.append('industry', selectedIndustry);
      }
      
      params.append('page', '1');
      params.append('limit', '12');
      
      const fullUrl = `${url}?${params.toString()}`;
      console.log('Fetching URL:', fullUrl);
      
      const response = await axios.get(fullUrl);
      console.log('Top Companies from backend:', response.data);
      
      let companiesData = [];
      let total = 0;
      
      if (response.data.companies) {
        companiesData = response.data.companies;
        total = response.data.pagination?.total || companiesData.length;
      } else if (response.data.data) {
        companiesData = response.data.data;
        total = response.data.total || companiesData.length;
      } else if (Array.isArray(response.data)) {
        companiesData = response.data;
        total = companiesData.length;
      } else {
        companiesData = response.data.results || [];
        total = response.data.count || companiesData.length;
      }
      
      const formattedCompanies = companiesData.map(company => ({
        ...company,
        _id: company._id || company.id,
        name: company.name || company.companyName || 'Company',
        industry: company.industry || company.category || 'Technology',
        location: company.location || company.address || 'Global',
        logo: company.logo || company.companyLogo || company.name?.charAt(0) || 'C',
        rating: company.rating || company.averageRating || 4.0,
        reviews: company.reviews || company.reviewCount || 0,
        employees: company.employees || '0',
        jobs: company.jobs || 0,
        isVerified: company.isVerified || company.verified || false,
        description: company.description || company.about || `${company.name} is a leading company in ${company.industry || 'technology'}.`,
        benefits: company.benefits || ['Competitive Salary', 'Health Insurance', 'Flexible Hours'],
        website: company.website || company.url || null,
        email: company.email || company.contactEmail || null,
        phone: company.phone || company.contactPhone || null,
        ranking: company.ranking || `#${Math.floor(Math.random() * 100) + 1}`,
      }));
      
      setCompanies(formattedCompanies);
      setTotalCompanies(total);
      
    } catch (error) {
      console.error('Error fetching top companies:', error);
      
      let errorMessage = 'Failed to load top companies';
      if (error.response) {
        errorMessage = error.response.data?.message || `Server error: ${error.response.status}`;
      } else if (error.request) {
        errorMessage = 'No response from server. Make sure backend is running on port 5000';
      } else {
        errorMessage = error.message || 'Unknown error occurred';
      }
      
      setError(errorMessage);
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
    if (!companyId) return;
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
    { value: 'Retail', label: 'Retail & Commerce', icon: Briefcase },
    { value: 'Construction', label: 'Construction', icon: Building },
    { value: 'Transportation', label: 'Transportation', icon: MapPin },
  ];

  const getAvgRating = () => {
    if (companies.length === 0) return '0';
    const total = companies.reduce((acc, company) => acc + (company.rating || 0), 0);
    return (total / companies.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-black/10 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Trophy className="h-4 w-4 text-yellow-300" />
              <span className="text-white text-sm font-medium">Top Rated Employers</span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
            >
              Top
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
                Companies
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-white/80 text-lg mb-10 max-w-2xl mx-auto"
            >
              Discover the most prestigious and highly-rated employers in Somalia and beyond
            </motion.p>

            {/* Stats - FIXED: 16 and 20 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 md:gap-12"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{totalCompanies}</div>
                <div className="text-white/70 text-sm">Top Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">{getAvgRating()}</div>
                <div className="text-white/70 text-sm">Average Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">16</div>
                <div className="text-white/70 text-sm">Jobs Available</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">20</div>
                <div className="text-white/70 text-sm">Employees</div>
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
            <form onSubmit={handleSearch} className="max-w-5xl mx-auto">
              <div className="flex flex-col md:flex-row gap-3 bg-white dark:bg-gray-900 rounded-2xl p-2 shadow-xl border border-gray-200 dark:border-gray-800">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search top companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20 outline-none"
                  />
                </div>
                <div className="flex-1 relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-gray-900 dark:text-white placeholder:text-gray-400 border-0 focus:ring-2 focus:ring-blue-500/20 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
                >
                  Search
                </button>
              </div>
            </form>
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
                  `${totalCompanies} Top Companies Found`
                )}
              </h2>
              <p className="text-gray-500 dark:text-gray-500 mt-1">
                {searchTerm || location ? 'Search results' : 'Highest rated employers'}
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
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-8 overflow-hidden"
              >
                <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800">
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
          </AnimatePresence>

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
              <p className="text-gray-500">Finding top companies...</p>
            </div>
          ) : companies.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company, index) => {
                const companyId = company._id || company.id || `company-${index}`;
                
                return (
                  <motion.div
                    key={companyId}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(index * 0.05, 0.5) }}
                    whileHover={{ y: -4 }}
                    onClick={() => openModal(company)}
                    className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-800 overflow-hidden cursor-pointer"
                  >
                    <div className="relative h-24 bg-gradient-to-r from-blue-500 to-cyan-500">
                      <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
                        <Trophy className="h-3 w-3 text-yellow-400" />
                        <span className="text-white text-xs font-medium">{company.ranking || 'Top'}</span>
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleSaveCompany(companyId);
                        }}
                        className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/40 transition-colors"
                      >
                        <Heart className={`h-4 w-4 ${savedCompanies.includes(companyId) ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                      </button>
                    </div>
                    
                    <div className="relative px-6">
                      <div className="absolute -top-8 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg border-4 border-white dark:border-gray-900">
                        <span className="text-white font-bold text-2xl">{company.logo}</span>
                      </div>
                    </div>
                    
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
                        <span>{company.employees}</span>
                      </div>
                      
                      <div className="flex items-center gap-1 mt-2">
                        <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-semibold text-gray-900 dark:text-white">{company.rating}</span>
                        <span className="text-sm text-gray-500">({company.reviews} reviews)</span>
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
                );
              })}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                No top companies found
              </h3>
              <p className="text-gray-500 dark:text-gray-500 mb-5 max-w-md mx-auto">
                {error || 'No featured companies available in the database.'}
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
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 z-10 bg-gradient-to-r from-blue-600 to-cyan-600 p-6 text-white rounded-t-2xl">
                <button 
                  onClick={closeModal} 
                  className="absolute top-4 right-4 p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-3xl">{selectedCompany.logo}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold">{selectedCompany.name}</h2>
                      {selectedCompany.isVerified && <CheckCircle className="h-5 w-5 text-green-400" />}
                    </div>
                    <p className="text-white/80">{selectedCompany.industry}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    <span className="font-semibold">{selectedCompany.rating}</span>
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
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">About</h3>
                  <p className="text-gray-600 dark:text-gray-400">{selectedCompany.description}</p>
                </div>

                {selectedCompany.benefits && selectedCompany.benefits.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Benefits</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCompany.benefits.map((benefit, i) => (
                        <span key={i} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-sm rounded-full">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Contact</h3>
                  <div className="space-y-2">
                    {selectedCompany.website && (
                      <a 
                        href={`https://${selectedCompany.website}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-blue-600 hover:underline"
                      >
                        <Globe className="h-4 w-4" />
                        {selectedCompany.website}
                      </a>
                    )}
                    {selectedCompany.email && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Mail className="h-4 w-4" />
                        {selectedCompany.email}
                      </div>
                    )}
                    {selectedCompany.phone && (
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Phone className="h-4 w-4" />
                        {selectedCompany.phone}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Open Positions ({selectedCompany.jobs || 0})</h3>
                  <Link 
                    to={`/jobs?company=${encodeURIComponent(selectedCompany.name)}`} 
                    onClick={closeModal} 
                    className="text-blue-600 hover:underline inline-flex items-center gap-1"
                  >
                    View all positions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="sticky bottom-0 bg-gray-50 dark:bg-gray-800 p-4 rounded-b-2xl flex gap-3 border-t border-gray-200 dark:border-gray-700">
                <button 
                  onClick={() => {
                    const companyId = selectedCompany._id || selectedCompany.id;
                    if (companyId) toggleSaveCompany(companyId);
                  }} 
                  className="flex-1 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors flex items-center justify-center gap-2"
                >
                  <Heart className={`h-4 w-4 ${savedCompanies.includes(selectedCompany._id || selectedCompany.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  {savedCompanies.includes(selectedCompany._id || selectedCompany.id) ? 'Saved' : 'Save'}
                </button>
                <button 
                  onClick={closeModal} 
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:shadow-lg transition-all"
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

export default TopCompanies;