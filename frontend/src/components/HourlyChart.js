import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, PointElement, LineElement,
  Filler, Tooltip, Legend
} from 'chart.js';
import { useWeather } from '../context/WeatherContext';
import { formatTime, getWeatherIcon, unitSymbol } from '../utils/helpers';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const HourlyChart = ({ forceTab }) => {
  const { weatherData, units, activeTab, setActiveTab } = useWeather();
  if (!weatherData) return null;

  const currentTab = forceTab || activeTab;
  const { hourly, sun_moon } = weatherData;
  const sym = unitSymbol(units);

  const labels = hourly.map((h, i) => {
    if (i === 0) return 'Now';
    const t = new Date(h.time);
    const hr = t.getHours();
    if (hr === 0) return '12 AM';
    if (hr === 12) return '12 PM';
    return hr > 12 ? `${hr - 12} PM` : `${hr} AM`;
  });

  const chartData = {
    labels,
    datasets: [{
      label: `Temperature (${sym})`,
      data: hourly.map(h => h.temp),
      borderColor: '#ffd54f',
      backgroundColor: (context) => {
        const chart = context.chart;
        const { ctx, chartArea } = chart;
        if (!chartArea) return 'transparent';
        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
        gradient.addColorStop(0, 'rgba(255, 213, 79, 0.5)');
        gradient.addColorStop(1, 'rgba(255, 112, 67, 0.0)');
        return gradient;
      },
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#ffd54f',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      borderWidth: 2,
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(10,20,40,0.9)',
        titleColor: '#ffd54f',
        bodyColor: '#fff',
        padding: 10,
        callbacks: {
          label: (ctx) => `${ctx.raw}${sym}`,
          afterLabel: (ctx) => `💧 ${hourly[ctx.dataIndex].pop}% rain`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.07)' },
        ticks: { color: 'rgba(255,255,255,0.7)', font: { size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.07)' },
        ticks: { color: 'rgba(255,255,255,0.7)', font: { size: 11 }, callback: (v) => `${v}${sym}` }
      }
    }
  };

  return (
    <div className="hourly-card">
      {!forceTab && (
        <div className="hourly-tabs">
          {['summary', 'hourly', 'details'].map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      )}

      {/* Sun markers */}
      <div className="sun-markers">
        <div className="sun-marker">
          <span>🌅</span>
          <span>{formatTime(sun_moon.sunrise)}</span>
        </div>
        <div className="sun-marker">
          <span>🌇</span>
          <span>{formatTime(sun_moon.sunset)}</span>
        </div>
      </div>

      {/* Summary Tab */}
      {currentTab === 'summary' && (
        <>
          <div className="chart-wrap">
            <Line data={chartData} options={options} />
          </div>
          <div className="hourly-icons-row">
            {hourly.map((h, i) => (
              <div key={i} className="hourly-icon-item">
                <img src={getWeatherIcon(h.icon)} alt="" className="hourly-icon-img" />
                <div className="hourly-pop">{h.pop > 0 ? `${h.pop}%` : ''}</div>
                <div className="hourly-time">{labels[i]}</div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Hourly Tab */}
      {currentTab === 'hourly' && (
        <div className="hourly-detail-list">
          {hourly.map((h, i) => (
            <div key={i} className="hourly-detail-row">
              <span className="hd-time">{labels[i]}</span>
              <img src={getWeatherIcon(h.icon)} alt="" className="hd-icon" />
              <span className="hd-temp">{h.temp}{sym}</span>
              <span className="hd-feels">Feels {h.feels_like}{sym}</span>
              <span className="hd-pop">💧 {h.pop}%</span>
              <span className="hd-wind">💨 {h.wind_speed} mph</span>
            </div>
          ))}
        </div>
      )}

      {/* Details Tab */}
      {currentTab === 'details' && (
        <div className="details-grid">
          {hourly.slice(0, 4).map((h, i) => (
            <div key={i} className="detail-card">
              <div className="dc-time">{labels[i]}</div>
              <img src={getWeatherIcon(h.icon)} alt="" className="dc-icon" />
              <div className="dc-temp">{h.temp}{sym}</div>
              <div className="dc-row"><span>Feels like</span><span>{h.feels_like}{sym}</span></div>
              <div className="dc-row"><span>Rain chance</span><span>{h.pop}%</span></div>
              <div className="dc-row"><span>Wind</span><span>{h.wind_speed} mph</span></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HourlyChart;
