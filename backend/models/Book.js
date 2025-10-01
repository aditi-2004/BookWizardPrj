// const mongoose = require('mongoose')

// const bookSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   author: {
//     type: String,
//     required: true,
//   },
//   description:{
//     type: String,
//     required: true,
//   },
//   genre: String,
//   publishedYear: Number,
// })

// const Book = mongoose.model('Book', bookSchema)

// module.exports = Book




// // models/Book.js



// const mongoose = require('mongoose');

// const BookSchema = new mongoose.Schema({
//   title: {
//     type: String,
//     required: true,
//   },
//   author: {
//     type: String,
//     required: true,
//   },
//   Description:{
//         type: String,
//         required: true,
//       },
//   year: {
//     type: Number,
//     required: true,
//   },
//   genre : String

// });

// module.exports = mongoose.model('Book', BookSchema);



const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  description: {  // Ensure "description" is spelled correctly here
    type: String,
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  genre: {
    type: String,
  }
});

module.exports = mongoose.model('Book', BookSchema);
