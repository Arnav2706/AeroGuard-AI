import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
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
      className="flex flex-col gap-12"
    >
      {/* Hero Section */}
      <motion.section 
        variants={itemVariants}
        className="relative w-full h-[614px] min-h-[500px] rounded-xl overflow-hidden glass-card flex flex-col justify-center items-start p-12"
      >
        <div 
          className="absolute inset-0 z-0 opacity-40 mix-blend-screen bg-cover bg-center" 
          style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAOuoPBLNDhhomGjIUZKJeTm2MzZaUt7fr0nbawLQs8TbTADbmxlDgz78_ZPUV4tjxX3evl13-_h2Lzp6EE0NVUXxA9d8HsVxjXDmzppxvQi8ird_YDOEva9CPPrfS60TOv99e-zQLf4_1EWcDNm0y65vUuzP694mO05__W1slNWe_nfRT7fypqMfQvi455A_KWF8zjDO-9Fa5vaocOcYmlGae4sdD09BHdKowKllYbuSwRifFxC0vfQp46UMHEXaGbTaBA5PBz2pU')" }}
        ></div>
        
        <div className="relative z-10 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary font-label-caps text-label-caps mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            SYSTEM ONLINE
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-display-lg text-[48px] font-bold text-on-surface mb-6 drop-shadow-lg leading-tight"
          >
            Securing the Breath of Cities
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-on-surface-variant text-lg mb-8 max-w-xl leading-relaxed"
          >
            Advanced atmospheric intelligence powered by predictive AI. Monitor, analyze, and automate urban environmental policy with unprecedented precision.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap gap-4"
          >
            <Link to="/dashboard">
              <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary-container to-secondary-container text-on-primary-container font-bold hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(14,165,233,0.3)]">
                Enter Command Center
              </button>
            </Link>
            <button className="px-6 py-3 rounded-lg bg-surface/50 border border-white/10 text-on-surface hover:bg-surface-container-high transition-colors backdrop-blur-md flex items-center gap-2">
              <span className="material-symbols-outlined">play_circle</span>
              Watch Overview
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Live Stats Strip */}
      <motion.section 
        variants={itemVariants}
        className="w-full h-12 bg-surface-container-low border border-white/5 rounded-lg overflow-hidden flex items-center relative"
      >
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-surface-container-low to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-surface-container-low to-transparent z-10"></div>
        <div className="flex whitespace-nowrap overflow-hidden w-full font-data-mono text-data-mono text-sm">
          <div className="scrolling-ticker flex gap-12 text-on-surface-variant">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-error"></span>
              DELHI: <span className="text-error font-bold">342</span> (Hazardous)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
              MUMBAI: <span className="text-yellow-500 font-bold">156</span> (Unhealthy)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              BANGALORE: <span className="text-green-500 font-bold">82</span> (Moderate)
            </span>
            {/* Duplicate for infinite scroll illusion */}
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-error"></span>
              DELHI: <span className="text-error font-bold">342</span> (Hazardous)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
              MUMBAI: <span className="text-yellow-500 font-bold">156</span> (Unhealthy)
            </span>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              BANGALORE: <span className="text-green-500 font-bold">82</span> (Moderate)
            </span>
          </div>
        </div>
      </motion.section>

      {/* Core Capabilities Grid */}
      <motion.section 
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Card 1 */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="glass-card rounded-xl p-6 flex flex-col gap-4 h-[350px] relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-lowest/80 z-10"></div>
          <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBoHO7JW80YK3wrEVtWdWtyhkeEWZ4QdszkcBJoHTmMWbMNa1RKVPoEiS38c3rIrXBem4FQ3hnoPFOO0NlkOcr0yRZl5pb8xvH_bGbTR1yGSk0Xbxkya34sA8daKc7geT9ivcfrB_Ae4_FdEwly411dg2EBj9QQMQuHj5NJ0G7Dv43LxSNdJqhvnFFLz5wTUc-LfM7QIw_fF1mmCmaFa5zKJa5vlk8TAyWHCd19L5A1W3Fa9slsjAOLYLE83uw4avCOp4sELeKeSa0')" }}></div>
          <div className="relative z-20 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-auto">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                <span className="material-symbols-outlined text-primary text-sm">timeline</span>
              </div>
              <h3 className="font-headline-lg text-[20px] font-bold text-on-surface">Predictive Intelligence</h3>
            </div>
            <div className="mt-auto">
              <div className="font-data-mono text-data-mono text-primary mb-2 flex justify-between">
                <span>+48h Forecast</span>
                <span>94% Accuracy</span>
              </div>
              <p className="text-on-surface-variant text-sm">Anticipate critical pollution events before they occur using advanced meteorological neural networks.</p>
            </div>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="glass-card rounded-xl p-6 flex flex-col gap-4 h-[350px] relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-lowest/80 z-10"></div>
          <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDG_dY-Oc3QTFNKe3rZyYr-Cf8Rojqb3_KPP5ECPshBuRtHWx5tZtqxGglkE10AnkN9qbogci24JSC4erQaqUPkieZTX5LFRRHX0kulr4nN6kTziqKuen4N0wCmJbOM0QvzWM3TN6X87XhOJJNnh-8_eM8Sv91LuZktWVP4gkJtR4vvUSOaKb0XS5mip7FIvNsJOS5C5tz3naadyA-e-QVGNTstRV2_n6Lv5uxmk4TeW1HXpWkDpM_YJvNafboFqbPqiBLTxqgQPPQ')" }}></div>
          <div className="relative z-20 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-auto">
              <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center border border-secondary/30">
                <span className="material-symbols-outlined text-secondary text-sm">layers</span>
              </div>
              <h3 className="font-headline-lg text-[20px] font-bold text-on-surface">Spatial Awareness</h3>
            </div>
            <div className="mt-auto">
              <div className="font-data-mono text-data-mono text-secondary mb-2 flex justify-between">
                <span>Resolution</span>
                <span>10m x 10m</span>
              </div>
              <p className="text-on-surface-variant text-sm">Interact with a real-time, high-fidelity digital twin of the urban canopy to pinpoint localized emission sources.</p>
            </div>
          </div>
        </motion.div>

        {/* Card 3 */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="glass-card rounded-xl p-6 flex flex-col gap-4 h-[350px] relative overflow-hidden group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface-container-lowest/80 z-10"></div>
          <div className="absolute inset-0 z-0 opacity-30 group-hover:opacity-50 transition-opacity duration-500 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPuKLOOYsytQOEDh8qvZnQ14yBfkVhCgT-PXUrUn6zOHiVvKjg6Hjx7UZ7OZjIBbHWNK9fr68bf19zRUOyt1mOaJae5PkV39IZ39w3rpVD2jgCGezKB87j5nSMlUcWIeRjUkmwU-NiSjVqXAWIhWHmoQOn445gEsGoxsN-10Y6Bu1fEKADyYjfES1yWuiQM-z6CTG5H44zyHy0W1DwSsGSxMI4HRuNVIHBEU8ZN8ALtdsC_t-csKOO7P2Rlqeyr50NBaSNdQAxabo')" }}></div>
          <div className="relative z-20 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-auto">
              <div className="w-8 h-8 rounded-lg bg-tertiary/20 flex items-center justify-center border border-tertiary/30">
                <span className="material-symbols-outlined text-tertiary text-sm">gavel</span>
              </div>
              <h3 className="font-headline-lg text-[20px] font-bold text-on-surface">Policy Automation</h3>
            </div>
            <div className="mt-auto">
              <div className="font-data-mono text-data-mono text-tertiary mb-2 flex justify-between">
                <span>Active Rules</span>
                <span>1,402</span>
              </div>
              <p className="text-on-surface-variant text-sm">Deploy automated countermeasures and traffic rerouting protocols based on live atmospheric thresholds.</p>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </motion.div>
  );
}
