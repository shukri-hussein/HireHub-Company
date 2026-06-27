const { body, validationResult, query, param } = require('express-validator');

// Reusable validation rules
const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map(validation => validation.run(req)));
    
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }
    
    res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  };
};

// Auth validations
const registerValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters')
    .matches(/^[a-zA-Z\s]+$/).withMessage('Name can only contain letters and spaces'),
  body('email')
    .isEmail().withMessage('Please provide a valid email')
    .normalizeEmail(),
  body('password')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
    .matches(/^(?=.*[A-Za-z])(?=.*\d)/).withMessage('Password must contain at least one letter and one number'),
  body('role')
    .optional()
    .isIn(['job_seeker', 'employer']).withMessage('Invalid role')
];

const loginValidation = [
  body('email').isEmail().withMessage('Please provide a valid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
];

// Job validations
const jobValidation = [
  body('title')
    .trim()
    .notEmpty().withMessage('Job title is required')
    .isLength({ min: 3, max: 100 }).withMessage('Title must be between 3 and 100 characters'),
  body('company').trim().notEmpty().withMessage('Company name is required'),
  body('location').trim().notEmpty().withMessage('Location is required'),
  body('type')
    .isIn(['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote', 'Freelance'])
    .withMessage('Invalid job type'),
  body('category')
    .isIn(['Technology', 'Healthcare', 'Finance', 'Education', 'Marketing', 'Sales', 'Engineering', 'Other'])
    .withMessage('Invalid category'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ min: 50, max: 5000 }).withMessage('Description must be between 50 and 5000 characters'),
  body('requirements')
    .isArray().withMessage('Requirements must be an array')
    .notEmpty().withMessage('At least one requirement is required'),
  body('skills')
    .isArray().withMessage('Skills must be an array')
    .notEmpty().withMessage('At least one skill is required'),
  body('deadline')
    .isISO8601().withMessage('Invalid deadline date')
    .custom(value => {
      if (new Date(value) <= new Date()) {
        throw new Error('Deadline must be in the future');
      }
      return true;
    }),
  body('salary.min')
    .optional()
    .isInt({ min: 0 }).withMessage('Minimum salary must be a positive number'),
  body('salary.max')
    .optional()
    .isInt({ min: 0 }).withMessage('Maximum salary must be a positive number')
    .custom((value, { req }) => {
      if (req.body.salary?.min && value < req.body.salary.min) {
        throw new Error('Maximum salary must be greater than minimum salary');
      }
      return true;
    })
];

// Application validation
const applicationValidation = [
  body('jobId')
    .notEmpty().withMessage('Job ID is required')
    .isMongoId().withMessage('Invalid job ID'),
  body('coverLetter')
    .trim()
    .notEmpty().withMessage('Cover letter is required')
    .isLength({ min: 50, max: 2000 }).withMessage('Cover letter must be between 50 and 2000 characters')
];

// Profile validation
const profileValidation = [
  body('phone')
    .optional()
    .matches(/^\+?[\d\s-]{10,}$/).withMessage('Please provide a valid phone number'),
  body('website')
    .optional()
    .isURL().withMessage('Please provide a valid URL'),
  body('linkedin')
    .optional()
    .isURL().withMessage('Please provide a valid LinkedIn URL'),
  body('github')
    .optional()
    .isURL().withMessage('Please provide a valid GitHub URL'),
  body('bio')
    .optional()
    .isLength({ max: 500 }).withMessage('Bio cannot exceed 500 characters')
];

// Pagination validation
const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100')
];

module.exports = {
  validate,
  registerValidation,
  loginValidation,
  jobValidation,
  applicationValidation,
  profileValidation,
  paginationValidation
};