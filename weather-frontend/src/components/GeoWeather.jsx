import React, { useEffect, useState } from 'react';
import axios from 'axios';

const GeoWeather = () => {
  const [location, setLocation] = useState({ lat: null, lon: null });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        };

        setLocation(coords);
        console.log('Location:', coords);

        // 👉 Send to backend
        try {
          const res = await axios.post('http://localhost:5001/geo', coords);
          console.log('Backend response:', res.data);
        } catch (err) {
          console.error('Error sending coordinates:', err);
        }
      },
      (err) => {
        console.error('Geolocation error:', err);
      }
    );
  }, []);

  return (
    <div>
      <h3>Geo Weather</h3>
      {location.lat && location.lon ? (
        <p>Latitude: {location.lat}, Longitude: {location.lon}</p>
      ) : (
        <p>Fetching location...</p>
      )}
    </div>
  );
};

export default GeoWeather;
