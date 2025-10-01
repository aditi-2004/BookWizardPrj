// import React, { useState, useEffect } from 'react';
// import './Books.css';

// const Books =  () => {
//   const [books, setBooks] = useState([]);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [action, setAction] = useState(null); // 'create', 'edit', or 'delete'
//   const [formData, setFormData] = useState({ title: '', author: '', year: '' });

//   //test code 
 
  
//   useEffect(() => {
//     // In a real application, you would fetch this data from an API
//     setBooks([
//       { id: 1, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
//       { id: 2, title: '1984', author: 'George Orwell', year: 1949 },
//       { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', year: 1813 },
//     ]);
//   }, []);

//   const handleAction = (actionType, book = null) => {
//     setAction(actionType);
//     setSelectedBook(book);
//     if (actionType === 'create') {
//       setFormData({ title: '', author: '', year: '' });
//     } else if (book) {
//       setFormData({ title: book.title, author: book.author, year: book.year });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (action === 'create') {
//       const newBook = { ...formData, id: Date.now() };
//       setBooks([...books, newBook]);
//     } else if (action === 'edit' && selectedBook) {
//       setBooks(books.map(book => book.id === selectedBook.id ? { ...book, ...formData } : book));
//     }
//     setAction(null);
//     setSelectedBook(null);
//     setFormData({ title: '', author: '', year: '' });
//   };

//   const handleDelete = () => {
//     if (selectedBook) {
//       setBooks(books.filter(book => book.id !== selectedBook.id));
//       setAction(null);
//       setSelectedBook(null);
//     }
//   };



//   return (
//     <div className="books-container">
//       <h1>Books Management</h1>
      
//       <div className="books-options">
//         <button onClick={() => handleAction('create')} className="book-option create">Create Book</button>
//       </div>

//       {action && (
//         <div className="book-form-container">
//           <h2>{action === 'create' ? 'Create New Book' : action === 'edit' ? 'Edit Book' : 'Delete Book'}</h2>
//           {action !== 'delete' ? (
//             <form onSubmit={handleSubmit} className="book-form">
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="Title"
//                 required
//               />
//               <input
//                 type="text"
//                 name="author"
//                 value={formData.author}
//                 onChange={handleInputChange}
//                 placeholder="Author"
//                 required
//               />
//               <input
//                 type="number"
//                 name="year"
//                 value={formData.year}
//                 onChange={handleInputChange}
//                 placeholder="Year"
//                 required
//               />
//               <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
//               <button type="button" onClick={() => setAction(null)}>Cancel</button>
//             </form>
//           ) : (
//             <div className="delete-confirmation">
//               <p>Are you sure you want to delete "{selectedBook?.title}"?</p>
//               <button onClick={handleDelete}>Confirm Delete</button>
//               <button onClick={() => setAction(null)}>Cancel</button>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="books-list">
//         <h2>Current Books</h2>
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Author</th>
//               <th>Year</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {books.map(book => (
//               <tr key={book.id}>
//                 <td>{book.title}</td>
//                 <td>{book.author}</td>
//                 <td>{book.year}</td>
//                 <td>
//                   <button onClick={() => handleAction('edit', book)} className="book-action edit">Edit</button>
//                   <button onClick={() => handleAction('delete', book)} className="book-action delete">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Books;

// // src/views/Books.js
// import React, { useState, useEffect } from 'react';
// import './Books.css';

// const Books = () => {
//   const [books, setBooks] = useState([]);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [action, setAction] = useState(null); // 'create', 'edit', or 'delete'
//   const [formData, setFormData] = useState({ title: '', author: '', year: '' });
//   const [error, setError] = useState(null); // Added for error handling

//   useEffect(() => {
//     // Fetch books from the backend
//     const fetchBooks = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/books');
//         if (!response.ok) {
//           throw new Error('Failed to fetch books');
//         }
//         const data = await response.json();
//         setBooks(data.books);
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     fetchBooks();
//   }, []);

//   const handleAction = (actionType, book = null) => {
//     setAction(actionType);
//     setSelectedBook(book);
//     if (actionType === 'create') {
//       setFormData({ title: '', author: '', year: '' });
//     } else if (book) {
//       setFormData({ title: book.title, author: book.author, year: book.year });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (action === 'create') {
//         const response = await fetch('http://localhost:5000/api/books', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(formData),
//         });
//         if (!response.ok) {
//           throw new Error('Failed to create book');
//         }
//         const newBook = await response.json();
//         setBooks([...books, newBook]);
//       } else if (action === 'edit' && selectedBook) {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(formData),
//         });
//         if (!response.ok) {
//           throw new Error('Failed to update book');
//         }
//         const updatedBook = await response.json();
//         setBooks(books.map(book => book._id === selectedBook._id ? updatedBook : book));
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setAction(null);
//       setSelectedBook(null);
//       setFormData({ title: '', author: '', year: '' });
//     }
//   };

//   const handleDelete = async () => {
//     if (selectedBook) {
//       try {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'DELETE',
//         });
//         if (!response.ok) {
//           throw new Error('Failed to delete book');
//         }
//         setBooks(books.filter(book => book._id !== selectedBook._id));
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setAction(null);
//         setSelectedBook(null);
//       }
//     }
//   };

//   return (
//     <div className="books-container">
//       <h1>Books Management<br></br></h1>

//       {error && <p className="error">{error}</p>}

//       <div className="books-options">
//         <button onClick={() => handleAction('create')} className="book-option create">Create Book
//           <br></br>
//         </button>
//       </div>

//       {action && (
//         <div className="book-form-container">
//           <h2>{action === 'create' ? 'Create New Book' : action === 'edit' ? 'Edit Book' : 'Delete Book'}</h2>
//           {action !== 'delete' ? (
//             <form onSubmit={handleSubmit} className="book-form">
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="Title"
//                 required
//               />
//               <input
//                 type="text"
//                 name="author"
//                 value={formData.author}
//                 onChange={handleInputChange}
//                 placeholder="Author"
//                 required
//               />
//               <input
//                 type="number"
//                 name="year"
//                 value={formData.year}
//                 onChange={handleInputChange}
//                 placeholder="Year"
//                 required
//               />
//               <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
//               <button type="button" onClick={() => setAction(null)}>Cancel</button>
//             </form>
//           ) : (
//             <div className="delete-confirmation">
//               <p>Are you sure you want to delete "{selectedBook?.title}"?</p>
//               <button onClick={handleDelete}>Confirm Delete</button>
//               <button onClick={() => setAction(null)}>Cancel</button>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="books-list">
//         <h2>Current Books</h2>
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Author</th>
//               <th>Year</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {books.map(book => (
//               <tr key={book._id}>
//                 <td>{book.title}</td>
//                 <td>{book.author}</td>
//                 <td>{book.year}</td>
//                 <td>
//                   <button onClick={() => handleAction('edit', book)} className="book-action edit">Edit</button>
//                   <button onClick={() => handleAction('delete', book)} className="book-action delete">Delete</button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Books;

// // src/views/Books.js
// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import './Books.css';

// const Books = () => {
//   const location = useLocation();
//   const [books, setBooks] = useState([]);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [action, setAction] = useState(null); // 'create', 'edit', or 'delete'
//   const [formData, setFormData] = useState({ title: '', author: '', year: '' });
//   const [error, setError] = useState(null); // Added for error handling

//   useEffect(() => {
//     // Check if books data is passed through state
//     if (location.state?.books) {
//       setBooks(location.state.books);
//     } else {
//       // Fetch books from the backend if no data is passed through state
//       const fetchBooks = async () => {
//         try {
//           const response = await fetch('http://localhost:5000/api/books');
//           if (!response.ok) {
//             throw new Error('Failed to fetch books');
//           }
//           const data = await response.json();
//           setBooks(data.books);
//         } catch (err) {
//           setError(err.message);
//         }
//       };

//       fetchBooks();
//     }
//   }, [location.state]);

//   const handleAction = (actionType, book = null) => {
//     setAction(actionType);
//     setSelectedBook(book);
//     if (actionType === 'create') {
//       setFormData({ title: '', author: '', year: '' });
//     } else if (book) {
//       setFormData({ title: book.title, author: book.author, year: book.year });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (action === 'create') {
//         const response = await fetch('http://localhost:5000/api/books', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(formData),
//         });
//         if (!response.ok) {
//           throw new Error('Failed to create book');
//         }
//         const newBook = await response.json();
//         setBooks([...books, newBook]);
//       } else if (action === 'edit' && selectedBook) {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(formData),
//         });
//         if (!response.ok) {
//           throw new Error('Failed to update book');
//         }
//         const updatedBook = await response.json();
//         setBooks(books.map(book => book._id === selectedBook._id ? updatedBook : book));
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setAction(null);
//       setSelectedBook(null);
//       setFormData({ title: '', author: '', year: '' });
//     }
//   };

//   const handleDelete = async () => {
//     if (selectedBook) {
//       try {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'DELETE',
//         });
//         if (!response.ok) {
//           throw new Error('Failed to delete book');
//         }
//         setBooks(books.filter(book => book._id !== selectedBook._id));
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setAction(null);
//         setSelectedBook(null);
//       }
//     }
//   };

//   return (
//     <div className="books-container">
//       <h1>Books Management<br></br></h1>

//       {error && <p className="error">{error}</p>}

//       <div className="books-options">
//         <button onClick={() => handleAction('create')} className="book-option create">Create Book
//           <br></br>
//         </button>
//       </div>

//       {action && (
//         <div className="book-form-container">
//           <h2>{action === 'create' ? 'Create New Book' : action === 'edit' ? 'Edit Book' : 'Delete Book'}</h2>
//           {action !== 'delete' ? (
//             <form onSubmit={handleSubmit} className="book-form">
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="Title"
//                 required
//               />
//               <input
//                 type="text"
//                 name="author"
//                 value={formData.author}
//                 onChange={handleInputChange}
//                 placeholder="Author"
//                 required
//               />
//               <input
//                 type="number"
//                 name="year"
//                 value={formData.year}
//                 onChange={handleInputChange}
//                 placeholder="Year"
//                 required
//               />
//               <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
//               <button type="button" onClick={() => setAction(null)}>Cancel</button>
//             </form>
//           ) : (
//             <div className="delete-confirmation">
//               <p>Are you sure you want to delete "{selectedBook?.title}"?</p>
//               <button onClick={handleDelete}>Confirm Delete</button>
//               <button onClick={() => setAction(null)}>Cancel</button>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="books-list">
//         <h2>Current Books</h2>
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Author</th>
//               <th>Year</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {books.map(book => (
//               <tr key={book._id}>
//                 <td>{book.title}</td>
//                 <td>{book.author}</td>
//                 <td>{book.year}</td>
//                 <td>
//                   <button onClick={() => handleAction('edit', book)} className="book-action edit">Edit</button>
// //                   <button onClick={() => handleAction('delete', book)} className="book-action delete">Delete</button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Books;


// // src/views/Books.js




















// import React, { useState, useEffect } from 'react';
// import './Books.css';

// const Books = () => {
//   const [books, setBooks] = useState([]);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [action, setAction] = useState(null); // 'create', 'edit', 'delete'
//   const [formData, setFormData] = useState({ title: '', author: '', year: '' });

//   useEffect(() => {
//     const fetchBooks = async () => {
//       const response = await fetch('http://localhost:5000/api/books');
//       const data = await response.json();
//       setBooks(data.books);
//     };
//     fetchBooks();
//   }, []);

//   const handleAction = (type, book) => {
//     setAction(type);
//     setSelectedBook(book);
//     if (type === 'edit' && book) {
//       setFormData({ title: book.title, author: book.author, year: book.year });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (action === 'create') {
//       // Create book logic
//     } else if (action === 'edit') {
//       // Edit book logic
//     }
//     setAction(null);
//   };

//   const handleDelete = async (bookId) => {
//     // Delete book logic
//     setAction(null);
//   };

//   return (
//     <div className="books-container">
//       <h1>Books Management</h1>
//       <button onClick={() => handleAction('create')}>Create Book</button>
//       <table>
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Author</th>
//             <th>Year</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {books.map((book) => (
//             <tr key={book._id}>
//               <td>{book.title}</td>
//               <td>{book.author}</td>
//               <td>{book.year}</td>
//               <td>
//                 <button onClick={() => handleAction('edit', book)}>Edit</button>
//                 <button onClick={() => handleAction('delete', book)}>Delete</button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//       {action && (
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             value={formData.title}
//             onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//             placeholder="Title"
//           />
//           <input
//             type="text"
//             value={formData.author}
//             onChange={(e) => setFormData({ ...formData, author: e.target.value })}
//             placeholder="Author"
//           />
//           <input
//             type="number"
//             value={formData.year}
//             onChange={(e) => setFormData({ ...formData, year: e.target.value })}
//             placeholder="Year"
//           />
//           <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default Books;



// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import './Books.css';

// const Books = () => {
//   const location = useLocation();
//   const [books, setBooks] = useState([]);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [action, setAction] = useState(null); // 'create', 'edit', or 'delete'
//   const [formData, setFormData] = useState({ title: '', author: '', year: '' });
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBooks = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/books');
//         if (!response.ok) {
//           throw new Error('Failed to fetch books');
//         }
//         const data = await response.json();
//         setBooks(data.books);
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     fetchBooks();
//   }, []);

//   const handleAction = (actionType, book = null) => {
//     setAction(actionType);
//     setSelectedBook(book);
//     if (actionType === 'create') {
//       setFormData({ title: '', author: '', year: '' });
//     } else if (book) {
//       setFormData({ title: book.title, author: book.author, year: book.year });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (action === 'create') {
//         const response = await fetch('http://localhost:5000/api/books', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(formData),
//         });
//         if (!response.ok) {
//           throw new Error('Failed to create book');
//         }
//         const newBook = await response.json();
//         setBooks([...books, newBook]);
//       } else if (action === 'edit' && selectedBook) {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify(formData),
//         });
//         if (!response.ok) {
//           throw new Error('Failed to update book');
//         }
//         const updatedBook = await response.json();
//         setBooks(books.map(book => book._id === selectedBook._id ? updatedBook : book));
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setAction(null);
//       setSelectedBook(null);
//       setFormData({ title: '', author: '', year: '' });
//     }
//   };

//   const handleDelete = async () => {
//     if (selectedBook) {
//       try {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'DELETE',
//         });
//         if (!response.ok) {
//           throw new Error('Failed to delete book');
//         }
//         setBooks(books.filter(book => book._id !== selectedBook._id));
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setAction(null);
//         setSelectedBook(null);
//       }
//     }
//   };

//   return (
//     <div className="books-container">
//       <h1>Books Management<br /></h1>

//       {error && <p className="error">{error}</p>}

//       <div className="books-options">
//         {action === null && (
//           <button onClick={() => handleAction('create')} className="book-option create">Create Book<br /></button>
//         )}
//       </div>

//       {action && (
//         <div className="book-form-container">
//           <h2>{action === 'create' ? 'Create New Book' : action === 'edit' ? 'Edit Book' : 'Delete Book'}</h2>
//           {action !== 'delete' ? (
//             <form onSubmit={handleSubmit} className="book-form">
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="Title"
//                 required
//               />
//               <input
//                 type="text"
//                 name="author"
//                 value={formData.author}
//                 onChange={handleInputChange}
//                 placeholder="Author"
//                 required
//               />
//               <input
//                 type="number"
//                 name="year"
//                 value={formData.year}
//                 onChange={handleInputChange}
//                 placeholder="Year"
//                 required
//               />
//               <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
//               <button type="button" onClick={() => setAction(null)}>Cancel</button>
//             </form>
//           ) : (
//             <div className="delete-confirmation">
//               <p>Are you sure you want to delete "{selectedBook?.title}"?</p>
//               <button onClick={handleDelete}>Confirm Delete</button>
//               <button onClick={() => setAction(null)}>Cancel</button>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="books-list">
//         <h2>Current Books</h2>
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Author</th>
//               <th>Year</th>
//               {action === null && <th>Actions</th>}
//             </tr>
//           </thead>
//           <tbody>
//             {books.map(book => (
//               <tr key={book._id}>
//                 <td>{book.title}</td>
//                 <td>{book.author}</td>
//                 <td>{book.year}</td>
//                 {action === null && (
//                   <td>
//                     <button onClick={() => handleAction('edit', book)} className="book-action edit">Edit</button>
//                     <button onClick={() => handleAction('delete', book)} className="book-action delete">Delete</button>
//                   </td>
//                 )}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Books;







// import React, { useState, useEffect } from 'react';
// import { useLocation } from 'react-router-dom';
// import './Books.css';

// const Books = () => {
//   const location = useLocation();
//   const [books, setBooks] = useState([]);
//   const [selectedBook, setSelectedBook] = useState(null);
//   const [action, setAction] = useState(null); // 'create', 'edit', or 'delete'
//   const [formData, setFormData] = useState({ title: '', author: '', year: '' });
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchBooks = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/books');
//         if (!response.ok) {
//           throw new Error('Failed to fetch books');
//         }
//         const data = await response.json();
//         setBooks(data.books);
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     fetchBooks();
//   }, []);

//   const handleAction = (actionType, book = null) => {
//     setAction(actionType);
//     setSelectedBook(book);
//     if (actionType === 'create') {
//       setFormData({ title: '', author: '', year: '' });
//     } else if (book) {
//       setFormData({ title: book.title, author: book.author, year: book.year });
//     }
//   };

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError(null); // Clear previous errors
//     try {
//       const response = await fetch(`http://localhost:5000/api/books${action === 'edit' ? `/${selectedBook._id}` : ''}`, {
//         method: action === 'create' ? 'POST' : 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(formData),
//       });

//       if (!response.ok) {
//         const errorResponse = await response.json(); // Try to parse the error response
//         throw new Error(errorResponse.message || 'Failed to create/update book');
//       }

//       const bookData = await response.json();

//       if (action === 'create') {
//         setBooks([...books, bookData]);
//       } else if (action === 'edit') {
//         setBooks(books.map(book => book._id === selectedBook._id ? bookData : book));
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setAction(null);
//       setSelectedBook(null);
//       setFormData({ title: '', author: '', year: '' });
//     }
//   };

//   const handleDelete = async () => {
//     if (selectedBook) {
//       try {
//         const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
//           method: 'DELETE',
//         });
//         if (!response.ok) {
//           throw new Error('Failed to delete book');
//         }
//         setBooks(books.filter(book => book._id !== selectedBook._id));
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setAction(null);
//         setSelectedBook(null);
//       }
//     }
//   };

//   return (
//     <div className="books-container">
//       <h1>Books Management</h1>

//       {error && <p className="error">{error}</p>}

//       <div className="books-options">
//         {action === null && (
//           <button onClick={() => handleAction('create')} className="book-option create">Create Book</button>
//         )}
//       </div>

//       {action && (
//         <div className="book-form-container">
//           <h2>{action === 'create' ? 'Create New Book' : action === 'edit' ? 'Edit Book' : 'Delete Book'}</h2>
//           {action !== 'delete' ? (
//             <form onSubmit={handleSubmit} className="book-form">
//               <input
//                 type="text"
//                 name="title"
//                 value={formData.title}
//                 onChange={handleInputChange}
//                 placeholder="Title"
//                 required
//               />
//               <input
//                 type="text"
//                 name="author"
//                 value={formData.author}
//                 onChange={handleInputChange}
//                 placeholder="Author"
//                 required
//               />
//               <input
//                 type="number"
//                 name="year"
//                 value={formData.year}
//                 onChange={handleInputChange}
//                 placeholder="Year"
//                 required
//               />
//               <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
//               <button type="button" onClick={() => setAction(null)}>Cancel</button>
//             </form>
//           ) : (
//             <div className="delete-confirmation">
//               <p>Are you sure you want to delete "{selectedBook?.title}"?</p>
//               <button onClick={handleDelete}>Confirm Delete</button>
//               <button onClick={() => setAction(null)}>Cancel</button>
//             </div>
//           )}
//         </div>
//       )}

//       <div className="books-list">
//         <h2>Current Books</h2>
//         <table>
//           <thead>
//             <tr>
//               <th>Title</th>
//               <th>Author</th>
//               <th>Year</th>
//               {action === null && <th>Actions</th>}
//             </tr>
//           </thead>
//           <tbody>
//             {books.map(book => (
//               <tr key={book._id}>
//                 <td>{book.title}</td>
//                 <td>{book.author}</td>
//                 <td>{book.year}</td>
//                 {action === null && (
//                   <td>
//                     <button onClick={() => handleAction('edit', book)} className="book-action edit">Edit</button>
//                     <button onClick={() => handleAction('delete', book)} className="book-action delete">Delete</button>
//                   </td>
//                 )}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Books;

















import React, { useState, useEffect } from 'react';
import './Books.css';

const Books = () => {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [action, setAction] = useState(null); // 'create', 'edit', or 'delete'
  const [formData, setFormData] = useState({ title: '', author: '', year: '', description: '', genre: '' });
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/books');
        if (!response.ok) {
          throw new Error('Failed to fetch books');
        }
        const data = await response.json();
        setBooks(data.books);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchBooks();
  }, []);

  const handleAction = (actionType, book = null) => {
    setAction(actionType);
    setSelectedBook(book);
    if (actionType === 'create') {
      setFormData({ title: '', author: '', year: '', description: '', genre: '' });
    } else if (book) {
      setFormData({ title: book.title, author: book.author, year: book.year, description: book.description, genre: book.genre });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null); // Clear previous errors
    try {
      const response = await fetch(`http://localhost:5000/api/books${action === 'edit' ? `/${selectedBook._id}` : ''}`, {
        method: action === 'create' ? 'POST' : 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorResponse = await response.json(); // Try to parse the error response
        throw new Error(errorResponse.message || 'Failed to create/update book');
      }

      const bookData = await response.json();

      if (action === 'create') {
        setBooks([...books, bookData]);
      } else if (action === 'edit') {
        setBooks(books.map(book => book._id === selectedBook._id ? bookData : book));
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setAction(null);
      setSelectedBook(null);
      setFormData({ title: '', author: '', year: '', description: '', genre: '' });
    }
  };

  const handleDelete = async () => {
    if (selectedBook) {
      try {
        const response = await fetch(`http://localhost:5000/api/books/${selectedBook._id}`, {
          method: 'DELETE',
        });
        if (!response.ok) {
          throw new Error('Failed to delete book');
        }
        setBooks(books.filter(book => book._id !== selectedBook._id));
      } catch (err) {
        setError(err.message);
      } finally {
        setAction(null);
        setSelectedBook(null);
      }
    }
  };

  return (
    <div className="books-container">
      <h1>Books Management</h1>

      {error && <p className="error">{error}</p>}

      <div className="books-options">
        {action === null && (
          <button onClick={() => handleAction('create')} className="book-option create">Create Book</button>
        )}
      </div>

      {action && (
        <div className="book-form-container">
          <h2>{action === 'create' ? 'Create New Book' : action === 'edit' ? 'Edit Book' : 'Delete Book'}</h2>
          {action !== 'delete' ? (
            <form onSubmit={handleSubmit} className="book-form">
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Title"
                required
              />
              <input
                type="text"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                placeholder="Author"
                required
              />
              <input
                type="number"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                placeholder="Year"
                required
              />
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Description"
                required
              />
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleInputChange}
                placeholder="Genre"
              />
              <button type="submit">{action === 'create' ? 'Create' : 'Update'}</button>
              <button type="button" onClick={() => setAction(null)}>Cancel</button>
            </form>
          ) : (
            <div className="delete-confirmation">
              <p>Are you sure you want to delete "{selectedBook?.title}"?</p>
              <button onClick={handleDelete}>Confirm Delete</button>
              <button onClick={() => setAction(null)}>Cancel</button>
            </div>
          )}
        </div>
      )}

      <div className="books-list">
        <h2>Current Books</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Year</th>
              <th>Description</th>
              <th>Genre</th>
              {action === null && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.year}</td>
                <td>{book.description}</td>
                <td>{book.genre}</td>
                {action === null && (
                  <td>
                    <button onClick={() => handleAction('edit', book)} className="book-action edit">Edit</button>
                    <button onClick={() => handleAction('delete', book)} className="book-action delete">Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Books;
