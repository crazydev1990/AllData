import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Brand / Copyright */}
      <p className="footer-text text-center">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </p>

      {/* Navigation Links */}
      
    </footer>
  );
};

export default Footer;
