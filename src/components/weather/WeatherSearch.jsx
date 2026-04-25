import React, { useState, useCallback } from 'react';
import { FiSearch, FiMapPin } from 'react-icons/fi';
import { FaHistory } from 'react-icons/fa';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useWeather } from '../../hooks/useWeather';
import { useDebounce } from '../../hooks/useDebounce';
import { useWeatherContext } from '../../context/WeatherContext';

const WeatherSearch = () => {
  const [city, setCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const { searchWeather, getCurrentLocationWeather } = useWeather();
  const { searchHistory, loading } = useWeatherContext();
  const debouncedCity = useDebounce(city, 800);

  React.useEffect(() => {
    if (debouncedCity && debouncedCity.length > 2 && !isSearching) {
      handleSearch(debouncedCity);
    }
  }, [debouncedCity]);

  const handleSearch = useCallback(async (searchCity) => {
    if (!searchCity.trim() || searchCity.length < 2) return;
    
    setIsSearching(true);
    await searchWeather(searchCity);
    setIsSearching(false);
  }, [searchWeather]);

  const handleSubmit = () => {
    if (city.trim() && city.length > 2) {
      handleSearch(city);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && city.trim().length > 2) {
      handleSubmit();
    }
  };

  const handleHistoryClick = (item) => {
    setCity(item);
    handleSearch(item);
  };

  return (
    <div className="space-y-3 sm:space-y-4 px-2 sm:px-0">
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60 text-sm sm:text-base" />
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search city (e.g., London, Tokyo, Paris)"
            className="pl-9 sm:pl-10 text-sm sm:text-base"
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={handleSubmit} disabled={loading || isSearching || city.length < 2} className="flex-1 sm:flex-none">
            <FiSearch className="inline mr-1 sm:mr-2" />
            Search
          </Button>
          <Button onClick={getCurrentLocationWeather} variant="secondary" disabled={loading}>
            <FiMapPin className="inline text-sm sm:text-base" />
            <span className="hidden sm:inline ml-1 sm:ml-2">Current</span>
          </Button>
        </div>
      </div>
      
      {searchHistory.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap">
          <FaHistory className="text-white/60 text-xs sm:text-sm" />
          {searchHistory.map((item, index) => (
            <button
              key={index}
              onClick={() => handleHistoryClick(item)}
              className="px-2 sm:px-3 py-1 bg-white/10 backdrop-blur-sm rounded-lg text-white text-xs sm:text-sm hover:bg-white/20 transition-all duration-300"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherSearch;