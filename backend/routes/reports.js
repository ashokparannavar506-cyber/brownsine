const express = require('express');
const router = express.Router();

// Dashboard statistics
router.get('/dashboard', (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        totalBooks: 150,
        totalMembers: 45,
        activeBorrowings: 28,
        overdueBooks: 5,
        pendingFines: 3
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard data',
      error: error.message
    });
  }
});

// Top borrowed books
router.get('/top-books', (req, res) => {
  try {
    res.json({
      success: true,
      data: [
        { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', borrowCount: 15 },
        { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', borrowCount: 12 },
        { id: 3, title: '1984', author: 'George Orwell', borrowCount: 10 }
      ]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch top books',
      error: error.message
    });
  }
});

// Member activity
router.get('/member-activity/:memberId', (req, res) => {
  try {
    res.json({
      success: true,
      data: [
        { id: 1, bookTitle: 'The Great Gatsby', borrowDate: '2026-07-01', dueDate: '2026-07-15', status: 'returned' },
        { id: 2, bookTitle: 'To Kill a Mockingbird', borrowDate: '2026-07-10', dueDate: '2026-07-24', status: 'issued' }
      ]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch member activity',
      error: error.message
    });
  }
});

// Pending fines
router.get('/pending-fines', (req, res) => {
  try {
    res.json({
      success: true,
      data: [
        { id: 1, memberName: 'John Doe', amount: 50, daysOverdue: 5, reason: 'Book returned 5 days late' },
        { id: 2, memberName: 'Jane Smith', amount: 30, daysOverdue: 3, reason: 'Book returned 3 days late' }
      ]
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch pending fines',
      error: error.message
    });
  }
});

module.exports = router;
