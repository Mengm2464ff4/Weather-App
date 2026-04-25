import React from 'react';
import { WiSunrise, WiSunset } from 'react-icons/wi';
import { FaTemperatureHigh, FaTemperatureLow } from 'react-icons/fa';

const WeatherStatus = ({ weather }) => {
  if (!weather) return null;

  const sunrise = weather.sys?.sunrise 
    ? new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : 'N/A';
  const sunset = weather.sys?.sunset 
    ? new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : 'N/A';

  const highTemp = weather.main?.temp_max ? Math.round(weather.main.temp_max) : null;
  const lowTemp = weather.main?.temp_min ? Math.round(weather.main.temp_min) : null;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-white/20">
      {/* Sunrise */}
      <div className="text-center group">
        <div className="flex flex-col items-center space-y-2">
          <WiSunrise className="text-3xl sm:text-4xl text-yellow-400 group-hover:scale-110 transition-transform" />
          <div>
            <p className="text-white/60 text-xs sm:text-sm">Sunrise</p>
            <p className="text-white text-base sm:text-lg font-semibold">{sunrise}</p>
          </div>
        </div>
      </div>

      {/* Sunset */}
      <div className="text-center group">
        <div className="flex flex-col items-center space-y-2">
          <WiSunset className="text-3xl sm:text-4xl text-orange-400 group-hover:scale-110 transition-transform" />
          <div>
            <p className="text-white/60 text-xs sm:text-sm">Sunset</p>
            <p className="text-white text-base sm:text-lg font-semibold">{sunset}</p>
          </div>
        </div>
      </div>

      {/* High Temp */}
      {highTemp && (
        <div className="text-center group">
          <div className="flex flex-col items-center space-y-2">
            <FaTemperatureHigh className="text-3xl sm:text-4xl text-red-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-white/60 text-xs sm:text-sm">High</p>
              <p className="text-white text-base sm:text-lg font-semibold">{highTemp}°C</p>
            </div>
          </div>
        </div>
      )}

      {/* Low Temp */}
      {lowTemp && (
        <div className="text-center group">
          <div className="flex flex-col items-center space-y-2">
            <FaTemperatureLow className="text-3xl sm:text-4xl text-blue-400 group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-white/60 text-xs sm:text-sm">Low</p>
              <p className="text-white text-base sm:text-lg font-semibold">{lowTemp}°C</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherStatus;