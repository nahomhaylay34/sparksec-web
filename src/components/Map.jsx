import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './MapSection.css';

// Fix for default leaflet icons not showing up in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Map auto-resize hook to prevent gray areas on load
function ResizeMap() {
  const map = useMap();
  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 500);
  }, [map]);
  return null;
}

export default function MapSection() {
  const [position] = useState([9.0054, 38.7636]); // Addis Ababa center
  
  const cities = [
    { name: "Addis Ababa", pos: [9.0054, 38.7636] },
    { name: "Dire Dawa", pos: [9.6009, 41.8501] },
    { name: "Mekelle", pos: [13.4967, 39.4753] },
    { name: "Hawassa", pos: [7.0504, 38.4768] },
    { name: "Bahir Dar", pos: [11.5936, 37.3908] },
    { name: "Jimma", pos: [7.6734, 36.8344] }
  ];

  return (
    <section className="section map-section">
      <div className="map-header">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Nationwide <span className="text-gradient">Coverage</span>
        </motion.h2>
        <p>Serving clients across Ethiopia with rapid response teams.</p>
      </div>

      <motion.div 
        className="map-container glass"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <MapContainer center={position} zoom={6} scrollWheelZoom={false} style={{ height: "100%", width: "100%", borderRadius: "20px" }}>
          <ResizeMap />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            className="map-tiles"
          />
          {cities.map((city, idx) => (
            <Marker key={idx} position={city.pos}>
              <Popup>
                <strong>{city.name}</strong><br/>
                Spark Security Branch
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </motion.div>
    </section>
  );
}
