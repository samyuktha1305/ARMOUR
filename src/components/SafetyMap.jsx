import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';
import 'leaflet/dist/leaflet.css';
import { safeZones, cautionZones, unsafeZones, getZoneColor, getZoneOpacity } from '../zones-all-india';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const createCustomIcon = (color, emoji) => {
  return L.divIcon({
    html: `<div style="background: ${color}; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);">${emoji}</div>`,
    className: '',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
};

function MapUpdater({ center, zoom }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);
  
  return null;
}

// Heatmap Layer Component - Green for Safe, Red for Unsafe (Only on location marks)
function HeatmapLayer() {
  const map = useMap();
  
  useEffect(() => {
    if (!map) return;

    // Create heatmap data ONLY at exact zone coordinates
    const heatmapData = [];

    // Safe zones - green (only at exact location)
    safeZones.forEach(zone => {
      heatmapData.push([zone.lat, zone.lng, 0.35]);
    });

    // Unsafe zones - red (only at exact location)
    unsafeZones.forEach(zone => {
      heatmapData.push([zone.lat, zone.lng, 1.0]);
    });

    // Create and add heat layer with GREEN and RED colors only at exact locations
    const customGradient = {
      0.0: 'transparent',   // No color for low intensity
      0.3: '#00CC00',       // Green for safe zones
      0.36: '#00CC00',      // Keep green
      0.85: '#FF4444',      // Light red for unsafe zones
      0.95: '#FF0000',      // Bright red
      1.0: '#CC0000'        // Dark red
    };

    if (window.heatLayer) {
      map.removeLayer(window.heatLayer);
    }

    window.heatLayer = L.heatLayer(heatmapData, {
      radius: 12,           // Very small radius - only covers the marker location
      blur: 3,              // Minimal blur to keep color at exact location
      maxZoom: 17,
      max: 1.0,
      minOpacity: 0.5,
      gradient: customGradient
    }).addTo(map);

    return () => {
      if (window.heatLayer) {
        map.removeLayer(window.heatLayer);
      }
    };
  }, [map]);

  return null;
}



const SafetyMap = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState([17.3850, 78.4867]);
  const [mapZoom, setMapZoom] = useState(12);
  const [nearestSafe, setNearestSafe] = useState(null);
  const [nearestUnsafe, setNearestUnsafe] = useState(null);
  const [currentRisk, setCurrentRisk] = useState(0);
  const [visibleZones, setVisibleZones] = useState({ safe: [], caution: [], unsafe: [] });

  const getUserLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        
        setUserLocation({ lat, lng });
        setMapCenter([lat, lng]);
        setMapZoom(15);
        
        // Filter zones within 10km radius
        const nearby = filterNearbyZones(lat, lng, 10000);
        setVisibleZones(nearby);
        
        findNearestZones(lat, lng);
        calculateCurrentRisk(lat, lng);
      },
      (error) => {
        console.error('Error getting location:', error);
        alert('Unable to get your location. Please enable location services.');
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const filterNearbyZones = (userLat, userLng, radiusMeters) => {
    const nearby = { safe: [], caution: [], unsafe: [] };
    
    safeZones.forEach(zone => {
      if (calculateDistance(userLat, userLng, zone.lat, zone.lng) <= radiusMeters) {
        nearby.safe.push(zone);
      }
    });
    
    cautionZones.forEach(zone => {
      if (calculateDistance(userLat, userLng, zone.lat, zone.lng) <= radiusMeters) {
        nearby.caution.push(zone);
      }
    });
    
    unsafeZones.forEach(zone => {
      if (calculateDistance(userLat, userLng, zone.lat, zone.lng) <= radiusMeters) {
        nearby.unsafe.push(zone);
      }
    });
    
    return nearby;
  };

  const calculateDistance = (lat1, lng1, lat2, lng2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000;
  };

  const findNearestZones = (userLat, userLng) => {
    let nearestSafeZone = null;
    let minSafeDistance = Infinity;
    let nearestUnsafeZone = null;
    let minUnsafeDistance = Infinity;

    safeZones.forEach(zone => {
      const distance = calculateDistance(userLat, userLng, zone.lat, zone.lng);
      if (distance < minSafeDistance) {
        minSafeDistance = distance;
        nearestSafeZone = { ...zone, distance };
      }
    });

    [...cautionZones, ...unsafeZones].forEach(zone => {
      const distance = calculateDistance(userLat, userLng, zone.lat, zone.lng);
      if (distance < minUnsafeDistance) {
        minUnsafeDistance = distance;
        nearestUnsafeZone = { ...zone, distance };
      }
    });

    setNearestSafe(nearestSafeZone);
    setNearestUnsafe(nearestUnsafeZone);
  };

  const calculateCurrentRisk = (userLat, userLng) => {
    let maxRisk = 0;

    [...cautionZones, ...unsafeZones].forEach(zone => {
      const distance = calculateDistance(userLat, userLng, zone.lat, zone.lng);
      if (distance <= zone.radius) {
        maxRisk = Math.max(maxRisk, zone.risk);
      } else if (distance <= 500) {
        const proximityRisk = zone.risk * (1 - distance / 500);
        maxRisk = Math.max(maxRisk, proximityRisk);
      }
    });

    safeZones.forEach(zone => {
      const distance = calculateDistance(userLat, userLng, zone.lat, zone.lng);
      if (distance <= zone.radius) {
        maxRisk = Math.min(maxRisk, zone.risk);
      }
    });

    setCurrentRisk(Math.round(maxRisk));
  };

  const getRiskStatus = () => {
    if (currentRisk <= 30) return { text: 'SAFE ZONE', color: '#00FF00', bg: '#d4edda' };
    if (currentRisk <= 60) return { text: 'CAUTION ZONE', color: '#FFFF00', bg: '#fff3cd' };
    return { text: 'HIGH RISK ZONE', color: '#FF0000', bg: '#f8d7da' };
  };

  const riskStatus = getRiskStatus();

  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%' }}>
      <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '100%', width: '100%' }}>
        <MapUpdater center={mapCenter} zoom={mapZoom} />
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' />
        <HeatmapLayer />

        {safeZones.map((zone, index) => (
          <Marker key={`safe-${index}`} position={[zone.lat, zone.lng]} icon={createCustomIcon('#00FF00', zone.type === 'hospital' ? '🏥' : zone.type === 'shopping_mall' ? '🛍️' : zone.type === 'police_station' ? '👮' : '🏢')}>
            <Popup><div style={{ minWidth: '200px' }}><h3 style={{ color: '#28a745', margin: '0 0 10px 0' }}>🟢 {zone.name}</h3><p style={{ margin: '5px 0' }}><strong>Risk Score:</strong> {zone.risk}/100</p><p style={{ margin: '5px 0' }}><strong>Type:</strong> {zone.type.replace('_', ' ').toUpperCase()}</p><p style={{ margin: '5px 0', fontSize: '12px' }}><strong>Features:</strong><br/>{zone.features.map((f, i) => (<span key={i}>✓ {f}<br/></span>))}</p></div></Popup>
          </Marker>
        ))}

        {cautionZones.map((zone, index) => (
          <Marker key={`caution-${index}`} position={[zone.lat, zone.lng]} icon={createCustomIcon('#FFFF00', '⚠️')}>
            <Popup><div style={{ minWidth: '200px' }}><h3 style={{ color: '#ffc107', margin: '0 0 10px 0' }}>🟡 {zone.name}</h3><p style={{ margin: '5px 0' }}><strong>Risk Score:</strong> {zone.risk}/100</p><p style={{ margin: '5px 0', fontSize: '12px' }}><strong>Caution Reasons:</strong><br/>{zone.reasons.map((r, i) => (<span key={i}>⚠️ {r}<br/></span>))}</p></div></Popup>
          </Marker>
        ))}

        {unsafeZones.map((zone, index) => (
          <Marker key={`unsafe-${index}`} position={[zone.lat, zone.lng]} icon={createCustomIcon('#FF0000', '🚨')}>
            <Popup><div style={{ minWidth: '200px' }}><h3 style={{ color: '#dc3545', margin: '0 0 10px 0' }}>🔴 {zone.name}</h3><p style={{ margin: '5px 0' }}><strong>Risk Score:</strong> {zone.risk}/100</p><p style={{ margin: '5px 0', color: '#dc3545', fontWeight: 'bold' }}>⚠️ HIGH RISK AREA</p><p style={{ margin: '5px 0', fontSize: '12px' }}><strong>Danger Factors:</strong><br/>{zone.reasons.map((r, i) => (<span key={i}>❌ {r}<br/></span>))}</p></div></Popup>
          </Marker>
        ))}

        {userLocation && (
          <>
            <Circle center={[userLocation.lat, userLocation.lng]} radius={50} pathOptions={{ color: '#007bff', fillColor: '#007bff', fillOpacity: 0.3 }} />
            <Marker position={[userLocation.lat, userLocation.lng]} icon={createCustomIcon('#007bff', '📍')}>
              <Popup><div><h3>📍 You are here</h3><p>Lat: {userLocation.lat.toFixed(6)}</p><p>Lng: {userLocation.lng.toFixed(6)}</p><p style={{ background: riskStatus.bg, padding: '5px', borderRadius: '5px', fontWeight: 'bold', color: riskStatus.color === '#FFFF00' ? '#000' : riskStatus.color }}>Risk: {currentRisk}/100 - {riskStatus.text}</p></div></Popup>
            </Marker>
          </>
        )}
      </MapContainer>

      <div style={{ position: 'absolute', top: '20px', right: '20px', background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 1000, minWidth: '300px', maxWidth: '350px' }}>
        <h2 style={{ margin: '0 0 15px 0', fontSize: '20px' }}>🛡️ Armour Safety Map</h2>
        <button onClick={getUserLocation} style={{ width: '100%', padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', marginBottom: '15px' }}>📍 Get My Location</button>

        {userLocation && (
          <>
            <div style={{ background: riskStatus.bg, padding: '15px', borderRadius: '8px', marginBottom: '15px', border: `2px solid ${riskStatus.color}` }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>Current Status</h3>
              <p style={{ margin: '0', fontSize: '18px', fontWeight: 'bold', color: riskStatus.color === '#FFFF00' ? '#000' : riskStatus.color }}>{riskStatus.text}</p>
              <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>Risk Score: {currentRisk}/100</p>
            </div>

            {nearestSafe && (
              <div style={{ background: '#d4edda', padding: '12px', borderRadius: '8px', marginBottom: '10px', border: '2px solid #28a745' }}>
                <h4 style={{ margin: '0 0 8px 0', color: '#28a745', fontSize: '14px' }}>🟢 Nearest Safe Zone</h4>
                <p style={{ margin: '3px 0', fontSize: '13px' }}><strong>{nearestSafe.name}</strong></p>
                <p style={{ margin: '3px 0', fontSize: '12px' }}>📍 {nearestSafe.distance.toFixed(0)}m away</p>
                <p style={{ margin: '3px 0', fontSize: '11px', color: '#666' }}>{nearestSafe.features[0]}</p>
              </div>
            )}

            {nearestUnsafe && (
              <div style={{ background: '#f8d7da', padding: '12px', borderRadius: '8px', border: '2px solid #dc3545' }}>
                <h4 style={{ margin: '0 0 8px 0', color: '#dc3545', fontSize: '14px' }}>🔴 Nearest Danger Zone</h4>
                <p style={{ margin: '3px 0', fontSize: '13px' }}><strong>{nearestUnsafe.name}</strong></p>
                <p style={{ margin: '3px 0', fontSize: '12px' }}>⚠️ {nearestUnsafe.distance.toFixed(0)}m away</p>
                <p style={{ margin: '3px 0', fontSize: '11px', color: '#666' }}>Risk: {nearestUnsafe.risk}/100</p>
              </div>
            )}
          </>
        )}

        <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #ddd' }}>
          <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Map Legend</h4>
          <div style={{ fontSize: '12px' }}>
            <p style={{ margin: '5px 0' }}>🟢 Safe Zones (0-30)</p>
            <p style={{ margin: '5px 0' }}>🟡 Caution Zones (31-60)</p>
            <p style={{ margin: '5px 0' }}>🔴 High Risk Zones (61-100)</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyMap;
