// import React, { useState, useEffect } from 'react';
// import './Author.css'; // Make sure to create this CSS file for styling

// const Author = () => {
//   const [authors, setAuthors] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAuthors = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/authors');
//         if (!response.ok) {
//           throw new Error('Failed to fetch authors');
//         }
//         const data = await response.json();
//         setAuthors(data.authors);
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     fetchAuthors();
//   }, []);

//   return (
//     <div className="authors-container">
//       <h1>Available Authors</h1>
//       {error && <p className="error">{error}</p>}
//       <div className="authors-list">
//         {authors.length > 0 ? (
//           authors.map(author => (
//             <div key={author._id} className="author-card">
//               <img src={author.image} alt={author.name} className="author-image" />
//               <h2 className="author-name">{author.name}</h2>
//               <p className="author-bio">{author.bio}</p>
//             </div>
//           ))
//         ) : (
//           <p>No authors available.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Author;
// import React, { useState, useEffect } from 'react';
// import './Author.css'; // Ensure you have this CSS file for styling

// const Authors = () => {
//   const [authors, setAuthors] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAuthors = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/authors'); // Adjust the URL as needed
//         if (!response.ok) {
//           throw new Error('Failed to fetch authors');
//         }
//         const data = await response.json();
//         setAuthors(data.authors);
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     fetchAuthors();
//   }, []);

//   return (
//     <div className="authors-container">
//       <h1>Available Authors</h1>

//       {error && <p className="error">{error}</p>}

//       {authors.length === 0 ? (
//         <p>No authors available.</p>
//       ) : (
//         <ul>
//           {authors.map(author => (
//             <li key={author._id}>{author.name}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// // export default Authors;
// import React, { useState, useEffect } from 'react';
// import './Author.css'; // Ensure you have this CSS file for styling

// const Author = () => {
//   const [authors, setAuthors] = useState([]);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAuthors = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/authors'); // Adjust the URL as needed
//         if (!response.ok) {
//           throw new Error('Failed to fetch authors');
//         }
//         const data = await response.json();
//         setAuthors(data.authors);
//       } catch (err) {
//         setError(err.message);
//       }
//     };

//     fetchAuthors();
//   }, []);

//   return (
//     <div className="authors-container">
//       <h1>Available Authors</h1>

//       {error && <p className="error">{error}</p>}

//       {authors.length === 0 ? (
//         <p>No authors available.</p>
//       ) : (
//         <ul>
//           {authors.map((author) => (
//             <li key={author.id}>
//               {author.name} {/* Adjust according to your data structure */}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };

// export default Author;



import React, { useState, useEffect } from 'react';
import './Author.css'; // Ensure you have this CSS file for styling

const Author = () => {
  const [authors, setAuthors] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/authors'); // Adjust the URL as needed
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        if (!data.authors) {
          throw new Error('Unexpected response structure');
        }
        setAuthors(data.authors);
      } catch (err) {
        console.error('Error fetching authors:', err);
        setError(err.message);
      }
    };

    fetchAuthors();
  }, []);

  return (
    <div className="authors-container">
      <h1>Available Authors</h1>

      {error && <p className="error">Failed to fetch authors: {error}</p>}

      {authors.length === 0 ? (
        <p>No authors available.</p>
      ) : (
        <ul>
          {authors.map((author) => (
            <li key={author.id}>
              {author.name} {/* Adjust according to your data structure */}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Author;
