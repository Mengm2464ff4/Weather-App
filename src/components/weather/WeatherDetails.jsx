import React from 'react';
import { WiHumidity, WiStrongWind, WiBarometer, WiDaySunny, WiCloudy, WiThermometer } from 'react-icons/wi';
import { MdVisibility } from 'react-icons/md';

const WeatherDetails = ({ weather }) => {
  if (!weather) return null;

  const details = [
    { 
      label: 'Humidity', 
      value: weather.main?.humidity ? `${weather.main.humidity}%` : 'N/A', 
      icon: WiHumidity,
      color: '#60a5fa'
    },
    { 
      label: 'Wind Speed', 
      value: weather.wind?.speed ? `${weather.wind.speed} m/s` : 'N/A', 
      icon: WiStrongWind,
      color: '#34d399'
    },
    { 
      label: 'Pressure', 
      value: weather.main?.pressure ? `${weather.main.pressure} hPa` : 'N/A', 
      icon: WiBarometer,
      color: '#fbbf24'
    },
    { 
      label: 'Visibility', 
      value: weather.visibility ? `${(weather.visibility / 1000).toFixed(1)} km` : 'N/A', 
      icon: MdVisibility,
      color: '#c084fc'
    },
    { 
      label: 'Cloud Cover', 
      value: weather.clouds?.all ? `${weather.clouds.all}%` : 'N/A', 
      icon: WiCloudy,
      color: '#9ca3af'
    },
    { 
      label: 'Feels Like', 
      value: weather.main?.feels_like ? `${Math.round(weather.main.feels_like)}°C` : 'N/A', 
      icon: WiThermometer,
      color: '#f87171'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-4 sm:mt-6 md:mt-8">
      {details.map((detail, index) => {
        const IconComponent = detail.icon;
        return (
          <div
            key={index}
            className="glass-effect rounded-xl p-4 backdrop-blur-sm transform hover:scale-105 transition-all duration-300 cursor-pointer group"
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-white/10 group-hover:bg-white/20 transition-all">
                <IconComponent className="text-3xl sm:text-4xl" style={{ color: detail.color }} />
              </div>
              <div>
                <p className="text-white/60 text-xs sm:text-sm uppercase tracking-wide">{detail.label}</p>
                <p className="text-white text-lg sm:text-xl md:text-2xl font-bold">{detail.value}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default WeatherDetails;