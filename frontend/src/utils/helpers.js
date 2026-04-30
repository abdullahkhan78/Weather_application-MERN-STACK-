export const formatTime = (timestamp, timezone = 'local') => {
  return new Date(timestamp).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
};

export const formatDay = (timestamp) => {
  const d = new Date(timestamp);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const getWeatherIcon = (iconCode, size = 48) => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

export const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return directions[Math.round(degrees / 22.5) % 16];
};

export const getAQIColor = (aqi) => {
  const colors = ['#00e400', '#ffff00', '#ff7e00', '#ff0000', '#8f3f97'];
  return colors[aqi - 1] || '#00e400';
};

export const getMoonIcon = (phase) => {
  const icons = {
    'New Moon': '🌑',
    'Waxing Crescent': '🌒',
    'First Quarter': '🌓',
    'Waxing Gibbous': '🌔',
    'Full Moon': '🌕',
    'Waning Gibbous': '🌖',
    'Last Quarter': '🌗',
    'Waning Crescent': '🌘'
  };
  return icons[phase] || '🌕';
};

export const unitSymbol = (units) => units === 'imperial' ? '°F' : '°C';
export const speedUnit = (units) => units === 'imperial' ? 'mph' : 'm/s';
export const visUnit = (units) => units === 'imperial' ? 'mi' : 'km';
