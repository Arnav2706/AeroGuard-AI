import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
  { name: 'Live Monitor', path: '/live', icon: 'sensors' },
  { name: 'Forecast', path: '/forecast', icon: 'timeline' },
  { name: 'Heatmap', path: '/heatmap', icon: 'map' },
  { name: 'Source Attribution', path: '/source-attribution', icon: 'analytics' },
  { name: 'Digital Twin', path: '/digital-twin', icon: 'layers' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-sidebar-width bg-surface-container/60 backdrop-blur-xl border-r border-white/10 shadow-xl flex-col p-container-padding gap-gutter z-50">
      <Link to="/" className="flex items-center gap-4 mb-8 cursor-pointer group">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center group-hover:shadow-[0_0_15px_rgba(137,206,255,0.5)] transition-shadow">
          <span className="material-symbols-outlined text-on-primary">analytics</span>
        </div>
        <div>
          <h1 className="font-headline-lg text-[20px] font-bold text-primary group-hover:text-primary-fixed transition-colors">AeroGuard AI</h1>
          <p className="font-label-caps text-label-caps text-on-surface-variant">Urban Intelligence</p>
        </div>
      </Link>
      
      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (location.pathname === '/' && item.path === '/dashboard');
          
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive 
                  ? 'bg-primary-container text-on-primary-container font-bold scale-[1.02]' 
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span 
                className="material-symbols-outlined" 
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>
      
      <button className="mt-auto w-full py-3 bg-primary/10 text-primary border border-primary/30 rounded-lg hover:bg-primary/20 transition-colors font-data-mono text-data-mono flex items-center justify-center gap-2">
        <span className="material-symbols-outlined">download</span>
        Export Report
      </button>
    </aside>
  );
}
