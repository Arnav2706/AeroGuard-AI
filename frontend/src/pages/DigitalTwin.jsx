import React from 'react';
import { motion } from 'framer-motion';
import { useCity } from '../context/CityContext';
import CitySimulation3D from '../components/CitySimulation3D';

export default function DigitalTwin() {
  const { activeCity } = useCity();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="relative w-full h-[calc(100vh-64px)] overflow-hidden rounded-xl border border-white/10 mt-4">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 w-full h-full bg-surface-container z-0">
        <CitySimulation3D city={activeCity} />
        {/* Dark overlay to ensure UI elements pop */}
        <div className="absolute inset-0 bg-surface/20 pointer-events-none"></div>
      </div>

      {/* UI Overlays (Sidebars & Panels) */}
      <div className="absolute inset-0 p-6 pointer-events-none flex justify-between z-30">
        
        {/* Left Side Panels */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6 w-[320px] pointer-events-auto h-full overflow-y-auto custom-scrollbar pb-6">
          {/* Intelligence Card: Vulnerable Zones */}
          <motion.div variants={itemVariants} className="glass-card rounded-xl p-5 border-gradient flex flex-col gap-4 bg-surface-container/80 backdrop-blur-md border border-white/10">
            <div className="flex items-center justify-between">
              <h2 className="font-headline-lg text-[20px] font-bold text-on-surface">Vulnerable Zones</h2>
              <span className="material-symbols-outlined text-outline text-[20px]">warning</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="p-3 rounded-lg bg-surface-container-low/50 border border-error/30 relative overflow-hidden group hover:bg-surface-container transition-colors cursor-pointer">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-error glow-critical shadow-[0_0_15px_#ffb4ab]"></div>
                <div className="flex justify-between items-start ml-2">
                  <div>
                    <div className="font-data-mono text-data-mono text-error font-bold">{activeCity.name} Industrial Hub</div>
                    <div className="font-body-md text-[12px] text-on-surface-variant mt-1">PM2.5 spike detected</div>
                  </div>
                  <span className="font-data-mono text-[14px] text-error">AQI {activeCity.name === 'Delhi' ? 450 : activeCity.name === 'Mumbai' ? 220 : 180}</span>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low/50 border border-yellow-500/30 relative overflow-hidden group hover:bg-surface-container transition-colors cursor-pointer">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500 glow-warning shadow-[0_0_15px_#F59E0B]"></div>
                <div className="flex justify-between items-start ml-2">
                  <div>
                    <div className="font-data-mono text-data-mono text-yellow-500 font-bold">{activeCity.name} City Center</div>
                    <div className="font-body-md text-[12px] text-on-surface-variant mt-1">Traffic density anomaly</div>
                  </div>
                  <span className="font-data-mono text-[14px] text-yellow-500">AQI {activeCity.name === 'Delhi' ? 210 : activeCity.name === 'Mumbai' ? 160 : 140}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Simulation Controls */}
          <motion.div variants={itemVariants} className="glass-card rounded-xl p-5 border-gradient mt-auto bg-surface-container/80 backdrop-blur-md border border-white/10">
            <h2 className="font-headline-lg text-[16px] font-bold text-on-surface mb-4">Twin Controls</h2>
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-surface-container border border-outline-variant rounded text-on-surface font-data-mono text-[12px] hover:bg-surface-container-high transition-colors">Pause</button>
              <button className="flex-1 py-2 bg-primary/20 border border-primary/50 rounded text-primary font-data-mono text-[12px] hover:bg-primary/30 transition-colors">Step Fwd</button>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side Panels */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6 w-[360px] pointer-events-auto h-full overflow-y-auto custom-scrollbar pb-6 hidden md:flex">
          {/* Intelligence Card: Urban Dynamics */}
          <motion.div variants={rightVariants} className="glass-card rounded-xl p-6 border-gradient relative overflow-hidden bg-surface-container/80 backdrop-blur-md border border-white/10">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-[64px]">commute</span>
            </div>
            <h2 className="font-headline-lg text-[24px] font-bold text-on-surface mb-6">Urban Dynamics</h2>
            
            <div className="mb-6">
              <div className="flex justify-between items-end mb-2">
                <span className="font-label-caps text-label-caps text-outline uppercase">Traffic Flow Index</span>
                <span className="font-data-mono text-[24px] text-primary font-bold">{activeCity.name === 'Bengaluru' ? 98 : activeCity.name === 'Mumbai' ? 85 : 78}<span className="text-[14px] text-outline">%</span></span>
              </div>
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full relative" style={{ width: `${activeCity.name === 'Bengaluru' ? 98 : activeCity.name === 'Mumbai' ? 85 : 78}%` }}>
                  <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/50 blur-[2px]"></div>
                </div>
              </div>
              <div className="flex justify-between mt-1 font-data-mono text-[10px] text-on-surface-variant">
                <span>Optimal</span>
                <span>Critical</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-caps text-label-caps text-outline uppercase">Wind Corridor Blockage</span>
                <div className="flex items-center gap-1 text-error">
                  <span className="material-symbols-outlined text-[16px]">trending_up</span>
                  <span className="font-data-mono text-[14px] font-bold">+{activeCity.name === 'Mumbai' ? 24 : 12}%</span>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-surface-container-low/50 p-3 rounded-lg border border-white/5">
                <div className="w-12 h-12 rounded-full border-2 border-surface-variant relative flex justify-center items-center">
                  <svg className="w-full h-full transform -rotate-90 absolute" viewBox="0 0 36 36">
                    <path className="text-surface-variant" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                    <path className="text-error" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="60, 100" strokeWidth="3"></path>
                  </svg>
                  <span className="font-data-mono text-[12px] text-on-surface font-bold z-10">High</span>
                </div>
                <div className="flex-1">
                  <p className="font-body-md text-[12px] text-on-surface-variant leading-tight">New commercial developments in {activeCity.name} Central are reducing natural dispersion.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Environmental Sensor Feed */}
          <motion.div variants={rightVariants} className="glass-card rounded-xl p-5 border-gradient flex-grow flex flex-col bg-surface-container/80 backdrop-blur-md border border-white/10">
            <h2 className="font-headline-lg text-[16px] font-bold text-on-surface mb-4 flex items-center justify-between">
              Sensor Telemetry
              <motion.span 
                animate={{ opacity: [1, 0.5, 1], scale: [1, 1.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-2 h-2 rounded-full bg-secondary"
              />
            </h2>
            <div className="flex flex-col gap-3 font-data-mono text-[12px]">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-outline">Node Alpha</span>
                <span className="text-primary">CO2 410ppm</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-outline">Node Beta</span>
                <span className="text-error">NO2 85ppb</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-outline">Node Gamma</span>
                <span className="text-secondary">O3 45ppb</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}
