import React from 'react';
import { formatTemperature, formatDate } from '../../utils/formatTemp';
import { 
  WiDaySunny, 
  WiNightClear, 
  WiDayCloudy, 
  WiNightCloudy,
  WiRain,
  WiSnow,
  WiThunderstorm,
  WiFog,
  WiThermometer,
  WiStrongWind,
  WiHumidity
} from 'react-icons/wi';
import { FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';

const getWeatherIconComponent = (iconCode) => {
  const iconMap = {
    '01d': WiDaySunny,
    '01n': WiNightClear,
    '02d': WiDayCloudy,
    '02n': WiNightCloudy,
    '03d': WiDayCloudy,
    '03n': WiNightCloudy,
    '04d': WiDayCloudy,
    '04n': WiNightCloudy,
    '09d': WiRain,
    '09n': WiRain,
    '10d': WiRain,
    '10n': WiRain,
    '11d': WiThunderstorm,
    '11n': WiThunderstorm,
    '13d': WiSnow,
    '13n': WiSnow,
    '50d': WiFog,
    '50n': WiFog
  };
  return iconMap[iconCode] || WiDaySunny;
};

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  const IconComponent = getWeatherIconComponent(weather.weather?.[0]?.icon || '01d');
  const temp = weather.main?.temp ? formatTemperature(weather.main.temp) : 'N/A';
  const feelsLike = weather.main?.feels_like ? formatTemperature(weather.main.feels_like) : 'N/A';
  const date = weather.dt ? formatDate(weather.dt, weather.timezone) : new Date().toLocaleDateString();

  return (
    <div className="text-center space-y-4 sm:space-y-6">
      {/* Main Weather Icon */}
      <div className="relative inline-block">
        <div className="absolute inset-0 blur-2xl bg-white/30 rounded-full"></div>
        <IconComponent className="text-7xl sm:text-8xl md:text-9xl relative z-10 text-white drop-shadow-2xl animate-float" />
      </div>

      {/* Temperature */}
      <div className="space-y-2">
        <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white text-shadow-lg">
          {temp}
        </h2>
        <div className="flex items-center justify-center space-x-2 text-white/90">
          <WiThermometer className="text-2xl" />
          <p className="text-base sm:text-xl">Feels like {feelsLike}</p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center justify-center space-x-2 text-white">
        <FaMapMarkerAlt className="text-red-400 text-sm sm:text-base" />
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          {weather.name}, {weather.sys?.country || ''}
        </h1>
      </div>

      {/* Date */}
      <div className="flex items-center justify-center space-x-2 text-white/80">
        <FaCalendarAlt className="text-sm sm:text-base" />
        <p className="text-sm sm:text-base md:text-xl">{date}</p>
      </div>

      {/* Weather Description */}
      <div className="inline-block px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
        <p className="text-base sm:text-xl md:text-2xl font-semibold text-white capitalize flex items-center space-x-2">
          <span>{weather.weather?.[0]?.description || 'Clear sky'}</span>
        </p>
      </div>

      {/* Quick Stats */}
      <div className="flex justify-center gap-4 sm:gap-6 pt-4">
        <div className="flex items-center space-x-2 text-white/80">
          <WiHumidity className="text-2xl text-blue-400" />
          <span className="text-sm sm:text-base">{weather.main?.humidity || 0}%</span>
        </div>
        <div className="flex items-center space-x-2 text-white/80">
          <WiStrongWind className="text-2xl text-green-400" />
          <span className="text-sm sm:text-base">{weather.wind?.speed || 0} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;