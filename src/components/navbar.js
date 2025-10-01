// import React, { useState, useEffect } from 'react';
// import PropTypes from 'prop-types';
// import './navbar.css';

// const Navbar = (props) => {
//   const [loggedIn, setLoggedIn] = useState(false);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     // Check if the user is logged in from local storage
//     const isLoggedIn = localStorage.getItem('loggedIn');
//     if (isLoggedIn) {
//       setLoggedIn(true);
//       setUserName('USER'); // You can fetch or set the username here
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('loggedIn');
//     setLoggedIn(false);
//     setUserName('');
//     window.location.href = "http://localhost:3000/"; // Redirect after logout
//   };

//   return (
//     <header className="navbar-container">
//       <header data-thq="thq-navbar" className="navbar-navbar-interactive">
//         <img
//           alt={props.logoAlt}
//           src={props.logoSrc}
//           className="navbar-image1"
//         />
//         <div data-thq="thq-navbar-nav" className="navbar-desktop-menu">
//           <nav className="navbar-links1">
//             <span className="thq-link thq-body-small">{props.link1}</span>
//             <span className="thq-link thq-body-small">{props.link2}</span>
//             <span className="thq-link thq-body-small">{props.link3}</span>
//             <span className="thq-link thq-body-small">{props.link4}</span>
//           </nav>
//           <div className="navbar-buttons1">
//             {loggedIn ? (
//               <>
//                 <span className="navbar-user-status">{userName}</span>
//                 <button onClick={handleLogout} className="navbar-action11 thq-button-animated thq-button-filled">
//                   <span className="thq-body-small">Logout</span>
//                 </button>
//               </>
//             ) : (
//               <a href="sign.html" className="navbar-action11 thq-button-animated thq-button-filled">
//                 <span className="thq-body-small">Login</span>
//               </a>
//             )}
//           </div>
//         </div>
//         <div data-thq="thq-burger-menu" className="navbar-burger-menu">
//           <svg viewBox="0 0 1024 1024" className="navbar-icon1">
//             <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
//           </svg>
//         </div>
//         <div data-thq="thq-mobile-menu" className="navbar-mobile-menu">
//           <div className="navbar-nav">
//             <div className="navbar-top">
//               <img
//                 alt={props.logoAlt}
//                 src={props.logoSrc}
//                 className="navbar-logo"
//               />
//               <div data-thq="thq-close-menu" className="navbar-close-menu">
//                 <svg viewBox="0 0 1024 1024" className="navbar-icon3">
//                   <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
//                 </svg>
//               </div>
//             </div>
//             <nav className="navbar-links2">
//               <span className="thq-link thq-body-small">{props.link1}</span>
//               <span className="thq-link thq-body-small">{props.link2}</span>
//               <span className="thq-link thq-body-small">{props.link3}</span>
//               <span className="thq-link thq-body-small">{props.link4}</span>
//               <span className="thq-link thq-body-small">{props.link5}</span>
//             </nav>
//           </div>
//           <div className="navbar-buttons2">
//             {loggedIn ? (
//               <>
//                 <span className="navbar-user-status">{userName}</span>
//                 <button onClick={handleLogout} className="thq-button-filled">
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <a href="sign.html" className="thq-button-filled">Login</a>
//                 <a href="sign.html" className="thq-button-outline">Register</a>
//               </>
//             )}
//           </div>
//         </div>
//       </header>
//     </header>
//   );
// };

// Navbar.defaultProps = {
//   link1: 'Home',
//   link5: 'Link5',
//   link2: 'Books',
//   logoSrc: 'logoo.png',  // Path relative to the public directory
//   action2: 'Login',
//   logoAlt: 'Bookstore Logo',
//   link3: 'Authors',
//   action1: 'Search',
//   link4: 'About Us',
// };

// Navbar.propTypes = {
//   link1: PropTypes.string,
//   link5: PropTypes.string,
//   link2: PropTypes.string,
//   logoSrc: PropTypes.string,
//   action2: PropTypes.string,
//   logoAlt: PropTypes.string,
//   link3: PropTypes.string,
//   action1: PropTypes.string,
//   link4: PropTypes.string,
// };

// export default Navbar;




// import React, { useState, useEffect } from 'react';
// import PropTypes from 'prop-types';
// import './navbar.css';

// const Navbar = (props) => {
//   const [loggedIn, setLoggedIn] = useState(false);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     // Check if the user is logged in from local storage
//     const isLoggedIn = localStorage.getItem('loggedIn');
//     if (isLoggedIn) {
//       setLoggedIn(true);
//       setUserName('USER'); // You can fetch or set the username here
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('loggedIn');
//     setLoggedIn(false);
//     setUserName('');
//     window.location.href = "http://localhost:3000/"; // Redirect after logout
//   };

//   const handleNavClick = (url) => {
//     window.open(url, '_blank');
//   };

//   return (
//     <header className="navbar-container">
//       <header data-thq="thq-navbar" className="navbar-navbar-interactive">
//         <img
//           alt={props.logoAlt}
//           src={props.logoSrc}
//           className="navbar-image1"
//         />
//         <div data-thq="thq-navbar-nav" className="navbar-desktop-menu">
//           <nav className="navbar-links1">
//             <span onClick={() => handleNavClick(props.homeUrl)} className="thq-link thq-body-small">{props.link1}</span>
//             <span onClick={() => handleNavClick(props.booksUrl)} className="thq-link thq-body-small">{props.link2}</span>
//             <span onClick={() => handleNavClick(props.authorsUrl)} className="thq-link thq-body-small">{props.link3}</span>
//             <span onClick={() => handleNavClick(props.aboutUsUrl)} className="thq-link thq-body-small">{props.link4}</span>
//           </nav>
//           <div className="navbar-buttons1">
//             {loggedIn ? (
//               <>
//                 <span className="navbar-user-status">{userName}</span>
//                 <button onClick={handleLogout} className="navbar-action11 thq-button-animated thq-button-filled">
//                   <span className="thq-body-small">Logout</span>
//                 </button>
//               </>
//             ) : (
//               <a href="sign.html" className="navbar-action11 thq-button-animated thq-button-filled">
//                 <span className="thq-body-small">Login</span>
//               </a>
//             )}
//           </div>
//         </div>
//         <div data-thq="thq-burger-menu" className="navbar-burger-menu">
//           <svg viewBox="0 0 1024 1024" className="navbar-icon1">
//             <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
//           </svg>
//         </div>
//         <div data-thq="thq-mobile-menu" className="navbar-mobile-menu">
//           <div className="navbar-nav">
//             <div className="navbar-top">
//               <img
//                 alt={props.logoAlt}
//                 src={props.logoSrc}
//                 className="navbar-logo"
//               />
//               <div data-thq="thq-close-menu" className="navbar-close-menu">
//                 <svg viewBox="0 0 1024 1024" className="navbar-icon3">
//                   <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
//                 </svg>
//               </div>
//             </div>
//             <nav className="navbar-links2">
//               <span onClick={() => handleNavClick(props.homeUrl)} className="thq-link thq-body-small">{props.link1}</span>
//               <span onClick={() => handleNavClick(props.booksUrl)} className="thq-link thq-body-small">{props.link2}</span>
//               <span onClick={() => handleNavClick(props.authorsUrl)} className="thq-link thq-body-small">{props.link3}</span>
//               <span onClick={() => handleNavClick(props.aboutUsUrl)} className="thq-link thq-body-small">{props.link4}</span>
//               <span onClick={() => handleNavClick(props.link5Url)} className="thq-link thq-body-small">{props.link5}</span>
//             </nav>
//           </div>
//           <div className="navbar-buttons2">
            
//             {loggedIn ? (
//               <>
//                 <span className="navbar-user-status">{userName}</span>
//                 <button onClick={handleLogout} className="thq-button-filled">
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <a href="sign.html" className="thq-button-filled">Login</a>
//                 <a href="sign.html" className="thq-button-outline">Register</a>
//               </>
//             )}
//           </div>
//         </div>
//       </header>
//     </header>
//   );
// };

// Navbar.defaultProps = {
//   link1: 'Home',
//   link5: 'Link5',
//   link2: ' Books',
//   logoSrc: 'logoo.png',  // Path relative to the public directory
//   action2: 'Login',
//   logoAlt: 'Bookstore Logo',
//   link3: 'Authors',
//   action1: 'Search',
//   link4: 'About Us',
//   homeUrl: '/',
//   booksUrl: '/books',
//   authorsUrl: '/authors',
//   aboutUsUrl: '/about-us',
//   link5Url: '/link5',
// };

// Navbar.propTypes = {
//   link1: PropTypes.string,
//   // link5: PropTypes.string,
//   link2: PropTypes.string,
//   logoSrc: PropTypes.string,
//   action2: PropTypes.string,
//   logoAlt: PropTypes.string,
//   link3: PropTypes.string,
//   action1: PropTypes.string,
//   link4: PropTypes.string,
//   homeUrl: PropTypes.string,
//   booksUrl: PropTypes.string,
//   authorsUrl: PropTypes.string,
//   aboutUsUrl: PropTypes.string,
//   // link5Url: PropTypes.string,
// };

// export default Navbar;

// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom'; // Import useNavigate
// import PropTypes from 'prop-types';
// import './navbar.css';

// const Navbar = (props) => {
//   const [loggedIn, setLoggedIn] = useState(false);
//   const [userName, setUserName] = useState('');
//   const navigate = useNavigate(); // Initialize useNavigate

//   useEffect(() => {
//     // Check if the user is logged in from local storage
//     const isLoggedIn = localStorage.getItem('loggedIn');
//     if (isLoggedIn) {
//       setLoggedIn(true);
//       setUserName('USER'); // You can fetch or set the username here
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('loggedIn');
//     setLoggedIn(false);
//     setUserName('');
//     window.location.href = "http://localhost:3000/"; // Redirect after logout
//   };

//   const handleNavClick = (url) => {
//     navigate(url); // Use navigate for internal routing
//   };

//   return (
//     <header className="navbar-container">
//       <header data-thq="thq-navbar" className="navbar-navbar-interactive">
//         <img
//           alt={props.logoAlt}
//           src={props.logoSrc}
//           className="navbar-image1"
//         />
//         <div data-thq="thq-navbar-nav" className="navbar-desktop-menu">
//           <nav className="navbar-links1">
//             <span onClick={() => handleNavClick(props.homeUrl)} className="thq-link thq-body-small">{props.link1}</span>
//             <span onClick={() => handleNavClick(props.booksUrl)} className="thq-link thq-body-small">{props.link2}</span>
//             <span onClick={() => handleNavClick(props.authorsUrl)} className="thq-link thq-body-small">{props.link3}</span>
//             <span onClick={() => handleNavClick(props.aboutUsUrl)} className="thq-link thq-body-small">{props.link4}</span>
//           </nav>
//           <div className="navbar-buttons1">
//             {loggedIn ? (
//               <>
//                 <span className="navbar-user-status">{userName}</span>
//                 <button onClick={handleLogout} className="navbar-action11 thq-button-animated thq-button-filled">
//                   <span className="thq-body-small">Logout</span>
//                 </button>
//               </>
//             ) : (
//               <a href="sign.html" className="navbar-action11 thq-button-animated thq-button-filled">
//                 <span className="thq-body-small">Login</span>
//               </a>
//             )}
//           </div>
//         </div>
//         <div data-thq="thq-burger-menu" className="navbar-burger-menu">
//           <svg viewBox="0 0 1024 1024" className="navbar-icon1">
//             <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
//           </svg>
//         </div>
//         <div data-thq="thq-mobile-menu" className="navbar-mobile-menu">
//           <div className="navbar-nav">
//             <div className="navbar-top">
//               <img
//                 alt={props.logoAlt}
//                 src={props.logoSrc}
//                 className="navbar-logo"
//               />
//               <div data-thq="thq-close-menu" className="navbar-close-menu">
//                 <svg viewBox="0 0 1024 1024" className="navbar-icon3">
//                   <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
//                 </svg>
//               </div>
//             </div>
//             <nav className="navbar-links2">
//               <span onClick={() => handleNavClick(props.homeUrl)} className="thq-link thq-body-small">{props.link1}</span>
//               <span onClick={() => handleNavClick(props.booksUrl)} className="thq-link thq-body-small">{props.link2}</span>
//               <span onClick={() => handleNavClick(props.authorsUrl)} className="thq-link thq-body-small">{props.link3}</span>
//               <span onClick={() => handleNavClick(props.aboutUsUrl)} className="thq-link thq-body-small">{props.link4}</span>
//               <span onClick={() => handleNavClick(props.link5Url)} className="thq-link thq-body-small">{props.link5}</span>
//             </nav>
//           </div>
//           <div className="navbar-buttons2">
//             {loggedIn ? (
//               <>
//                 <span className="navbar-user-status">{userName}</span>
//                 <button onClick={handleLogout} className="thq-button-filled">
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <a href="sign.html" className="thq-button-filled">Login</a>
//                 <a href="sign.html" className="thq-button-outline">Register</a>
//               </>
//             )}
//           </div>
//         </div>
//       </header>
//     </header>
//   );
// };

// Navbar.defaultProps = {
//   link1: 'Home',
//   link5: 'Link5',
//   link2: ' Books',
//   logoSrc: 'logoo.png',  // Path relative to the public directory
//   action2: 'Login',
//   logoAlt: 'Bookstore Logo',
//   link3: 'Authors',
//   action1: 'Search',
//   link4: 'About Us',
//   homeUrl: '/',
//   booksUrl: '/books',
//   authorsUrl: '/authors',
//   aboutUsUrl: '/aboutus',
//   link5Url: '/link5',
// };

// Navbar.propTypes = {
//   link1: PropTypes.string,
//   link2: PropTypes.string,
//   logoSrc: PropTypes.string,
//   action2: PropTypes.string,
//   logoAlt: PropTypes.string,
//   link3: PropTypes.string,
//   action1: PropTypes.string,
//   link4: PropTypes.string,
//   homeUrl: PropTypes.string,
//   booksUrl: PropTypes.string,
//   authorsUrl: PropTypes.string,
//   aboutUsUrl: PropTypes.string,
//   link5Url: PropTypes.string,
// };

// export default Navbar;







import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import PropTypes from 'prop-types';
import './navbar.css';

const Navbar = (props) => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    // Check if the user is logged in from local storage
    const isLoggedIn = localStorage.getItem('loggedIn');
    if (isLoggedIn) {
      setLoggedIn(true);
      setUserName('USER'); // You can fetch or set the username here
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('loggedIn');
    setLoggedIn(false);
    setUserName('');
    navigate('/'); // Redirect after logout
  };

  const handleNavClick = (url) => {
    navigate(url); // Use navigate for internal routing
  };

  return (
    <header className="navbar-container">
      <header data-thq="thq-navbar" className="navbar-navbar-interactive">
        <img
          alt={props.logoAlt}
          src={props.logoSrc}
          className="navbar-image1"
        />
        <div data-thq="thq-navbar-nav" className="navbar-desktop-menu">
          <nav className="navbar-links1">
            <span onClick={() => handleNavClick(props.homeUrl)} className="thq-link thq-body-small">{props.link1}</span>
            <span onClick={() => handleNavClick(props.booksUrl)} className="thq-link thq-body-small">{props.link2}</span>
            <span onClick={() => handleNavClick(props.authorsUrl)} className="thq-link thq-body-small">{props.link3}</span>
            <span onClick={() => handleNavClick(props.aboutUsUrl)} className="thq-link thq-body-small">{props.link4}</span>
          </nav>
          <div className="navbar-buttons1">
            {loggedIn ? (
              <>
                <span className="navbar-user-status">{userName}</span>
                <button onClick={handleLogout} className="navbar-action11 thq-button-animated thq-button-filled">
                  <span className="thq-body-small">Logout</span>
                </button>
              </>
            ) : (
              <a href="sign.html" className="navbar-action11 thq-button-animated thq-button-filled">
                <span className="thq-body-small">Login</span>
              </a>
            )}
          </div>
        </div>
        <div data-thq="thq-burger-menu" className="navbar-burger-menu">
          <svg viewBox="0 0 1024 1024" className="navbar-icon1">
            <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
          </svg>
        </div>
        <div data-thq="thq-mobile-menu" className="navbar-mobile-menu">
          <div className="navbar-nav">
            <div className="navbar-top">
              <img
                alt={props.logoAlt}
                src={props.logoSrc}
                className="navbar-logo"
              />
              <div data-thq="thq-close-menu" className="navbar-close-menu">
                <svg viewBox="0 0 1024 1024" className="navbar-icon3">
                  <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                </svg>
              </div>
            </div>
            <nav className="navbar-links2">
              <span onClick={() => handleNavClick(props.homeUrl)} className="thq-link thq-body-small">{props.link1}</span>
              <span onClick={() => handleNavClick(props.booksUrl)} className="thq-link thq-body-small">{props.link2}</span>
              <span onClick={() => handleNavClick(props.authorsUrl)} className="thq-link thq-body-small">{props.link3}</span>
              <span onClick={() => handleNavClick(props.aboutUsUrl)} className="thq-link thq-body-small">{props.link4}</span>
              <span onClick={() => handleNavClick(props.link5Url)} className="thq-link thq-body-small">{props.link5}</span>
            </nav>
          </div>
          <div className="navbar-buttons2">
            {loggedIn ? (
              <>
                <span className="navbar-user-status">{userName}</span>
                <button onClick={handleLogout} className="thq-button-filled">
                  Logout
                </button>
              </>
            ) : (
              <>
                <a href="sign.html" className="thq-button-filled">Login</a>
                <a href="sign.html" className="thq-button-outline">Register</a>
              </>
            )}
          </div>
        </div>
      </header>
    </header>
  );
};

Navbar.defaultProps = {
  link1: 'Home',
  link5: 'Link5',
  link2: 'Books',
  logoSrc: 'logoo.png',  // Path relative to the public directory
  action2: 'Login',
  logoAlt: 'Bookstore Logo',
  // link3: 'Authors',
  action1: 'Search',
  link4: 'About Us',
  homeUrl: '/',
  booksUrl: '/books',
  authorsUrl: '/authors', // Update the URL to match the Author page
  aboutUsUrl: '/aboutus',
  link5Url: '/link5',
};

Navbar.propTypes = {
  link1: PropTypes.string,
  link2: PropTypes.string,
  logoSrc: PropTypes.string,
  action2: PropTypes.string,
  logoAlt: PropTypes.string,
  link3: PropTypes.string,
  action1: PropTypes.string,
  link4: PropTypes.string,
  homeUrl: PropTypes.string,
  booksUrl: PropTypes.string,
  authorsUrl: PropTypes.string,
  aboutUsUrl: PropTypes.string,
  link5Url: PropTypes.string,
};

export default Navbar;
