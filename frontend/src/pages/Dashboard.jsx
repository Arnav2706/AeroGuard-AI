import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { time: '00:00', aqi: 150, pm25: 80 },
  { time: '04:00', aqi: 180, pm25: 90 },
  { time: '08:00', aqi: 280, pm25: 140 },
  { time: '12:00', aqi: 342, pm25: 184 },
  { time: '16:00', aqi: 290, pm25: 160 },
  { time: '20:00', aqi: 210, pm25: 110 },
  { time: '24:00', aqi: 170, pm25: 85 },
];

export default function Dashboard() {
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

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      {/* KPI Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-gutter w-full mt-4">
        {/* KPI Card 1: AQI */}
        <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass-card rounded-xl p-4 flex flex-col gap-2 relative overflow-hidden group">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Overall AQI</span>
            <span className="material-symbols-outlined text-error opacity-70">air</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-data-mono text-data-mono text-[32px] leading-none font-bold text-error">342</span>
            <span className="text-error font-data-mono text-[12px] pb-1 flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_upward</span>12%</span>
          </div>
          <div className="mt-auto h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-error w-[85%] glow-alert"></div>
          </div>
          <div className="absolute -bottom-4 -right-4 opacity-5 pointer-events-none">
            <span className="material-symbols-outlined text-[80px]">warning</span>
          </div>
        </motion.div>

        {/* KPI Card 2: PM2.5 */}
        <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass-card rounded-xl p-4 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">PM 2.5</span>
            <span className="material-symbols-outlined text-secondary opacity-70">grain</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-data-mono text-data-mono text-[24px] leading-none text-on-surface">184<span className="text-[12px] text-on-surface-variant ml-1">µg/m³</span></span>
            <span className="text-secondary font-data-mono text-[12px] pb-1 flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_downward</span>4%</span>
          </div>
          <div className="mt-auto h-8 w-full flex items-end">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 20">
              <path d="M0,15 Q10,5 20,10 T40,12 T60,5 T80,15 T100,2" fill="none" stroke="#5de6ff" strokeWidth="1.5"></path>
            </svg>
          </div>
        </motion.div>

        {/* KPI Card 3: NO2 */}
        <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass-card rounded-xl p-4 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">NO2 Levels</span>
            <span className="material-symbols-outlined text-tertiary opacity-70">factory</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-data-mono text-data-mono text-[24px] leading-none text-on-surface">45<span className="text-[12px] text-on-surface-variant ml-1">ppb</span></span>
            <span className="text-tertiary font-data-mono text-[12px] pb-1 flex items-center"><span className="material-symbols-outlined text-[14px]">arrow_upward</span>2%</span>
          </div>
          <div className="mt-auto h-8 w-full flex items-end">
            <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 20">
              <path d="M0,10 Q20,15 40,8 T70,12 T100,5" fill="none" stroke="#c0c1ff" strokeWidth="1.5"></path>
            </svg>
          </div>
        </motion.div>

        {/* KPI Card 4: Temp */}
        <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass-card rounded-xl p-4 flex flex-col gap-2">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Temperature</span>
            <span className="material-symbols-outlined text-primary opacity-70">thermostat</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-data-mono text-data-mono text-[24px] leading-none text-on-surface">32<span className="text-[12px] text-on-surface-variant ml-1">°C</span></span>
          </div>
          <div className="mt-auto h-1 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[60%]"></div>
          </div>
        </motion.div>

        {/* KPI Card 5: Wind */}
        <motion.div variants={itemVariants} whileHover={{ y: -5 }} className="glass-card rounded-xl p-4 flex flex-col gap-2 hidden xl:flex">
          <div className="flex justify-between items-start">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Wind Speed</span>
            <span className="material-symbols-outlined text-outline opacity-70">air</span>
          </div>
          <div className="flex items-end gap-2">
            <span className="font-data-mono text-data-mono text-[24px] leading-none text-on-surface">12<span className="text-[12px] text-on-surface-variant ml-1">km/h</span></span>
            <span className="text-outline font-data-mono text-[12px] pb-1 flex items-center">NW</span>
          </div>
          <div className="mt-auto flex gap-1 h-4 items-end">
            <div className="w-2 h-1 bg-outline rounded-t-sm"></div>
            <div className="w-2 h-2 bg-outline rounded-t-sm"></div>
            <div className="w-2 h-3 bg-outline rounded-t-sm"></div>
            <div className="w-2 h-2 bg-outline rounded-t-sm"></div>
            <div className="w-2 h-4 bg-outline rounded-t-sm"></div>
          </div>
        </motion.div>
      </section>

      {/* Main Content Area: Charts & Sidebars */}
      <div className="flex flex-col lg:flex-row gap-gutter w-full h-full pb-8">
        {/* Large Interactive Chart */}
        <motion.div variants={itemVariants} className="glass-card rounded-xl p-6 flex-grow flex flex-col lg:w-2/3 min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="font-headline-lg-mobile text-[24px] md:font-headline-lg md:text-[32px] text-on-surface font-bold">24-Hour Trend Analysis</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mt-1">Multi-pollutant concentration mapping</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1 rounded border border-white/10 bg-surface-container-highest text-data-mono font-data-mono text-xs hover:bg-white/10">1D</button>
              <button className="px-3 py-1 rounded border border-white/10 bg-transparent text-data-mono font-data-mono text-xs hover:bg-white/5">7D</button>
              <button className="px-3 py-1 rounded border border-white/10 bg-transparent text-data-mono font-data-mono text-xs hover:bg-white/5">30D</button>
            </div>
          </div>
          
          <div className="flex-grow w-full h-full min-h-[300px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffb4ab" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ffb4ab" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5de6ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#5de6ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#333539" vertical={false} />
                <XAxis dataKey="time" stroke="#bec8d2" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#bec8d2" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e2024', borderColor: '#333539', borderRadius: '8px' }}
                  itemStyle={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
                  labelStyle={{ color: '#bec8d2', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="aqi" stroke="#ffb4ab" strokeWidth={2} fillOpacity={1} fill="url(#colorAqi)" />
                <Area type="monotone" dataKey="pm25" stroke="#5de6ff" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#colorPm)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Right Sidebar Columns */}
        <div className="flex flex-col gap-gutter lg:w-1/3">
          <motion.div variants={itemVariants} className="glass-card rounded-xl p-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3">
              <span className="material-symbols-outlined text-secondary">location_city</span>
              <h3 className="font-body-md text-body-md font-bold text-on-surface uppercase tracking-wider text-sm">Zone Performance</h3>
            </div>
            <ul className="flex flex-col gap-3">
              <li className="flex justify-between items-center group cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-error"></span>
                  <span className="font-data-mono text-data-mono text-on-surface group-hover:text-primary transition-colors">Industrial Sector 4</span>
                </div>
                <span className="font-data-mono text-data-mono text-error font-bold">412 AQI</span>
              </li>
              <li className="flex justify-between items-center group cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-error"></span>
                  <span className="font-data-mono text-data-mono text-on-surface group-hover:text-primary transition-colors">Port Hub Alpha</span>
                </div>
                <span className="font-data-mono text-data-mono text-error font-bold">385 AQI</span>
              </li>
              <li className="flex justify-between items-center group cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-outline"></span>
                  <span className="font-data-mono text-data-mono text-on-surface group-hover:text-primary transition-colors">Residential East</span>
                </div>
                <span className="font-data-mono text-data-mono text-outline font-bold">142 AQI</span>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={itemVariants} className="glass-card rounded-xl p-5 flex flex-col gap-4 flex-grow">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-error">warning</span>
                <h3 className="font-body-md text-body-md font-bold text-on-surface uppercase tracking-wider text-sm">Recent Alerts</h3>
              </div>
              <span className="bg-error/20 text-error text-[10px] px-2 py-0.5 rounded-full font-data-mono">2 NEW</span>
            </div>
            <div className="flex flex-col gap-3 overflow-y-auto max-h-[300px] pr-2 custom-scrollbar">
              <div className="p-3 rounded bg-surface-container/50 border-l-2 border-error hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-data-mono text-[11px] text-error font-bold">CRITICAL HAZARD</span>
                  <span className="font-data-mono text-[10px] text-on-surface-variant">2m ago</span>
                </div>
                <p className="font-body-md text-sm text-on-surface leading-tight">Sudden spike in SO2 emissions detected near Refinery Plant B.</p>
              </div>
              <div className="p-3 rounded bg-surface-container/50 border-l-2 border-secondary hover:bg-surface-container-high transition-colors cursor-pointer">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-data-mono text-[11px] text-secondary font-bold">ANOMALY DETECTED</span>
                  <span className="font-data-mono text-[10px] text-on-surface-variant">15m ago</span>
                </div>
                <p className="font-body-md text-sm text-on-surface leading-tight">Unusual particulate matter pattern approaching city limits.</p>
              </div>
              <div className="p-3 rounded bg-surface-container/50 border-l-2 border-outline hover:bg-surface-container-high transition-colors cursor-pointer opacity-70">
                <div className="flex justify-between items-start mb-1">
                  <span className="font-data-mono text-[11px] text-outline font-bold">SYSTEM LOG</span>
                  <span className="font-data-mono text-[10px] text-on-surface-variant">1h ago</span>
                </div>
                <p className="font-body-md text-sm text-on-surface leading-tight">Sensor calibration completed for Node Alpha-7.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
