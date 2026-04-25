// Weather code mapping for Open-Meteo API
export const weatherCodes = {
  0: { main: 'Clear', description: 'Clear sky', icon: '01d' },
  1: { main: 'Clear', description: 'Mainly clear', icon: '01d' },
  2: { main: 'Clouds', description: 'Partly cloudy', icon: '02d' },
  3: { main: 'Clouds', description: 'Overcast', icon: '03d' },
  45: { main: 'Fog', description: 'Foggy', icon: '50d' },
  48: { main: 'Fog', description: 'Depositing rime fog', icon: '50d' },
  51: { main: 'Drizzle', description: 'Light drizzle', icon: '09d' },
  53: { main: 'Drizzle', description: 'Moderate drizzle', icon: '09d' },
  55: { main: 'Drizzle', description: 'Dense drizzle', icon: '09d' },
  56: { main: 'Drizzle', description: 'Light freezing drizzle', icon: '09d' },
  57: { main: 'Drizzle', description: 'Dense freezing drizzle', icon: '09d' },
  61: { main: 'Rain', description: 'Slight rain', icon: '10d' },
  63: { main: 'Rain', description: 'Moderate rain', icon: '10d' },
  65: { main: 'Rain', description: 'Heavy rain', icon: '10d' },
  66: { main: 'Rain', description: 'Light freezing rain', icon: '10d' },
  67: { main: 'Rain', description: 'Heavy freezing rain', icon: '10d' },
  71: { main: 'Snow', description: 'Slight snow', icon: '13d' },
  73: { main: 'Snow', description: 'Moderate snow', icon: '13d' },
  75: { main: 'Snow', description: 'Heavy snow', icon: '13d' },
  77: { main: 'Snow', description: 'Snow grains', icon: '13d' },
  80: { main: 'Rain', description: 'Slight rain showers', icon: '10d' },
  81: { main: 'Rain', description: 'Moderate rain showers', icon: '10d' },
  82: { main: 'Rain', description: 'Violent rain showers', icon: '10d' },
  85: { main: 'Snow', description: 'Slight snow showers', icon: '13d' },
  86: { main: 'Snow', description: 'Heavy snow showers', icon: '13d' },
  95: { main: 'Thunderstorm', description: 'Thunderstorm', icon: '11d' },
  96: { main: 'Thunderstorm', description: 'Thunderstorm with slight hail', icon: '11d' },
  99: { main: 'Thunderstorm', description: 'Thunderstorm with heavy hail', icon: '11d' }
};

// Get weather info from code
export const getWeatherFromCode = (code) => {
  return weatherCodes[code] || weatherCodes[0];
};

// Get animation class based on weather code
export const getWeatherAnimation = (code) => {
  if (code === 0 || code === 1) return 'animate-pulse';
  if (code >= 2 && code <= 3) return 'animate-pulse-slow';
  if (code >= 45 && code <= 48) return 'animate-pulse';
  if (code >= 51 && code <= 67) return 'animate-bounce';
  if (code >= 71 && code <= 77) return 'animate-float';
  if (code >= 80 && code <= 82) return 'animate-bounce';
  if (code >= 95) return 'animate-pulse';
  return 'animate-pulse-slow';
};