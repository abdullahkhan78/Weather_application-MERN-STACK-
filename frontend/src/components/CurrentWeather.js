/* eslint-disable no-unused-vars */
import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatTime, getWeatherIcon, getWindDirection, getAQIColor, unitSymbol, speedUnit } from '../utils/helpers';

const CurrentWeather = () => {
  const { weatherData, units } = useWeather();
  if (!weatherData) return null;

  const { current, location, sun_moon } = weatherData;
  const sym = unitSymbol(units);
  const spd = speedUnit(units);

  const stats = [
    { label: 'Air quality', value: current.aqi_label, color: getAQIColor(current.air_quality), dot: true },
    { label: 'Wind', value: `${current.wind_speed} ${spd} ${getWindDirection(current.wind_deg)}`, icon: '💨' },
    { label: 'Humidity', value: `${current.humidity}%`, icon: '💧' },
    { label: 'Visibility', value: `${current.visibility} mi`, icon: '👁️' },
    { label: 'Pressure', value: `${current.pressure} in`, icon: '🔵' },
    { label: 'Dew point', value: `${current.dew_point}${sym}`, icon: '🌡️' },
  ];

  const now = new Date();
  const hours = now.getHours();
  const isNight = hours < 6 || hours > 20;

  return (
    <div className={`current-weather-card ${isNight ? 'night' : 'day'}`}>
      <div className="current-header">
        <span className="current-label">Current weather</span>
        <span className="current-time">{now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
      </div>

      <div className="current-main">
        <div className="current-temp-block">
          <img src={getWeatherIcon(current.icon)} alt={current.description} className="current-icon" />
          <div>
            <div className="current-temp">{current.temp}{sym}</div>
            <div className="current-desc">{current.description}</div>
            <div className="current-feels">Feels like {current.feels_like}{sym}</div>
          </div>
        </div>
        <div className="current-summary">
          Expect {current.description}. The high will be {current.temp_max}{sym}.
        </div>
      </div>

      <div className="current-stats">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <span className="stat-label">
              {stat.label}
            </span>
            <span className="stat-value" style={stat.dot ? { color: stat.color } : {}}>
              {stat.dot && <span className="aqi-dot" style={{ background: stat.color }}></span>}
              {stat.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CurrentWeather;
