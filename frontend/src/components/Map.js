import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

const cities = [
  { name: 'Jerusalem', lat: 31.7683, lng: 35.2137, description: 'Holy city, capital of Palestine' },
  { name: 'Ramallah', lat: 31.9038, lng: 35.2034, description: 'Administrative capital' },
  { name: 'Bethlehem', lat: 31.7058, lng: 35.2024, description: 'Birthplace of Jesus' },
  { name: 'Hebron', lat: 31.5326, lng: 35.0998, description: 'Ancient city with Cave of the Patriarchs' },
  { name: 'Nablus', lat: 32.2211, lng: 35.2544, description: 'Known for soap and olive oil' },
  { name: 'Jenin', lat: 32.4610, lng: 35.3000, description: 'Freedom Theatre' },
  { name: 'Tulkarm', lat: 32.3087, lng: 35.0286, description: 'Agricultural center' },
  { name: 'Qalqilya', lat: 32.1928, lng: 34.9706, description: 'Olive oil production' },
];

const Map = () => {
  return (
    <div className="h-96 w-full">
      <MapContainer center={[31.5, 34.5]} zoom={8} className="h-full w-full">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {cities.map((city, index) => (
          <Marker key={index} position={[city.lat, city.lng]}>
            <Popup>
              <strong>{city.name}</strong><br />
              {city.description}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Map;