import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>About AKHSPA</h4>
          <p>
            Leading provider of Ayurveda training and certification programs.
            We're committed to promoting authentic Ayurvedic knowledge.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/" onClick={() => window.scrollTo(0, 0)}>Home</Link></li>
            <li><Link to="/programs" onClick={() => window.scrollTo(0, 0)}>Programs</Link></li>
            <li><Link to="/about" onClick={() => window.scrollTo(0, 0)}>About</Link></li>
            <li><Link to="/contact" onClick={() => window.scrollTo(0, 0)}>Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: info@akhspa.com</p>
          <p>Phone: +1 (555) 123-4567</p>
          <p>Address: 123 Wellness Ave, Health City, HC 12345</p>
        </div>

        <div className="footer-section">
          <h4>Follow Us</h4>
          <div className="social-links">
            <a href="#" className="social-link">Facebook</a>
            <a href="#" className="social-link">Twitter</a>
            <a href="#" className="social-link">LinkedIn</a>
            <a href="#" className="social-link">Instagram</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} AKHSPA. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
