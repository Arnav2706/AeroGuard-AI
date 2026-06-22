import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart2, MapPin, Activity } from 'lucide-react';

const API_URL = 'http://localhost:8000';
const CITIES = ['Delhi', 'Mumbai', 'Bengaluru', 'Chennai', 'Kolkata', 'Hyderabad'];

export default function CityCompare() {
  const [city1, setCity1] = useState('Delhi');
  const [city2, setCity2] = useState('Mumbai');
  const [data1, setData1] = useState(null);
  const [data2, setData2] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [res1, res2] = await Promise.all([
          axios.get(`${API_URL}/api/analyze/${city1}`),
          axios.get(`${API_URL}/api/analyze/${city2}`)
        ]);
        if (res1.data.status === 'success') setData1(res1.data.data);
        if (res2.data.status === 'success') setData2(res2.data.data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchData();
  }, [city1, city2]);

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return 'text-success';
    if (aqi <= 100) return 'text-warning';
    if (aqi <= 150) return 'text-[#F97316]';
    if (aqi <= 200) return 'text-danger';
    if (aqi <= 300) return 'text-[#A855F7]';
    return 'text-[#881337]';
  };

  const renderCityCard = (city, data, setCity) => (
    <div className="flex-1 space-y-6">
      <div className="glass-panel p-6">
        <label className="text-xs text-slate-400 uppercase tracking-wider mb-2 block">Select City</label>
        <select 
          value={city} 
          onChange={e => setCity(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-primary text-lg font-semibold"
        >
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="glass-panel p-6 border-t-4 border-slate-700">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-1">Current AQI</p>
            <h2 className={`text-6xl font-bold font-mono ${data ? getAQIColor(data.current_aqi) : 'text-slate-500'}`}>
              {loading ? '...' : data?.current_aqi || '--'}
            </h2>
          </div>
          <Activity className="w-8 h-8 text-slate-500 opacity-50" />
        </div>

        <div className="space-y-4 border-t border-slate-700/50 pt-6">
           <div className="flex justify-between items-center">
             <span className="text-slate-400">Primary Source:</span>
             <span className="text-white font-medium">
               {data ? Object.keys(data.pollution_sources).reduce((a, b) => data.pollution_sources[a] > data.pollution_sources[b] ? a : b) : '--'}
             </span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-slate-400">Wind Speed:</span>
             <span className="text-white font-medium">{data ? `${data.weather.wind_speed.toFixed(1)} km/h` : '--'}</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-slate-400">Congestion Index:</span>
             <span className="text-white font-medium">{data ? data.satellite_data.traffic_congestion_index.toFixed(2) : '--'}</span>
           </div>
           <div className="flex justify-between items-center">
             <span className="text-slate-400">Fire Hotspots:</span>
             <span className="text-danger font-bold">{data ? data.satellite_data.fire_hotspots : '--'}</span>
           </div>
        </div>
      </div>

      <div className="glass-panel p-6 bg-gradient-to-br from-surface to-slate-800">
         <h3 className="text-sm font-semibold text-white mb-4">Event Risk</h3>
         <div className="space-y-2">
            {loading ? (
              <p className="text-sm text-slate-400">Analyzing...</p>
            ) : (data?.events && data.events.length > 0) ? (
              data.events.map((evt, i) => (
                 <p key={i} className="text-sm text-warning font-medium leading-tight">{evt}</p>
              ))
            ) : (
              <p className="text-sm text-success">Low risk of severe events.</p>
            )}
         </div>
      </div>
    </div>
  );

  return (
    <div className="animate-in fade-in duration-500 space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <BarChart2 className="w-8 h-8 text-primary" /> City Comparison Analytics
        </h2>
        <p className="text-slate-400 mt-2">Compare real-time intelligence and AI forecasts across major hubs.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-6">
        {renderCityCard(city1, data1, setCity1)}
        
        <div className="flex items-center justify-center lg:px-4 py-4 lg:py-0">
          <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shadow-lg">
             <span className="text-slate-400 font-bold text-sm">VS</span>
          </div>
        </div>

        {renderCityCard(city2, data2, setCity2)}
      </div>
    </div>
  );
}
