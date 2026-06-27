// src/pages/InternshipDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, Briefcase, MapPin, Building, 
  Clock, DollarSign, Calendar, Eye, 
  Users, Award, CheckCircle, XCircle,
  FileText, Send, Loader2, Heart,
  Share2, Bookmark, ExternalLink,
  User, Mail, Phone, MapPin as MapPinIcon,
  Briefcase as BriefcaseIcon, GraduationCap,
  Code, MessageCircle, Calendar as CalendarIcon,
  Globe, Link as LinkIcon, Star  
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

// Custom LinkedIn icon
const LinkedinIcon = () => (
  <svg className="h-4 w-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InternshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [internship, setInternship] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applying, setApplying] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    gender: '',
    dateOfBirth: '',
    address: '',
    nationality: '',
    institution: '',
    degree: '',
    fieldOfStudy: '',
    graduationYear: '',
    gpa: '',
    experience: '',
    skills: '',
    whyYou: '',
    expectations: '',
    availability: 'Full-time',
    startDate: '',
    portfolio: '',
    linkedin: ''
  });

  // Set user data when logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  // Fetch internship details
  useEffect(() => {
    if (id) {
      fetchInternshipDetails();
    }
  }, [id]);

  const fetchInternshipDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`http://localhost:5000/api/internships/${id}`);
      
      if (response.data.success) {
        setInternship(response.data.internship);
        
        // Check if user already applied
        if (isAuthenticated && user) {
          try {
            const token = localStorage.getItem('token');
            // Check applications for this internship
            const appsRes = await axios.get('http://localhost:5000/api/internships/my-applications', {
              headers: { Authorization: `Bearer ${token}` }
            });
            
            if (appsRes.data.success) {
              const existing = appsRes.data.applications?.find(app => 
                app.internship?._id === id || 
                app.internship === id ||
                app.internship?.toString() === id
              );
              if (existing) {
                setHasApplied(true);
              }
            }
          } catch (err) {
            console.log('No applications found or error checking:', err);
          }
        }
      } else {
        setError('Internship not found');
      }
    } catch (error) {
      console.error('Error fetching internship:', error);
      setError(error.response?.data?.message || 'Failed to load internship details');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleApply = async (e) => {
    e.preventDefault();
    
    // Check authentication
    if (!isAuthenticated) {
      toast.error('Please login first to apply');
      navigate('/login', { replace: true });
      return;
    }

    // Validate required fields
    if (!formData.fullName || !formData.email || !formData.phone || !formData.gender) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!formData.institution || !formData.degree || !formData.fieldOfStudy || !formData.graduationYear) {
      toast.error('Please complete education section');
      return;
    }

    if (formData.whyYou.length < 50) {
      toast.error('Please explain why you want this internship (minimum 50 characters)');
      return;
    }

    if (formData.expectations.length < 30) {
      toast.error('Please describe your expectations (minimum 30 characters)');
      return;
    }

    setApplying(true);
    try {
      const token = localStorage.getItem('token');
      
      // Prepare skills array
      let skillsArray = [];
      if (formData.skills) {
        skillsArray = formData.skills.split(',').map(s => s.trim()).filter(Boolean);
      }

      // Prepare data for backend
      const submitData = {
        internshipId: id,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth || new Date().toISOString().split('T')[0],
        address: formData.address || '',
        nationality: formData.nationality || '',
        institution: formData.institution || '',
        degree: formData.degree || '',
        fieldOfStudy: formData.fieldOfStudy || '',
        graduationYear: parseInt(formData.graduationYear) || new Date().getFullYear(),
        gpa: formData.gpa || null,
        experience: formData.experience || '',
        skills: skillsArray,
        whyYou: formData.whyYou,
        expectations: formData.expectations,
        availability: formData.availability || 'Full-time',
        startDate: formData.startDate || new Date().toISOString().split('T')[0],
        portfolio: formData.portfolio || '',
        linkedin: formData.linkedin || ''
      };

      console.log('📤 Submitting application:', submitData);

      const response = await axios.post(
        'http://localhost:5000/api/internships/apply',
        submitData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      if (response.data.success) {
        toast.success('✅ Application submitted successfully! 🎉');
        setHasApplied(true);
        setShowApplyForm(false);
        // Navigate to dashboard applications
        navigate('/dashboard/applications', { replace: true });
      } else {
        toast.error(response.data.message || 'Failed to apply');
      }
    } catch (error) {
      console.error('❌ Application error:', error);
      const msg = error.response?.data?.message || 'Failed to apply. Please try again.';
      toast.error(msg);
      
      // If already applied, update state
      if (error.response?.status === 400 && msg.includes('already applied')) {
        setHasApplied(true);
        setShowApplyForm(false);
      }
    } finally {
      setApplying(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 dark:border-blue-900 rounded-full"></div>
            <div className="absolute top-0 left-0 w-20 h-20 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 mt-4 font-medium">Loading Internship...</p>
        </div>
      </div>
    );
  }

  if (error || !internship) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center max-w-md">
          <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Internship Not Found</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-4">{error || 'The internship you\'re looking for doesn\'t exist.'}</p>
          <Link to="/internships" className="text-blue-600 hover:underline inline-flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Internships
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/internships" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Internships
        </Link>

        {/* Internship Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 md:p-8 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
              <Building className="h-10 w-10 text-white" />
            </div>
            
            <div className="flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                    {internship.title}
                  </h1>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mt-1">{internship.company}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-full font-medium">
                    {internship.type || 'Internship'}
                  </span>
                  {internship.isFeatured && (
                    <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 text-sm rounded-full font-medium flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-500" />
                      Featured
                    </span>
                  )}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {internship.location}
                </span>
                {internship.duration && (
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {internship.duration}
                  </span>
                )}
                {internship.stipend?.amount > 0 && (
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    <span className="text-green-600 font-medium">${internship.stipend.amount}/month</span>
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  Posted {formatDate(internship.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {internship.applicationsCount || 0} applicants
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Internship Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 md:p-8 space-y-6"
        >
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Description</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-wrap">
              {internship.description}
            </p>
          </div>

          {internship.requirements && internship.requirements.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Requirements</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                {internship.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>
          )}

          {internship.responsibilities && internship.responsibilities.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Responsibilities</h2>
              <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
                {internship.responsibilities.map((resp, index) => (
                  <li key={index}>{resp}</li>
                ))}
              </ul>
            </div>
          )}

          {internship.skills && internship.skills.length > 0 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Skills Required</h2>
              <div className="flex flex-wrap gap-2">
                {internship.skills.map((skill, index) => (
                  <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Apply Button */}
          <div className="pt-6 border-t border-gray-100 dark:border-gray-800">
            {hasApplied ? (
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 text-center">
                <CheckCircle className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <p className="text-green-600 dark:text-green-400 font-medium">You have already applied for this internship!</p>
                <Link to="/dashboard/applications" className="text-sm text-blue-600 hover:underline mt-2 inline-block">
                  View your applications
                </Link>
              </div>
            ) : showApplyForm ? (
              <form onSubmit={handleApply} className="space-y-5">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                </div>

                {/* Phone & Gender */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="+252 61 2345678"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Gender *
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Date of Birth & Nationality */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Date of Birth *
                    </label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        required
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Nationality *
                    </label>
                    <input
                      type="text"
                      name="nationality"
                      value={formData.nationality}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                      placeholder="Somali"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Address *
                  </label>
                  <div className="relative">
                    <MapPinIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                      placeholder="Mogadishu, Somalia"
                    />
                  </div>
                </div>

                {/* Education Section */}
                <div className="border-t border-gray-100 dark:border-gray-800 pt-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Education</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Institution *
                      </label>
                      <input
                        type="text"
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="Mogadishu University"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Degree *
                      </label>
                      <input
                        type="text"
                        name="degree"
                        value={formData.degree}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="Bachelor"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Field of Study *
                      </label>
                      <input
                        type="text"
                        name="fieldOfStudy"
                        value={formData.fieldOfStudy}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="Computer Science"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Graduation Year *
                      </label>
                      <input
                        type="number"
                        name="graduationYear"
                        value={formData.graduationYear}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="2025"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      GPA (optional)
                    </label>
                    <input
                      type="number"
                      name="gpa"
                      value={formData.gpa}
                      onChange={handleChange}
                      step="0.1"
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                      placeholder="3.8"
                    />
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Work Experience
                  </label>
                  <div className="relative">
                    <BriefcaseIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <textarea
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      rows="2"
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                      placeholder="Describe your work experience..."
                    />
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Skills (comma separated)
                  </label>
                  <div className="relative">
                    <Code className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                      placeholder="JavaScript, React, Node.js"
                    />
                  </div>
                </div>

                {/* Why You */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Why do you want this internship? * (min 50 characters)
                  </label>
                  <div className="relative">
                    <MessageCircle className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <textarea
                      name="whyYou"
                      value={formData.whyYou}
                      onChange={handleChange}
                      required
                      rows="3"
                      className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                      placeholder="Why are you interested in this internship?"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{formData.whyYou.length}/50 characters</p>
                </div>

                {/* Expectations */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    What do you expect from this internship? * (min 30 characters)
                  </label>
                  <textarea
                    name="expectations"
                    value={formData.expectations}
                    onChange={handleChange}
                    required
                    rows="2"
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white resize-none"
                    placeholder="What are your expectations from this internship?"
                  />
                  <p className="text-xs text-gray-500 mt-1">{formData.expectations.length}/30 characters</p>
                </div>

                {/* Availability & Start Date */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Availability *
                    </label>
                    <select
                      name="availability"
                      value={formData.availability}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                    >
                      <option value="Full-time">Full-time</option>
                      <option value="Part-time">Part-time</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Start Date *
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                    />
                  </div>
                </div>

                {/* Portfolio & LinkedIn */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Portfolio URL
                    </label>
                    <div className="relative">
                      <LinkIcon className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="url"
                        name="portfolio"
                        value={formData.portfolio}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="https://yourportfolio.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      LinkedIn URL
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-2.5">
                        <LinkedinIcon />
                      </div>
                      <input
                        type="url"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 dark:text-white"
                        placeholder="https://linkedin.com/in/yourprofile"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={applying}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {applying ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5" />
                        Submit Application
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApplyForm(false)}
                    className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <button
                onClick={() => {
                  if (!isAuthenticated) {
                    toast.error('Please login first to apply');
                    navigate('/login', { replace: true });
                    return;
                  }
                  setShowApplyForm(true);
                }}
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 text-lg"
              >
                Apply Now
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default InternshipDetails;