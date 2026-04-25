import { useState, useCallback } from 'react';
import { useWeatherContext } from '../context/WeatherContext';
import { fetchWeatherByCity, fetchWeatherByCoords } from '../services/weatherApi';

export const useWeather = () => {
  const { setWeatherData, setLoading, setError, addToHistory } = useWeatherContext();
  const [currentLocation, setCurrentLocation] = useState(null);

  const searchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const data = await fetchWeatherByCity(city);
      setWeatherData(data);
      addToHistory(city);
      setCurrentLocation(city);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setWeatherData, addToHistory]);

  const getCurrentLocationWeather = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const data = await fetchWeatherByCoords(latitude, longitude);
          setWeatherData(data);
          setCurrentLocation(`${data.name}, ${data.sys.country}`);
        } catch (err) {
          setError(err.message);
          setWeatherData(null);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        setError('Unable to get your location. Please enable location access.');
        setLoading(false);
      }
    );
  }, [setLoading, setError, setWeatherData]);

  return {
    searchWeather,
    getCurrentLocationWeather,
    currentLocation
  };
};