import React, { useEffect, useState } from 'react';
import { WeatherProvider, useWeather } from './context/WeatherContext';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import TenDayForecast from './components/TenDayForecast';
import HourlyChart from './components/HourlyChart';
import SunMoon from './components/SunMoon';
import Suggestions from './components/Suggestions';
import MapView from './components/MapView';
import ProfileModal from './components/ProfileModal';
import './App.css';

const WeatherDashboard = () => {
  const { weatherData, loading, error, fetchByCoords, fetchByCity } = useWeather();
  const [activePage, setActivePage] = useState('home');
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
        () => fetchByCity('Islamabad')
      );
    } else {
      fetchByCity('Islamabad');
    }
  }, []); // eslint-disable-line

  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'map', icon: '🗺️', label: 'Map' },
    { id: 'forecast', icon: '📅', label: 'Forecast' },
    { id: 'hourly', icon: '⏰', label: 'Hourly' },
    { id: 'favorites', icon: '⭐', label: 'Favorites' },
    { id: 'alerts', icon: '🔔', label: 'Alerts' },
  ];

  const renderPage = () => {
    switch (activePage) {
      case 'map':
        return (
          <div className="page-content">
            <h2 className="page-title">Weather Map</h2>
            <MapView full />
          </div>
        );
      case 'forecast':
        return (
          <div className="page-content">
            <h2 className="page-title">10-Day Forecast</h2>
            {weatherData ? <TenDayForecast /> : <div className="no-data">Search a city first</div>}
          </div>
        );
      case 'hourly':
        return (
          <div className="page-content">
            <h2 className="page-title">Hourly Details</h2>
            {weatherData ? <HourlyChart forceTab="hourly" /> : <div className="no-data">Search a city first</div>}
          </div>
        );
      case 'favorites':
        return (
          <div className="page-content">
            <h2 className="page-title">Favorite Cities</h2>
            <FavoriteCities onSelect={(city) => { fetchByCity(city); setActivePage('home'); }} />
          </div>
        );
      case 'alerts':
        return (
          <div className="page-content">
            <h2 className="page-title">Weather Alerts</h2>
            <AlertsPage weatherData={weatherData} />
          </div>
        );
      default:
        return (
          <>
            {loading && (
              <div className="loading-screen">
                <div className="spinner"></div>
                <p>Fetching weather data...</p>
              </div>
            )}
            {error && (
              <div className="error-banner">
                ⚠️ {error}
                {error.includes('API') && <p>Check your <strong>OPENWEATHER_API_KEY</strong> in backend/.env</p>}
              </div>
            )}
            {weatherData && !loading && (
              <div className="dashboard-grid">
                <div className="col-left">
                  <CurrentWeather />
                  <TenDayForecast />
                  <HourlyChart />
                </div>
                <div className="col-right">
                  <SunMoon />
                  <Suggestions />
                  <MapView compact />
                </div>
              </div>
            )}
            {!weatherData && !loading && !error && (
              <div className="welcome-screen">
                <div className="welcome-content">
                  <div className="welcome-icon">🌤️</div>
                  <h2>Welcome to Forecast</h2>
                  <p>Search for a city or allow location access</p>
                </div>
              </div>
            )}
          </>
        );
    }
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="sidebar-logo">⛅</div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-icon ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
              title={item.label}
            >
              <span className="nav-emoji">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="nav-icon profile-btn" onClick={() => setShowProfile(true)} title="Profile">
          <span className="nav-emoji">👤</span>
          <span className="nav-label">Profile</span>
        </button>
      </aside>

      <main className="main-content">
        <header className="header">
          <div className="header-left">
            <h1 className="app-title">⛅ Forecast</h1>
            {weatherData && (
              <div className="location-badge">📍 {weatherData.location.name}</div>
            )}
          </div>
          <SearchBar />
        </header>
        {renderPage()}
      </main>

      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} weatherData={weatherData} />}
    </div>
  );
};

const FavoriteCities = ({ onSelect }) => {
  const cities = ['Karachi', 'Lahore', 'Islamabad', 'Peshawar', 'Quetta', 'Multan', 'Faisalabad', 'Bannu'];
  return (
    <div className="favorites-grid">
      {cities.map(city => (
        <button key={city} className="fav-city-btn" onClick={() => onSelect(city)}>
          🌆 {city}
        </button>
      ))}
    </div>
  );
};

const AlertsPage = ({ weatherData }) => {
  if (!weatherData) return <div className="no-data">Search a city first to see alerts</div>;
  const { current } = weatherData;
  const alerts = [];
  if (current.temp > 100) alerts.push({ type: 'danger', msg: '🌡️ Extreme Heat Warning — Temperature above 100°F' });
  if (current.wind_speed > 30) alerts.push({ type: 'warning', msg: '💨 High Wind Advisory — Wind speed above 30 mph' });
  if (current.humidity > 85) alerts.push({ type: 'info', msg: '💧 High Humidity Alert — Humidity above 85%' });
  if (current.air_quality >= 4) alerts.push({ type: 'danger', msg: '😷 Poor Air Quality — Consider staying indoors' });
  if (alerts.length === 0) alerts.push({ type: 'success', msg: '✅ No active weather alerts for your area. All conditions are normal.' });
  return (
    <div className="alerts-list">
      {alerts.map((a, i) => (
        <div key={i} className={`alert-item alert-${a.type}`}>{a.msg}</div>
      ))}
    </div>
  );
};

function App() {
  return (
    <WeatherProvider>
      <WeatherDashboard />
    </WeatherProvider>
  );
}

export default App;
