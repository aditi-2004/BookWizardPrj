// import React from 'react';
// import './aboutus.css';

// const AboutUs = () => {
//   return (
//     <div className="aboutus-container">
//       <h1 className="aboutus-heading">About Us</h1>
//       <p className="aboutus-paragraph">
//         Welcome to Book Wizards! We are passionate about books and committed to helping book lovers find their next great read. Whether you’re into fiction, non-fiction, or something in between, we have something for everyone.
//       </p>
//       <p className="aboutus-paragraph">
//         Our mission is to create a community of readers who share a love for literature. We believe in the power of books to educate, inspire, and entertain, and we’re here to support your reading journey.
//       </p>
//       <p className="aboutus-paragraph">
//         Thank you for visiting our website. We hope you find the perfect book to dive into next!
//       </p>
//     </div>
//   );
// }

// export default AboutUs;



// import React from 'react';
// import './aboutus.css';

// const AboutUs = () => {
//   return (
//     <div className="about-us-container">
//       <h1>About Us</h1>
//       <p>Welcome to Book Wizards! We are passionate about books and committed to helping book lovers find their next great read. Whether you’re into fiction, non-fiction, or something in between, we have something for everyone.</p>
//       <p>Our mission is to create a community of readers who share a love for literature. We believe in the power of books to educate, inspire, and entertain, and we’re here to support your reading journey.</p>
//       <p>Thank you for visiting our website. We hope you find the perfect book to dive into next!</p>
//     </div>
//   );
// };

// export default AboutUs;




// import React from 'react';
// import './aboutus.css';

// const AboutUs = () => {
//   return (
//     <div className="about-us-container">
//       <header className="about-us-header">
//         <h1>About Us</h1>
//       </header>
//       <section className="about-us-content">
//         <p>
//           Welcome to <span className="highlight">Book Wizards</span>! We are passionate about books and committed to helping book lovers find their next great read. Whether you’re into fiction, non-fiction, or something in between, we have something for everyone.
//         </p>
//         <p>
//           Our mission is to create a community of readers who share a love for literature. We believe in the power of books to educate, inspire, and entertain, and we’re here to support your reading journey.
//         </p>
//         <p>
//           Thank you for visiting our website. We hope you find the perfect book to dive into next!
//         </p>
//       </section>
//       <footer className="about-us-footer">
//         <p>© 2024 Book Wizards. All rights reserved.</p>
//       </footer>
//     </div>
//   );
// };

// export default AboutUs;






import React from 'react';
import './aboutus.css';

const teamMembers = [
  {
    name: 'Aditi Goel',
    role: 'Founder & CEO',
    bio: 'Aditi Goel is a passionate book lover and the founder of Book Wizards. With over 20 years in the publishing industry, she is dedicated to creating a community of avid readers.',
  },
  {
    name: 'Abhishek Dhiman',
    role: 'CTO',
    image: 'path/to/bob.jpg', // Update with the correct path
    bio: 'Abhishek Dhiman is our tech guru, ensuring that our website runs smoothly and efficiently. His love for technology and books drives him to provide the best user experience.',
  },
  {
    name: 'Aditi Gupta',
    role: 'Marketing Manager',
    image: 'path/to/carla.jpg', // Update with the correct path
    bio: 'Aditi Gupta manages our marketing efforts, bringing new and exciting ways to engage with our readers. Her creative strategies help spread the love for books.',
  },
  {
    name: 'Akashdeep pal',
    role: 'Customer Support',
    image: 'path/to/david.jpg', // Update with the correct path
    bio: 'Akashdeep pal is the friendly voice behind our customer support. He is here to assist with any inquiries and ensure that every reader’s experience is exceptional.',
  },
];

const AboutUs = () => {
  return (
    <div className="about-us-container">
      <header className="about-us-header">
        <h1>About Us</h1>
      </header>
      <section className="about-us-content">
        <p>
          Welcome to <span className="highlight">Book Wizards</span>! We are passionate about books and committed to helping book lovers find their next great read. Whether you’re into fiction, non-fiction, or something in between, we have something for everyone.
        </p>
        <p>
          Our mission is to create a community of readers who share a love for literature. We believe in the power of books to educate, inspire, and entertain, and we’re here to support your reading journey.
        </p>
        <p>
          Thank you for visiting our website. We hope you find the perfect book to dive into next!
        </p>
      </section>
      <section className="team-section">
        <h2>Meet Our Team</h2>
        <div className="team-cards">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              {/* <img src={member.image} alt={member.name} className="team-image" /> */}
              <div className="team-info">
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer className="about-us-footer">
        <p>© 2024 Book Wizards. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutUs;
