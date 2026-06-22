import React from 'react';
import { useCity } from '../context/CityContext';

export default function TopNav() {
  const { activeCity, setActiveCity, cities, language, setLanguage } = useCity();

  return (
    <header className="hidden md:flex fixed top-4 left-[300px] right-6 h-command-bar-height rounded-full bg-surface-container-low/80 backdrop-blur-md border border-white/10 shadow-lg items-center justify-between px-6 z-40">
      <div className="flex items-center gap-6">
        <div className="flex items-center bg-surface-dim/50 rounded-full px-4 py-2 border border-white/5 focus-within:ring-2 focus-within:ring-secondary/50 transition-all">
          <span className="material-symbols-outlined text-on-surface-variant mr-2">search</span>
          <input 
            className="bg-transparent border-none text-on-surface font-data-mono text-data-mono focus:ring-0 placeholder-on-surface-variant/50 w-64 outline-none" 
            placeholder="Command center search..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-6 font-data-mono text-data-mono overflow-x-auto no-scrollbar">
        {cities.map((city) => (
          <button 
            key={city.id}
            onClick={() => setActiveCity(city.id)}
            className={`transition-all pb-1 border-b-2 whitespace-nowrap ${
              activeCity.id === city.id 
                ? 'text-primary border-primary' 
                : 'text-on-surface-variant border-transparent hover:text-primary hover:border-primary/50'
            }`}
          >
            {city.name}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <select 
          value={language} 
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-surface-container border border-white/10 rounded px-2 py-1 text-data-mono font-data-mono text-sm text-on-surface hover:border-primary/50 outline-none transition-colors"
        >
          <option value="English">EN</option>
          <option value="Hindi">HI</option>
          <option value="Tamil">TA</option>
        </select>
        <button className="text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-all">
          <span className="material-symbols-outlined">settings</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-surface-variant border border-white/20 overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            alt="Profile Avatar" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcSBGd7xh3_BCk6L0Vc4RdvqIT0ZRmmQpUdsetNRVSRvY3oKECxoZ4nXsnkutg283rZfbXYqTpv3hj_yIZnKv9qba2j7j9cluqvjUbTbiSASo1Pu0-IVn6Q5yRbhyAf3PAyxcML9eMhQgbWAKprZgyRTKiZdgoR79aG_3wgtN71rwTYFHLTNTJk2cllB4mOfPZW9Ub4OaFvf62SXFRYqz0W4fsflReOwkBF7uaiysxRFlPzsPZT-2oVLCeFNvJKk9tiHMpbfG056A" 
          />
        </div>
      </div>
    </header>
  );
}
