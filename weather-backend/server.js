const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const authRoutes = require('./routes/auth');
const geoRoutes = require('./routes/geo');
const favoriteRoutes = require('./routes/favorites'); 
const weatherRoutes = require('./routes/weather');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Route middlewares
app.use('/', authRoutes);
app.use('/', geoRoutes);
app.use('/', favoriteRoutes); //
app.use('/', weatherRoutes);
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`🚀 Auth server running on http://localhost:${PORT}`);
});
