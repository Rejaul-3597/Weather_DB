const express = require('express');
const router = express.Router();

router.post('/favorites', (req, res) => {
  const { city } = req.body;

  if (!city) {
    return res.status(400).json({ error: 'City is required' });
  }

  console.log('Saving city:', city);

  res.json({ message: 'City saved successfully', city });
});

module.exports = router;
