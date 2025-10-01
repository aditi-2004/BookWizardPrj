// // // index.js
// // import React from 'react';
// // import ReactDOM from 'react-dom';

// import React from 'react';
// import ReactDOM from 'react-dom';
// import {
//   BrowserRouter as Router,
//   Route,
//   Switch,
//   Redirect,
// } from 'react-router-dom';
// import './style.css';
// import NotFound1 from './views/not-found';
// import Home from './views/home';
// import Books from './views/Books';
// import AboutUs from './views/aboutus';

// const App = () => {
//   return (
//     <Router>
//       <Switch>
//         <Route exact path="/" component={Home} />
//         <Route path="/books" component={Books} />
//         <Route path="/about" component={AboutUs} /> {/* New route for About Us page */}
//         <Route exact path="/404" component={NotFound1} />
//         <Route path="*">
//           <Redirect to="/404" /> {/* Catch-all route for undefined routes */}
//         </Route>
//       </Switch>
//     </Router>
//   );
// }

// ReactDOM.render(<App />, document.getElementById('app'));


// import React from 'react';
// import ReactDOM from 'react-dom';
// import {
//   BrowserRouter as Router,
//   Route,
//   Switch,
//   Redirect,
// } from 'react-router-dom';
// import './style.css';
// import NotFound1 from './views/not-found';
// import Home from './views/home';
// import Books from './views/Books';
// import AboutUs from './views/aboutus';  // Correct import

// const App = () => {
//   return (
//     <Router>
//       <Switch>
//         <Route exact path="/" component={Home} />
//         <Route path="/books" component={Books} />
//         <Route path="/about" component={AboutUs} /> {/* Route for About Us */}
//         <Route exact path="/404" component={NotFound1} />
//         <Route path="*">
//           <Redirect to="/404" /> {/* Catch-all for undefined routes */}
//         </Route>
//       </Switch>
//     </Router>
//   );
// };

// ReactDOM.render(<App />, document.getElementById('app'));




// import React from 'react';
// import ReactDOM from 'react-dom';
// import {
//   BrowserRouter as Router,
//   Route,
//   Routes,
//   Navigate,
// } from 'react-router-dom';
// import './style.css';
// import NotFound1 from './views/not-found';
// import Home from './views/home';
// import Books from './views/Books';
// import AboutUs from './views/aboutus';  // Correct import

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/books" element={<Books />} />
//         <Route path="/about" element={<AboutUs />} />
//         <Route path="/404" element={<NotFound1 />} />
//         <Route path="*" element={<Navigate to="./" />} />
//       </Routes>
//     </Router>
//   );
// };

// ReactDOM.render(<App />, document.getElementById('app'));








// import React from 'react';
// import ReactDOM from 'react-dom';
// import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
// import './style.css';
// import NotFound1 from './views/not-found';
// import Home from './views/home';
// import Books from './views/Books';
// import AboutUs from './views/aboutus';
// import BrowseBooks from './views/BrowseBooks'; // Correct import

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/books" element={<Books />} />
//         <Route path="/about" element={<AboutUs />} />
//         <Route path="/browse-books" element={<BrowseBooks />} /> {/* New route for BrowseBooks */}
//         <Route path="/404" element={<NotFound1 />} />
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// };

// ReactDOM.render(<App />, document.getElementById('app'));

// import React from 'react';
// import ReactDOM from 'react-dom';
// import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
// import './style.css';
// import Home from './views/home';
// import Books from './views/Books';
// import AboutUs from './views/aboutus';
// import BrowseBooks from './views/BrowseBooks'; // Correct import

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/books" element={<Books />} />
//         <Route path="/aboutus" element={<AboutUs />} />
//         <Route path="/browse-books" element={<BrowseBooks />} /> {/* Route for BrowseBooks */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// };

// ReactDOM.render(<App />, document.getElementById('app'));



// import React from 'react';
// import ReactDOM from 'react-dom';
// import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
// import './style.css';
// import Home from './views/home';
// import Books from './views/Books';
// import AboutUs from './views/aboutus'; // Correct import
// import BrowseBooks from './views/BrowseBooks'; // Correct import

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/books" element={<Books />} />
//         <Route path="/aboutus" element={<AboutUs />} /> {/* Correct route for AboutUs */}
//         <Route path="/browse-books" element={<BrowseBooks />} /> {/* Route for BrowseBooks */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// };

// ReactDOM.render(<App />, document.getElementById('app'));






import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import './style.css';
import Home from './views/home';
import Books from './views/Books';
import AboutUs from './views/aboutus'; // Correct import
import BrowseBooks from './views/BrowseBooks'; // Correct import
import Author from './views/Author'; // Correct import for the new Author page

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/books" element={<Books />} />
        <Route path="/aboutus" element={<AboutUs />} /> {/* Correct route for AboutUs */}
        <Route path="/browse-books" element={<BrowseBooks />} /> {/* Route for BrowseBooks */}
        <Route path="/authors" element={<Author />} /> {/* Route for Author */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
};

ReactDOM.render(<App />, document.getElementById('app'));
