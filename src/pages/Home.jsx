import React, { useEffect } from 'react';
import Layout from '../components/layout/Layout';
import MouseEffect from '../components/mouse/MouseEffect';
import WeatherSearch from '../components/weather/WeatherSearch';
import WeatherCard from '../components/weather/WeatherCard';
import WeatherDetails from '../components/weather/WeatherDetails';
import WeatherStatus from '../components/weather/WeatherStatus';
import Loader from '../components/ui/Loader';
import { useWeatherContext } from '../context/WeatherContext';
import { useWeather } from '../hooks/useWeather';
import { getWeatherBackground, getWeatherIcon } from '../utils/getWeatherIcon';
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm, WiFog } from 'react-icons/wi';

const Home = () => {
  const { weatherData, loading, error } = useWeatherContext();
  const { getCurrentLocationWeather } = useWeather();

  useEffect(() => {
    getCurrentLocationWeather();
  }, []);

  const backgroundClass = weatherData 
    ? getWeatherBackground(weatherData.weather[0].main)
    : 'from-blue-400 via-blue-500 to-purple-600';

  // Helper function to get forecast icon
  const getForecastIcon = (iconCode) => {
    const iconMap = {
      '01d': <WiDaySunny className="text-3xl sm:text-4xl text-yellow-400" />,
      '01n': <WiDaySunny className="text-3xl sm:text-4xl text-gray-400" />,
      '02d': <WiDaySunny className="text-3xl sm:text-4xl text-yellow-400" />,
      '02n': <WiCloudy className="text-3xl sm:text-4xl text-gray-400" />,
      '03d': <WiCloudy className="text-3xl sm:text-4xl text-gray-400" />,
      '03n': <WiCloudy className="text-3xl sm:text-4xl text-gray-400" />,
      '04d': <WiCloudy className="text-3xl sm:text-4xl text-gray-500" />,
      '04n': <WiCloudy className="text-3xl sm:text-4xl text-gray-500" />,
      '09d': <WiRain className="text-3xl sm:text-4xl text-blue-400" />,
      '09n': <WiRain className="text-3xl sm:text-4xl text-blue-400" />,
      '10d': <WiRain className="text-3xl sm:text-4xl text-blue-500" />,
      '10n': <WiRain className="text-3xl sm:text-4xl text-blue-500" />,
      '11d': <WiThunderstorm className="text-3xl sm:text-4xl text-purple-500" />,
      '11n': <WiThunderstorm className="text-3xl sm:text-4xl text-purple-500" />,
      '13d': <WiSnow className="text-3xl sm:text-4xl text-blue-200" />,
      '13n': <WiSnow className="text-3xl sm:text-4xl text-blue-200" />,
      '50d': <WiFog className="text-3xl sm:text-4xl text-gray-400" />,
      '50n': <WiFog className="text-3xl sm:text-4xl text-gray-400" />
    };
    return iconMap[iconCode] || <WiDaySunny className="text-3xl sm:text-4xl text-yellow-400" />;
  };

  return (
    <Layout>
      <div className={`min-h-screen bg-gradient-to-br ${backgroundClass} transition-all duration-1000 relative overflow-hidden`}>
        <MouseEffect />
        
        {/* Animated background particles - responsive count */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(typeof window !== 'undefined' && window.innerWidth < 768 ? 10 : 20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white/10 animate-float"
              style={{
                width: Math.random() * (typeof window !== 'undefined' && window.innerWidth < 768 ? 50 : 100) + 30,
                height: Math.random() * (typeof window !== 'undefined' && window.innerWidth < 768 ? 50 : 100) + 30,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 10 + 10}s`
              }}
            />
          ))}
        </div>

        <div className="relative z-10 container mx-auto px-3 sm:px-4 py-4 sm:py-8 md:py-16">
          <div className="max-w-4xl mx-auto">
            {/* Header - responsive text sizes */}
            <div className="text-center mb-6 sm:mb-8 md:mb-12">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-4 text-shadow animate-pulse">
                🌤️ Weather Forecast
              </h1>
              <p className="text-white/80 text-sm sm:text-base md:text-lg px-4">
                Get real-time weather updates for any city worldwide
              </p>
            </div>

            {/* Search Section */}
            <div className="mb-6 sm:mb-8 md:mb-12">
              <WeatherSearch />
            </div>

            {/* Weather Display */}
            {loading && (
              <div className="flex justify-center items-center min-h-[300px] sm:min-h-[400px]">
                <Loader />
              </div>
            )}

            {error && (
              <div className="glass-effect rounded-xl p-4 sm:p-6 text-center mx-2 sm:mx-0">
                <div className="text-red-300 text-4xl sm:text-5xl mb-3">😔</div>
                <p className="text-red-300 text-sm sm:text-base mb-3">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-2 px-4 sm:px-6 py-2 bg-white/20 rounded-lg text-white hover:bg-white/30 transition-all text-sm sm:text-base"
                >
                  Try Again
                </button>
              </div>
            )}

            {weatherData && !loading && !error && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in px-2 sm:px-0">
                {/* Main Weather Card */}
                <div className="glass-effect rounded-2xl p-4 sm:p-6 md:p-8 backdrop-blur-md hover:shadow-2xl transition-all duration-300">
                  <WeatherCard weather={weatherData} />
                  <WeatherStatus weather={weatherData} />
                </div>
                
                {/* Weather Details Grid */}
                <div className="glass-effect rounded-2xl p-4 sm:p-6 md:p-8 backdrop-blur-md">
                  <div className="flex items-center justify-center mb-4 sm:mb-6">
                    <h2 className="text-xl sm:text-2xl font-bold text-white">
                      Weather Details
                    </h2>
                  </div>
                  <WeatherDetails weather={weatherData} />
                </div>

                {/* 5-Day Forecast */}
                {weatherData.forecast && weatherData.forecast.length > 0 && (
                  <div className="glass-effect rounded-2xl p-4 sm:p-6 md:p-8 backdrop-blur-md">
                    <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center">
                      📅 5-Day Forecast
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
                      {weatherData.forecast.map((forecast, index) => {
                        const iconCode = forecast.weather?.[0]?.icon || '01d';
                        return (
                          <div 
                            key={index} 
                            className="text-center space-y-1 sm:space-y-2 p-2 sm:p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-all duration-300 transform hover:scale-105 cursor-pointer group"
                          >
                            <p className="text-white/80 text-xs sm:text-sm font-medium">
                              {new Date(forecast.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                            </p>
                            <div className="flex justify-center group-hover:scale-110 transition-transform">
                              {getForecastIcon(iconCode)}
                            </div>
                            <p className="text-white font-bold text-sm sm:text-base md:text-lg">
                              {Math.round(forecast.main?.temp || 0)}°C
                            </p>
                            <p className="text-white/60 text-xs capitalize truncate hidden sm:block">
                              {forecast.weather?.[0]?.description || 'Clear'}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Footer Note */}
                <div className="text-center text-white/40 text-xs py-4">
                  <p>Data provided by Open-Meteo API | Weather forecasts updated in real-time</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;