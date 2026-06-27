// controllers/contactController.js - Dhammeystiran
const ContactMessage = require('../models/ContactMessage');
const Company = require('../models/Company');
const User = require('../models/User');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: process.env.EMAIL_PORT || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// ============================================
// PUBLIC - Send Contact Message
// ============================================
exports.sendContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message, companyId } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, subject and message'
      });
    }

    const user = await User.findOne({ email });
    let companyName = '';
    if (companyId) {
      const company = await Company.findById(companyId);
      if (company) companyName = company.name;
    }

    const contactMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
      companyId: companyId || null,
      companyName: companyName || '',
      userId: user?._id || null,
      ipAddress: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent']
    });

    console.log('📩 New message saved:', contactMessage._id);

    try {
      const mailOptions = {
        from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
        to: process.env.EMAIL_USER || 'support@hirehub.com',
        subject: `New Contact: ${subject}`,
        html: `
          <h3>New Contact Message</h3>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong><br/>${message}</p>
        `
      };
      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.log('Email not sent:', emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Message sent successfully!',
      data: contactMessage
    });

  } catch (error) {
    console.error('Error sending contact:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// PUBLIC - Get Contact Info
// ============================================
exports.getContactInfo = async (req, res) => {
  try {
    const totalMessages = await ContactMessage.countDocuments();
    const unreadMessages = await ContactMessage.countDocuments({ isRead: false });

    res.json({
      success: true,
      data: {
        email: process.env.EMAIL_USER || 'support@hirehub.com',
        phone: '+252 61 2345678',
        address: 'Mogadishu, Somalia',
        workingHours: 'Mon - Fri: 9AM - 6PM',
        stats: {
          totalMessages,
          unreadMessages,
          satisfaction: '98%'
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// PUBLIC - Get FAQ
// ============================================
exports.getFAQ = async (req, res) => {
  try {
    const faqs = [
      {
        icon: 'User',
        question: 'How do I create an account on HireHub?',
        answer: 'Creating an account is quick and easy. Click the "Sign Up" button...'
      },
      {
        icon: 'Shield',
        question: 'Is HireHub completely free for job seekers?',
        answer: 'Yes! HireHub is 100% free for all job seekers...'
      },
      {
        icon: 'Building',
        question: 'How can companies post job openings?',
        answer: 'Companies can create a free business account...'
      }
    ];

    res.json({
      success: true,
      faqs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Get All Messages
// ============================================
exports.getAllMessages = async (req, res) => {
  try {
    console.log('📨 Fetching all messages...');
    
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const search = req.query.search || '';
    const status = req.query.status || 'all';

    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ];
    }

    if (status === 'unread') {
      query.isRead = false;
    } else if (status === 'read') {
      query.isRead = true;
      query.status = 'read';
    } else if (status === 'replied') {
      query.status = 'replied';
    }

    const messages = await ContactMessage.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await ContactMessage.countDocuments(query);

    console.log(`📨 Found ${messages.length} messages (total: ${total})`);

    res.json({
      success: true,
      messages,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      limit
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Get Message Stats
// ============================================
exports.getMessageStats = async (req, res) => {
  try {
    console.log('📊 Fetching message stats...');
    
    const total = await ContactMessage.countDocuments();
    const unread = await ContactMessage.countDocuments({ isRead: false });
    const read = await ContactMessage.countDocuments({ isRead: true });
    const replied = await ContactMessage.countDocuments({ status: 'replied' });

    console.log(`📊 Stats: total=${total}, unread=${unread}, read=${read}, replied=${replied}`);

    res.json({
      success: true,
      total,
      unread,
      read,
      replied
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Get Message By ID
// ============================================
exports.getMessageById = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }
    res.json({
      success: true,
      message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Mark as Read
// ============================================
exports.markAsRead = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    message.isRead = true;
    message.status = 'read';
    await message.save();

    res.json({
      success: true,
      message: 'Message marked as read',
      data: message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Update Status
// ============================================
exports.updateMessageStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['new', 'read', 'replied', 'archived'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    message.status = status;
    await message.save();

    res.json({
      success: true,
      message: 'Status updated',
      data: message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Reply to Message
// ============================================
exports.replyToMessage = async (req, res) => {
  try {
    const { reply } = req.body;
    if (!reply || !reply.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Reply message is required'
      });
    }

    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    message.status = 'replied';
    message.replyMessage = reply;
    message.repliedAt = new Date();
    await message.save();

    try {
      const replyOptions = {
        from: process.env.EMAIL_FROM || 'noreply@hirehub.com',
        to: message.email,
        subject: `Re: ${message.subject}`,
        html: `
          <h3>Reply from HireHub</h3>
          <p>Dear ${message.name},</p>
          <p>${reply}</p>
          <p>Best regards,<br/>HireHub Support Team</p>
        `
      };
      await transporter.sendMail(replyOptions);
    } catch (emailError) {
      console.log('Reply email not sent:', emailError.message);
    }

    res.json({
      success: true,
      message: 'Reply sent successfully',
      data: message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Delete Message
// ============================================
exports.deleteMessage = async (req, res) => {
  try {
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    await message.deleteOne();
    res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ADMIN - Bulk Delete
// ============================================
exports.bulkDeleteMessages = async (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide message IDs'
      });
    }

    const result = await ContactMessage.deleteMany({ _id: { $in: ids } });
    res.json({
      success: true,
      message: `${result.deletedCount} messages deleted`,
      deletedCount: result.deletedCount
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};