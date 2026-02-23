import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Circle, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const TrackingMap = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]);
  const [mapZoom, setMapZoom] = useState(5);
  const [tracking, setTracking] = useState(false);
  const [watchId, setWatchId] = useState(null);
  const [coordinates, setCoordinates] = useState({ lat: '--', lng: '--', accuracy: '--', speed: '--', timestamp: '--' });
  const [path, setPath] = useState([]);
  const [zones, setZones] = useState({ safe: [], caution: [], unsafe: [] });
  const [visibleLayers, setVisibleLayers] = useState({ safe: true, caution: true, unsafe: true });

  const startTracking = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported');
      return;
    }

    const id = navigator.geolocation.watchPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        const accuracy = position.coords.accuracy;
        const speed = position.coords.speed || 0;

        setUserLocation({ lat, lng, accuracy });
        setMapCenter([lat, lng]);
        setMapZoom(16);
        setCoordinates({
          lat: lat.toFixed(6),
          lng: lng.toFixed(6),
          accuracy: `±${accuracy.toFixed(1)}m`,
          speed: speed > 0 ? `${(speed * 3.6).toFixed(1)} km/h` : 'Stationary',
          timestamp: new Date().toLocaleTimeString()
        });
        setPath(prev => [...prev, [lat, lng]]);
        setTracking(true);

        // Fetch zones from backend
        try {
          const response = await fetch('http://localhost:5000/api/predict-zones', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ latitude: lat, longitude: lng })
          });
          const data = await response.json();
          setZones(data.zones);
        } catch (error) {
          console.error('Backend error:', error);
        }
      },
      (error) => console.error('Location error:', error),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );

    setWatchId(id);
  };

  const stopTracking = () => {
    if (watchId) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
      setTracking(false);
    }
  };

  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%' }}>
      <MapContainer center={mapCenter} zoom={mapZoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {visibleLayers.unsafe && zones.unsafe.map((zone, i) => (
          <Circle key={`unsafe-${i}`} center={[zone.lat, zone.lng]} radius={600} pathOptions={{ fillColor: '#ff0000', fillOpacity: 0.6, color: '#ff0000', opacity: 0, weight: 0 }} />
        ))}

        {visibleLayers.caution && zones.caution.map((zone, i) => (
          <Circle key={`caution-${i}`} center={[zone.lat, zone.lng]} radius={600} pathOptions={{ fillColor: '#ffff00', fillOpacity: 0.6, color: '#ffff00', opacity: 0, weight: 0 }} />
        ))}

        {visibleLayers.safe && zones.safe.map((zone, i) => (
          <Circle key={`safe-${i}`} center={[zone.lat, zone.lng]} radius={600} pathOptions={{ fillColor: '#00ff00', fillOpacity: 0.6, color: '#00ff00', opacity: 0, weight: 0 }} />
        ))}

        {userLocation && (
          <>
            <Circle center={[userLocation.lat, userLocation.lng]} radius={userLocation.accuracy} pathOptions={{ color: '#007bff', fillColor: '#007bff', fillOpacity: 0.1, weight: 2 }} />
            <Marker position={[userLocation.lat, userLocation.lng]}>
              <Popup>📍 You are here!</Popup>
            </Marker>
          </>
        )}

        {path.length > 1 && <Polyline positions={path} pathOptions={{ color: '#28a745', weight: 3, opacity: 0.7 }} />}
      </MapContainer>

      <div style={{ position: 'absolute', top: 20, left: 20, background: 'white', padding: 20, borderRadius: 10, boxShadow: '0 4px 15px rgba(0,0,0,0.3)', zIndex: 1000, minWidth: 300 }}>
        <h2 style={{ marginBottom: 15, color: '#2c3e50', fontSize: 20 }}>🛡️ Armour Live Tracking</h2>

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0', padding: 8, background: '#f8f9fa', borderRadius: 5 }}>
          <span style={{ fontWeight: 'bold', color: '#555' }}>Latitude:</span>
          <span style={{ color: '#007bff', fontFamily: 'monospace' }}>{coordinates.lat}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0', padding: 8, background: '#f8f9fa', borderRadius: 5 }}>
          <span style={{ fontWeight: 'bold', color: '#555' }}>Longitude:</span>
          <span style={{ color: '#007bff', fontFamily: 'monospace' }}>{coordinates.lng}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0', padding: 8, background: '#f8f9fa', borderRadius: 5 }}>
          <span style={{ fontWeight: 'bold', color: '#555' }}>Accuracy:</span>
          <span style={{ color: '#007bff', fontFamily: 'monospace' }}>{coordinates.accuracy}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0', padding: 8, background: '#f8f9fa', borderRadius: 5 }}>
          <span style={{ fontWeight: 'bold', color: '#555' }}>Speed:</span>
          <span style={{ color: '#007bff', fontFamily: 'monospace' }}>{coordinates.speed}</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '8px 0', padding: 8, background: '#f8f9fa', borderRadius: 5 }}>
          <span style={{ fontWeight: 'bold', color: '#555' }}>Last Update:</span>
          <span style={{ color: '#007bff', fontFamily: 'monospace' }}>{coordinates.timestamp}</span>
        </div>

        <div style={{ padding: 10, marginTop: 15, borderRadius: 5, textAlign: 'center', fontWeight: 'bold', background: tracking ? '#d4edda' : '#f8d7da', color: tracking ? '#155724' : '#721c24' }}>
          {tracking ? '✅ Tracking Active' : 'Waiting to start tracking...'}
        </div>

        <div style={{ marginTop: 15 }}>
          <button onClick={startTracking} style={{ padding: '10px 20px', margin: 5, border: 'none', borderRadius: 5, cursor: 'pointer', fontSize: 14, fontWeight: 'bold', background: '#28a745', color: 'white' }}>
            📍 Start Tracking
          </button>
          <button onClick={stopTracking} style={{ padding: '10px 20px', margin: 5, border: 'none', borderRadius: 5, cursor: 'pointer', fontSize: 14, fontWeight: 'bold', background: '#dc3545', color: 'white' }}>
            ⏹️ Stop
          </button>
        </div>

        <div style={{ marginTop: 15, padding: 10, background: '#f8f9fa', borderRadius: 5 }}>
          <div style={{ fontWeight: 'bold', marginBottom: 8, color: '#555' }}>Heatmap Layers:</div>
          <button onClick={() => setVisibleLayers(prev => ({ ...prev, unsafe: !prev.unsafe }))} style={{ padding: '8px 15px', margin: '3px', border: 'none', borderRadius: 5, cursor: 'pointer', fontSize: 12, fontWeight: 'bold', background: visibleLayers.unsafe ? '#ff0000' : '#ccc', color: 'white' }}>
            🔴 Unsafe
          </button>
          <button onClick={() => setVisibleLayers(prev => ({ ...prev, caution: !prev.caution }))} style={{ padding: '8px 15px', margin: '3px', border: 'none', borderRadius: 5, cursor: 'pointer', fontSize: 12, fontWeight: 'bold', background: visibleLayers.caution ? '#ffcc00' : '#ccc', color: visibleLayers.caution ? '#000' : '#fff' }}>
            🟡 Caution
          </button>
          <button onClick={() => setVisibleLayers(prev => ({ ...prev, safe: !prev.safe }))} style={{ padding: '8px 15px', margin: '3px', border: 'none', borderRadius: 5, cursor: 'pointer', fontSize: 12, fontWeight: 'bold', background: visibleLayers.safe ? '#00ff00' : '#ccc', color: visibleLayers.safe ? '#000' : '#fff' }}>
            🟢 Safe
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackingMap;
