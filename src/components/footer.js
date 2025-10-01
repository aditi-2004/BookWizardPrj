import React, { useState } from 'react'
import PropTypes from 'prop-types'
import './footer.css'

const Footer = (props) => {
  const [email, setEmail] = useState('')

  const handleSubscribeClick = () => {
    // Perform the subscription logic here

    // Clear the email input
    setEmail('')
  }

  return (
    <footer className="footer-footer1 thq-section-padding">
      <div className="footer-max-width thq-section-max-width">
        <div className="footer-content">
          <div className="footer-newsletter">
            <img
              alt={props.logoAlt}
              src={props.logoSrc}
              className="footer-image1"
            />
            <span className="thq-body-small">
              Subscribe to our newsletter for the latest updates on new features
              and product releases.
            </span>
            <div className="footer-actions">
              <div className="footer-form">
                <div className="footer-container">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="footer-text-input thq-input"
                  />
                </div>
                <button 
                  className="thq-button-outline footer-button" 
                  onClick={handleSubscribeClick}
                >
                  <span className="thq-body-small">{props.action1}</span>
                </button>
              </div>
              <span className="footer-content2 thq-body-small">
                {props.content2}
              </span>
            </div>
          </div>
          <div className="footer-links">
            <div className="footer-column1">
              <strong className="thq-body-large footer-column1-title">
                {props.column1Title}
              </strong>
              <div className="footer-footer-links1">
                <a
                  href={props.link1}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link1}
                </a>
                <a
                  href={props.link2}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link2}
                </a>
                <a
                  href={props.link3}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link3}
                </a>
                <a
                  href={props.link4}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link4}
                </a>
                <a
                  href={props.link5}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link5}
                </a>
              </div>
            </div>
            <div className="footer-column2">
              <strong className="thq-body-large footer-column2-title">
                {props.column2Title}
              </strong>
              <div className="footer-footer-links2">
                <a
                  href={props.link6}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link6}
                </a>
                <a
                  href={props.link7}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link7}
                </a>
                <a
                  href={props.link8}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link8}
                </a>
                <a
                  href={props.link9}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link9}
                </a>
                <a
                  href={props.link10}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="thq-body-small"
                >
                  {props.link10}
                </a>
              </div>
            </div>
            <div className="footer-column3">
              <strong className="thq-body-large footer-social-link1-title">
                {props.socialLinkTitleCategory}
              </strong>
              <div className="footer-social-links">
                <div className="footer-link14">
                  <a href="https://facebook.com" target="_blank" rel="noreferrer noopener">
                    <svg viewBox="0 0 877.7142857142857 1024" className="thq-icon-small">
                      <path d="M713.143 73.143c90.857 0 164.571 73.714 164.571 164.571v548.571c0 90.857-73.714 164.571-164.571 164.571h-107.429v-340h113.714l17.143-132.571h-130.857v-84.571c0-38.286 10.286-64 65.714-64l69.714-0.571v-118.286c-12-1.714-53.714-5.143-101.714-5.143-101.143 0-170.857 61.714-170.857 174.857v97.714h-114.286v132.571h114.286v340h-304c-90.857 0-164.571-73.714-164.571-164.571v-548.571c0-90.857 73.714-164.571 164.571-164.571h548.571z"></path>
                    </svg>
                    <span className="thq-body-small">Facebook</span>
                  </a>
                </div>
                <div className="footer-link15">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer noopener">
                    <svg viewBox="0 0 877.7142857142857 1024" className="thq-icon-small">
                      <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 176-3.714 57.143-14.857 104-36.571 144-20.571 37.714-48.571 69.143-85.714 96-39.429 28.571-88.857 50.286-143.429 62.857-40 8-119.429 10.857-155.429 10.857-56 0-123.429-5.714-155.429-10.857-55.429-12.571-104.857-34.286-143.429-62.857-36.571-26.857-64.571-58.286-85.714-96-21.714-40-32.857-86.857-36.571-144-3.429-55.429-2.857-115.429-2.857-176s-0.571-120.571 2.857-176c3.714-57.143 14.857-104 36.571-144 20.571-37.714 48.571-69.143 85.714-96 39.429-28.571 88.857-50.286 143.429-62.857 40-8 119.429-10.857 155.429-10.857 56 0 123.429 5.714 155.429 10.857 55.429 12.571 104.857 34.286 143.429 62.857 36.571 26.857 64.571 58.286 85.714 96 21.714 40 32.857 86.857 36.571 144 3.429 55.429 2.857 115.429 2.857 176z"></path>
                    </svg>
                    <span className="thq-body-small">Instagram</span>
                  </a>
                </div>
                <div className="footer-link16">
                  <a href="https://twitter.com" target="_blank" rel="noreferrer noopener">
                    <svg viewBox="0 0 877.7142857142857 1024" className="thq-icon-small">
                      <path d="M675.429 407.429c0 165.714-127.429 283.429-283.429 283.429-56 0-108.857-16-153.143-43.429 7.143 0.857 14.286 1.286 21.714 1.286 42.857 0 82.857-14.286 114.857-38.857-40.571-0.857-74.857-27.429-86.857-64 5.714 0.857 11.429 1.286 17.143 1.286 8.571 0 16.857-1.143 24.571-3.143-42.857-8.571-75.714-46.857-75.714-92.857v-1.143c12.857 7.143 27.714 11.429 43.429 11.429-25.714-17.143-42.857-46.857-42.857-80.571 0-17.143 4.571-33.714 12.857-47.714 46.857 57.143 117.714 94.857 197.714 98.857-1.714-6.857-2.571-14.286-2.571-21.429 0-51.429 41.714-93.143 93.143-93.143 26.857 0 51.143 11.429 68.571 29.714 21.714-4.286 42.857-12.286 61.714-23.429-7.714 24.571-24.857 45.143-46.857 58.286 21.429-2.857 41.714-8.286 60.571-16.857-14.286 21.429-32.571 40.571-53.714 55.429z"></path>
                    </svg>
                    <span className="thq-body-small">Twitter</span>
                  </a>
                </div>
                <div className="footer-link17">
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer noopener">
                    <svg viewBox="0 0 877.7142857142857 1024" className="thq-icon-small">
                      <path d="M801.714 0h-726.857c-41.143 0-74.857 33.714-74.857 74.857v874.857c0 41.143 33.714 74.857 74.857 74.857h726.857c41.143 0 74.857-33.714 74.857-74.857v-874.857c0-41.143-33.714-74.857-74.857-74.857zM287.429 856.571h-122.857v-457.143h122.857v457.143zM225.714 323.429c-39.429 0-71.429-32-71.429-71.429s32-71.429 71.429-71.429c39.429 0 71.429 32 71.429 71.429s-32 71.429-71.429 71.429zM726.857 856.571h-122.857v-239.429c0-57.143-20.571-96.857-72.857-96.857-39.429 0-62.857 26.286-73.571 51.429-3.714 8.571-4.571 20.571-4.571 32.571v252.857h-122.857v-457.143h122.857v64.857c16-24.571 46.857-59.429 113.143-59.429 82.857 0 144.571 54.857 144.571 172.571v278.857z"></path>
                    </svg>
                    <span className="thq-body-small">LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-divider"></div>
        <div className="footer-credits">
          <span className="thq-body-small">
            <span>{props.footerCredits}</span>
          </span>
        </div>
      </div>
    </footer>
  )
}

Footer.propTypes = {
  logoAlt: PropTypes.string,
  logoSrc: PropTypes.string,
  action1: PropTypes.string,
  content2: PropTypes.string,
  column1Title: PropTypes.string,
  column2Title: PropTypes.string,
  socialLinkTitleCategory: PropTypes.string,
  link1: PropTypes.string,
  link2: PropTypes.string,
  link3: PropTypes.string,
  link4: PropTypes.string,
  link5: PropTypes.string,
  link6: PropTypes.string,
  link7: PropTypes.string,
  link8: PropTypes.string,
  link9: PropTypes.string,
  link10: PropTypes.string,
  footerCredits: PropTypes.string
}

Footer.defaultProps = {
  logoAlt: 'Logo',
  logoSrc: 'logo.png',
  action1: 'Subscribe',
  content2: 'Get the latest updates from us',
  column1Title: 'Company',
  column2Title: 'Support',
  socialLinkTitleCategory: 'Follow us',
  link1: 'About Us',
  link2: 'Careers',
  link3: 'Contact',
  link4: 'Privacy Policy',
  link5: 'Terms of Service',
  link6: 'FAQ',
  link7: 'Returns',
  link8: 'Shipping',
  link9: 'Order Tracking',
  link10: 'Warranty',
  footerCredits: '© 2024 BookWizards. All rights reserved.'
}

export default Footer
