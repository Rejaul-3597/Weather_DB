require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();

const weatherRoutes = require('./routes/weather');

app.use(cors());
app.use(express.json());
app.use('/api/weather', weatherRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
