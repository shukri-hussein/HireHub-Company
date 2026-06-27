// src/pages/ApplicationPreview.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, User, Mail, Phone, MapPin, 
  Briefcase, FileText, Calendar, ArrowLeft,
  Building, Award, Clock, Eye
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ApplicationPreview = () => {
  const { id } = useParams();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplication();
  }, [id]);

  const fetchApplication = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/api/applications/${id}`,
        { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
      );
      setApplication(response.data.application);
    } catch (error) {
      console.error('Error fetching application:', error);
      toast.error('Failed to load application');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Application Not Found</h2>
          <Link to="/dashboard" className="text-blue-600 hover:underline">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/universal/dashboard" className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 p-6 md:p-8"
        >
          {/* Success Header */}
          <div className="text-center mb-8 pb-6 border-b border-gray-100 dark:border-gray-800">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-10 w-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Application Submitted! 🎉</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Your application for <strong>{application.job?.title}</strong> at <strong>{application.job?.company}</strong> has been sent.
            </p>
            <div className="inline-flex items-center gap-2 mt-3 px-3 py-1 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <Clock className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-blue-600 font-medium">Status: {application.status || 'Pending'}</span>
            </div>
          </div>

          {/* Application Details */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-600" />
              Application Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-medium text-gray-900 dark:text-white">{application.fullName}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium text-gray-900 dark:text-white">{application.email}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium text-gray-900 dark:text-white">{application.phone}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-500">Gender</p>
                <p className="font-medium text-gray-900 dark:text-white capitalize">{application.gender}</p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 md:col-span-2">
                <p className="text-sm text-gray-500">Address</p>
                <p className="font-medium text-gray-900 dark:text-white">{application.address}</p>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-500">Work Experience</p>
              <p className="text-gray-900 dark:text-white mt-1">{application.experience}</p>
            </div>

            {application.skills && application.skills.length > 0 && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-500">Skills</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {application.skills.map((skill, i) => (
                    <span key={i} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {application.education && (
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                <p className="text-sm text-gray-500">Education</p>
                <p className="text-gray-900 dark:text-white">{application.education}</p>
              </div>
            )}

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-500">Why do you want this job?</p>
              <p className="text-gray-900 dark:text-white mt-1">{application.whyYou}</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-500">What do you expect from the company?</p>
              <p className="text-gray-900 dark:text-white mt-1">{application.expectations}</p>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
              <p className="text-sm text-gray-500">Status History</p>
              <div className="mt-2 space-y-2">
                {application.statusHistory?.length > 0 ? (
                  application.statusHistory.map((history, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <span className={`px-2 py-0.5 rounded-full ${
                        history.status === 'accepted' ? 'bg-green-100 text-green-700' :
                        history.status === 'rejected' ? 'bg-red-100 text-red-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {history.status}
                      </span>
                      <span className="text-gray-400 text-xs">{new Date(history.date).toLocaleDateString()}</span>
                      {history.note && <span className="text-gray-500">- {history.note}</span>}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">No status updates yet</p>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-gray-800">
              <Link to="/universal/dashboard" className="w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-medium hover:shadow-lg transition-all">
                Go to Dashboard
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ApplicationPreview;