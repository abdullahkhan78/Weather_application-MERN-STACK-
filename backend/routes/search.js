const express = require('express');
const router = express.Router();
const { searchCities } = require('../controllers/searchController');

// GET /api/search?q=Wash
router.get('/', searchCities);

module.exports = router;
