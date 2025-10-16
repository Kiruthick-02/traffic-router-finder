import React, { useState } from 'react';
import useRoute from '../hooks/useRoute';

const RouteForm = () => {
  const [source, setSource] = useState('');
  const { findNearbyHospitals, loading, clearRoute, sourceLocation } = useRoute();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!source.trim()) return alert('Source location cannot be empty.');
    findNearbyHospitals({ source });
  };
  
  const handleClear = () => {
    clearRoute();
    setSource('');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-5">Find Nearby Hospitals</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="source" className="block text-sm font-medium text-gray-700">Your Location</label>
          <input
            type="text"
            id="source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm"
            placeholder="e.g., Coimbatore"
            required
          />
        </div>

        <div className="flex items-center space-x-2 pt-2">
          <button type="submit" disabled={loading} className="w-full flex justify-center py-2 px-4 border rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300">
            {loading ? 'Searching...' : 'Find Hospitals'}
          </button>
          {sourceLocation && !loading && (
             <button type="button" onClick={handleClear} className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                Clear
              </button>
          )}
        </div>
      </form>
    </div>
  );
};

export default RouteForm;