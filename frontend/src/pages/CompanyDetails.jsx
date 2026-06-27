// src/pages/CompanyDetails.jsx
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Building, MapPin, Users, Calendar, Star, 
  Briefcase, Mail, Phone, Globe, Award, CheckCircle,
  Heart, Share2, Eye, Clock, DollarSign, TrendingUp,
  MessageCircle, ExternalLink, ChevronRight, Send
} from 'lucide-react';
import axios from 'axios';

const CompanyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchCompanyDetails();
  }, [id]);

  const fetchCompanyDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/companies/${id}`);
      setCompany(response.data.company);
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.error('Using mock data');
      const mockData = getMockCompanyData(id);
      if (mockData) {
        setCompany(mockData.company);
        setJobs(mockData.jobs);
      } else {
        setError('Company not found');
      }
    } finally {
      setLoading(false);
    }
  };

  // 6 Companies with COMPLETE Real Information
  const getMockCompanyData = (companyId) => {
    const companies = {
      // 1. HORMUUD TELECOM
      comp1: {
        company: {
          _id: 'comp1',
          name: 'Hormuud Telecom',
          logo: 'H',
          industry: 'Telecommunications',
          location: 'Mogadishu, Somalia',
          founded: 2002,
          employees: '5,000+',
          rating: 4.5,
          reviews: 1280,
          description: 'Hormuud Telecom waa shirkadda ugu wayn isgaarsiinta Soomaaliya. Waxay bixisaa adeegyo mobile, internet, EVO, iyo Hormuud Money.',
          mission: 'Inaan ku xirno Soomaaliya oo aan bixino xalal isgaarsiineed oo hal abuur leh.',
          vision: 'Inaan noqono shirkadda ugu horreysa isgaarsiinta Afrika.',
          website: 'www.hormuud.com',
          email: 'careers@hormuud.com',
          phone: '+252 61 2345678',
          benefits: ['Caymis Caafimaad', 'Mobilka Bilaashka', 'Tababarka Joogtada', 'Gunta Lagus'],
          isVerified: true,
          isFeatured: true
        },
        jobs: [
          { _id: 'job_h1', title: 'Network Engineer', type: 'Full-time', location: 'Mogadishu', salary: { min: 800, max: 1200 } },
          { _id: 'job_h2', title: 'Software Developer', type: 'Full-time', location: 'Mogadishu', salary: { min: 700, max: 1100 } },
          { _id: 'job_h3', title: 'Customer Service', type: 'Full-time', location: 'Mogadishu', salary: { min: 300, max: 500 } }
        ]
      },
      // 2. PREMIER BANK
      comp2: {
        company: {
          _id: 'comp2',
          name: 'Premier Bank',
          logo: 'P',
          industry: 'Banking & Finance',
          location: 'Mogadishu, Somalia',
          founded: 2010,
          employees: '1,200+',
          rating: 4.3,
          reviews: 890,
          description: 'Premier Bank waa bangiga ugu horreeya Soomaaliya ee bixiya adeegyo banki oo casri ah.',
          mission: 'Inaan bixino adeegyo maaliyadeed oo hal abuur leh oo kobciya dhaqaalaha Soomaaliya.',
          vision: 'Inaan noqono bangiga ugu kalsoonida badan Geeska Afrika.',
          website: 'www.premierbank.so',
          email: 'hr@premierbank.so',
          phone: '+252 61 8765432',
          benefits: ['Mushaarka Tartanka', 'Gunta Sannadeed', 'Caymis Caafimaad', 'Tababarka'],
          isVerified: true,
          isFeatured: true
        },
        jobs: [
          { _id: 'job_p1', title: 'Accountant', type: 'Full-time', location: 'Mogadishu', salary: { min: 600, max: 900 } },
          { _id: 'job_p2', title: 'Bank Teller', type: 'Full-time', location: 'Mogadishu', salary: { min: 350, max: 500 } },
          { _id: 'job_p3', title: 'Loan Officer', type: 'Full-time', location: 'Mogadishu', salary: { min: 500, max: 750 } }
        ]
      },
      // 3. ERDOGAN HOSPITAL
      comp3: {
        company: {
          _id: 'comp3',
          name: 'Erdoğan Hospital',
          logo: 'E',
          industry: 'Healthcare',
          location: 'Mogadishu, Somalia',
          founded: 2015,
          employees: '800+',
          rating: 4.8,
          reviews: 2156,
          description: 'Erdoğan Hospital waa xarunta ugu casrisan caafimaadka Soomaaliya.',
          mission: 'Inaan bixino daryeel caafimaad oo heer caalami ah oo heli karo qof kasta.',
          vision: 'Inaan noqono xarunta ugu horreysa caafimaadka Geeska Afrika.',
          website: 'www.erdoganhospital.so',
          email: 'hr@erdoganhospital.so',
          phone: '+252 61 3456789',
          benefits: ['Caymis Caafimaad', 'Guri Bilaash', 'Gaadiid Bilaash', 'Tababarka Joogtada'],
          isVerified: true,
          isFeatured: true
        },
        jobs: [
          { _id: 'job_e1', title: 'Registered Nurse', type: 'Full-time', location: 'Mogadishu', salary: { min: 500, max: 800 } },
          { _id: 'job_e2', title: 'General Doctor', type: 'Full-time', location: 'Mogadishu', salary: { min: 1500, max: 2500 } },
          { _id: 'job_e3', title: 'Pharmacist', type: 'Full-time', location: 'Mogadishu', salary: { min: 600, max: 900 } }
        ]
      },
      // 4. GOLIS TELECOM
      comp4: {
        company: {
          _id: 'comp4',
          name: 'Golis Telecom',
          logo: 'G',
          industry: 'Telecommunications',
          location: 'Hargeisa, Somaliland',
          founded: 2008,
          employees: '2,000+',
          rating: 4.2,
          reviews: 670,
          description: 'Golis Telecom waa shirkadda ugu wayn isgaarsiinta Somaliland.',
          mission: 'Inaan ku xirno Somaliland oo aan bixino adeegyo tayo leh.',
          vision: 'Inaan noqono shirkadda ugu horreysa isgaarsiinta Somaliland.',
          website: 'www.golistelecom.com',
          email: 'careers@golistelecom.com',
          phone: '+252 63 1234567',
          benefits: ['Mobilka Bilaashka', 'Tababarka', 'Saacadaha Dabacsan', 'Kobocis Xirfadeed'],
          isVerified: true,
          isFeatured: false
        },
        jobs: [
          { _id: 'job_g1', title: 'IT Support Specialist', type: 'Full-time', location: 'Hargeisa', salary: { min: 400, max: 600 } },
          { _id: 'job_g2', title: 'Customer Service', type: 'Full-time', location: 'Hargeisa', salary: { min: 250, max: 400 } }
        ]
      },
      // 5. SOMALIA TECH SOLUTIONS
      comp5: {
        company: {
          _id: 'comp5',
          name: 'Somalia Tech Solutions',
          logo: 'S',
          industry: 'Technology',
          location: 'Mogadishu, Somalia',
          founded: 2018,
          employees: '150+',
          rating: 4.9,
          reviews: 450,
          description: 'Somalia Tech Solutions waa shirkadda ugu horreysa tignoolajiyada Soomaaliya.',
          mission: 'Inaan horumarinno tignoolajiyada Soomaaliya oo aan bixino xalal casri ah.',
          vision: 'Inaan noqono shirkadda ugu horreysa tignoolajiyada Afrika.',
          website: 'www.somaliatech.so',
          email: 'jobs@somaliatech.so',
          phone: '+252 61 9876543',
          benefits: ['Shaqo Guriga', 'Mishyaarad Waxbarasho', 'Saami Shirkad', 'Tababarka Joogtada'],
          isVerified: true,
          isFeatured: true
        },
        jobs: [
          { _id: 'job_t1', title: 'Frontend Developer', type: 'Remote', location: 'Remote', salary: { min: 800, max: 1200 } },
          { _id: 'job_t2', title: 'Backend Developer', type: 'Remote', location: 'Remote', salary: { min: 900, max: 1300 } },
          { _id: 'job_t3', title: 'UI/UX Designer', type: 'Full-time', location: 'Mogadishu', salary: { min: 600, max: 900 } }
        ]
      },
      // 6. DAHABSHIIL GROUP
      comp6: {
        company: {
          _id: 'comp6',
          name: 'Dahabshiil Group',
          logo: 'D',
          industry: 'Money Transfer',
          location: 'Hargeisa, Somaliland',
          founded: 1970,
          employees: '10,000+',
          rating: 4.6,
          reviews: 2340,
          description: 'Dahabshiil waa shirkadda ugu wayn xawilaadda lacagta Soomaaliida.',
          mission: 'Inaan bixino adeegyo xawilaad oo degdeg ah oo aamin ah.',
          vision: 'Inaan noqono shirkadda ugu horreysa xawilaadda lacagta Soomaaliida.',
          website: 'www.dahabshiil.com',
          email: 'careers@dahabshiil.com',
          phone: '+252 63 4567890',
          benefits: ['Mushar Dheeri ah', 'Caymis Caafimaad', 'Gunta Sannadeed', 'Tababarka'],
          isVerified: true,
          isFeatured: true
        },
        jobs: [
          { _id: 'job_d1', title: 'Money Transfer Officer', type: 'Full-time', location: 'Hargeisa', salary: { min: 400, max: 600 } },
          { _id: 'job_d2', title: 'Customer Support', type: 'Full-time', location: 'Hargeisa', salary: { min: 300, max: 500 } }
        ]
      }
    };
    return companies[companyId];
  };

  const displayCompany = company;
  const displayJobs = jobs;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !displayCompany) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Company not found</h2>
          <p className="text-gray-500 mb-4">The company you're looking for doesn't exist.</p>
          <Link to="/companies" className="text-blue-600 hover:underline">Back to Companies</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      
      {/* Hero Section - Blue/Cyan Colors (Same as Jobs page) */}
      <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 py-16">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/companies')}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Companies
          </button>
          
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-blue-600 font-bold text-4xl">{displayCompany.logo}</span>
            </div>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl md:text-4xl font-bold text-white">{displayCompany.name}</h1>
                {displayCompany.isVerified && (
                  <div className="bg-green-500 rounded-full p-1">
                    <CheckCircle className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
              <div className="flex flex-wrap gap-4 text-white/80">
                <div className="flex items-center gap-1">
                  <Building className="h-4 w-4" />
                  <span>{displayCompany.industry}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{displayCompany.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  <span>{displayCompany.employees} employees</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  <span>Founded {displayCompany.founded}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-white font-semibold">{displayCompany.rating}</span>
                </div>
                <span className="text-white/60">({displayCompany.reviews.toLocaleString()} reviews)</span>
              </div>
            </div>
            
            <button
              onClick={() => setSaved(!saved)}
              className="px-6 py-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-xl hover:bg-white/30 transition-all inline-flex items-center gap-2"
            >
              <Heart className={`h-5 w-5 ${saved ? 'fill-red-500 text-red-500' : ''}`} />
              {saved ? 'Saved' : 'Save Company'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* About Section */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About {displayCompany.name}</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{displayCompany.description}</p>
              
              {displayCompany.mission && (
                <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <Award className="h-4 w-4 text-blue-500" />
                    Mission
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{displayCompany.mission}</p>
                </div>
              )}
              
              {displayCompany.vision && (
                <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                    <Eye className="h-4 w-4 text-blue-500" />
                    Vision
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">{displayCompany.vision}</p>
                </div>
              )}
            </div>
            
            {/* Benefits Section */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Benefits & Perks</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {displayCompany.benefits?.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Open Positions */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Open Positions ({displayJobs.length})</h2>
              {displayJobs.length > 0 ? (
                <div className="space-y-3">
                  {displayJobs.map((job) => (
                    <Link
                      key={job._id}
                      to={`/jobs/${job._id}`}
                      className="block p-4 border border-gray-100 dark:border-gray-700 rounded-xl hover:border-blue-200 hover:shadow-md transition-all"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                          <div className="flex flex-wrap gap-3 mt-1 text-sm text-gray-500">
                            <span className="flex items-center gap-1">
                              <Briefcase className="h-3 w-3" />
                              {job.type}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {job.location}
                            </span>
                            {job.salary?.min && (
                              <span className="flex items-center gap-1">
                                <DollarSign className="h-3 w-3" />
                                ${job.salary.min} - ${job.salary.max}
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronRight className="h-5 w-5 text-gray-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-4">No open positions at this time.</p>
              )}
            </div>
          </div>
          
          {/* Right Column - Complete Contact Information */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Contact Information</h3>
              <div className="space-y-4">
                {/* Website */}
                {displayCompany.website && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Website</p>
                    <a href={`https://${displayCompany.website}`} target="_blank" rel="noopener noreferrer" 
                       className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                      <Globe className="h-4 w-4" />
                      <span>{displayCompany.website}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                )}
                
                {/* Email */}
                {displayCompany.email && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <a href={`mailto:${displayCompany.email}`} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">
                      <Mail className="h-4 w-4" />
                      <span>{displayCompany.email}</span>
                    </a>
                  </div>
                )}
                
                {/* Phone */}
                {displayCompany.phone && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <a href={`tel:${displayCompany.phone}`} className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">
                      <Phone className="h-4 w-4" />
                      <span>{displayCompany.phone}</span>
                    </a>
                  </div>
                )}
                
                {/* Address */}
                <div>
                  <p className="text-sm text-gray-500 mb-1">Address</p>
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <MapPin className="h-4 w-4" />
                    <span>{displayCompany.location}</span>
                  </div>
                </div>

                {/* Working Hours - Additional Info */}
                <div className="pt-3 mt-3 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>Monday - Friday: 8:00 AM - 5:00 PM</span>
                  </div>
                </div>
              </div>
              
              <hr className="my-4 border-gray-100 dark:border-gray-800" />
              
              {/* Actions */}
              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg font-medium hover:shadow-lg transition-all">
                  <MessageCircle className="h-4 w-4 inline mr-2" />
                  Contact Company
                </button>
                <button className="w-full px-4 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all">
                  <Share2 className="h-4 w-4 inline mr-2" />
                  Share Company Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDetails;