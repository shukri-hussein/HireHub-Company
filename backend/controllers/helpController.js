// controllers/helpController.js - ERROR LOGGING FAHFAHSAN
const SupportTicket = require('../models/SupportTicket');
const User = require('../models/User');
const nodemailer = require('nodemailer');

// ============================================
// EMAIL CONFIGURATION
// ============================================
let transporter = null;

try {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.EMAIL_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
    console.log('📧 Email service configured');
  } else {
    console.log('⚠️ Email credentials not found. Email notifications disabled.');
  }
} catch (error) {
  console.log('⚠️ Email configuration failed:', error.message);
}

// ============================================
// SEND EMAIL HELPER
// ============================================
const sendEmail = async (mailOptions) => {
  if (!transporter) {
    console.log('📧 Email disabled - skipping send');
    return { success: false, message: 'Email service not configured' };
  }
  
  try {
    await transporter.sendMail(mailOptions);
    console.log('📧 Email sent successfully');
    return { success: true };
  } catch (error) {
    console.error('❌ Email send failed:', error.message);
    return { success: false, message: error.message };
  }
};

// ============================================
// @desc    Submit support ticket
// @route   POST /api/help/ticket
// @access  Public
// ============================================
exports.submitTicket = async (req, res) => {
  console.log('📝 Received ticket submission request');
  console.log('📦 Request body:', req.body);
  
  try {
    const { name, email, subject, message, category } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      console.log('❌ Validation failed: Missing required fields');
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, subject and message'
      });
    }

    console.log('✅ Validation passed');

    // Find user by email if exists
    const user = await User.findOne({ email });
    console.log('👤 User found:', user ? user._id : 'No user found');

    // Create ticket data
    const ticketData = {
      name,
      email,
      subject,
      message,
      category: category || 'general',
      status: 'new',
      priority: 'medium',
      userId: user?._id || null,
      ipAddress: req.ip || req.connection?.remoteAddress || '',
      userAgent: req.headers['user-agent'] || '',
      replies: []
    };

    console.log('📝 Creating ticket with data:', JSON.stringify(ticketData, null, 2));

    const ticket = await SupportTicket.create(ticketData);
    console.log('✅ Ticket created successfully:', ticket._id);

    // ============================================
    // SEND EMAILS - OPTIONAL
    // ============================================
    
    // Email to admin
    const adminEmail = {
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to: process.env.EMAIL_USER || 'support@hirehub.com',
      subject: `Support Ticket: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9fafb; border-radius: 12px;">
          <div style="background: linear-gradient(135deg, #2563eb, #06b6d4); padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🎫 New Support Ticket</h1>
            <p style="color: white; margin: 5px 0 0; opacity: 0.8;">Ticket #${ticket._id.toString().slice(-6)}</p>
          </div>
          <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
            <div style="margin-bottom: 20px;">
              <h3 style="color: #1f2937; margin-bottom: 8px; font-size: 16px;">👤 Sender Information</h3>
              <div style="background: #f3f4f6; padding: 12px; border-radius: 8px;">
                <p style="margin: 4px 0; color: #374151;"><strong>Name:</strong> ${name}</p>
                <p style="margin: 4px 0; color: #374151;"><strong>Email:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
                <p style="margin: 4px 0; color: #374151;"><strong>Subject:</strong> ${subject}</p>
                <p style="margin: 4px 0; color: #374151;"><strong>Category:</strong> ${category || 'General'}</p>
              </div>
            </div>
            <div style="margin-bottom: 20px;">
              <h3 style="color: #1f2937; margin-bottom: 8px; font-size: 16px;">💬 Message</h3>
              <div style="background: #f3f4f6; padding: 12px; border-radius: 8px;">
                <p style="margin: 0; color: #374151; line-height: 1.6; white-space: pre-wrap;">${message}</p>
              </div>
            </div>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #e5e7eb; text-align: center;">
              <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/admin/tickets/${ticket._id}" 
                 style="display: inline-block; padding: 10px 20px; background: #2563eb; color: white; text-decoration: none; border-radius: 8px;">
                View Ticket
              </a>
            </div>
          </div>
        </div>
      `
    };

    // Auto-reply to user
    const autoReply = {
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to: email,
      subject: `Thank you for contacting HireHub Support - ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9fafb; border-radius: 12px;">
          <div style="background: linear-gradient(135deg, #2563eb, #06b6d4); padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">🙏 Thank You, ${name}!</h1>
          </div>
          <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
            <p style="color: #1f2937; font-size: 16px; line-height: 1.6;">
              We have received your support request and our team will get back to you within <strong>24 hours</strong>.
            </p>
            <div style="background: #f3f4f6; padding: 16px; border-radius: 8px; margin: 16px 0;">
              <p style="margin: 0; color: #6b7280; font-size: 14px;">
                <strong>Ticket #:</strong> ${ticket._id.toString().slice(-6)}
              </p>
              <p style="margin: 4px 0 0; color: #6b7280; font-size: 14px;">
                <strong>Subject:</strong> ${subject}
              </p>
            </div>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #e5e7eb; text-align: center;">
              <p style="color: #6b7280; font-size: 14px; margin: 0;">
                📧 For urgent matters, please call us at <strong>+252 61 2345678</strong>
              </p>
            </div>
          </div>
        </div>
      `
    };

    // Send emails (won't break if fails)
    try {
      await Promise.all([
        sendEmail(adminEmail),
        sendEmail(autoReply)
      ]);
      console.log('📧 Emails sent successfully');
    } catch (emailError) {
      console.error('⚠️ Email sending failed but ticket was created:', emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Support ticket submitted successfully!',
      data: {
        id: ticket._id,
        name: ticket.name,
        email: ticket.email,
        subject: ticket.subject,
        status: ticket.status,
        createdAt: ticket.createdAt
      }
    });

  } catch (error) {
    console.error('❌❌❌ ERROR IN submitTicket ❌❌❌');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);
    console.error('Error stack:', error.stack);
    
    // Check if it's a validation error
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(e => e.message);
      console.error('Validation errors:', errors);
      return res.status(400).json({
        success: false,
        message: 'Validation Error',
        errors: errors
      });
    }

    res.status(500).json({
      success: false,
      message: error.message || 'Failed to submit ticket. Please try again.',
      error: process.env.NODE_ENV === 'development' ? error.stack : undefined
    });
  }
};

// ============================================
// @desc    Get support tickets (Admin only)
// @route   GET /api/help/tickets
// @access  Private (Admin)
// ============================================
exports.getTickets = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    let query = {};
    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;
    const limitNum = parseInt(limit);

    const tickets = await SupportTicket.find(query)
      .sort({ createdAt: -1 })
      .limit(limitNum)
      .skip(skip)
      .populate('userId', 'name email')
      .populate('assignedTo', 'name email');

    const total = await SupportTicket.countDocuments(query);
    const statusCounts = await SupportTicket.getCountByStatus();

    res.json({
      success: true,
      tickets,
      statusCounts,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limitNum),
        limit: limitNum
      }
    });
  } catch (error) {
    console.error('Error in getTickets:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get single ticket (Admin only)
// @route   GET /api/help/tickets/:id
// @access  Private (Admin)
// ============================================
exports.getTicketById = async (req, res) => {
  try {
    const ticket = await SupportTicket.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('assignedTo', 'name email')
      .populate('replies.user', 'name email');

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    res.json({
      success: true,
      ticket
    });
  } catch (error) {
    console.error('Error in getTicketById:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Reply to ticket (Admin only)
// @route   POST /api/help/tickets/:id/reply
// @access  Private (Admin)
// ============================================
exports.replyToTicket = async (req, res) => {
  try {
    const { message } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    if (!message || message.trim().length < 1) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a reply message'
      });
    }

    ticket.replies.push({
      user: req.user.id,
      message: message.trim(),
      isAdmin: true
    });

    ticket.status = 'in-progress';
    await ticket.save();

    const updatedTicket = await SupportTicket.findById(req.params.id)
      .populate('userId', 'name email');

    // Send email notification
    const replyEmail = {
      from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
      to: ticket.email,
      subject: `Re: ${ticket.subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9fafb; border-radius: 12px;">
          <div style="background: linear-gradient(135deg, #2563eb, #06b6d4); padding: 20px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">📨 Reply from HireHub Support</h1>
          </div>
          <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
            <p style="color: #1f2937; font-size: 16px; line-height: 1.6;">
              Dear <strong>${ticket.name}</strong>,
            </p>
            <div style="background: #f3f4f6; padding: 16px; border-radius: 8px; margin: 16px 0;">
              <p style="margin: 0; color: #374151; line-height: 1.6;">${message}</p>
            </div>
            <div style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #e5e7eb;">
              <p style="color: #6b7280; font-size: 14px;">
                Ticket #: ${ticket._id.toString().slice(-6)}
              </p>
            </div>
          </div>
        </div>
      `
    };

    await sendEmail(replyEmail);

    res.json({
      success: true,
      message: 'Reply sent successfully',
      data: updatedTicket
    });
  } catch (error) {
    console.error('Error in replyToTicket:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Update ticket status (Admin only)
// @route   PUT /api/help/tickets/:id/status
// @access  Private (Admin)
// ============================================
exports.updateTicketStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const ticket = await SupportTicket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: 'Ticket not found'
      });
    }

    ticket.status = status;
    await ticket.save();

    res.json({
      success: true,
      message: 'Ticket status updated',
      data: ticket
    });
  } catch (error) {
    console.error('Error in updateTicketStatus:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get ticket statistics (Admin only)
// @route   GET /api/help/stats
// @access  Private (Admin)
// ============================================
exports.getTicketStats = async (req, res) => {
  try {
    const total = await SupportTicket.countDocuments();
    const statusCounts = await SupportTicket.getCountByStatus();
    const recentTickets = await SupportTicket.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email subject status createdAt');

    res.json({
      success: true,
      stats: {
        total,
        ...statusCounts
      },
      recentTickets
    });
  } catch (error) {
    console.error('Error in getTicketStats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get help topics
// @route   GET /api/help/topics
// @access  Public
// ============================================
exports.getHelpTopics = async (req, res) => {
  try {
    const topics = [
      {
        id: 'job-seekers',
        title: 'For Job Seekers',
        description: 'Find jobs, apply, track applications',
        icon: 'Users',
        color: 'blue',
        slug: 'job-seekers'
      },
      {
        id: 'employers',
        title: 'For Employers',
        description: 'Post jobs, manage candidates',
        icon: 'Briefcase',
        color: 'cyan',
        slug: 'employers'
      },
      {
        id: 'account',
        title: 'Account Help',
        description: 'Profile, password, security',
        icon: 'Shield',
        color: 'indigo',
        slug: 'account'
      },
      {
        id: 'billing',
        title: 'Billing & Plans',
        description: 'Pricing, invoices, subscriptions',
        icon: 'Award',
        color: 'purple',
        slug: 'billing'
      }
    ];

    res.json({
      success: true,
      topics
    });
  } catch (error) {
    console.error('Error in getHelpTopics:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// @desc    Get FAQ by category
// @route   GET /api/help/faq/:category
// @access  Public
// ============================================
exports.getFAQByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const faqs = {
      'job-seekers': [
        { question: 'How do I create an account?', answer: 'Click on the "Sign Up" button in the top right corner...' },
        { question: 'How do I apply for a job?', answer: 'Browse jobs using the search bar or browse through categories...' },
        { question: 'How do I upload my resume?', answer: 'Go to your Dashboard → Profile → Resume...' },
        { question: 'Can I save jobs for later?', answer: 'Yes! Click the heart icon on any job listing...' }
      ],
      'employers': [
        { question: 'How do I post a job?', answer: 'After registering as an Employer, go to your Dashboard → Post a Job...' },
        { question: 'How do I manage applications?', answer: 'Go to your Dashboard → Applications...' },
        { question: 'Can I edit a posted job?', answer: 'Yes, go to Dashboard → My Jobs...' }
      ],
      'account': [
        { question: 'How do I reset my password?', answer: 'Click "Forgot Password" on the login page...' },
        { question: 'How do I update my profile?', answer: 'Go to your Dashboard → Profile...' },
        { question: 'How do I delete my account?', answer: 'Contact our support team at support@hirehub.com...' }
      ],
      'billing': [
        { question: 'Is HireHub free to use?', answer: 'Yes, basic job searching and application are completely free...' },
        { question: 'What payment methods do you accept?', answer: 'We accept credit/debit cards, bank transfers...' }
      ]
    };

    const faqList = faqs[category] || [];

    res.json({
      success: true,
      category,
      faqs: faqList
    });
  } catch (error) {
    console.error('Error in getFAQByCategory:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};