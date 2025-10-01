// // import React from 'react';
// // import PropTypes from 'prop-types';
// // import { useNavigate } from 'react-router-dom';
// // import './cta.css';

// // const CTA = (props) => {
// //   const navigate = useNavigate();

// //   const handleBrowseBooks = async () => {
// //     try {
// //       // Fetch books from the backend
// //       const response = await fetch('http://localhost:5000/api/books/');
// //       if (!response.ok) {
// //         throw new Error('Failed to fetch books');
// //       }
// //       const books = await response.json();
      
// //       // Store the fetched books in localStorage
// //       localStorage.setItem('fetchedBooks', JSON.stringify(books));
      
// //       // Navigate to a new, separate Browse Books page
// //       navigate('/browse-books');
// //     } catch (error) {
// //       console.error('Error fetching books:', error);
// //       // Handle errors here (e.g., show an error message to the user)
// //     }
// //   };

// //   return (
// //     <div className="thq-section-padding">
// //       <div className="thq-section-max-width">
// //         <div className="cta-accent2-bg">
// //           <div className="cta-accent1-bg">
// //             <div className="cta-container2">
// //               <div className="cta-content">
// //                 <span className="thq-heading-2">{props.heading1}</span>
// //                 <p className="thq-body-large">{props.content1}</p>
// //               </div>
// //               <div className="cta-actions">
// //                 <button 
// //                   type="button" 
// //                   className="thq-button-filled cta-button"
// //                   onClick={handleBrowseBooks}
// //                 >
// //                   {props.action1}
// //                 </button>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // CTA.defaultProps = {
// //   heading1: 'Discover our vast collection of books',
// //   content1: 'Explore a wide range of genres and authors in our bookstore. Find your next favorite read today!',
// //   action1: 'Browse Books',
// // }

// // CTA.propTypes = {
// //   heading1: PropTypes.string,
// //   content1: PropTypes.string,
// //   action1: PropTypes.string,
// // }

// // export default CTA;



// import React from 'react';
// import PropTypes from 'prop-types';
// import { useNavigate } from 'react-router-dom';
// import './cta.css';

// const CTA = (props) => {
//   const navigate = useNavigate();

//   const handleBrowseBooks = async () => {
//     try {
//       // Fetch books from the backend
//       const response = await fetch('http://localhost:5000/api/books/');
//       if (!response.ok) {
//         throw new Error('Failed to fetch books');
//       }
//       const books = await response.json();
      
//       // Navigate to the BrowseBooks page and pass the fetched books
//       navigate('/browse-books', { state: { books } });
//     } catch (error) {
//       console.error('Error fetching books:', error);
//       // Handle errors here (e.g., show an error message to the user)
//     }
//   };

//   return (
//     <div className="thq-section-padding">
//       <div className="thq-section-max-width">
//         <div className="cta-accent2-bg">
//           <div className="cta-accent1-bg">
//             <div className="cta-container2">
//               <div className="cta-content">
//                 <span className="thq-heading-2">{props.heading1}</span>
//                 <p className="thq-body-large">{props.content1}</p>
//               </div>
//               <div className="cta-actions">
//                 <button 
//                   type="button" 
//                   className="thq-button-filled cta-button"
//                   onClick={handleBrowseBooks}
//                 >
//                   {props.action1}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// CTA.defaultProps = {
//   heading1: 'Discover our vast collection of books',
//   content1: 'Explore a wide range of genres and authors in our bookstore. Find your next favorite read today!',
//   action1: 'Browse Books',
// }

// CTA.propTypes = {
//   heading1: PropTypes.string,
//   content1: PropTypes.string,
//   action1: PropTypes.string,
// }

// export default CTA;


// import React, { useState } from 'react';
// import PropTypes from 'prop-types';
// import { useNavigate } from 'react-router-dom';
// import './cta.css';

// const CTA = (props) => {
//   const navigate = useNavigate();
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);

//   const handleBrowseBooks = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       // Fetch books from the backend
//       const response = await fetch('http://localhost:5000/api/books/');
//       if (!response.ok) {
//         throw new Error('Failed to fetch books');
//       }
//       const books = await response.json();
      
//       // Navigate to the BrowseBooks page and pass the fetched books
//       navigate('/browse-books', { state: { books } });
//     } catch (error) {
//       console.error('Error fetching books:', error);
//       setError('Failed to fetch books. Please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="thq-section-padding">
//       <div className="thq-section-max-width">
//         <div className="cta-accent2-bg">
//           <div className="cta-accent1-bg">
//             <div className="cta-container2">
//               <div className="cta-content">
//                 <span className="thq-heading-2">{props.heading1}</span>
//                 <p className="thq-body-large">{props.content1}</p>
//               </div>
//               <div className="cta-actions">
//                 <button 
//                   type="button" 
//                   className="thq-button-filled cta-button"
//                   onClick={handleBrowseBooks}
//                   disabled={isLoading}
//                 >
//                   {isLoading ? 'Loading...' : props.action1}
//                 </button>
//               </div>
//               {error && <p className="error-message">{error}</p>}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// CTA.defaultProps = {
//   heading1: 'Discover our vast collection of books',
//   content1: 'Explore a wide range of genres and authors in our bookstore. Find your next favorite read today!',
//   action1: 'Browse Books',
// }

// CTA.propTypes = {
//   heading1: PropTypes.string,
//   content1: PropTypes.string,
//   action1: PropTypes.string,
// }

// export default CTA;







import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import './cta.css';

const CTA = (props) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleBrowseBooks = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Fetch books from the backend
      const response = await fetch('http://localhost:5000/api/books/');
      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }
      const books = await response.json();
      
      // Navigate to the BrowseBooks page and pass the fetched books
      navigate('/browse-books', { state: { books } });
    } catch (error) {
      console.error('Error fetching books:', error);
      setError('Failed to fetch books. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="thq-section-padding">
      <div className="thq-section-max-width">
        <div className="cta-accent2-bg">
          <div className="cta-accent1-bg">
            <div className="cta-container2">
              <div className="cta-content">
                <span className="thq-heading-2">{props.heading1}</span>
                <p className="thq-body-large">{props.content1}</p>
              </div>
              <div className="cta-actions">
                <button 
                  type="button" 
                  className="thq-button-filled cta-button"
                  onClick={handleBrowseBooks}
                  disabled={isLoading}
                >
                  {isLoading ? 'Loading...' : props.action1}
                </button>
              </div>
              {error && <p className="error-message">{error}</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

CTA.defaultProps = {
  heading1: 'Discover our vast collection of books',
  content1: 'Explore a wide range of genres and authors in our bookstore. Find your next favorite read today!',
  action1: 'Browse Books',
}

CTA.propTypes = {
  heading1: PropTypes.string,
  content1: PropTypes.string,
  action1: PropTypes.string,
}

export default CTA;
