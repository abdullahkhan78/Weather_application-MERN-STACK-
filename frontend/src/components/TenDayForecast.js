import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatDay, getWeatherIcon, unitSymbol } from '../utils/helpers';

const TenDayForecast = () => {
  const { weatherData, units } = useWeather();
  if (!weatherData) return null;

  const { daily } = weatherData;
  const sym = unitSymbol(units);

  return (
    <div className="forecast-card">
      <div className="card-header">
        <h3>10 Day Forecast</h3>
        <button className="see-monthly">See Monthly Forecast →</button>
      </div>
      <div className="forecast-list">
        {daily.map((day, i) => (
          <div key={i} className="forecast-day">
            <div className="forecast-day-name">{formatDay(day.timestamp)}</div>
            <div className="forecast-icon-wrap">
              <img src={getWeatherIcon(day.icon)} alt={day.description} className="forecast-icon" />
              {day.pop > 0 && (
                <span className="forecast-pop">
                  <span className="pop-drop">💧</span>{day.pop}%
                </span>
              )}
            </div>
            <div className="forecast-desc">{day.description}</div>
            <div className="forecast-temps">
              <span className="high">{day.high}{sym}</span>
              <span className="temp-bar">
                <span
                  className="temp-bar-fill"
                  style={{
                    width: `${Math.min(100, ((day.high - day.low) / 40) * 100)}%`,
                    background: `linear-gradient(90deg, #4fc3f7, #ff7043)`
                  }}
                />
              </span>
              <span className="low">{day.low}{sym}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TenDayForecast;
