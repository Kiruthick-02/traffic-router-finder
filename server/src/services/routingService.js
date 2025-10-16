// A MOCKED routing service. In a real-world scenario, this would
// interface with a graph algorithm (like Dijkstra/A*) and a map data source.

class RoutingService {
  /**
   * Calculates the optimal and alternate routes.
   * @param {object} source - The starting point { name, lat, lng }
   * @param {object} destination - The ending point { name, lat, lng }
   * @returns {Promise<object>} An object containing optimal and alternate routes.
   */
  static async calculateRoute(source, destination) {
    // Simulate an async operation like fetching map/traffic data
    await new Promise(res => setTimeout(res, 500));

    // Basic validation
    if (!source?.lat || !destination?.lng) {
      throw new Error('Invalid source or destination coordinates.');
    }

    // Mock route calculation: create a direct line and a slightly curved line
    const midpointLat = (source.lat + destination.lat) / 2;
    const midpointLng = (source.lng + destination.lng) / 2;

    const optimalRoutePath = [
      { lat: source.lat, lng: source.lng, name: source.name },
      { lat: midpointLat, lng: midpointLng },
      { lat: destination.lat, lng: destination.lng, name: destination.name },
    ];

    const alternateRoutePath = [
      { lat: source.lat, lng: source.lng, name: source.name },
      { lat: midpointLat + 0.05, lng: midpointLng - 0.05 }, // detour point
      { lat: destination.lat, lng: destination.lng, name: destination.name },
    ];

    // Simulate ETA based on distance (very simplified)
    const distance = this.getHaversineDistance(source, destination);
    const optimalETA = `${Math.round(distance * 5)} mins`; // 5 mins per km
    const alternateETA = `${Math.round(distance * 6.5)} mins`;

    return {
      optimal: {
        id: 'opt-1',
        name: 'Optimal Route',
        ETA: optimalETA,
        summary: `Fastest route via direct path.`,
        routeData: optimalRoutePath,
      },
      alternates: [
        {
          id: 'alt-1',
          name: 'Scenic Route',
          ETA: alternateETA,
          summary: 'Slightly longer with a scenic detour.',
          routeData: alternateRoutePath,
        },
      ],
    };
  }

  /**
   * Helper to calculate distance between two points (for mock ETA)
   */
  static getHaversineDistance({ lat: lat1, lng: lon1 }, { lat: lat2, lng: lon2 }) {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}

export default RoutingService;