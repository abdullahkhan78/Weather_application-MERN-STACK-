import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { formatTime, getMoonIcon } from '../utils/helpers';

const SunMoon = () => {
  const { weatherData } = useWeather();
  if (!weatherData) return null;

  const { sun_moon } = weatherData;

  // Calculate sun arc position (0–100%)
  const now = Date.now();
  const progress = Math.max(0, Math.min(1,
    (now - sun_moon.sunrise) / (sun_moon.sunset - sun_moon.sunrise)
  ));

  // Convert progress to arc position on semicircle
  const angle = progress * Math.PI; // 0 to PI
  const cx = 50 + 40 * Math.cos(Math.PI - angle);
  const cy = 60 - 40 * Math.sin(angle);

  return (
    <div className="sun-moon-card">
      <h3>Sun / Moon</h3>

      {/* Sun Arc */}
      <div className="sun-arc-container">
        <svg viewBox="0 0 100 70" className="sun-arc-svg">
          {/* Background arc */}
          <path
            d="M 10 60 A 40 40 0 0 1 90 60"
            fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="2"
          />
          {/* Progress arc */}
          <path
            d="M 10 60 A 40 40 0 0 1 90 60"
            fill="none" stroke="#ffd54f" strokeWidth="2"
            strokeDasharray={`${progress * 125.7} 125.7`}
          />
          {/* Sun position */}
          {progress > 0 && progress < 1 && (
            <circle cx={cx} cy={cy} r="5" fill="#ffd54f" />
          )}
          {/* Horizon */}
          <line x1="5" y1="60" x2="95" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        </svg>
        <div className="arc-labels">
          <div className="arc-label-left">
            <div className="arc-icon">🌅</div>
            <div className="arc-time">{formatTime(sun_moon.sunrise)}</div>
            <div className="arc-sublabel">Sunrise</div>
          </div>
          <div className="arc-center">
            <div className="day-length">{sun_moon.day_length}</div>
            <div className="day-length-label">Daylight</div>
          </div>
          <div className="arc-label-right">
            <div className="arc-icon">🌇</div>
            <div className="arc-time">{formatTime(sun_moon.sunset)}</div>
            <div className="arc-sublabel">Sunset</div>
          </div>
        </div>
      </div>

      {/* Moon section */}
      <div className="moon-section">
        <div className="moon-info">
          <div className="moon-icon">{getMoonIcon(sun_moon.moon_phase)}</div>
          <div>
            <div className="moon-phase">{sun_moon.moon_phase}</div>
            <div className="moon-detail">
              <span>Moonrise {formatTime(sun_moon.moonrise)}</span>
              <span> · </span>
              <span>Moonset {formatTime(sun_moon.moonset)}</span>
            </div>
            <div className="night-length">{sun_moon.night_length} darkness</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SunMoon;
