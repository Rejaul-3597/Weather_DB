import React, { useState } from 'react';

const DropdownWeather = () => {
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const [weather, setWeather] = useState(null);

  const handleFetchWeather = async () => {
    if (!city || !country) return;

    try {
      const res = await fetch('http://localhost:5001/weather', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ city, country }),
      });

      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error('Backend fetch failed:', err);
    }
  };

  return (
    <div>
      <select value={country} onChange={(e) => setCountry(e.target.value)}>
        <option value="">Select Country</option>
        <option value="Bangladesh">Bangladesh</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="Japan">Japan</option>
        <option value="UK">UK</option>
      </select>

      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />

      <button onClick={handleFetchWeather}>Get Weather</button>

      {weather && (
        <div>
          <h3>Weather in {weather.city}, {weather.country}</h3>
          <p>🌡 Temp: {weather.temp} °C</p>
          <p>🌤 Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
};

export default DropdownWeather;
