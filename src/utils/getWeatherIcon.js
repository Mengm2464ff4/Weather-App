// Get weather icon emoji or component based on icon code
export const getWeatherIcon = (iconCode) => {
  const iconMap = {
    '01d': '☀️',
    '01n': '🌙',
    '02d': '⛅',
    '02n': '☁️',
    '03d': '☁️',
    '03n': '☁️',
    '04d': '☁️',
    '04n': '☁️',
    '09d': '🌧️',
    '09n': '🌧️',
    '10d': '🌦️',
    '10n': '🌧️',
    '11d': '⛈️',
    '11n': '⛈️',
    '13d': '❄️',
    '13n': '❄️',
    '50d': '🌫️',
    '50n': '🌫️'
  };
  
  return iconMap[iconCode] || '🌡️';
};

// Get weather background gradient based on weather condition
export const getWeatherBackground = (weatherMain) => {
  const backgrounds = {
    Clear: 'from-blue-400 via-blue-500 to-purple-600',
    Clouds: 'from-gray-400 via-gray-500 to-gray-700',
    Rain: 'from-blue-600 via-blue-700 to-gray-800',
    Drizzle: 'from-blue-500 via-blue-600 to-gray-700',
    Thunderstorm: 'from-purple-700 via-purple-800 to-gray-900',
    Snow: 'from-blue-200 via-blue-300 to-gray-400',
    Mist: 'from-gray-300 via-gray-400 to-gray-500',
    Fog: 'from-gray-300 via-gray-400 to-gray-500',
    Haze: 'from-gray-300 via-gray-400 to-gray-500',
    Smoke: 'from-gray-400 via-gray-500 to-gray-600',
    Dust: 'from-yellow-600 via-yellow-700 to-gray-600',
    Sand: 'from-yellow-500 via-yellow-600 to-orange-700',
    Ash: 'from-gray-500 via-gray-600 to-gray-700',
    Squall: 'from-blue-700 via-blue-800 to-gray-900',
    Tornado: 'from-gray-700 via-gray-800 to-gray-900'
  };
  
  return backgrounds[weatherMain] || 'from-blue-400 via-blue-500 to-purple-600';
};

// Get weather icon color based on condition
export const getWeatherIconColor = (weatherMain) => {
  const colors = {
    Clear: 'text-yellow-400',
    Clouds: 'text-gray-400',
    Rain: 'text-blue-400',
    Drizzle: 'text-blue-300',
    Thunderstorm: 'text-purple-500',
    Snow: 'text-blue-200',
    Mist: 'text-gray-300',
    Fog: 'text-gray-300',
    Haze: 'text-gray-300'
  };
  
  return colors[weatherMain] || 'text-white';
};

// Get weather description in local language
export const getWeatherDescription = (weatherMain, weatherDescription) => {
  const descriptions = {
    Clear: 'Clear sky',
    Clouds: 'Cloudy',
    Rain: 'Rainy',
    Drizzle: 'Light rain',
    Thunderstorm: 'Thunderstorm',
    Snow: 'Snowy',
    Mist: 'Misty',
    Fog: 'Foggy',
    Haze: 'Hazy'
  };
  
  return descriptions[weatherMain] || weatherDescription || 'Unknown';
};

// Check if it's day time based on sunrise/sunset
export const isDayTime = (currentTime, sunrise, sunset) => {
  if (!currentTime || !sunrise || !sunset) return true;
  return currentTime > sunrise && currentTime < sunset;
};

// Get UV Index description
export const getUVDescription = (uvIndex) => {
  if (uvIndex <= 2) return 'Low';
  if (uvIndex <= 5) return 'Moderate';
  if (uvIndex <= 7) return 'High';
  if (uvIndex <= 10) return 'Very High';
  return 'Extreme';
};

// Get UV Icon based on index
export const getUVIcon = (uvIndex) => {
  if (uvIndex <= 2) return '🟢';
  if (uvIndex <= 5) return '🟡';
  if (uvIndex <= 7) return '🟠';
  if (uvIndex <= 10) return '🔴';
  return '🟣';
};

// Get air quality description
export const getAirQualityDescription = (aqi) => {
  const quality = {
    1: 'Good',
    2: 'Fair',
    3: 'Moderate',
    4: 'Poor',
    5: 'Very Poor'
  };
  return quality[aqi] || 'Unknown';
};

// Get air quality color
export const getAirQualityColor = (aqi) => {
  const colors = {
    1: 'text-green-400',
    2: 'text-yellow-400',
    3: 'text-orange-400',
    4: 'text-red-400',
    5: 'text-purple-400'
  };
  return colors[aqi] || 'text-gray-400';
};