import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import axios from 'axios';

const WeatherContext = createContext();

export const useWeather = () => {
  const context = useContext(WeatherContext);
  if (!context) throw new Error('useWeather must be used within WeatherProvider');
  return context;
};

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [units, setUnitsState] = useState(
    localStorage.getItem('weatherUnits') || 'imperial'
  );
  const [activeTab, setActiveTab] = useState('summary');

  // Use ref so toggleUnits always has latest units value
  const unitsRef = useRef(units);
  unitsRef.current = units;

  const fetchWeather = useCallback(async (params, overrideUnits) => {
    setLoading(true);
    setError(null);
    try {
      const currentUnits = overrideUnits || unitsRef.current;
      const queryParams = new URLSearchParams({ ...params, units: currentUnits });
      const res = await axios.get(`/api/weather?${queryParams}`);
      setWeatherData(res.data);
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to fetch weather data';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByCity = useCallback((city) => {
    return fetchWeather({ city });
  }, [fetchWeather]);

  const fetchByCoords = useCallback((lat, lon) => {
    return fetchWeather({ lat, lon });
  }, [fetchWeather]);

  const toggleUnits = useCallback(() => {
    const newUnits = unitsRef.current === 'imperial' ? 'metric' : 'imperial';
    setUnitsState(newUnits);
    unitsRef.current = newUnits;
    localStorage.setItem('weatherUnits', newUnits);
    // Re-fetch with NEW units immediately
    if (weatherData?.location) {
      const { lat, lon } = weatherData.location;
      fetchWeather({ lat, lon }, newUnits);
    }
  }, [weatherData, fetchWeather]);

  return (
    <WeatherContext.Provider value={{
      weatherData,
      loading,
      error,
      units,
      activeTab,
      setActiveTab,
      fetchByCity,
      fetchByCoords,
      toggleUnits
    }}>
      {children}
    </WeatherContext.Provider>
  );
};