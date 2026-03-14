const express = require('express');
const { body } = require('express-validator');

const router = express.Router();

const {
  register,
  login,
  logout,
  getMe,
  verifyEmail,
  forgotPassword,
  resetPassword,
  changePassword,
} = require('../controllers/authController');

const auth = require('../middleware/auth');
const validate = require('../middleware/validator');

// ─── Validation Rules ─────────────────────────────────────────────────────────
const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role')
    .optional()
    .isIn(['worker', 'supervisor', 'safety_officer', 'management'])
    .withMessage('Invalid role'),
];

const loginRules = [
  body('email').isEmail().withMessage('Please enter a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
];

const forgotPasswordRules = [
  body('email').isEmail().withMessage('Please enter a valid email'),
];

const resetPasswordRules = [
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

const changePasswordRules = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
];

// ─── Public Routes ────────────────────────────────────────────────────────────
router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);
router.post('/forgot-password', forgotPasswordRules, validate, forgotPassword);
router.post('/reset-password/:token', resetPasswordRules, validate, resetPassword);
router.post('/verify-email/:token', verifyEmail);

// ─── Protected Routes ─────────────────────────────────────────────────────────
router.post('/logout', auth, logout);
router.get('/me', auth, getMe);
router.put('/change-password', auth, changePasswordRules, validate, changePassword);

module.exports = router;