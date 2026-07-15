const express = require('express');
const router = express.Router();

// Mock books database
const books = [
  {
    id: 1,
    isbn: '978-0-123456-78-9',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    language: 'English',
    publisher: 'Scribner',
    publicationYear: 1925,
    totalCopies: 5,
    availableCopies: 3,
    description: 'A classic American novel set in the Jazz Age',
    isActive: true
  }
];

// Get all books
router.get('/', (req, res) => {
  try {
    const { search, genre, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let filtered = books.filter(b => b.isActive);

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(b => 
        b.title.toLowerCase().includes(searchLower) ||
        b.author.toLowerCase().includes(searchLower) ||
        b.isbn.includes(search)
      );
    }

    if (genre) {
      filtered = filtered.filter(b => b.genre === genre);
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
      message: 'Failed to fetch books',
      error: error.message
    });
  }
});

// Get single book
router.get('/:id', (req, res) => {
  try {
    const book = books.find(b => b.id == req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    res.json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch book',
      error: error.message
    });
  }
});

// Create book
router.post('/', (req, res) => {
  try {
    const newBook = {
      id: books.length + 1,
      ...req.body,
      isActive: true
    };
    books.push(newBook);
    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: newBook
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create book',
      error: error.message
    });
  }
});

// Update book
router.put('/:id', (req, res) => {
  try {
    const book = books.find(b => b.id == req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    Object.assign(book, req.body);
    res.json({
      success: true,
      message: 'Book updated successfully',
      data: book
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update book',
      error: error.message
    });
  }
});

// Delete book
router.delete('/:id', (req, res) => {
  try {
    const book = books.find(b => b.id == req.params.id);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }
    book.isActive = false;
    res.json({
      success: true,
      message: 'Book deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete book',
      error: error.message
    });
  }
});

module.exports = router;
