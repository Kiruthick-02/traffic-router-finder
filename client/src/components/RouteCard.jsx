import React from 'react';

const RouteCard = ({ routeInfo, isActive, onClick }) => {
  const { name, ETA, summary } = routeInfo;

  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-lg shadow-md cursor-pointer border-2 transition-all ${
        isActive
          ? 'bg-blue-50 dark:bg-blue-900/50 border-primary'
          : 'bg-white dark:bg-gray-800 border-transparent hover:border-primary-light'
      }`}
    >
      <h3 className="font-bold text-lg text-gray-800 dark:text-white">{name}</h3>
      <p className="text-gray-600 dark:text-gray-300">
        Estimated Time: <span className="font-semibold text-primary">{ETA}</span>
      </p>
      <p className="text-sm text-gray-500 mt-1">{summary}</p>
    </div>
  );
};

export default RouteCard;