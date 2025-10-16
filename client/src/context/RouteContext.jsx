import React, { createContext, useState, useCallback } from 'react';
import axios from 'axios';

// --- THE FIX IS HERE ---
// We add the 'export' keyword to make this context object available to other files.
export const RouteContext = createContext(null);

// Helper functions (no changes needed here)
const formatDuration = (seconds) => { /* ... */ };
const formatDistance = (meters) => `${(meters / 1000).toFixed(1)} km`;


export const RouteProvider = ({ children }) => {
  const [sourceLocation, setSourceLocation] = useState(null);
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [optimalRoute, setOptimalRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const findNearbyHospitals = useCallback(async (coords) => {
    setLoading(true);
    setError(null);
    setOptimalRoute(null);
    setNearbyHospitals([]);

    const sourcePoint = { lat: coords.lat, lon: coords.lng, name: "Your Selected Location" };
    setSourceLocation(sourcePoint);

    try {
      const overpassUrl = "https://overpass-api.de/api/interpreter";
      const searchRadius = 5000;
      const overpassQuery = `[out:json]; node(around:${searchRadius},${sourcePoint.lat},${sourcePoint.lon})[amenity=hospital]; out 5;`;
      
      const overpassResponse = await axios.get(overpassUrl, { params: { data: overpassQuery } });
      
      const validHospitals = overpassResponse.data.elements
        .filter(element => element.lat && element.lon)
        .map(element => ({
          id: element.id,
          name: element.tags.name || "Unnamed Hospital",
          lat: element.lat,
          lon: element.lon,
        }));

      if (validHospitals.length === 0) {
        throw new Error("No hospitals with valid location data found within 5km.");
      }
      
      setNearbyHospitals(validHospitals);

    } catch (err) {
      setError(err.message || 'Failed to find nearby hospitals.');
    } finally {
      setLoading(false);
    }
  }, []);

  const calculateRouteToHospital = useCallback(async (hospital) => {
    if (!sourceLocation) return setError("Please select a starting location on the map first.");
    setLoading(true);
    setError(null);
    setOptimalRoute(null);

    try {
      const coordinates = `${sourceLocation.lon},${sourceLocation.lat};${hospital.lon},${hospital.lat}`;
      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${coordinates}`;
      const routeResponse = await axios.get(osrmUrl, { params: { geometries: 'geojson', overview: 'full' } });
      
      if (routeResponse.data.code !== 'Ok' || routeResponse.data.routes.length === 0) {
        throw new Error('Could not calculate a route to this hospital.');
      }

      const route = routeResponse.data.routes[0];
      const leafletPath = route.geometry.coordinates.map(coord => [coord[1], coord[0]]);

      setOptimalRoute({
        id: `route-to-${hospital.id}`,
        name: `Route to ${hospital.name}`,
        ETA: formatDuration(route.duration),
        summary: `Distance: ${formatDistance(route.distance)}`,
        routeData: leafletPath,
      });

    } catch (err) {
      setError(err.message || 'Failed to calculate the route.');
    } finally {
      setLoading(false);
    }
  }, [sourceLocation]);

  const clearRoute = useCallback(() => {
    setSourceLocation(null);
    setNearbyHospitals([]);
    setOptimalRoute(null);
    setError(null);
  }, []);

  return (
    <RouteContext.Provider value={{ sourceLocation, nearbyHospitals, optimalRoute, loading, error, findNearbyHospitals, calculateRouteToHospital, clearRoute }}>
      {children}
    </RouteContext.Provider>
  );
};

// We are no longer using a default export
// export default RouteContext; // This line should be removed if it exists