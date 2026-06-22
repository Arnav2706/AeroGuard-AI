import React from 'react';
import { motion } from 'framer-motion';

export default function Forecast() {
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
      className="flex flex-col gap-6 w-full"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-[32px]">online_prediction</span>
            Predictive Analytics
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant mt-1 max-w-2xl">
            AI-driven AQI forecasting utilizing meteorological data, historical trends, and real-time sensor fusion.
          </p>
        </div>
        <div className="hidden lg:flex items-center bg-surface-container/50 rounded-lg p-1 border border-white/5">
          <button className="px-4 py-1.5 rounded-md bg-surface-container-high text-on-surface font-label-caps text-label-caps shadow-sm">AQI</button>
          <button className="px-4 py-1.5 rounded-md text-on-surface-variant font-label-caps text-label-caps hover:text-on-surface">PM2.5</button>
          <button className="px-4 py-1.5 rounded-md text-on-surface-variant font-label-caps text-label-caps hover:text-on-surface">PM10</button>
        </div>
      </motion.div>

      {/* Bento Grid Layout */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* 24h Prediction Card */}
        <motion.div whileHover={{ scale: 1.02 }} className="glass-card rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-[40px] -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-label-caps text-label-caps text-outline uppercase tracking-wider">T+24 Hours</h3>
              <p className="font-body-md text-body-md text-on-surface font-medium mt-1">Tomorrow, 14:00</p>
            </div>
            <div className="bg-secondary/20 text-secondary border border-secondary/30 px-2 py-1 rounded text-xs font-data-mono font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">arrow_downward</span>
              Improving
            </div>
          </div>
          <div className="flex items-end gap-4">
            <div className="font-display-lg text-display-lg text-on-surface tracking-tighter">85</div>
            <div className="mb-2">
              <span className="font-label-caps text-label-caps text-secondary block">Moderate</span>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-1 overflow-hidden min-w-[80px]">
                <div className="h-full bg-secondary w-[45%] rounded-full shadow-[0_0_10px_rgba(93,230,255,0.8)]"></div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
            <span className="font-data-mono text-data-mono text-on-surface-variant text-sm">AI Confidence</span>
            <span className="font-data-mono text-data-mono text-secondary">94.2%</span>
          </div>
        </motion.div>

        {/* 48h Prediction Card */}
        <motion.div whileHover={{ scale: 1.02 }} className="glass-card rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-error/10 rounded-full blur-[40px] -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-label-caps text-label-caps text-outline uppercase tracking-wider">T+48 Hours</h3>
              <p className="font-body-md text-body-md text-on-surface font-medium mt-1">Friday, 14:00</p>
            </div>
            <div className="bg-error/20 text-error border border-error/30 px-2 py-1 rounded text-xs font-data-mono font-bold flex items-center gap-1 glow-warning">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              Deteriorating
            </div>
          </div>
          <div className="flex items-end gap-4">
            <div className="font-display-lg text-display-lg text-on-surface tracking-tighter">142</div>
            <div className="mb-2">
              <span className="font-label-caps text-label-caps text-error block">Unhealthy</span>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-1 overflow-hidden min-w-[80px]">
                <div className="h-full bg-error w-[75%] rounded-full shadow-[0_0_10px_rgba(255,180,171,0.8)]"></div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
            <span className="font-data-mono text-data-mono text-on-surface-variant text-sm">AI Confidence</span>
            <span className="font-data-mono text-data-mono text-primary">88.5%</span>
          </div>
        </motion.div>

        {/* 72h Prediction Card */}
        <motion.div whileHover={{ scale: 1.02 }} className="glass-card rounded-xl p-6 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-error/20 rounded-full blur-[40px] -mr-10 -mt-10 pointer-events-none"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-label-caps text-label-caps text-outline uppercase tracking-wider">T+72 Hours</h3>
              <p className="font-body-md text-body-md text-on-surface font-medium mt-1">Saturday, 14:00</p>
            </div>
            <div className="bg-error/20 text-error border border-error/30 px-2 py-1 rounded text-xs font-data-mono font-bold flex items-center gap-1 glow-critical">
              <span className="material-symbols-outlined text-[14px]">warning</span>
              Severe Risk
            </div>
          </div>
          <div className="flex items-end gap-4">
            <div className="font-display-lg text-display-lg text-error tracking-tighter drop-shadow-[0_0_8px_rgba(255,180,171,0.4)]">210</div>
            <div className="mb-2">
              <span className="font-label-caps text-label-caps text-error block font-bold">Hazardous</span>
              <div className="w-full h-1 bg-surface-container-high rounded-full mt-1 overflow-hidden min-w-[80px]">
                <div className="h-full bg-error w-[95%] rounded-full shadow-[0_0_10px_rgba(255,180,171,1)]"></div>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
            <span className="font-data-mono text-data-mono text-on-surface-variant text-sm">AI Confidence</span>
            <span className="font-data-mono text-data-mono text-on-surface-variant">72.1%</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Main Interactive Graph */}
        <div className="col-span-1 md:col-span-2 glass-card rounded-xl p-6 flex flex-col min-h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-body-md text-body-md font-semibold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined text-outline">stacked_line_chart</span>
              7-Day Multi-Model Projection
            </h3>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-1 bg-primary rounded"></div>
                <span className="font-label-caps text-label-caps text-outline">Ensemble Mean</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary/10 border border-primary/30 rounded-sm"></div>
                <span className="font-label-caps text-label-caps text-outline">Variance Band</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full relative rounded-lg border border-white/5 overflow-hidden flex flex-col justify-end pb-8 pl-8 pt-4">
            <div className="absolute left-2 top-4 bottom-8 flex flex-col justify-between font-data-mono text-data-mono text-outline-variant text-xs">
              <span>300</span><span>200</span><span>100</span><span>0</span>
            </div>
            <div className="absolute bottom-2 left-8 right-4 flex justify-between font-data-mono text-data-mono text-outline-variant text-xs">
              <span>Today</span><span>+24h</span><span>+48h</span><span>+72h</span><span>+96h</span><span>+120h</span>
            </div>
            <div className="relative w-full h-[85%] border-l border-b border-white/10">
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <polygon fill="rgba(137, 206, 255, 0.05)" points="0,70 20,65 40,40 60,30 80,20 100,10 100,40 80,50 60,60 40,75 20,80 0,85" stroke="rgba(137, 206, 255, 0.1)" strokeWidth="0.5"></polygon>
                <path className="text-primary drop-shadow-[0_0_5px_rgba(137,206,255,0.8)]" d="M0,77 Q20,72 40,57 T80,35 T100,25" fill="none" stroke="currentColor" strokeWidth="1.5"></path>
                <path className="text-outline-variant" d="M-20,90 Q-10,85 0,77" fill="none" stroke="currentColor" strokeDasharray="2 2" strokeWidth="1"></path>
                <circle className="text-primary" cx="0" cy="77" fill="currentColor" r="2"></circle>
                <circle className="text-primary" cx="40" cy="57" fill="currentColor" r="1.5"></circle>
                <circle className="text-primary" cx="80" cy="35" fill="currentColor" r="1.5"></circle>
                <circle className="text-error drop-shadow-[0_0_5px_rgba(255,180,171,1)]" cx="100" cy="25" fill="currentColor" r="1.5"></circle>
              </svg>
              <div className="absolute top-[30%] left-0 w-full h-[1px] border-t border-error/30 border-dashed flex items-center">
                <span className="absolute right-2 -top-4 font-label-caps text-label-caps text-error/70">Critical Threshold (AQI 200)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Analysis Section */}
        <div className="col-span-1 glass-card rounded-xl p-6 flex flex-col bg-gradient-to-br from-surface-container/80 to-surface-container-low/40">
          <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-[18px]">psychology</span>
            </div>
            <h3 className="font-body-md text-body-md font-semibold text-on-surface">AI Risk Analysis</h3>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            <div className="relative pl-4 border-l-2 border-primary/50">
              <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(137,206,255,0.8)]"></div>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">
                <strong className="text-on-surface font-medium">Inversion Layer Formation:</strong> Probability of thermal inversion has increased to <span className="font-data-mono text-primary">82%</span> starting T+36h.
              </p>
            </div>
            <div className="relative pl-4 border-l-2 border-error/50">
              <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-error shadow-[0_0_8px_rgba(255,180,171,0.8)]"></div>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-relaxed">
                <strong className="text-error font-medium">Stagnation Event:</strong> Wind speeds projected to drop below 2m/s by T+48h.
              </p>
            </div>
          </div>
          <button className="w-full mt-6 py-2 px-4 rounded border border-white/10 hover:bg-white/5 transition-colors text-on-surface font-label-caps text-label-caps flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-[16px]">tune</span>
            Adjust Model Parameters
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
