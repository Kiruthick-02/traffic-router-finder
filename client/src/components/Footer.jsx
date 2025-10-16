import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="container mx-auto px-4 py-5 text-center text-gray-500 dark:text-gray-400">
        <p>&copy; {new Date().getFullYear()} Traffic Route Finder. All rights reserved.</p>
        <p className="text-sm">Created with React, Node.js, and MongoDB.</p>
      </div>
    </footer>
  );
};

export default Footer;