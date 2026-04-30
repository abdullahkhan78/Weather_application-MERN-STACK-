import React from 'react';
import { useWeather } from '../context/WeatherContext';

const MapView = ({ compact, full }) => {
  const { weatherData } = useWeather();

  const lat = weatherData?.location?.lat || 33.6844;
  const lon = weatherData?.location?.lon || 73.0479;
  const city = weatherData?.location?.name || 'Islamabad';

  const mapUrl = `https://maps.google.com/maps?q=${lat},${lon}&z=${compact ? 10 : 12}&output=embed&hl=en`;

  if (compact) {
    return (
      <div className="map-card">
        <div className="card-header-row">
          <h3 className="card-section-title">📍 Location Map</h3>
          <span className="map-city">{city}</span>
        </div>
        <div className="map-container compact">
          <iframe
            title="weather-map-compact"
            src={mapUrl}
            width="100%"
            height="200"
            style={{ border: 'none', borderRadius: '10px' }}
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="map-full-card">
      <div className="map-info-bar">
        <div className="map-info-item">
          <span className="map-info-label">Location</span>
          <span className="map-info-value">📍 {city}</span>
        </div>
        <div className="map-info-item">
          <span className="map-info-label">Latitude</span>
          <span className="map-info-value">{Number(lat).toFixed(4)}°</span>
        </div>
        <div className="map-info-item">
          <span className="map-info-label">Longitude</span>
          <span className="map-info-value">{Number(lon).toFixed(4)}°</span>
        </div>
        {weatherData && (
          <div className="map-info-item">
            <span className="map-info-label">Temperature</span>
            <span className="map-info-value">{weatherData.current.temp}°F</span>
          </div>
        )}
      </div>
      <div className="map-container full">
        <iframe
          title="weather-map-full"
          src={mapUrl}
          width="100%"
          height="500"
          style={{ border: 'none', borderRadius: '12px' }}
          allowFullScreen=""
          loading="lazy"
        />
      </div>
      <div className="map-layers">
        <span className="map-layer-label">Map Layers:</span>
        <button className="map-layer-btn active">🗺️ Standard</button>
        <button className="map-layer-btn" onClick={() => window.open(`https://www.windy.com/?${lat},${lon},10`, '_blank')}>💨 Wind</button>
        <button className="map-layer-btn" onClick={() => window.open(`https://www.rainviewer.com/map.html?loc=${lat},${lon},10`, '_blank')}>🌧️ Radar</button>
        <button className="map-layer-btn" onClick={() => window.open(`https://www.ventusky.com/?p=${lat};${lon};10&l=temperature-2m`, '_blank')}>🌡️ Temp</button>
      </div>
    </div>
  );
};

export default MapView;
