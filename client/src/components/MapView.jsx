import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- Define our custom icons directly ---
const personIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/1/1239.png',
    iconSize: [40, 40],
    iconAnchor: [20, 40],
    popupAnchor: [0, -40],
});

const hospitalIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3063/3063123.png',
    iconSize: [35, 35],
    iconAnchor: [17, 35],
    popupAnchor: [0, -35],
});

// Component to handle map clicks
const MapClickHandler = ({ onMapClick, isLoading }) => {
  useMapEvents({
    click(e) {
      if (!isLoading) {
        onMapClick(e.latlng);
      }
    },
  });
  return null;
};

// Component to recenter the map view
const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => { map.setView(center, zoom); }, [center, zoom, map]);
  return null;
}

const MapView = ({ source, hospitals, routeData, onMapClick, isLoading }) => {
  const defaultPosition = [11.0168, 76.9558]; // Default to Coimbatore

  const getMapCenter = () => {
    if (source) return [source.lat, source.lon];
    return defaultPosition;
  }
  const getMapZoom = () => {
    if (routeData) return 14;
    if (source) return 13;
    return 11;
  }

  const mapCenter = getMapCenter();
  const mapZoom = getMapZoom();

  return (
    <MapContainer center={mapCenter} zoom={mapZoom} scrollWheelZoom={true} style={{ height: "100%", width: "100%" }}>
      <ChangeView center={mapCenter} zoom={mapZoom} />
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      
      <MapClickHandler onMapClick={onMapClick} isLoading={isLoading} />

      {source && (
        <Marker position={[source.lat, source.lon]} icon={personIcon}>
          <Popup><b>Your Location</b></Popup>
        </Marker>
      )}

      {hospitals.map(hospital => (
        <Marker key={hospital.id} position={[hospital.lat, hospital.lon]} icon={hospitalIcon}>
          <Popup>{hospital.name}</Popup>
        </Marker>
      ))}

      {routeData && <Polyline positions={routeData} color="#0056b3" weight={5} />}
    </MapContainer>
  );
};

export default MapView;