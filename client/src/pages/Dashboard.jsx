import React from 'react';
import MapView from '../components/MapView';
import useRoute from '../hooks/useRoute';

// Card for displaying a hospital in the list
const HospitalCard = ({ hospital, onSelect, isActive }) => (
  <div 
    onClick={() => onSelect(hospital)}
    // Highlight the card if it corresponds to the currently displayed route
    className={`p-4 rounded-lg shadow-md border-2 cursor-pointer transition-all ${
      isActive ? 'bg-blue-100 border-blue-500' : 'border-transparent hover:border-blue-500 hover:bg-blue-50'
    }`}
  >
    <h3 className="font-bold text-md text-gray-800">{hospital.name}</h3>
  </div>
);

// Card to display the final route details
const RouteDetailsCard = ({ route }) => {
  if (!route) return null;

  return (
    <div className="p-4 rounded-lg shadow-md border-2 border-green-500 bg-green-50">
      <h3 className="font-bold text-lg text-green-800">{route.name}</h3>
      <p className="text-gray-700 mt-1">
        {/* --- THE FIX IS HERE --- */}
        {/* We now correctly access route.ETA instead of a non-existent property */}
        Estimated Time: <span className="font-semibold text-green-900">{route.ETA}</span>
      </p>
      <p className="text-sm text-gray-600 mt-1">{route.summary}</p>
    </div>
  );
};

const Dashboard = () => {
  const { 
    sourceLocation, 
    nearbyHospitals, 
    optimalRoute, 
    loading, 
    error, 
    findNearbyHospitals, 
    calculateRouteToHospital,
    clearRoute 
  } = useRoute();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" style={{ height: 'calc(100vh - 160px)' }}>
      {/* Left Panel */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        {/* Instruction Block */}
        <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <h2 className="text-2xl font-bold mb-3">Find Nearby Hospitals</h2>
            <p className="text-gray-600">Click anywhere on the map to set your starting location.</p>
            {sourceLocation && !loading && (
                <button 
                    onClick={clearRoute} 
                    className="mt-4 w-full py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                    Clear and Start Over
                </button>
            )}
        </div>

        {/* Results Display Area */}
        <div className="flex-grow overflow-y-auto space-y-4 pr-2 p-4 bg-white rounded-lg shadow-inner">
          {loading && <p className="text-center text-gray-500">Loading...</p>}
          {error && <p className="text-center text-red-500">{error}</p>}

          {/* If a route is found, display its details */}
          {optimalRoute && !loading && <RouteDetailsCard route={optimalRoute} />}

          {/* Conditionally render the list of hospitals */}
          {!loading && !error && nearbyHospitals.length > 0 && (
            <div className={optimalRoute ? 'mt-6' : ''}>
              <h3 className="font-semibold text-lg mb-4 text-center">
                {optimalRoute ? 'Or, select another hospital:' : 'Click a hospital to find the route:'}
              </h3>
              {nearbyHospitals.map(hospital => (
                <HospitalCard 
                    key={hospital.id} 
                    hospital={hospital} 
                    onSelect={calculateRouteToHospital}
                    // Pass a prop to highlight the selected hospital
                    isActive={optimalRoute && optimalRoute.id.includes(hospital.id)}
                />
              ))}
            </div>
          )}
          
          {/* Initial welcome message */}
          {!loading && !error && nearbyHospitals.length === 0 && !optimalRoute && (
            <div className="text-center text-gray-500 pt-10">
              <h3 className="font-semibold text-lg">Welcome!</h3>
              <p>Please enter your location to find nearby hospitals.</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div className="lg:col-span-8 h-full rounded-lg overflow-hidden shadow-lg">
        <MapView 
          source={sourceLocation}
          hospitals={nearbyHospitals}
          routeData={optimalRoute?.routeData}
          onMapClick={findNearbyHospitals}
          isLoading={loading}
        />
      </div>
    </div>
  );
};

export default Dashboard;