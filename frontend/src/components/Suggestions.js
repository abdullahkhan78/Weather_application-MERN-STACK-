import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';

const Suggestions = () => {
  const { weatherData } = useWeather();
  const [showAll, setShowAll] = useState(false);
  if (!weatherData) return null;

  const { suggestions, current } = weatherData;

  const extraSuggestions = [
    { icon: '🕶️', title: 'UV Index', value: current.uv_index > 6 ? 'High — wear sunscreen' : current.uv_index > 3 ? 'Moderate' : 'Low' },
    { icon: '🏃', title: 'Exercise', value: current.temp < 95 && current.air_quality <= 2 ? 'Good for outdoor' : 'Stay indoors' },
    { icon: '🌬️', title: 'Air Quality', value: current.aqi_label },
    { icon: '💦', title: 'Hydration', value: current.temp > 85 ? 'Drink extra water' : 'Normal intake ok' },
  ];

  const displayed = showAll ? [...suggestions, ...extraSuggestions] : suggestions;

  return (
    <div className="suggestions-card">
      <h3>Suggestions for your day</h3>
      <div className="suggestions-grid">
        {displayed.map((s, i) => (
          <div key={i} className="suggestion-tile">
            <div className="suggestion-icon">{s.icon}</div>
            <div className="suggestion-info">
              <div className="suggestion-title">{s.title}</div>
              <div className="suggestion-value">{s.value}</div>
            </div>
          </div>
        ))}
      </div>
      <button className="see-more-btn" onClick={() => setShowAll(!showAll)}>
        {showAll ? 'See less ↑' : 'See more →'}
      </button>
    </div>
  );
};

export default Suggestions;
