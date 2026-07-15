const express = require('express');
const router = express.Router();

// Mock borrowings database
const borrowings = [];

// Get all borrowings
router.get('/', (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let filtered = borrowings;

    if (status) {
      filtered = filtered.filter(b => b.status === status);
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
      message: 'Failed to fetch borrowings',
      error: error.message
    });
  }
});

// Issue book
router.post('/issue', (req, res) => {
  try {
    const { memberId, bookId } = req.body;

    if (!memberId || !bookId) {
      return res.status(400).json({
        success: false,
        message: 'Member ID and Book ID are required'
      });
    }

    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    const borrowing = {
      id: borrowings.length + 1,
      borrowingId: `BOR-${Date.now()}`,
      memberId,
      bookId,
      borrowDate: new Date(),
      dueDate,
      status: 'issued',
      renewalCount: 0
    };

    borrowings.push(borrowing);

    res.status(201).json({
      success: true,
      message: 'Book issued successfully',
      data: borrowing
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to issue book',
      error: error.message
    });
  }
});

// Return book
router.post('/:id/return', (req, res) => {
  try {
    const borrowing = borrowings.find(b => b.id == req.params.id);

    if (!borrowing) {
      return res.status(404).json({
        success: false,
        message: 'Borrowing record not found'
      });
    }

    const returnDate = new Date();
    const daysOverdue = Math.max(0, Math.floor((returnDate - borrowing.dueDate) / (1000 * 60 * 60 * 24)));

    borrowing.returnDate = returnDate;
    borrowing.status = 'returned';

    res.json({
      success: true,
      message: 'Book returned successfully',
      data: {
        borrowing,
        daysOverdue,
        fineAmount: daysOverdue > 0 ? daysOverdue * 10 : 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to process return',
      error: error.message
    });
  }
});

module.exports = router;
