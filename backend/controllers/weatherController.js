const axios = require('axios');
const NodeCache = require('node-cache');

const cache = new NodeCache({ stdTTL: 600 }); // Cache for 10 minutes
const API_KEY = process.env.OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// Get comprehensive weather data
const getWeather = async (req, res) => {
  try {
    const { lat, lon, city, units = 'imperial' } = req.query;

    let latitude = lat;
    let longitude = lon;
    let locationName = city;

    // If city name provided, geocode it first
    if (city && !lat && !lon) {
      const geoRes = await axios.get(`${GEO_URL}/direct?q=${city}&limit=1&appid=${API_KEY}`);
      if (!geoRes.data || geoRes.data.length === 0) {
        return res.status(404).json({ error: 'City not found' });
      }
      latitude = geoRes.data[0].lat;
      longitude = geoRes.data[0].lon;
      locationName = `${geoRes.data[0].name}, ${geoRes.data[0].state || geoRes.data[0].country}`;
    }

    const cacheKey = `weather_${latitude}_${longitude}_${units}`;
    const cached = cache.get(cacheKey);
    if (cached) return res.json(cached);

    // Fetch current weather + forecast + air quality in parallel
    const [currentRes, forecastRes, airRes, uvRes] = await Promise.all([
      axios.get(`${BASE_URL}/weather?lat=${latitude}&lon=${longitude}&units=${units}&appid=${API_KEY}`),
      axios.get(`${BASE_URL}/forecast?lat=${latitude}&lon=${longitude}&units=${units}&cnt=40&appid=${API_KEY}`),
      axios.get(`${BASE_URL}/air_pollution?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`),
      axios.get(`${BASE_URL}/uvi?lat=${latitude}&lon=${longitude}&appid=${API_KEY}`).catch(() => ({ data: { value: 0 } }))
    ]);

    const current = currentRes.data;
    const forecast = forecastRes.data;
    const air = airRes.data;

    // Process hourly (next 24 hours = 8 entries of 3hr intervals)
    const hourly = forecast.list.slice(0, 8).map(item => ({
      time: item.dt * 1000,
      temp: Math.round(item.main.temp),
      feels_like: Math.round(item.main.feels_like),
      icon: item.weather[0].icon,
      description: item.weather[0].description,
      pop: Math.round((item.pop || 0) * 100),
      wind_speed: Math.round(item.wind.speed)
    }));

    // Process 10-day forecast (group by day)
    const dailyMap = {};
    forecast.list.forEach(item => {
      const date = new Date(item.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
      if (!dailyMap[date]) {
        dailyMap[date] = {
          date,
          timestamp: item.dt * 1000,
          temps: [],
          icons: [],
          descriptions: [],
          pop: item.pop || 0
        };
      }
      dailyMap[date].temps.push(item.main.temp);
      dailyMap[date].icons.push(item.weather[0].icon);
      dailyMap[date].descriptions.push(item.weather[0].description);
      if (item.pop > dailyMap[date].pop) dailyMap[date].pop = item.pop;
    });

    const daily = Object.values(dailyMap).slice(0, 10).map(day => ({
      date: day.date,
      timestamp: day.timestamp,
      high: Math.round(Math.max(...day.temps)),
      low: Math.round(Math.min(...day.temps)),
      icon: day.icons[Math.floor(day.icons.length / 2)],
      description: day.descriptions[Math.floor(day.descriptions.length / 2)],
      pop: Math.round(day.pop * 100)
    }));

    // Sun/Moon times
    const sunriseMs = current.sys.sunrise * 1000;
    const sunsetMs = current.sys.sunset * 1000;
    const dayLength = sunsetMs - sunriseMs;
    const nightLength = 86400000 - dayLength;

    // Moon phase calculation (approximate)
    const now = new Date();
    const knownNewMoon = new Date('2024-01-11');
    const moonCycleDays = 29.53;
    const daysSinceNewMoon = (now - knownNewMoon) / (1000 * 60 * 60 * 24);
    const moonPhaseDay = daysSinceNewMoon % moonCycleDays;
    let moonPhase = 'New Moon';
    if (moonPhaseDay < 1.85) moonPhase = 'New Moon';
    else if (moonPhaseDay < 7.38) moonPhase = 'Waxing Crescent';
    else if (moonPhaseDay < 9.22) moonPhase = 'First Quarter';
    else if (moonPhaseDay < 14.77) moonPhase = 'Waxing Gibbous';
    else if (moonPhaseDay < 16.61) moonPhase = 'Full Moon';
    else if (moonPhaseDay < 22.15) moonPhase = 'Waning Gibbous';
    else if (moonPhaseDay < 23.99) moonPhase = 'Last Quarter';
    else moonPhase = 'Waning Crescent';

    // Suggestions
    const suggestions = generateSuggestions(current, units);

    const result = {
      location: {
        name: locationName || `${current.name}, ${current.sys.country}`,
        lat: latitude,
        lon: longitude,
        country: current.sys.country
      },
      current: {
        temp: Math.round(current.main.temp),
        feels_like: Math.round(current.main.feels_like),
        temp_min: Math.round(current.main.temp_min),
        temp_max: Math.round(current.main.temp_max),
        description: current.weather[0].description,
        icon: current.weather[0].icon,
        humidity: current.main.humidity,
        pressure: current.main.pressure,
        visibility: Math.round((current.visibility || 10000) / 1609.34 * 10) / 10, // miles
        wind_speed: Math.round(current.wind.speed),
        wind_deg: current.wind.deg,
        dew_point: calculateDewPoint(current.main.temp, current.main.humidity, units),
        air_quality: air.list[0].main.aqi, // 1-5
        aqi_label: ['Good', 'Fair', 'Moderate', 'Poor', 'Very Poor'][air.list[0].main.aqi - 1],
        uv_index: uvRes.data.value || 0
      },
      sun_moon: {
        sunrise: sunriseMs,
        sunset: sunsetMs,
        day_length: formatDuration(dayLength),
        moonrise: sunriseMs + 3600000, // Approximate
        moonset: sunsetMs + 3600000,
        night_length: formatDuration(nightLength),
        moon_phase: moonPhase,
        moon_phase_day: moonPhaseDay
      },
      hourly,
      daily,
      suggestions,
      units,
      updated_at: Date.now()
    };

    cache.set(cacheKey, result);
    res.json(result);

  } catch (error) {
    console.error('Weather API Error:', error.response?.data || error.message);
    if (error.response?.status === 401) {
      return res.status(401).json({ error: 'Invalid API key. Please check your OpenWeatherMap API key.' });
    }
    res.status(500).json({ error: 'Failed to fetch weather data', details: error.message });
  }
};

// Get weather by coordinates (for geolocation)
const getWeatherByCoords = async (req, res) => {
  const { lat, lon, units = 'imperial' } = req.query;
  req.query.lat = lat;
  req.query.lon = lon;
  req.query.units = units;
  return getWeather(req, res);
};

// Helper: Calculate dew point
function calculateDewPoint(temp, humidity, units) {
  // Magnus formula
  const tempC = units === 'metric' ? temp : (temp - 32) * 5/9;
  const a = 17.27, b = 237.7;
  const alpha = (a * tempC / (b + tempC)) + Math.log(humidity / 100);
  const dewC = (b * alpha) / (a - alpha);
  return Math.round(units === 'metric' ? dewC : dewC * 9/5 + 32);
}

// Helper: Format milliseconds to "Xhr Ymin"
function formatDuration(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  return `${hours} hr ${minutes} min`;
}

// Helper: Generate daily suggestions
function generateSuggestions(current, units) {
  const temp = current.main.temp;
  const windSpeed = current.wind.speed;
  const humidity = current.main.humidity;
  const condition = current.weather[0].main.toLowerCase();
  const tempF = units === 'metric' ? temp * 9/5 + 32 : temp;

  const suggestions = [];

  // Umbrella
  const needsUmbrella = condition.includes('rain') || condition.includes('drizzle') || condition.includes('thunderstorm');
  suggestions.push({
    icon: '☂️',
    title: 'Umbrella',
    value: needsUmbrella ? 'Bring one' : 'No need'
  });

  // Outdoors
  let outdoors = 'Great';
  if (condition.includes('storm') || condition.includes('snow')) outdoors = 'Stay inside';
  else if (condition.includes('rain')) outdoors = 'Maybe not';
  else if (tempF > 95 || tempF < 20) outdoors = 'Be careful';
  else if (tempF > 85 || tempF < 35) outdoors = 'Fair';
  suggestions.push({ icon: '🌿', title: 'Outdoors', value: outdoors });

  // Clothing
  let clothing = 'Light clothes';
  if (tempF < 32) clothing = 'Heavy coat';
  else if (tempF < 50) clothing = 'Coat';
  else if (tempF < 65) clothing = 'Light jacket';
  else if (tempF < 75) clothing = 'Layers';
  suggestions.push({ icon: '👕', title: 'Clothing', value: clothing });

  // Wind chill
  let windChill = 'Safe';
  if (windSpeed > 25 && tempF < 50) windChill = 'High risk';
  else if (windSpeed > 15 && tempF < 60) windChill = 'Noticeable';
  suggestions.push({ icon: '🌬️', title: 'Wind chill', value: windChill });

  return suggestions;
}

module.exports = { getWeather, getWeatherByCoords };
