import { getWeatherIcon } from '../../utils/getWeatherIcon';
import { formatTemp } from '../../utils/formatTemp';

export const WeatherInfo = ({ weather }) => {
  // Add safety check
  if (!weather || !weather.weather || !weather.weather[0]) {
    return (
      <div className="text-center text-white">
        <p>Loading weather data...</p>
      </div>
    );
  }

  const Icon = getWeatherIcon(weather.weather[0].main);
  
  // Get city name with fallback
  const cityName = weather.name || weather.sys?.name || 'Unknown City';
  const country = weather.sys?.country || '';

  return (
    <div className="text-center">
      <Icon className="w-24 h-24 mx-auto text-white mb-4 animate-float" />
      <h2 className="text-4xl font-bold text-white mb-2">
        {cityName}{country ? `, ${country}` : ''}
      </h2>
      <p className="text-6xl font-bold text-white mb-4">
        {formatTemp(weather.main?.temp || 0)}°C
      </p>
      <p className="text-xl text-white/90 capitalize">
        {weather.weather[0].description}
      </p>
      <div className="mt-6 grid grid-cols-3 gap-4 text-white/80">
        <div>
          <p className="text-sm">Humidity</p>
          <p className="text-lg font-semibold">{weather.main?.humidity || 0}%</p>
        </div>
        <div>
          <p className="text-sm">Wind Speed</p>
          <p className="text-lg font-semibold">{weather.wind?.speed || 0} m/s</p>
        </div>
        <div>
          <p className="text-sm">Feels Like</p>
          <p className="text-lg font-semibold">{formatTemp(weather.main?.feels_like || 0)}°C</p>
        </div>
      </div>
    </div>
  );
};