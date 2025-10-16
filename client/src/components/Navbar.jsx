import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-gray-800 p-4 text-white flex justify-between">
      <div className="flex items-center">
        <img src="/logo.png" alt="Logo" className="h-8 mr-2" onError={(e) => { e.target.style.display = 'none'; }} />
        <span className="text-blue-300">Route Finder</span>
      </div>
      <div className="space-x-4">
        {user ? (
          <>
            <Link to="/dashboard" className="hover:text-gray-300">Dashboard</Link>
            <Link to="/history" className="hover:text-gray-300">History</Link>
            <button onClick={logout} className="bg-red-500 px-4 py-2 rounded">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-gray-300">Sign In</Link>
            <Link to="/register" className="hover:text-gray-300">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;