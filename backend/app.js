// const express = require('express')
// const mongoose = require('mongoose')
// const cors = require('cors')
// const bodyParser = require('body-parser')
// require('dotenv').config()

// const bookRoutes = require('../backend/routes/bookRoutes.js'); 


// const app = express()

// // Middleware
// app.use(cors())
// app.use(bodyParser.json())

// // Routes
// app.use('/api', bookRoutes)

// // Connect to MongoDB
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log('Connected to MongoDB')
//     app.listen(process.env.PORT, () => {
//       console.log(`Server running on port ${process.env.PORT}`)
//     })
//   })
//   .catch((err) => console.error(err))



  
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// require('dotenv').config();

// const bookRoutes = require('./routes/bookRoutes.js'); // Your existing routes

// const app = express();

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Existing Routes
// app.use('/api', bookRoutes);

// // Route to get books for BrowseBooks
// const browseBooksData = [
//   {
//     "id": 1,
//     "title": "The Great Gatsby",
//     "author": "F. Scott Fitzgerald",
//     "description": "A novel about the American dream set in the 1920s.",
//     "genre": "Fiction",
//     "publishedYear": 1925
//   },
//   {
//     "id": 2,
//     "title": "To Kill a Mockingbird",
//     "author": "Harper Lee",
//     "description": "A story of racial injustice and moral growth in the American South.",
//     "genre": "Fiction",
//     "publishedYear": 1960
//   },
//   // Add more books as needed
// ];

// app.get('/api/browsebooks', (req, res) => {
//   res.json(browseBooksData);
// });

// // Connect to MongoDB and start server
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log('Connected to MongoDB');
//     app.listen(process.env.PORT, () => {
//       console.log(`Server running on port ${process.env.PORT}`);
//     });
//   })
//   .catch((err) => console.error(err));





// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// require('dotenv').config();

// const bookRoutes = require('./routes/bookRoutes.js'); // Your existing routes

// const app = express();

// // Middleware
// app.use(cors());
// app.use(bodyParser.json());

// // Existing Routes
// app.use('/api', bookRoutes);

// // Route to get books for BrowseBooks
// const browseBooksData = [
//   {
//     "id": 1,
//     "title": "The Great Gatsby",
//     "author": "F. Scott Fitzgerald",
//     "description": "A novel about the American dream set in the 1920s.",
//     "genre": "Fiction",
//     "publishedYear": 1925
//   },
//   {
//     "id": 2,
//     "title": "To Kill a Mockingbird",
//     "author": "Harper Lee",
//     "description": "A story of racial injustice and moral growth in the American South.",
//     "genre": "Fiction",
//     "publishedYear": 1960
//   },
//   // Add more books as needed
// ];

// app.get('/api/browsebooks', (req, res) => {
//   res.json(browseBooksData);
// });

// // Connect to MongoDB and start server
// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(() => {
//     console.log('Connected to MongoDB');
//     app.listen(process.env.PORT, () => {
//       console.log(`Server running on port ${process.env.PORT}`);
//     });
//   })
//   .catch((err) => console.error(err));
















const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const bookRoutes = require('./routes/bookRoutes.js');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Existing Routes
app.use('/api', bookRoutes);

// Connect to MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((err) => console.error(err));

