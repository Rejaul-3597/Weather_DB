const express = require('express');
const router = express.Router();
const db = require('../db'); //  

router.post('/geo', (req, res) => {
  const lat = parseFloat(req.body.lat);
  const lon = parseFloat(req.body.lon);

  console.log('🛰 Received in backend:', lat, lon); // Debug log

  if (isNaN(lat) || isNaN(lon)) {
    return res.status(400).json({ error: 'Valid latitude and longitude are required' });
  }

  const query = 'INSERT INTO geo_locations (lat, lon) VALUES (?, ?)';
  db.query(query, [lat, lon], (err, result) => {
    if (err) {
      console.error('❌ DB insert error:', err);
      return res.status(500).json({ error: 'Failed to save location to DB' });
    }

    console.log('✅ Saved to DB:', result);
    res.json({ message: 'Coordinates saved to database ✅', lat, lon });
  });
});

module.exports = router;
