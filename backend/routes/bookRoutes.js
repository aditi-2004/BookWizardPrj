const express = require('express');
const Book = require('../models/Book');
const router = express.Router();

// Add a new book
router.post('/books', async (req, res) => {
  try {
    const newBook = new Book(req.body);
    await newBook.save();
    res.status(201).json(newBook);
  } catch (err) {
    res.status(400).json({ message: 'Failed to create book', error: err.message });
  }
});

// Get all books
router.get('/books', async (req, res) => {
  try {
    const books = await Book.find();
    res.json({ books });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch books', error: err.message });
  }
});

// Get a single book by ID
router.get('/books/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch book', error: err.message });
  }
});

// Update a book
router.put('/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json(book);
  } catch (err) {
    res.status(400).json({ message: 'Failed to update book', error: err.message });
  }
});

// Delete a book
router.delete('/books/:id', async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete book', error: err.message });
  }
});

module.exports = router;

// const express = require('express');
// const router = express.Router();
// const bookController = require('../controllers/bookController');

// // Route to add a new book
// router.post('/books', bookController.addBook);

// // Route to get all books
// router.get('/books', bookController.getAllBooks);

// // Route to get a single book by ID
// router.get('/books/:id', bookController.getBookById);

// // Route to update a book
// router.put('/books/:id', bookController.updateBook);

// // Route to delete a book
// router.delete('/books/:id', bookController.deleteBook);

// module.exports = router;
