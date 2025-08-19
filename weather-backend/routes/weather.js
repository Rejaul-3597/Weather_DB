const express = require('express');
const router = express.Router();
const axios = require('axios');
const db = require('../db');

require('dotenv').config();
const API_KEY = process.env.API_KEY;

router.post('/weather', async (req, res) => {
  const { city, country } = req.body;

  if (!city || !country) {
    return res.status(400).json({ error: 'City and country are required' });
  }

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city},${country}&appid=${API_KEY}&units=metric`
    );

    const temp = response.data.main.temp;
    const condition = response.data.weather[0].description;

    // Save to DB
    const insertQuery = `
      INSERT INTO weather_logs (city, country, temp, \`condition\`)
      VALUES (?, ?, ?, ?)
    `;
    db.query(insertQuery, [city, country, temp, condition], (err) => {
      if (err) {
        console.error('❌ DB Insert Error:', err);
        return res.status(500).json({ error: 'Database error' });
      }

      console.log('✅ Weather saved:', city, country, temp, condition);
      res.json({ city, country, temp, condition });
    });
  } catch (err) {
    console.error('❌ Weather API Error:', err);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
});

module.exports = router;
