// API endpoints
export const API_CONFIG = {
  GEOCODING_URL: 'https://geocoding-api.open-meteo.com/v1',
  WEATHER_URL: 'https://api.open-meteo.com/v1/forecast',
  REVERSE_GEOCODING_URL: 'https://nominatim.openstreetmap.org/reverse'
};

// Default settings
export const DEFAULT_SETTINGS = {
  temperatureUnit: 'C',
  language: 'en',
  forecastDays: 5,
  updateInterval: 1800000 // 30 minutes in milliseconds
};

// Weather conditions
export const WEATHER_CONDITIONS = {
  CLEAR: 'Clear',
  CLOUDS: 'Clouds',
  RAIN: 'Rain',
  DRIZZLE: 'Drizzle',
  THUNDERSTORM: 'Thunderstorm',
  SNOW: 'Snow',
  MIST: 'Mist',
  FOG: 'Fog',
  HAZE: 'Haze'
};

// Message constants
export const MESSAGES = {
  ERROR: {
    CITY_NOT_FOUND: 'City not found. Please check the spelling.',
    NETWORK_ERROR: 'Network error. Please check your internet connection.',
    INVALID_API_KEY: 'Invalid API key. Please check your configuration.',
    LOCATION_DENIED: 'Location access denied. Please enable location services.',
    GENERIC: 'Something went wrong. Please try again.'
  },
  SUCCESS: {
    WEATHER_LOADED: 'Weather data loaded successfully!',
    LOCATION_FOUND: 'Location found!'
  },
  LOADING: {
    FETCHING_WEATHER: 'Fetching weather data...',
    GETTING_LOCATION: 'Getting your location...'
  }
};

// Animation durations
export const ANIMATIONS = {
  FAST: 200,
  NORMAL: 300,
  SLOW: 500,
  VERY_SLOW: 1000
};

// Breakpoints for responsive design
export const BREAKPOINTS = {
  MOBILE: 640,
  TABLET: 768,
  DESKTOP: 1024,
  WIDE: 1280
};