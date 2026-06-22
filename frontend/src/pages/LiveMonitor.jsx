import React from 'react';
import { motion } from 'framer-motion';
import { useCity } from '../context/CityContext';

export default function LiveMonitor() {
  const { activeCity } = useCity();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const baseAqi = activeCity.name === 'Delhi' ? 342 : activeCity.name === 'Mumbai' ? 165 : activeCity.name === 'Bengaluru' ? 82 : 120;

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6 w-full"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-8 md:mt-0">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-error animate-ping"></span>
            <span className="font-label-caps text-label-caps text-error tracking-widest uppercase">Live Telemetry Active</span>
          </div>
          <h2 className="font-display-lg text-[32px] md:text-[48px] font-bold text-on-surface">{activeCity.name} Central</h2>
          <p className="font-data-mono text-data-mono text-on-surface-variant mt-2">Node ID: {activeCity.name.substring(0,3).toUpperCase()}-AQ-8892 • Elev: 215m • Last sync: <span className="text-primary">Just now</span></p>
        </div>
        <div className="glass-card rounded-xl p-4 flex items-center gap-6 bg-surface-container/50">
          <div>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">Temperature</p>
            <p className="font-data-mono text-data-mono text-on-surface text-xl">32°C</p>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">Humidity</p>
            <p className="font-data-mono text-data-mono text-on-surface text-xl">45%</p>
          </div>
          <div className="w-px h-8 bg-white/10"></div>
          <div>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase mb-1">Wind Speed</p>
            <p className="font-data-mono text-data-mono text-on-surface text-xl">12 km/h</p>
          </div>
        </div>
      </motion.div>

      {/* Bento Grid Layout */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-4">
        {/* Hero Gauge Card */}
        <div className="md:col-span-5 glass-card rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_0_15px_rgba(255,180,171,0.2)] border-error/20 border bg-surface-container/40">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 50% 50%, #ffb4ab 0%, transparent 70%)" }}></div>
          <h3 className="font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface absolute top-6 left-6">Overall AQI</h3>
          <div className="relative w-64 h-64 mt-8 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" fill="none" r="45" stroke="rgba(255,255,255,0.05)" strokeDasharray="212 283" strokeDashoffset="0" strokeWidth="4"></circle>
              <circle className="drop-shadow-[0_0_8px_rgba(255,180,171,0.8)]" cx="50" cy="50" fill="none" r="45" stroke="#ffb4ab" strokeDasharray="180 283" strokeDashoffset="0" strokeWidth="4"></circle>
            </svg>
            <div className="text-center z-10 flex flex-col items-center">
              <span className="font-display-lg text-[72px] font-bold text-error leading-none drop-shadow-[0_0_12px_rgba(255,180,171,0.4)]">{baseAqi}</span>
              <span className="font-label-caps text-label-caps text-error bg-error/10 px-3 py-1 rounded-full mt-2 border border-error/20 uppercase tracking-widest">{baseAqi > 200 ? 'Severe' : baseAqi > 100 ? 'Poor' : 'Moderate'}</span>
            </div>
          </div>
          <div className="w-full mt-8 flex justify-between items-center px-4">
            <div className="text-center">
              <p className="font-label-caps text-label-caps text-on-surface-variant">MIN</p>
              <p className="font-data-mono text-data-mono text-on-surface">{Math.max(0, baseAqi - 50)}</p>
            </div>
            <div className="w-px h-6 bg-white/10"></div>
            <div className="text-center">
              <p className="font-label-caps text-label-caps text-on-surface-variant">AVG</p>
              <p className="font-data-mono text-data-mono text-on-surface">{Math.max(0, baseAqi - 20)}</p>
            </div>
            <div className="w-px h-6 bg-white/10"></div>
            <div className="text-center">
              <p className="font-label-caps text-label-caps text-on-surface-variant">MAX</p>
              <p className="font-data-mono text-data-mono text-on-surface">{baseAqi + 15}</p>
            </div>
          </div>
        </div>

        {/* Pollutants Grid */}
        <div className="md:col-span-7 glass-card rounded-2xl p-6 flex flex-col bg-surface-container/40">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface">Sub-Indices</h3>
            <button className="text-primary font-data-mono text-data-mono text-sm hover:underline">View details</button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 flex-grow">
            <div className="bg-surface-container/50 border border-white/5 rounded-xl p-4 flex flex-col relative overflow-hidden group hover:border-error/30 transition-colors">
              <div className="absolute right-0 top-0 w-16 h-16 bg-error/10 blur-[20px] rounded-full group-hover:bg-error/20 transition-all"></div>
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">PM2.5</p>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-data-mono text-2xl font-bold text-error">{Math.floor(baseAqi * 0.6)}</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant/50">µg/m³</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-error w-[85%]"></div>
              </div>
            </div>
            
            <div className="bg-surface-container/50 border border-white/5 rounded-xl p-4 flex flex-col relative overflow-hidden group hover:border-error/30 transition-colors">
              <div className="absolute right-0 top-0 w-16 h-16 bg-error/5 blur-[20px] rounded-full"></div>
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">PM10</p>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-data-mono text-2xl font-bold text-error">{Math.floor(baseAqi * 0.9)}</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant/50">µg/m³</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-error w-[75%] opacity-80"></div>
              </div>
            </div>

            <div className="bg-surface-container/50 border border-white/5 rounded-xl p-4 flex flex-col relative overflow-hidden">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">NO2</p>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-data-mono text-2xl font-bold text-secondary">42</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant/50">µg/m³</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-secondary w-[30%]"></div>
              </div>
            </div>

            <div className="bg-surface-container/50 border border-white/5 rounded-xl p-4 flex flex-col relative overflow-hidden">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">SO2</p>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-data-mono text-2xl font-bold text-primary">15</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant/50">µg/m³</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-primary w-[15%]"></div>
              </div>
            </div>

            <div className="bg-surface-container/50 border border-white/5 rounded-xl p-4 flex flex-col relative overflow-hidden">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">CO</p>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-data-mono text-2xl font-bold text-tertiary">1.2</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant/50">mg/m³</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-tertiary w-[20%]"></div>
              </div>
            </div>

            <div className="bg-surface-container/50 border border-white/5 rounded-xl p-4 flex flex-col relative overflow-hidden">
              <p className="font-label-caps text-label-caps text-on-surface-variant mb-1">O3</p>
              <div className="flex items-baseline gap-1 mt-auto">
                <span className="font-data-mono text-2xl font-bold text-secondary">68</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant/50">µg/m³</span>
              </div>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-secondary w-[45%]"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-2">
        {/* Historical Trend Chart */}
        <div className="md:col-span-8 glass-card rounded-2xl p-6 relative bg-surface-container/40">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface">Telemetry Trend</h3>
              <p className="font-data-mono text-data-mono text-on-surface-variant mt-1">Past 24 Hours • PM2.5 Concentration</p>
            </div>
            <div className="flex bg-surface-container-highest rounded-lg p-1 border border-white/5">
              <button className="px-3 py-1 font-data-mono text-data-mono text-on-surface bg-surface-container rounded shadow-sm">24H</button>
              <button className="px-3 py-1 font-data-mono text-data-mono text-on-surface-variant hover:text-on-surface">7D</button>
              <button className="px-3 py-1 font-data-mono text-data-mono text-on-surface-variant hover:text-on-surface">30D</button>
            </div>
          </div>
          
          <div className="h-[200px] w-full relative mt-4 border-b border-l border-white/10 flex items-end">
            <div className="absolute -left-8 top-0 h-full flex flex-col justify-between text-[10px] font-data-mono text-on-surface-variant/50 py-2">
              <span>400</span><span>200</span><span>0</span>
            </div>
            <div className="absolute inset-0 w-full h-full flex flex-col justify-between z-0">
              <div className="w-full h-px bg-white/5 border-dashed border-t"></div>
              <div className="w-full h-px bg-white/5 border-dashed border-t"></div>
              <div className="w-full h-px bg-white/5 border-dashed border-t"></div>
            </div>
            <svg className="w-full h-full z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="trendGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ffb4ab" stopOpacity="0.3"></stop>
                  <stop offset="100%" stopColor="#ffb4ab" stopOpacity="0"></stop>
                </linearGradient>
              </defs>
              <path d="M0,80 Q10,75 20,60 T40,70 T60,30 T80,20 T100,10 L100,100 L0,100 Z" fill="url(#trendGradient)"></path>
              <path d="M0,80 Q10,75 20,60 T40,70 T60,30 T80,20 T100,10" fill="none" stroke="#ffb4ab" strokeWidth="2" vectorEffect="non-scaling-stroke"></path>
              <circle className="animate-pulse" cx="100" cy="10" fill="#ffb4ab" r="2"></circle>
            </svg>
            <div className="absolute -bottom-6 left-0 w-full flex justify-between text-[10px] font-data-mono text-on-surface-variant/50">
              <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>NOW</span>
            </div>
          </div>
        </div>

        {/* Station Info */}
        <div className="md:col-span-4 glass-card rounded-2xl p-6 flex flex-col bg-surface-container/40">
          <h3 className="font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface mb-6">Station Array</h3>
          <div className="w-full h-32 rounded-xl bg-surface-container-highest border border-white/5 relative overflow-hidden mb-6">
            <div className="absolute inset-0 bg-cover bg-center w-full h-full opacity-60 mix-blend-screen" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAVge9E03t8D7v49Unz08D_H_BmxUC3H8ylZuYc8TRxcInY6uDZ_r_vqhGThJxPKDNp0BGECdnpa-XtflFuR2WEAjSArYE8uyIxGeySU_G6dFsI79qjGsfrV1VCSPaW6JbnsPs5W7TYxSo9bZSi023NyJmkRU8yHmL8DtmDuNlw656YWqGmyZsVsVBbRbTpFFgQWJPPGSthqm_borMmBL6dXugBUb2kzGLK4ZLKe9kNhjioUzJAZkGc9nSNCEvKZ11ec3Vrbq6OYLA')" }}></div>
            <div className="absolute inset-0 border-[2px] border-primary/20 rounded-xl pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <div className="w-4 h-4 bg-error rounded-full shadow-[0_0_15px_rgba(255,180,171,1)] animate-ping absolute"></div>
              <div className="w-4 h-4 bg-error rounded-full relative z-10 border-2 border-white"></div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant">SENSOR HUB</span>
              <span className="font-data-mono text-data-mono text-on-surface">{activeCity.name.substring(0,3).toUpperCase()}-Alpha-01</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant">COORDINATES</span>
              <span className="font-data-mono text-data-mono text-on-surface">{activeCity.lat.toFixed(4)}° N, {activeCity.lng.toFixed(4)}° E</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/5 pb-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant">NETWORK STATUS</span>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-data-mono text-data-mono text-secondary">Secure link</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-label-caps text-label-caps text-on-surface-variant">UPTIME</span>
              <span className="font-data-mono text-data-mono text-on-surface">99.98%</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
