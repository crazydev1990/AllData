import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ isLogin, handleLogout }) {
  return (
    <nav>
      {!isLogin ? (
        // WITHOUT LOGIN MENU
        <div>
          <Link to="/">Home</Link> |{' '}
          <Link to="/about">About</Link> |{' '}
          <Link to="/contact">Contact</Link> |{' '}
          <Link to="/login">Login</Link>
        </div>
      ) : (
        // AFTER LOGIN MENU
        <div>
          <Link to="/dashboard">Dashboard</Link> |{' '}
          <Link to="/profile">Profile</Link> |{' '}
          <Link to="/change-password">Change Password</Link> |{' '}
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
