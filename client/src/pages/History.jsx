import React, { useEffect, useState } from 'react';
import api from '../utils/api'; // <-- IMPORT OUR NEW API UTILITY

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // **THE FIX:** The code is now much simpler.
        // We just use `api.get`, and the token is attached automatically.
        const response = await api.get('/routes/history');
        setHistory(response.data);
      } catch (err) {
        // The interceptor in api.js will handle 401 redirects.
        // This error is for other issues (e.g., server is down).
        if (err.response?.status !== 401) {
          setError('Failed to fetch your route history. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return <div className="text-center p-10">Loading your history...</div>;
  if (error) return <div className="text-center text-red-500 p-10">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Your Route History</h1>
      {history.length === 0 ? (
        <p className="text-center text-gray-500 mt-12">You haven't searched for any routes yet.</p>
      ) : (
        <div className="space-y-4">
          {history.map((item) => (
            <div key={item._id} className="bg-white p-5 rounded-lg shadow-md flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-500">DESTINATION</p>
                <p className="font-bold text-xl text-gray-900">{item.destination.name}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Searched on: {new Date(item.createdAt).toLocaleDateString()}
                </p>
              </div>
              <div className="text-right">
                 <p className="font-semibold text-lg text-blue-600">{item.ETA}</p>
                 <p className="text-md text-gray-600">{item.distance}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;