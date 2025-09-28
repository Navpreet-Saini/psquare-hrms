import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { useAuthState } from 'react-firebase-hooks/auth';
import './navbar.css';

const Navbar = () => {
  const [user] = useAuthState(auth);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">Argo</div>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/my-bookings">My Bookings</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/admin">Admin</Link>
      </div>
      <div className="navbar-avatar">
        {user ? (
          <>
            <img src="/images/avatar.jpg" alt="User" />
            <button className="logout-button" onClick={handleLogout}>Logout</button>
          </>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
