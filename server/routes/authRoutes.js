const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * Generate JWT Token
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

/**
 * @route   POST /api/auth/register
 * @desc    Register a new admin (only for initial setup)
 * @access  Public (should be disabled in production)
 */
router.post(
  '/register',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password } = req.body;

    try {
      // Check if admin already exists
      const adminExists = await Admin.findOne({ where: { email } });
      if (adminExists) {
        return res.status(400).json({ message: 'Admin already exists' });
      }

      // Create admin
      const admin = await Admin.create({
        name,
        email,
        password
      });

      // Return token
      res.status(201).json({
        id: admin.id,
        name: admin.name,
        email: admin.email,
        token: generateToken(admin.id)
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ message: 'Server error during registration' });
    }
  }
);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate admin and get token
 * @access  Public
 */
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').notEmpty().withMessage('Password is required')
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      // Check if admin exists
      const admin = await Admin.findOne({ where: { email } });
      if (!admin) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Check password
      const isMatch = await admin.comparePassword(password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      // Return token
      res.json({
        id: admin.id,
        name: admin.name,
        email: admin.email,
        token: generateToken(admin.id)
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ message: 'Server error during login' });
    }
  }
);

/**
 * @route   GET /api/auth/me
 * @desc    Get current logged in admin
 * @access  Private
 */
router.get('/me', protect, async (req, res) => {
  try {
    // Token verification happens in middleware
    const admin = await Admin.findByPk(req.admin.id, {
      attributes: { exclude: ['password'] }
    });
    res.json(admin);
  } catch (error) {
    console.error('Get admin error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * @route   PUT /api/auth/update-profile
 * @desc    Update admin profile (name and email)
 * @access  Private
 */
router.put('/update-profile', protect, async (req, res) => {
  try {
    const { name, email } = req.body;
    const admin = await Admin.findByPk(req.admin.id);

    if (!admin) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    // Update fields if provided
    if (name) admin.name = name;
    if (email) {
      // Check if email is already taken by another admin
      const emailExists = await Admin.findOne({ 
        where: { 
          email,
          id: { [require('sequelize').Op.ne]: req.admin.id }
        } 
      });
      if (emailExists) {
        return res.status(400).json({ message: 'Email already in use' });
      }
      admin.email = email;
    }

    await admin.save();

    res.json({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
