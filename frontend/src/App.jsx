import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Import Layout
import Layout from './components/Layout';

// Import Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import LiveMonitor from './pages/LiveMonitor';
import Forecast from './pages/Forecast';
import Heatmap from './pages/Heatmap';
import SourceAttribution from './pages/SourceAttribution';
import DigitalTwin from './pages/DigitalTwin';

import { CityProvider } from './context/CityContext';

function App() {
  return (
    <CityProvider>
      <Router>
        <Routes>
          {/* Standalone Landing Page */}
          <Route path="/" element={<Home />} />
          
          {/* Application Pages with Layout */}
          <Route path="/*" element={
            <Layout>
              <Routes>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="live" element={<LiveMonitor />} />
                <Route path="forecast" element={<Forecast />} />
                <Route path="heatmap" element={<Heatmap />} />
                <Route path="source-attribution" element={<SourceAttribution />} />
                <Route path="digital-twin" element={<DigitalTwin />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </Layout>
          } />
        </Routes>
      </Router>
    </CityProvider>
  );
}

export default App;
