// utils/emailService.js
const nodemailer = require('nodemailer');

// REMOVED the blocking conditions - now it just checks if credentials exist
const isEmailConfigured = process.env.EMAIL_HOST && 
                         process.env.EMAIL_USER && 
                         process.env.EMAIL_PASS;

let transporter = null;

if (isEmailConfigured) {
  try {
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: {
        rejectUnauthorized: false
      }
    });
    
    // Verify connection
    transporter.verify((error, success) => {
      if (error) {
        console.error('❌ Email verification failed:', error.message);
      } else {
        console.log('✅ Email service configured and verified');
      }
    });
  } catch (error) {
    console.error('❌ Email configuration error:', error.message);
  }
} else {
  console.log('📧 Email service disabled (no valid credentials)');
}

const sendEmail = async (options) => {
  if (!transporter) {
    console.log(`📧 [EMAIL SKIPPED] Would send to: ${options.email} - Subject: ${options.subject}`);
    return { success: false, mock: true };
  }
  
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.EMAIL_USER,
      to: options.email,
      subject: options.subject,
      html: options.html
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent: ${info.messageId} to ${options.email}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Email error to ${options.email}:`, error.message);
    return { success: false, error: error.message };
  }
};

// Welcome email
const sendWelcomeEmail = async (email, name) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
      <h1 style="color: #6366f1;">Welcome to HireHub! 🎉</h1>
      <p>Dear ${name},</p>
      <p>Thank you for joining HireHub! We're excited to help you find your dream job.</p>
      <p>Here's what you can do:</p>
      <ul>
        <li>✅ Complete your profile to get better job matches</li>
        <li>🔍 Browse thousands of job opportunities</li>
        <li>📝 Apply to jobs with just one click</li>
        <li>📊 Track your application status</li>
      </ul>
      <a href="http://localhost:3000/dashboard" style="display: inline-block; padding: 10px 20px; background-color: #6366f1; color: white; text-decoration: none; border-radius: 5px; margin: 10px 0;">Go to Dashboard</a>
      <hr />
      <p style="color: #666;">Best regards,<br/>HireHub Team</p>
    </div>
  `;
  
  return sendEmail({
    email,
    subject: 'Welcome to HireHub! 🎉',
    html
  });
};

// Application status update
const sendApplicationStatusEmail = async (email, name, jobTitle, status, company, notes) => {
  const statusColors = {
    pending: '#f59e0b',
    reviewed: '#3b82f6',
    shortlisted: '#8b5cf6',
    interview: '#10b981',
    accepted: '#10b981',
    rejected: '#ef4444'
  };
  
  const statusMessages = {
    pending: 'Your application is being reviewed',
    reviewed: 'Your application has been reviewed',
    shortlisted: 'Congratulations! You have been shortlisted',
    interview: 'You have been selected for an interview',
    accepted: 'Congratulations! Your application has been accepted',
    rejected: 'Application update'
  };
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
      <h1 style="color: ${statusColors[status] || '#6366f1'};">Application Status Update</h1>
      <p>Dear ${name},</p>
      <p>Your application for <strong>${jobTitle}</strong> at <strong>${company}</strong> has been <strong style="color: ${statusColors[status]};">${status}</strong>.</p>
      <p>${statusMessages[status] || 'Your application status has been updated'}</p>
      ${notes ? `<p><strong>Note:</strong> ${notes}</p>` : ''}
      <a href="http://localhost:3000/dashboard/applications" style="display: inline-block; padding: 10px 20px; background-color: #6366f1; color: white; text-decoration: none; border-radius: 5px;">View Details</a>
      <hr />
      <p style="color: #666;">Best regards,<br/>HireHub Team</p>
    </div>
  `;
  
  return sendEmail({
    email,
    subject: `Application Status Update - ${jobTitle}`,
    html
  });
};

// Interview invitation email
const sendInterviewInvitation = async (email, name, jobTitle, company, interviewDate, interviewLink) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
      <h1 style="color: #10b981;">🎯 Interview Invitation</h1>
      <p>Dear ${name},</p>
      <p>Congratulations! You have been selected for an interview for <strong>${jobTitle}</strong> at <strong>${company}</strong>.</p>
      <p><strong>📅 Date:</strong> ${new Date(interviewDate).toLocaleDateString()}</p>
      <p><strong>⏰ Time:</strong> ${new Date(interviewDate).toLocaleTimeString()}</p>
      ${interviewLink ? `<p><strong>🔗 Link:</strong> <a href="${interviewLink}">${interviewLink}</a></p>` : ''}
      <p>Please arrive 5-10 minutes early.</p>
      <hr />
      <p style="color: #666;">Best regards,<br/>HireHub Team</p>
    </div>
  `;
  
  return sendEmail({
    email,
    subject: `Interview Invitation - ${jobTitle}`,
    html
  });
};

// Reset password email
const sendResetPasswordEmail = async (email, resetToken) => {
  const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;
  
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 10px;">
      <h1 style="color: #6366f1;">🔐 Reset Your Password</h1>
      <p>You requested to reset your password. Click the button below to reset it:</p>
      <a href="${resetUrl}" style="display: inline-block; padding: 10px 20px; background-color: #6366f1; color: white; text-decoration: none; border-radius: 5px;">Reset Password</a>
      <p>This link will expire in <strong>10 minutes</strong>.</p>
      <p>If you didn't request this, please ignore this email.</p>
      <hr />
      <p style="color: #666;">Best regards,<br/>HireHub Team</p>
    </div>
  `;
  
  return sendEmail({
    email,
    subject: 'Password Reset Request',
    html
  });
};

module.exports = {
  sendWelcomeEmail,
  sendApplicationStatusEmail,
  sendInterviewInvitation,
  sendResetPasswordEmail
};