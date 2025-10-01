// // import React from 'react';
// // import { useLocation } from 'react-router-dom';

// // const BrowseBooks = () => {
// //   const location = useLocation();
// //   const books = location.state?.books || [];

// //   return (
// //     <div className="browse-books-container">
// //       <h1>Browse Books</h1>
// //       {books.length > 0 ? (
// //         <ul className="book-list">
// //           {books.map((book, index) => (
// //             <li key={index} className="book-item">{book.title}</li>
// //           ))}
// //         </ul>
// //       ) : (
// //         <p>No books available at the moment.</p>
// //       )}
// //     </div>
// //   );
// // };

// // export default BrowseBooks;




// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

// const BrowseBooks = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBooks = async () => {
//       if (location.state?.books) {
//         setBooks(location.state.books);
//         setLoading(false);
//       } else {
//         try {
//           const response = await fetch('http://localhost:5000/api/books/');
//           if (!response.ok) {
//             throw new Error('Failed to fetch books');
//           }
//           const data = await response.json();
//           setBooks(data);
//         } catch (err) {
//           setError(err.message);
//         } finally {
//           setLoading(false);
//         }
//       }
//     };

//     fetchBooks();
//   }, [location.state]);

//   if (loading) {
//     return <div>Loading books...</div>;
//   }

//   if (error) {
//     return (
//       <div>
//         <h1>Error</h1>
//         <p>{error}</p>
//         <button onClick={() => navigate('/')}>Go back to home</button>
//       </div>
//     );
//   }

//   return (
//     <div className="browse-books-container">
//       <h1>Browse Books</h1>
//       {books.length > 0 ? (
//         <ul className="book-list">
//           {books.map((book, index) => (
//             <li key={index} className="book-item">
//               <h3>{book.title}</h3>
//               <p>Author: {book.author}</p>
//               <p>Genre: {book.genre}</p>
//               {/* Add more book details as needed */}
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at the moment.</p>
//       )}
//       <button onClick={() => navigate('/')}>Back to Home</button>
//     </div>
//   );
// };

// export default BrowseBooks;

// import React from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import './BrowseBooks.css';

// const BrowseBooks = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const books = location.state?.books || [];

//   return (
//     <div className="browse-books-container">
//       <h1>Browse Books</h1>
//       {books.length > 0 ? (
//         <ul className="book-list">
//           {books.map((book) => (
//             <li key={book.id} className="book-item">
//               <h3>{book.title}</h3>
//               <p><span>Author:</span> {book.author}</p>
//               <p><span>Genre:</span> {book.genre || 'N/A'}</p>
//               <p className="description">{book.description}</p>
//               <p className="published-year"><span>Published Year:</span> {book.publishedYear || 'Unknown'}</p>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at the moment.</p>
//       )}
//       <button onClick={() => navigate('/')}>Back to Home</button>
//     </div>
//   );
// };

// export default BrowseBooks;





// import React from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';
// import './BrowseBooks.css';

// const BrowseBooks = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const books = location.state?.books || [];

//   return (
//     <div className="browse-books-container">
//       <h1>Browse Books</h1>
//       {books.length > 0 ? (
//         <ul className="book-list">
//           {books.map((book) => (
//             <li key={book.id} className="book-item">
//               <h3>{book.title}</h3>
//               <p><span>Author:</span> {book.author}</p>
//               <p><span>Genre:</span> {book.genre || 'N/A'}</p>
//               <p className="description">{book.description}</p>
//               <p className="published-year"><span>Published Year:</span> {book.publishedYear || 'Unknown'}</p>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at the moment.</p>
//       )}
//       <button onClick={() => navigate('/')}>Back to Home</button>
//     </div>
//   );
// };

// export default BrowseBooks;





// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './BrowseBooks.css';

// const BrowseBooks = () => {
//   const [books, setBooks] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchBooks = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/browsebooks');


//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }
//         const data = await response.json();
//         setBooks(data);
//       } catch (error) {
//         console.error('Error fetching books:', error);
//         setError('Failed to fetch books. Please try again.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchBooks();
//   }, []);

//   return (
//     <div className="browse-books-container">
//       <h1>Browse Books</h1>
//       {loading ? (
//         <p>Loading...</p>
//       ) : error ? (
//         <p className="error-message">{error}</p>
//       ) : books.length > 0 ? (
//         <ul className="book-list">
//           {books.map((book) => (
//             <li key={book.id} className="book-item">
//               <h3>{book.title}</h3>
//               <p><span>Author:</span> {book.author}</p>
//               <p><span>Genre:</span> {book.genre || 'N/A'}</p>
//               <p className="description">{book.description}</p>
//               <p className="published-year"><span>Published Year:</span> {book.publishedYear || 'Unknown'}</p>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at the moment.</p>
//       )}
//       <button onClick={() => navigate('/')}>Back to Home</button>
//     </div>
//   );
// };

// export default BrowseBooks;





// import React, { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom'; // Import useLocation to access passed state
// import './BrowseBooks.css';

// const BrowseBooks = () => {
//   const location = useLocation();
//   const [books, setBooks] = useState(location.state?.books || []); // Use passed books or initialize as empty
//   const [loading, setLoading] = useState(!location.state?.books); // Avoid loading if books are passed
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (!location.state?.books) { // Fetch only if no books were passed
//       const fetchBooks = async () => {
//         try {
//           const response = await fetch('http://localhost:5000/api/browsebooks');
//           if (!response.ok) {
//             throw new Error(`HTTP error! Status: ${response.status}`);
//           }
//           const data = await response.json();
//           setBooks(data);
//         } catch (error) {
//           console.error('Error fetching books:', error);
//           setError('Failed to fetch books. Please try again.');
//         } finally {
//           setLoading(false);
//         }
//       };

//       fetchBooks();
//     }
//   }, [location.state?.books]);

//   return (
//     <div className="browse-books-container">
//       <h1>Browse Books</h1>
//       {loading ? (
//         <p>Loading...</p>
//       ) : error ? (
//         <p className="error-message">{error}</p>
//       ) : books.length > 0 ? (
//         <ul className="book-list">
//           {books.map((book) => (
//             <li key={book.id} className="book-item">
//               <h3>{book.title}</h3>
//               <p><span>Author:</span> {book.author}</p>
//               <p><span>Genre:</span> {book.genre || 'N/A'}</p>
//               <p className="description">{book.description}</p>
//               <p className="published-year"><span>Published Year:</span> {book.publishedYear || 'Unknown'}</p>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at the moment.</p>
//       )}
//       <button onClick={() => navigate('/')}>Back to Home</button>
//     </div>
//   );
// };

// export default BrowseBooks;








// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const BrowseBooks = () => {
//   const [books, setBooks] = useState([]); // Initialize as an empty array

//   useEffect(() => {
//     axios.get('http://localhost:5000/books') // Make sure the URL is correct
//       .then(response => {
//         if (Array.isArray(response.data)) {
//           setBooks(response.data);
//         } else {
//           console.error('Expected an array but got:', response.data);
//           setBooks([]); // Handle case where data isn't an array
//         }
//       })
//       .catch(error => {
//         console.error('Error fetching books:', error);
//         setBooks([]); // Handle error by setting books to an empty array
//       });
//   }, []);

//   return (
//     <div>
//       <h1>Browse Books</h1>
//       {books.length > 0 ? (
//         <ul>
//           {books.map((book) => (
//             <li key={book.id}>{book.title}</li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at this moment.</p>
//       )}
//     </div>
//   );
// };

// export default BrowseBooks;

// import React, { useState, useEffect } from 'react';
// import './BrowseBooks.css';

// const BrowseBooks = () => {
//   const [books, setBooks] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBooks = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/books');
//         if (!response.ok) {
//           throw new Error('Failed to fetch books');
//         }
//         const data = await response.json();
//         setBooks(data.books); // Adjust based on your API response
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchBooks();
//   }, []);

//   if (isLoading) {
//     return <p>Loading...</p>;
//   }

//   if (error) {
//     return <p className="error-message">{error}</p>;
//   }

//   return (
//     <div className="browse-books-container">
//       <h1>Browse Books:-</h1>
//       {books.length > 0 ? (
//         <ul className="book-list">
//           {books.map((book) => (
//             <li key={book._id} className="book-item">
//               <h3>{book.title}</h3>
//               <p><span>Author:</span> {book.author}</p>
//               <p><span>Published Year:</span> {book.year}</p>
//               <p><span>Description:</span> {book.description}</p>
//             </li>
//           ))}
//         </ul>
//       ) : (
//         <p>No books available at this moment.</p>
//       )}
//     </div>
//   );
// };

// export default BrowseBooks;





import React, { useState, useEffect } from 'react';
import './BrowseBooks.css';

const BrowseBooks = () => {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/books');
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        const data = await response.json();
        setBooks(data.books); // Adjust based on your API response
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

  return (
    <div className="browse-books-container">
      <h1>Browse Books:</h1>
      {books.length > 0 ? (
        <ul className="book-list">
          {books.map((book) => (
            <li key={book._id} className="book-item">
              <h3>{book.title}</h3>
              <p><span>Author:</span> {book.author}</p>
              <p><span>Published Year:</span> {book.year}</p>
              <p><span>Description:</span> {book.description}</p> {/* Display description */}
              <p><span>Genre:</span> {book.genre}</p> {/* Display genre */}
            </li>
          ))}
        </ul>
      ) : (
        <p>No books available at this moment.</p>
      )}
    </div>
  );
};

export default BrowseBooks;
