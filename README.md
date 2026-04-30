<<<<<<< HEAD
# 🌤️ Forecast - MERN Stack Weather App

A full-featured real-time weather application built with the **MERN stack**, inspired by MSN Weather. 

---

## ✨ Features

- 🌡️ **Real-time current weather** — temperature, feels like, description
- 📊 **Detailed stats** — air quality, wind, humidity, visibility, pressure, dew point
- 📅 **10-Day forecast** with high/low temps and precipitation
- ⏰ **Hourly temperature chart** using Chart.js
- 🌅 **Sun/Moon tracker** — sunrise, sunset, moonrise, moonset, moon phase
- 💡 **Daily suggestions** — umbrella, clothing, wind chill, outdoors
- 🔍 **City search with autocomplete**
- 📍 **Geolocation support** — auto-detect your location
- 🌡️ **°F / °C toggle**
- 🗄️ **MongoDB** — ready for user preferences / history

---

## 🛠️ Tech Stack

| Layer    | Technology |
|----------|-----------|
| Frontend | React.js, Chart.js, React Icons |
| Backend  | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| API      | OpenWeatherMap API |
| Cache    | node-cache (10 min TTL) |

---

## 🚀 Setup Instructions

### Step 1 — Get a Free API Key

1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for free
3. Go to **API keys** tab
4. Copy your API key (it activates within ~1 hour)

---

### Step 2 — Setup Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
OPENWEATHER_API_KEY=your_actual_key_here
MONGO_URI=mongodb://localhost:27017/weatherapp
```

Start backend:
```bash
npm run dev
```

Backend runs at: **http://localhost:5000**

---

### Step 3 — Setup Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at: **http://localhost:3000**

The `"proxy": "http://localhost:5000"` in `frontend/package.json` routes API calls automatically.

---

### Step 4 — MongoDB (Optional)

Install MongoDB Community Edition or use MongoDB Atlas (free cloud).

The app works without MongoDB — it's included for storing search history / user preferences in future features.

---

## 📁 Project Structure

```
weather-app/
├── backend/
│   ├── server.js                  # Express server entry
│   ├── .env.example               # Environment variables template
│   ├── controllers/
│   │   ├── weatherController.js   # OpenWeatherMap API logic
│   │   └── searchController.js    # City search/geocoding
│   └── routes/
│       ├── weather.js             # GET /api/weather
│       └── search.js              # GET /api/search
│
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.js                 # Main layout + routing
        ├── App.css                # All styles
        ├── index.js               # React root
        ├── context/
        │   └── WeatherContext.js  # Global state (units, data, loading)
        ├── components/
        │   ├── SearchBar.js       # City search with autocomplete
        │   ├── CurrentWeather.js  # Current conditions panel
        │   ├── TenDayForecast.js  # 10-day forecast list
        │   ├── HourlyChart.js     # Hourly temp area chart
        │   ├── SunMoon.js         # Sunrise/sunset arc + moon
        │   └── Suggestions.js     # Daily activity suggestions
        └── utils/
            └── helpers.js         # Formatting helpers
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/weather?city=London&units=imperial` | Get weather by city name |
| GET | `/api/weather?lat=38.9&lon=-77.0&units=imperial` | Get weather by coordinates |
| GET | `/api/search?q=Wash` | City autocomplete search |

---

## 🌐 OpenWeatherMap APIs Used

- `/data/2.5/weather` — Current weather
- `/data/2.5/forecast` — 5-day / 3-hour forecast (used for hourly + daily)
- `/data/2.5/air_pollution` — Air Quality Index
- `/geo/1.0/direct` — City geocoding
- `/geo/1.0/reverse` — Reverse geocoding

All free tier ✅

---

## 📸 UI Layout

```
┌─────────────────────────────────────────────────┐
│ 🗂️ Sidebar │         Header + Search             │
├───────────┼──────────────────────┬──────────────┤
│           │  Current Weather     │  Sun/Moon    │
│  Nav      │  10-Day Forecast     │  Suggestions │
│  Icons    │  Hourly Chart        │              │
└───────────┴──────────────────────┴──────────────┘
```

---

## 🎓 Semester Project Notes

This project demonstrates:
- **REST API design** with Express
- **React component architecture** and Context API
- **Axios** for HTTP requests with error handling
- **Server-side caching** to minimize API calls
- **Responsive layout** with CSS Grid
- **Third-party API integration** (OpenWeatherMap)
- **MongoDB** integration (Mongoose schema ready)

---

## 📄 License

MIT — Free to use for educational purposes.
=======
# Weather_application-MERN-STACK-
>>>>>>> eca9014318f4609c3b762fc3127fb7ab09aaa90a
