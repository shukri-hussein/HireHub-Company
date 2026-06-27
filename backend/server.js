const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Import Swagger documentation
const { swaggerUi, specs } = require('./docs/api-docs');

// Import logging configuration
const { logger, morganStream } = require('./config/logger');
const { logRequest, logError } = require('./middleware/logger');

// Import database connection
const connectDB = require('./config/db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const jobRoutes = require('./routes/jobRoutes');
const applicationRoutes = require('./routes/applicationRoutes');
const profileRoutes = require('./routes/profileRoutes');
const adminRoutes = require('./routes/adminRoutes');
const savedJobRoutes = require('./routes/savedJobRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const uploadRoutes = require('./routes/uploadRoutes');
const companyRoutes = require('./routes/companyRoutes');
const internshipRoutes = require('./routes/internshipRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const blogRoutes = require('./routes/blogRoutes');
const aboutRoutes = require('./routes/aboutRoutes');
const contactRoutes = require('./routes/contactRoutes');
const careerRoutes = require('./routes/careerRoutes');
const helpRoutes = require('./routes/helpRoutes');
const faqRoutes = require('./routes/faqRoutes');
const settingRoutes = require('./routes/settingRoutes');
const activityRoutes = require('./routes/activityRoutes');
const { protect, authorize } = require('./middleware/auth');

// Import Help Controller
const helpController = require('./controllers/helpController');
const userRoutes = require('./routes/userRoutes');

const app = express();

// ============ SECURITY MIDDLEWARE ============
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// ============ LOGGING MIDDLEWARE ============
app.use(morgan('combined', { stream: morganStream }));
app.use(logRequest);

// ============ CORS CONFIGURATION ============
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:3001',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
  'http://localhost:5175'
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    
    if (process.env.NODE_ENV === 'development') {
      return callback(null, true);
    }
    
    if (allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      console.log('⚠️ Blocked origin:', origin);
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'X-Requested-With',
    'Accept',
    'Origin',
    'Cache-Control',  // ✅ ADDED - Fixes CORS error
    'If-Modified-Since',
    'Pragma',
    'Expires'
  ],
  exposedHeaders: ['Content-Range', 'X-Content-Range']
};

app.use(cors(corsOptions));

// Debug middleware
app.use((req, res, next) => {
  console.log(`📡 [${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// ============ BODY PARSING MIDDLEWARE ============
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// ============ STATIC FILES ============
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ============ RATE LIMITING ============
const generalLimiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
  max: parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many authentication attempts, please try again after 15 minutes',
  skipSuccessfulRequests: true,
});

app.use('/api/', generalLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// ============ DATABASE CONNECTION ============
connectDB();

// ============ API ROUTES ============
app.use('/api/auth', authRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/saved-jobs', savedJobRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/companies', companyRoutes);
app.use('/api/internships', internshipRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/about', aboutRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/careers', careerRoutes);
app.use('/api/help', helpRoutes);
app.use('/api/faq', faqRoutes);
app.use('/api/settings', settingRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/users', userRoutes);

// ============================================
// HELP ROUTES - Public (No auth required)
// ============================================
app.post('/api/help/ticket', helpController.submitTicket);
app.get('/api/help/topics', helpController.getHelpTopics);
app.get('/api/help/faq/:category', helpController.getFAQByCategory);

// ============================================
// HELP ROUTES - Admin (Auth required)
// ============================================
app.get('/api/admin/help/tickets', protect, authorize('admin'), helpController.getTickets);
app.get('/api/admin/help/tickets/:id', protect, authorize('admin'), helpController.getTicketById);
app.post('/api/admin/help/tickets/:id/reply', protect, authorize('admin'), helpController.replyToTicket);
app.put('/api/admin/help/tickets/:id/status', protect, authorize('admin'), helpController.updateTicketStatus);
app.get('/api/admin/help/stats', protect, authorize('admin'), helpController.getTicketStats);

// ============================================
// PUBLIC TICKET ROUTE - Alternative endpoint
// ============================================
const SupportTicket = require('./models/SupportTicket');
app.post('/api/tickets', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and message'
      });
    }

    const ticket = await SupportTicket.create({
      name,
      email,
      subject: subject || 'General Support',
      message,
      status: 'new',
      replies: []
    });

    res.status(201).json({
      success: true,
      message: 'Ticket created successfully',
      data: ticket
    });
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, {
  explorer: true,
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'HireHub API Documentation'
}));

// ============ HEALTH CHECK ENDPOINTS ============
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'HireHub API is running',
    version: process.env.API_VERSION || '1.0.0',
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

app.get('/api/test-cors', (req, res) => {
  res.json({ 
    success: true, 
    message: 'CORS is working! Frontend can communicate with backend.',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/health/detailed', async (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1;
  const dbName = dbStatus ? mongoose.connection.name : null;
  
  res.status(dbStatus ? 200 : 503).json({
    success: dbStatus,
    status: dbStatus ? 'healthy' : 'unhealthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    services: {
      database: {
        status: dbStatus ? 'connected' : 'disconnected',
        name: dbName,
        host: mongoose.connection.host,
        port: mongoose.connection.port
      },
      server: {
        port: process.env.PORT || 5000,
        nodeVersion: process.version,
        platform: process.platform
      }
    }
  });
});

// ============ ERROR HANDLING ============
// 404 Handler
app.use((req, res) => {
  logger.warn(`404 Not Found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({
    success: false,
    message: `Cannot find ${req.originalUrl} on this server`,
    statusCode: 404
  });
});

// Global error handling middleware
app.use((err, req, res, next) => {
  logger.error({
    message: err.message,
    stack: err.stack,
    url: req.originalUrl,
    method: req.method,
    ip: req.ip,
    status: err.status || 500
  });

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      success: false,
      message: 'Validation Error',
      errors: errors,
      statusCode: 400
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    return res.status(409).json({
      success: false,
      message: `Duplicate value for ${field}. Please use another value.`,
      statusCode: 409
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid token. Please login again.',
      statusCode: 401
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token expired. Please login again.',
      statusCode: 401
    });
  }

  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(status).json({
    success: false,
    message: message,
    statusCode: status,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ============ SERVER INITIALIZATION ============
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
  logger.info(`📍 Environment: ${process.env.NODE_ENV}`);
  logger.info(`🔗 API URL: http://localhost:${PORT}/api`);
  logger.info(`📚 API Docs: http://localhost:${PORT}/api-docs`);
  logger.info(`❤️  Health Check: http://localhost:${PORT}/api/health`);
  
  console.log(`\n╔═══════════════════════════════════════════════════════════════╗`);
  console.log(`║     🚀 HIREHUB API SERVER STARTED SUCCESSFULLY              ║`);
  console.log(`╠═══════════════════════════════════════════════════════════════╣`);
  console.log(`║ Port:     ${PORT.toString().padEnd(53)}║`);
  console.log(`║ Env:      ${process.env.NODE_ENV?.padEnd(53)}║`);
  console.log(`║ API:      http://localhost:${PORT}/api${' '.repeat(53 - (PORT.toString().length + 19))}║`);
  console.log(`║ Docs:     http://localhost:${PORT}/api-docs${' '.repeat(50 - (PORT.toString().length + 20))}║`);
  console.log(`╚═══════════════════════════════════════════════════════════════╝\n`);
});

// ============ GRACEFUL SHUTDOWN ============
const gracefulShutdown = async (signal) => {
  logger.info(`${signal} received. Starting graceful shutdown...`);
  
  server.close(async () => {
    logger.info('HTTP server closed');
    
    try {
      await mongoose.connection.close(false);
      logger.info('MongoDB connection closed');
      
      logger.info('Graceful shutdown completed');
      process.exit(0);
    } catch (err) {
      logger.error('Error during shutdown:', err);
      process.exit(1);
    }
  });
  
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

process.on('unhandledRejection', (err) => {
  logger.error('UNHANDLED REJECTION! 💥', err);
  gracefulShutdown('unhandledRejection');
});

process.on('uncaughtException', (err) => {
  logger.error('UNCAUGHT EXCEPTION! 💥', err);
  gracefulShutdown('uncaughtException');
});

module.exports = app;