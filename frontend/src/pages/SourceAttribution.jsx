import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useCity } from '../context/CityContext';

export default function SourceAttribution() {
  const { activeCity, aiData, aiLoading, fetchAiData } = useCity();
  const [timeRange, setTimeRange] = useState('30D');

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

  // Generate dynamic data based on city
  const baseTraffic = aiData && aiData.attribution ? aiData.attribution.Traffic : (activeCity.name === 'Mumbai' ? 55 : activeCity.name === 'Bengaluru' ? 60 : 45);
  const baseIndustry = aiData && aiData.attribution ? aiData.attribution.Industrial : (activeCity.name === 'Chennai' ? 40 : activeCity.name === 'Kolkata' ? 35 : 15);
  const baseConstruction = aiData && aiData.attribution ? aiData.attribution.Construction : (activeCity.name === 'Delhi' ? 25 : 20);
  const baseBiomass = aiData && aiData.attribution ? aiData.attribution.Biomass : (activeCity.name === 'Delhi' ? 15 : 5);
  const baseDust = aiData && aiData.attribution ? aiData.attribution.Dust : 10;
  
  const pieData = [
    { name: 'Traffic', value: baseTraffic, color: '#ef4444' },
    { name: 'Industry', value: baseIndustry, color: '#8b5cf6' },
    { name: 'Construction', value: baseConstruction, color: '#f59e0b' },
    { name: 'Biomass', value: baseBiomass, color: '#10b981' },
    { name: 'Dust', value: baseDust, color: '#64748b' }
  ];

  const barDataLength = timeRange === '7D' ? 7 : 30;
  const barData = Array.from({ length: barDataLength }).map((_, i) => ({
    day: `Day ${i + 1}`,
    traffic: Math.floor(baseTraffic + Math.random() * 20 - 10),
    industry: Math.floor(baseIndustry + Math.random() * 15 - 7),
    construction: Math.floor(baseConstruction + Math.random() * 10 - 5),
  }));

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6 w-full mt-4"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="mb-2">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] font-bold text-on-surface">Source Attribution - {activeCity.name}</h2>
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
              {aiLoading ? (
                <>
                  <div className="w-2 h-2 rounded-full bg-outline animate-ping"></div>
                  <span className="font-data-mono text-data-mono text-on-surface text-sm">ANALYZING</span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 rounded-full bg-error shadow-[0_0_8px_rgba(255,180,171,0.8)] animate-pulse"></div>
                  <span className="font-data-mono text-data-mono text-on-surface text-sm">LIVE</span>
                </>
              )}
            </div>
          </div>
          <div className="flex-grow flex items-center justify-center z-10 relative gap-8">
            <div className="relative w-64 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    animationDuration={1500}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: `drop-shadow(0px 0px 8px ${entry.color}80)` }} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e2024', borderColor: '#333539', borderRadius: '8px' }}
                    itemStyle={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                <span className="font-display-lg text-[48px] font-bold text-on-surface">{baseTraffic}%</span>
                <span className="font-label-caps text-label-caps text-error">TRAFFIC</span>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {pieData.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color, boxShadow: `0 0 5px ${entry.color}80` }}></div>
                  <span className="font-data-mono text-data-mono text-on-surface w-24">{entry.name}</span>
                  <span className="font-data-mono text-data-mono text-on-surface-variant text-right">{entry.value}%</span>
                </div>
              ))}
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
          <button 
            onClick={() => fetchAiData(activeCity.name)}
            disabled={aiLoading}
            className="w-full bg-surface-container border border-primary/30 rounded-xl p-4 flex items-center justify-between hover:bg-surface-container-high transition-colors group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex flex-col text-left">
              <span className="font-data-mono text-data-mono font-bold text-primary group-hover:text-secondary transition-colors">
                {aiLoading ? 'Running Analysis...' : 'Run Deep Analysis'}
              </span>
              <span className="font-label-caps text-label-caps text-on-surface-variant mt-1">COMPUTE INTENSIVE</span>
            </div>
            <span className={`material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform ${aiLoading ? 'animate-spin' : ''}`}>
              {aiLoading ? 'refresh' : 'arrow_forward'}
            </span>
          </button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-2">
        {/* Timeline Trends */}
        <motion.div variants={itemVariants} className="col-span-1 md:col-span-8 glass-card bg-surface-container/40 rounded-xl p-6 relative overflow-hidden h-[300px] flex flex-col">
          <div className="absolute inset-0 bg-gradient-to-tl from-white/5 to-transparent pointer-events-none"></div>
          <div className="flex justify-between items-center mb-4 z-10">
            <h3 className="font-headline-lg text-[24px] font-bold text-on-surface">Sector Trends</h3>
            <div className="flex gap-2">
              <button onClick={() => setTimeRange('7D')} className={`px-2 py-1 rounded font-label-caps text-xs border cursor-pointer transition-colors ${timeRange === '7D' ? 'bg-primary/20 text-primary border-primary/30' : 'bg-surface-container text-on-surface-variant border-white/5 hover:text-on-surface'}`}>7D</button>
              <button onClick={() => setTimeRange('30D')} className={`px-2 py-1 rounded font-label-caps text-xs border cursor-pointer transition-colors ${timeRange === '30D' ? 'bg-primary/20 text-primary border-primary/30' : 'bg-surface-container text-on-surface-variant border-white/5 hover:text-on-surface'}`}>30D</button>
            </div>
          </div>
          <div className="flex-grow w-full relative z-10 mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333539" vertical={false} />
                <XAxis dataKey="day" stroke="#bec8d2" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#bec8d2" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e2024', borderColor: '#333539', borderRadius: '8px' }}
                  itemStyle={{ fontFamily: 'JetBrains Mono', fontSize: '12px' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Bar dataKey="traffic" stackId="a" fill="#ef4444" animationDuration={1000} />
                <Bar dataKey="industry" stackId="a" fill="#8b5cf6" animationDuration={1000} />
                <Bar dataKey="construction" stackId="a" fill="#f59e0b" animationDuration={1000} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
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
