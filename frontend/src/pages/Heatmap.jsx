import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, CircleMarker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useCity } from '../context/CityContext';

function MapUpdater({ center }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, 12, { duration: 1.5 });
  }, [center, map]);
  return null;
}

export default function Heatmap() {
  const { activeCity } = useCity();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  const center = [activeCity.lat, activeCity.lng];

  const cityHotspots = {
    'delhi': [
      { name: 'Okhla Industrial Area', aqi: 412, trend: 'trending_up', status: 'HAZARDOUS', color: 'error', stroke: '#ffb4ab' },
      { name: 'Anand Vihar', aqi: 385, trend: 'trending_flat', status: 'VERY POOR', color: 'error-container', stroke: '#ffdad6' },
      { name: 'Punjabi Bagh', aqi: 294, trend: 'trending_down', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' }
    ],
    'mumbai': [
      { name: 'Bandra Kurla Complex', aqi: 320, trend: 'trending_up', status: 'VERY POOR', color: 'error-container', stroke: '#ffdad6' },
      { name: 'Andheri East', aqi: 280, trend: 'trending_flat', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Navi Mumbai', aqi: 210, trend: 'trending_down', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' }
    ],
    'bangalore': [
      { name: 'Whitefield', aqi: 240, trend: 'trending_up', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Electronic City', aqi: 195, trend: 'trending_flat', status: 'MODERATE', color: 'primary', stroke: '#89ceff' },
      { name: 'Silk Board', aqi: 180, trend: 'trending_down', status: 'MODERATE', color: 'primary', stroke: '#89ceff' }
    ],
    'chennai': [
      { name: 'Manali', aqi: 310, trend: 'trending_up', status: 'VERY POOR', color: 'error-container', stroke: '#ffdad6' },
      { name: 'Guindy', aqi: 240, trend: 'trending_flat', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Velachery', aqi: 190, trend: 'trending_down', status: 'MODERATE', color: 'primary', stroke: '#89ceff' }
    ],
    'kolkata': [
      { name: 'Howrah', aqi: 350, trend: 'trending_up', status: 'VERY POOR', color: 'error-container', stroke: '#ffdad6' },
      { name: 'Salt Lake', aqi: 260, trend: 'trending_flat', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Park Street', aqi: 220, trend: 'trending_down', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' }
    ],
    'hyderabad': [
      { name: 'Sanathnagar', aqi: 270, trend: 'trending_up', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'HITEC City', aqi: 210, trend: 'trending_flat', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Secunderabad', aqi: 180, trend: 'trending_down', status: 'MODERATE', color: 'primary', stroke: '#89ceff' }
    ],
    'pune': [
      { name: 'Hinjewadi', aqi: 280, trend: 'trending_up', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Pimpri Chinchwad', aqi: 250, trend: 'trending_flat', status: 'POOR', color: 'secondary-container', stroke: '#00cbe6' },
      { name: 'Hadapsar', aqi: 200, trend: 'trending_down', status: 'MODERATE', color: 'primary', stroke: '#89ceff' }
    ]
  };

  const currentHotspots = cityHotspots[activeCity.id] || cityHotspots['delhi'];

  return (
    <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden rounded-xl border border-white/10 mt-4">
      
      {/* Interactive Leaflet Map Layer */}
      <div className="absolute inset-0 z-0">
        <MapContainer center={center} zoom={12} zoomControl={false} style={{ height: '100%', width: '100%', background: '#0c0e12' }}>
          <MapUpdater center={center} />
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {/* Mock Hotspots around the active city */}
          <CircleMarker center={[activeCity.lat + 0.02, activeCity.lng + 0.02]} radius={40} pathOptions={{ color: '#ffb4ab', fillColor: '#ffb4ab', fillOpacity: 0.4, weight: 0 }} />
          <CircleMarker center={[activeCity.lat - 0.03, activeCity.lng + 0.01]} radius={60} pathOptions={{ color: '#ffdad6', fillColor: '#ffdad6', fillOpacity: 0.3, weight: 0 }} />
          <CircleMarker center={[activeCity.lat + 0.01, activeCity.lng - 0.04]} radius={30} pathOptions={{ color: '#00cbe6', fillColor: '#00cbe6', fillOpacity: 0.3, weight: 0 }} />
        </MapContainer>
        {/* Subtle grid overlay to keep the tech aesthetic */}
        <div className="absolute inset-0 pointer-events-none z-[400] mix-blend-overlay opacity-20" style={{ backgroundImage: "url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSIjZmZmZmZmMDUiIGZpbGw9Im5vbmUiIGZpbGwtcnVsZT0iZXZlbm9kZCI+PHBhdGggZD0iTTAgNDBoNDBNNDAgMEwwIDQwIi8+PC9nPjwvc3ZnPg==')" }}></div>
      </div>

      {/* Hotspot Details Side Panel */}
      <motion.aside variants={containerVariants} initial="hidden" animate="visible" className="absolute top-6 right-6 w-[340px] bg-surface-container/70 backdrop-blur-[24px] border border-white/10 rounded-xl p-6 shadow-2xl z-30 flex-col gap-6 hidden md:flex">
        <div className="flex justify-between items-center pb-4 border-b border-white/5">
          <div>
            <h2 className="font-headline-lg-mobile text-[24px] font-bold text-on-surface tracking-tight">Hotspot Details</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-1 text-sm">Top 3 Polluted Zones</p>
          </div>
          <button className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined">more_horiz</span></button>
        </div>

        <div className="flex flex-col gap-4">
          {currentHotspots.map((hotspot, idx) => (
            <motion.div key={idx} variants={itemVariants} className={`p-4 rounded-lg bg-surface-variant/30 border border-${hotspot.color}/20 relative overflow-hidden group`}>
              <div className={`absolute left-0 top-0 bottom-0 w-1 bg-${hotspot.color} shadow-[0_0_10px_theme(colors.${hotspot.color})]`}></div>
              <div className="flex justify-between items-start mb-2">
                <span className="font-body-md text-body-md font-medium text-on-surface pl-2">{hotspot.name}</span>
                <span className={`font-data-mono text-data-mono text-${hotspot.color} font-bold flex items-center gap-1`}>
                  {hotspot.aqi} <span className="material-symbols-outlined text-sm">{hotspot.trend}</span>
                </span>
              </div>
              <div className="pl-2 flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface-variant">AQI · {hotspot.status}</span>
                <div className="w-16 h-4 opacity-70">
                  <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 20">
                    {idx === 0 && <path d="M0,15 L20,12 L40,18 L60,8 L80,10 L100,2" fill="none" stroke={hotspot.stroke} strokeWidth="2"></path>}
                    {idx === 1 && <path d="M0,10 L20,12 L40,8 L60,10 L80,6 L100,8" fill="none" stroke={hotspot.stroke} strokeWidth="2"></path>}
                    {idx === 2 && <path d="M0,5 L20,15 L40,12 L60,18 L80,15 L100,20" fill="none" stroke={hotspot.stroke} strokeWidth="2"></path>}
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <button className="mt-2 text-primary hover:text-primary-fixed transition-colors font-label-caps text-label-caps uppercase tracking-widest text-center w-full">
          View All Hotspots
        </button>
      </motion.aside>

      {/* Map Overlay Controls (Bottom Right) */}
      <div className="absolute bottom-8 right-6 z-30 flex flex-col gap-3">
        <button className="w-12 h-12 rounded-full bg-surface-container/80 backdrop-blur-md border border-white/10 shadow-lg text-on-surface hover:bg-surface-container-highest transition-all flex items-center justify-center group" title="Traffic Layer">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">directions_car</span>
        </button>
        <button className="w-12 h-12 rounded-full bg-primary-container/80 backdrop-blur-md border border-primary/30 shadow-[0_0_15px_rgba(14,165,233,0.2)] text-on-primary-container transition-all flex items-center justify-center" title="Fire Hotspots Layer">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
        </button>
        <button className="w-12 h-12 rounded-full bg-surface-container/80 backdrop-blur-md border border-white/10 shadow-lg text-on-surface hover:bg-surface-container-highest transition-all flex items-center justify-center group" title="Wind Direction">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">air</span>
        </button>
        <div className="w-12 h-px bg-white/10 my-1"></div>
        <button className="w-12 h-12 rounded-full bg-surface-container/80 backdrop-blur-md border border-white/10 shadow-lg text-on-surface hover:bg-surface-container-highest transition-all flex items-center justify-center group">
          <span className="material-symbols-outlined group-hover:text-primary transition-colors">my_location</span>
        </button>
      </div>

      {/* Legend (Bottom Left) */}
      <div className="absolute bottom-8 left-6 bg-surface-container-low/80 backdrop-blur-[20px] border border-white/10 rounded-xl p-4 shadow-xl z-30 w-max">
        <h3 className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest mb-3">AQI Index</h3>
        <div className="flex items-center gap-1 w-64 h-2 rounded-full overflow-hidden mb-2">
          <div className="h-full flex-1 bg-green-500/80"></div>
          <div className="h-full flex-1 bg-yellow-500/80"></div>
          <div className="h-full flex-1 bg-secondary-container"></div>
          <div className="h-full flex-1 bg-error-container"></div>
          <div className="h-full flex-1 bg-error"></div>
          <div className="h-full flex-1 bg-red-900/80"></div>
        </div>
        <div className="flex justify-between items-center font-data-mono text-[10px] text-on-surface-variant/80">
          <span>0</span><span>50</span><span>100</span><span>200</span><span>300</span><span>500+</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 font-label-caps text-[9px] text-on-surface-variant">
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500"></span> Good</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Moderate</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-secondary-container shadow-[0_0_5px_theme(colors.secondary-container)]"></span> Poor</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-error-container shadow-[0_0_5px_theme(colors.error-container)]"></span> Very Poor</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-error shadow-[0_0_5px_theme(colors.error)]"></span> Severe</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-red-900"></span> Hazardous</div>
        </div>
      </div>
    </div>
  );
}
