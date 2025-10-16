import React from 'react';
import { Link } from 'react-router-dom';
const Home = () => {
return (
<div className="flex flex-col items-center justify-center text-center py-12 md:py-24">
<h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-4">
Welcome to the Traffic Route Finder
</h1>
<p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
Navigate smarter. Our system analyzes real-time traffic data to find you the most efficient routes, saving you time and fuel.
</p>
<div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
<Link to="/register" className="bg-primary text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-primary-dark transition-transform transform hover:scale-105 shadow-lg">
Get Started
</Link>
<Link to="/login" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-300 transition-transform transform hover:scale-105 shadow-lg">
Sign In
</Link>
</div>
</div>
);
};
export default Home;