import React from 'react';
import './Footer.css';
import { FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa'; // Import social icons

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <p>Connect with me on social media</p>
        <div className="social-icons">
          <a href="https://www.instagram.com/vinayak._jat/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
          <a href="https://www.linkedin.com/in/vinayak-jat-b0b865291/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
          <a href="https://twitter.com/@vinayak_jat7413" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 