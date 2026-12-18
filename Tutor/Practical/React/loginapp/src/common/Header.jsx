import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      {/* Brand / Logo */}
      <NavLink to="/" className="logo">
        MyWebsite
      </NavLink>

      {/* Navigation Links */}
      <nav className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">
          About
        </NavLink>
        <NavLink to="/contact">
          Contact
        </NavLink>
      </nav>
    </header>
  );
};

export default Header;
