// src/components/DropdownWeather.jsx

import React, { useState } from 'react';
import axios from 'axios';

const DropdownWeather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);

  const handleFetchWeather = async () => {
    if (!city) return;

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=8e82668e0cd8c87617247809bf775ef4&units=metric`
      );
      setWeather(res.data);
    } catch (err) {
      console.error('Weather fetch failed:', err);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={handleFetchWeather}>Get Weather</button>

      {weather && (
        <div>
          <h4>Weather in {weather.name}</h4>
          <p>🌡 Temp: {weather.main.temp} °C</p>
          <p>🌥 Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
};

export default DropdownWeather;
