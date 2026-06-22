import React, { createContext, useState, useContext } from 'react';

// List of available cities with some mock coordinates for the heatmap
export const CITIES = [
  { id: 'delhi', name: 'Delhi', lat: 28.6139, lng: 77.2090 },
  { id: 'mumbai', name: 'Mumbai', lat: 19.0760, lng: 72.8777 },
  { id: 'bangalore', name: 'Bangalore', lat: 12.9716, lng: 77.5946 },
  { id: 'chennai', name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  { id: 'kolkata', name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  { id: 'hyderabad', name: 'Hyderabad', lat: 17.3850, lng: 78.4867 },
  { id: 'pune', name: 'Pune', lat: 18.5204, lng: 73.8567 },
];

const CityContext = createContext();

export function CityProvider({ children }) {
  const [activeCity, setActiveCity] = useState(CITIES[0]);
  const [language, setLanguage] = useState('English');
  const [aiData, setAiData] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  const fetchAiData = async (cityName) => {
    setAiLoading(true);
    setAiError(null);
    try {
      const res = await fetch(`http://localhost:8000/api/analyze/${cityName.toLowerCase()}?language=${language}`);
      if (!res.ok) throw new Error('Network response was not ok');
      const json = await res.json();
      if (json.status === 'success') {
        setAiData(json.data);
      } else {
        throw new Error(json.message);
      }
    } catch (err) {
      console.error("Failed to fetch AI data:", err);
      setAiError(err.message);
    } finally {
      setAiLoading(false);
    }
  };

  React.useEffect(() => {
    fetchAiData(activeCity.name);
  }, [activeCity.name, language]);

  const setCityById = (id) => {
    const city = CITIES.find(c => c.id === id);
    if (city) {
      setActiveCity(city);
    }
  };

  return (
    <CityContext.Provider value={{ activeCity, setActiveCity: setCityById, cities: CITIES, aiData, aiLoading, aiError, language, setLanguage, fetchAiData }}>
      {children}
    </CityContext.Provider>
  );
}

export function useCity() {
  return useContext(CityContext);
}
