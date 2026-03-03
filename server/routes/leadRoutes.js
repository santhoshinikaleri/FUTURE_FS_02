const express = require('express');
const { body, validationResult } = require('express-validator');
const { Op } = require('sequelize');
const Lead = require('../models/Lead');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @route   GET /api/leads
 * @desc    Get all leads with optional filters
 * @access  Private
 */
router.get('/', protect, async (req, res) => {
  try {
    const { status, search, sortBy = 'createdAt', order = 'DESC' } = req.query;
    
    // Build where clause
    let where = {};
    
    // Filter by status
    if (status && status !== 'all') {
      where.status = status;
    }
    
    // Search by name or email
    if (search) {
      where[Op.or] = [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } }
      ];
    }
    
    // Execute query with sorting
    const leads = await Lead.findAll({
      where,
      order: [[sortBy, order.toUpperCase()]]
    });
    
    res.json({
      success: true,
      count: leads.length,
      data: leads
    });
  } catch (error) {
    console.error('Get leads error:', error);
    res.status(500).json({ message: 'Server error while fetching leads' });
  }
});

/**
 * @route   GET /api/leads/stats
 * @desc    Get lead statistics
 * @access  Private
 */
router.get('/stats', protect, async (req, res) => {
  try {
    const total = await Lead.count();
    const newLeads = await Lead.count({ where: { status: 'new' } });
    const contacted = await Lead.count({ where: { status: 'contacted' } });
    const converted = await Lead.count({ where: { status: 'converted' } });
    
    res.json({
      success: true,
      data: {
        total,
        new: newLeads,
        contacted,
        converted
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error while fetching statistics' });
  }
});

/**
 * @route   GET /api/leads/:id
 * @desc    Get single lead by ID
 * @access  Private
 */
router.get('/:id', protect, async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    res.json({
      success: true,
      data: lead
    });
  } catch (error) {
    console.error('Get lead error:', error);
    res.status(500).json({ message: 'Server error while fetching lead' });
  }
});

/**
 * @route   POST /api/leads
 * @desc    Create a new lead
 * @access  Public (for contact form) / Private
 */
router.post(
  '/',
  [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('source').optional().isIn(['Website', 'LinkedIn', 'Referral', 'Other'])
  ],
  async (req, res) => {
    // Validate input
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, source, notes } = req.body;

    try {
      // Check if lead already exists
      const existingLead = await Lead.findOne({ where: { email } });
      if (existingLead) {
        return res.status(400).json({ message: 'Lead with this email already exists' });
      }

      // Create lead
      const lead = await Lead.create({
        name,
        email,
        phone: phone || '',
        source: source || 'Website',
        notes: notes || ''
      });

      res.status(201).json({
        success: true,
        data: lead
      });
    } catch (error) {
      console.error('Create lead error:', error);
      res.status(500).json({ message: 'Server error while creating lead' });
    }
  }
);

/**
 * @route   PUT /api/leads/:id
 * @desc    Update lead
 * @access  Private
 */
router.put('/:id', protect, async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    const { name, email, phone, source, status, notes } = req.body;
    
    // Update fields
    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (source !== undefined) updateData.source = source;
    if (status !== undefined) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;
    
    await lead.update(updateData);
    
    res.json({
      success: true,
      data: lead
    });
  } catch (error) {
    console.error('Update lead error:', error);
    res.status(500).json({ message: 'Server error while updating lead' });
  }
});

/**
 * @route   DELETE /api/leads/:id
 * @desc    Delete lead
 * @access  Private
 */
router.delete('/:id', protect, async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    
    await lead.destroy();
    
    res.json({
      success: true,
      message: 'Lead deleted successfully'
    });
  } catch (error) {
    console.error('Delete lead error:', error);
    res.status(500).json({ message: 'Server error while deleting lead' });
  }
});

module.exports = router;
