import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useWeather } from '../context/WeatherContext';
import { FiSearch, FiMapPin } from 'react-icons/fi';

const SearchBar = () => {
  const { fetchByCity, fetchByCoords, toggleUnits, units } = useWeather();
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSugg, setShowSugg] = useState(false);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceRef.current);
    if (val.length < 2) { setSuggestions([]); return; }
    debounceRef.current = setTimeout(async () => {
      try {
        const res = await axios.get(`/api/search?q=${val}`);
        setSuggestions(res.data);
        setShowSugg(true);
      } catch { setSuggestions([]); }
    }, 300);
  };

  const handleSelect = (city) => {
    setQuery(city.display);
    setShowSugg(false);
    fetchByCoords(city.lat, city.lon);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setShowSugg(false);
      fetchByCity(query.trim());
    }
  };

  const handleGeolocate = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchByCoords(pos.coords.latitude, pos.coords.longitude),
        () => alert('Location access denied')
      );
    }
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        setShowSugg(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="search-container" ref={inputRef}>
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-wrap">
          <FiSearch className="search-icon" />
          <input
            type="text"
            value={query}
            onChange={handleChange}
            placeholder="Search city..."
            className="search-input"
            autoComplete="off"
          />
          {showSugg && suggestions.length > 0 && (
            <ul className="suggestions">
              {suggestions.map((city, i) => (
                <li key={i} onClick={() => handleSelect(city)} className="suggestion-item">
                  <FiMapPin className="sugg-icon" />
                  {city.display}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="button" className="geo-btn" onClick={handleGeolocate} title="Use my location">
          <FiMapPin />
        </button>
        <button type="button" className="unit-toggle" onClick={toggleUnits}>
          {units === 'imperial' ? '°F' : '°C'}
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
