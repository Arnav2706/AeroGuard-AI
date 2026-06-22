import React from 'react';
import { motion } from 'framer-motion';

export default function SourceAttribution() {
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
      className="flex flex-col gap-6 w-full mt-4"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="mb-2">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface">Source Attribution</h2>
        <p className="font-data-mono text-data-mono text-on-surface-variant mt-2">AI-driven real-time analysis of primary pollution vectors.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Donut Chart Card */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-8 glass-card bg-surface-container/40 rounded-xl p-6 relative overflow-hidden flex flex-col min-h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
          <div className="flex justify-between items-start mb-6 z-10">
            <div>
              <h3 className="font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface">Vector Distribution</h3>
              <p className="font-label-caps text-label-caps text-on-surface-variant mt-1">REAL-TIME APPORTIONMENT MODEL</p>
            </div>
            <div className="flex items-center gap-2 bg-surface-container-high px-3 py-1.5 rounded-full border border-white/5">
              <div className="w-2 h-2 rounded-full bg-error shadow-[0_0_8px_rgba(255,180,171,0.8)] animate-pulse"></div>
              <span className="font-data-mono text-data-mono text-on-surface text-sm">LIVE</span>
            </div>
          </div>
          <div className="flex-grow flex items-center justify-center z-10 relative">
            <div className="relative w-64 h-64">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle className="opacity-80 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" cx="50" cy="50" fill="none" r="40" stroke="#ef4444" strokeDasharray="113.1 251.2" strokeWidth="12"></circle>
                <circle className="opacity-80 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" cx="50" cy="50" fill="none" r="40" stroke="#f59e0b" strokeDasharray="50.2 251.2" strokeDashoffset="-113.1" strokeWidth="12"></circle>
                <circle className="opacity-80 drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]" cx="50" cy="50" fill="none" r="40" stroke="#8b5cf6" strokeDasharray="37.7 251.2" strokeDashoffset="-163.3" strokeWidth="12"></circle>
                <circle className="opacity-80 drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" cx="50" cy="50" fill="none" r="40" stroke="#10b981" strokeDasharray="25.1 251.2" strokeDashoffset="-201" strokeWidth="12"></circle>
                <circle className="opacity-80" cx="50" cy="50" fill="none" r="40" stroke="#64748b" strokeDasharray="25.1 251.2" strokeDashoffset="-226.1" strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display-lg text-[48px] font-bold text-on-surface">45%</span>
                <span className="font-label-caps text-label-caps text-error">TRAFFIC</span>
              </div>
            </div>
            <div className="ml-12 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.8)]"></div>
                <span className="font-data-mono text-data-mono text-on-surface w-24">Traffic</span>
                <span className="font-data-mono text-data-mono text-on-surface-variant text-right">45%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_5px_rgba(245,158,11,0.8)]"></div>
                <span className="font-data-mono text-data-mono text-on-surface w-24">Construction</span>
                <span className="font-data-mono text-data-mono text-on-surface-variant text-right">20%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-violet-500 shadow-[0_0_5px_rgba(139,92,246,0.8)]"></div>
                <span className="font-data-mono text-data-mono text-on-surface w-24">Industry</span>
                <span className="font-data-mono text-data-mono text-on-surface-variant text-right">15%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_5px_rgba(16,185,129,0.8)]"></div>
                <span className="font-data-mono text-data-mono text-on-surface w-24">Biomass</span>
                <span className="font-data-mono text-data-mono text-on-surface-variant text-right">10%</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-slate-500"></div>
                <span className="font-data-mono text-data-mono text-on-surface w-24">Dust</span>
                <span className="font-data-mono text-data-mono text-on-surface-variant text-right">10%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Confidence & Actions Card */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-4 flex flex-col gap-6">
          <div className="glass-card bg-surface-container/40 rounded-xl p-6 relative overflow-hidden flex-1">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
            <h3 className="font-label-caps text-label-caps text-on-surface-variant mb-4 relative z-10">AI CONFIDENCE SCORE</h3>
            <div className="flex items-end gap-2 relative z-10">
              <span className="font-display-lg text-[48px] font-bold text-primary shadow-[0_0_15px_rgba(137,206,255,0.2)]">94.2</span>
              <span className="font-data-mono text-data-mono text-on-surface-variant mb-2">%</span>
            </div>
            <div className="mt-6 relative z-10">
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[94.2%] shadow-[0_0_10px_rgba(137,206,255,0.8)]"></div>
              </div>
              <div className="flex justify-between mt-2 font-label-caps text-[9px] text-on-surface-variant">
                <span>LOW</span><span>HIGH</span>
              </div>
            </div>
            <p className="font-body-md text-body-md text-sm text-on-surface-variant mt-4 relative z-10 leading-relaxed">
              Model consensus derived from 450+ sensor nodes and satellite telemetry. High certainty in traffic spike correlation.
            </p>
          </div>
          <button className="w-full bg-surface-container border border-primary/30 rounded-xl p-4 flex items-center justify-between hover:bg-surface-container-high transition-colors group">
            <div className="flex flex-col text-left">
              <span className="font-data-mono text-data-mono font-bold text-primary group-hover:text-secondary transition-colors">Run Deep Analysis</span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">COMPUTE INTENSIVE</span>
            </div>
            <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-2">
        {/* Timeline Trends */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-8 glass-card bg-surface-container/40 rounded-xl p-6 relative overflow-hidden h-[300px] flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-tl from-white/5 to-transparent pointer-events-none"></div>
          <div className="flex justify-between items-center mb-4 z-10">
            <h3 className="font-headline-lg text-[24px] font-bold text-on-surface">30-Day Sector Trends</h3>
            <div className="flex gap-2">
              <span className="px-2 py-1 rounded bg-surface-container text-on-surface-variant font-label-caps text-xs border border-white/5 cursor-pointer hover:text-on-surface">7D</span>
              <span className="px-2 py-1 rounded bg-primary/20 text-primary font-label-caps text-xs border border-primary/30 cursor-pointer">30D</span>
            </div>
          </div>
          <div className="flex-grow w-full relative z-10 flex items-end justify-between px-2 pb-6">
            <div className="w-full h-full border-b border-white/10 border-l relative flex items-end justify-around pt-4">
              <div className="absolute left-[-24px] bottom-0 font-label-caps text-[9px] text-on-surface-variant">0</div>
              <div className="absolute left-[-24px] top-1/2 font-label-caps text-[9px] text-on-surface-variant">50</div>
              <div className="absolute left-[-28px] top-0 font-label-caps text-[9px] text-on-surface-variant">100</div>
              <div className="absolute w-full border-t border-white/5 top-1/2 left-0"></div>
              <div className="absolute w-full border-t border-white/5 top-0 left-0"></div>
              
              <div className="w-3 h-[40%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[45%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[30%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[60%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors shadow-[0_0_10px_rgba(239,68,68,0.5)]"></div>
              <div className="w-3 h-[55%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[70%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[85%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors shadow-[0_0_15px_rgba(239,68,68,0.8)] border border-red-300 relative group">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface border border-white/10 px-2 py-1 rounded font-data-mono text-[10px] hidden group-hover:block whitespace-nowrap z-20">Peak: Traffic</div>
              </div>
              <div className="w-3 h-[65%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[50%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[40%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[45%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              <div className="w-3 h-[35%] bg-red-500/80 rounded-t hover:bg-red-400 transition-colors"></div>
              
              <div className="absolute bottom-[-20px] left-0 font-label-caps text-[9px] text-on-surface-variant">Day 1</div>
              <div className="absolute bottom-[-20px] right-0 font-label-caps text-[9px] text-on-surface-variant">Day 30</div>
            </div>
          </div>
        </motion.div>

        {/* Top Stations */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-4 glass-card bg-surface-container/40 rounded-xl p-6 relative overflow-hidden h-[300px] flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none"></div>
          <h3 className="font-headline-lg text-[24px] font-bold text-on-surface mb-6 z-10">Anomalous Nodes</h3>
          <div className="flex flex-col gap-4 flex-grow z-10 overflow-y-auto pr-2">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-error text-lg">location_on</span>
                  <div>
                    <div className="font-data-mono text-data-mono text-on-surface text-sm">Okhla Phase 2</div>
                    <div className="font-label-caps text-[10px] text-on-surface-variant">INDUS. CLUSTER</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-data-mono text-data-mono text-error font-bold">↑ 24%</div>
                  <div className="font-label-caps text-[10px] text-on-surface-variant">DEV</div>
                </div>
              </div>
              <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden mb-2 mt-2">
                <div className="h-full bg-error w-[85%]"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-amber-500 text-lg">location_on</span>
                  <div>
                    <div className="font-data-mono text-data-mono text-on-surface text-sm">ITO Intersection</div>
                    <div className="font-label-caps text-[10px] text-on-surface-variant">TRAFFIC HUB</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-data-mono text-data-mono text-amber-500 font-bold">↑ 18%</div>
                  <div className="font-label-caps text-[10px] text-on-surface-variant">DEV</div>
                </div>
              </div>
              <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden mb-2 mt-2">
                <div className="h-full bg-amber-500 w-[65%]"></div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                  <div>
                    <div className="font-data-mono text-data-mono text-on-surface text-sm">Punjabi Bagh</div>
                    <div className="font-label-caps text-[10px] text-on-surface-variant">MIXED USE</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-data-mono text-data-mono text-primary font-bold">- 2%</div>
                  <div className="font-label-caps text-[10px] text-on-surface-variant">DEV</div>
                </div>
              </div>
              <div className="w-full h-1 bg-surface-container rounded-full overflow-hidden mt-2">
                <div className="h-full bg-primary w-[30%]"></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
