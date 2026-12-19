import React from 'react';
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
            <li><a href="#programs">Programs</a></li>
            <li><a href="#courses">Courses</a></li>
            <li><a href="#certificates">Certificates</a></li>
            <li><a href="#about">About Us</a></li>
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
