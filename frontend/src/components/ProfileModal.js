import React, { useState } from 'react';
import { useWeather } from '../context/WeatherContext';

const ProfileModal = ({ onClose, weatherData }) => {
  const { units, toggleUnits } = useWeather();
  const [name, setName] = useState(localStorage.getItem('userName') || 'Weather User');
  const [editing, setEditing] = useState(false);

  const saveName = () => {
    localStorage.setItem('userName', name);
    setEditing(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>👤 Profile</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {/* Avatar */}
          <div className="profile-avatar">
            <div className="avatar-circle">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="profile-name-block">
              {editing ? (
                <div className="edit-name-row">
                  <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="name-input"
                    autoFocus
                  />
                  <button className="save-btn" onClick={saveName}>Save</button>
                </div>
              ) : (
                <div className="edit-name-row">
                  <span className="profile-display-name">{name}</span>
                  <button className="edit-btn" onClick={() => setEditing(true)}>✏️ Edit</button>
                </div>
              )}
              <span className="profile-subtitle">Weather App User</span>
            </div>
          </div>

          <div className="profile-divider" />

          {/* Settings */}
          <div className="profile-section">
            <div className="profile-section-title">Settings</div>
            <div className="setting-row">
              <span className="setting-label">🌡️ Temperature Unit</span>
              <div className="unit-toggle-row">
                <button
                  className={`unit-opt ${units === 'imperial' ? 'active' : ''}`}
                  onClick={() => units !== 'imperial' && toggleUnits()}
                >°F</button>
                <button
                  className={`unit-opt ${units === 'metric' ? 'active' : ''}`}
                  onClick={() => units !== 'metric' && toggleUnits()}
                >°C</button>
              </div>
            </div>
          </div>

          <div className="profile-divider" />

          {/* Current weather summary */}
          {weatherData && (
            <div className="profile-section">
              <div className="profile-section-title">Current Location</div>
              <div className="profile-weather-row">
                <span>📍 {weatherData.location.name}</span>
                <span>🌡️ {weatherData.current.temp}°{units === 'imperial' ? 'F' : 'C'}</span>
                <span style={{textTransform:'capitalize'}}>{weatherData.current.description}</span>
              </div>
            </div>
          )}

          <div className="profile-divider" />

          <div className="profile-section">
            <div className="profile-section-title">About</div>
            <div className="about-text">
              <p>⛅ Forecast Weather App</p>
              <p>Built with MERN Stack</p>
              <p>Data by OpenWeatherMap</p>
              <p style={{marginTop:'8px', color:'rgba(232,244,248,0.4)', fontSize:'11px'}}>Semester Project — 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
