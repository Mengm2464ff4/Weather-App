import React, { createContext, useState, useContext } from 'react';

const WeatherContext = createContext();

export const useWeatherContext = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeatherContext must be used within WeatherProvider');
  }
  return context;
};

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);

  const addToHistory = (city) => {
    setSearchHistory(prev => {
      const filtered = prev.filter(item => item !== city);
      return [city, ...filtered].slice(0, 5);
    });
  };

  const value = {
    weatherData,
    setWeatherData,
    loading,
    setLoading,
    error,
    setError,
    searchHistory,
    addToHistory
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};