const express = require('express');
const router = express.Router();
const { getWeather, getWeatherByCoords } = require('../controllers/weatherController');

// GET /api/weather?city=Washington&units=imperial
// GET /api/weather?lat=38.9&lon=-77.0&units=imperial
router.get('/', getWeather);

module.exports = router;
