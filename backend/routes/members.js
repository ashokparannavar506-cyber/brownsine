const express = require('express');
const router = express.Router();

// Mock members database
const members = [];

// Get all members
router.get('/', (req, res) => {
  try {
    const { search, status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let filtered = members;

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(m => 
        m.firstName.toLowerCase().includes(searchLower) ||
        m.lastName.toLowerCase().includes(searchLower) ||
        m.email.toLowerCase().includes(searchLower) ||
        m.memberId.includes(search)
      );
    }

    if (status) {
      filtered = filtered.filter(m => m.membershipStatus === status);
    }

    const total = filtered.length;
    const data = filtered.slice(offset, offset + parseInt(limit));

    res.json({
      success: true,
      data,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch members',
      error: error.message
    });
  }
});

// Get single member
router.get('/:id', (req, res) => {
  try {
    const member = members.find(m => m.id == req.params.id);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }
    res.json({ success: true, data: member });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch member',
      error: error.message
    });
  }
});

// Create member
router.post('/', (req, res) => {
  try {
    const newMember = {
      id: members.length + 1,
      memberId: `MEM-${Date.now()}`,
      ...req.body,
      joinDate: new Date(),
      totalBooksIssued: 0,
      membershipStatus: 'active'
    };
    members.push(newMember);
    res.status(201).json({
      success: true,
      message: 'Member registered successfully',
      data: newMember
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to register member',
      error: error.message
    });
  }
});

// Update member
router.put('/:id', (req, res) => {
  try {
    const member = members.find(m => m.id == req.params.id);
    if (!member) {
      return res.status(404).json({
        success: false,
        message: 'Member not found'
      });
    }
    Object.assign(member, req.body);
    res.json({
      success: true,
      message: 'Member updated successfully',
      data: member
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update member',
      error: error.message
    });
  }
});

module.exports = router;
