// Validate city name
export const isValidCityName = (city) => {
  if (!city || typeof city !== 'string') return false;
  const trimmed = city.trim();
  return trimmed.length >= 2 && trimmed.length <= 100;
};

// Validate coordinates
export const isValidCoordinates = (lat, lon) => {
  return (
    typeof lat === 'number' &&
    typeof lon === 'number' &&
    lat >= -90 && lat <= 90 &&
    lon >= -180 && lon <= 180
  );
};

// Validate temperature
export const isValidTemperature = (temp) => {
  return typeof temp === 'number' && temp >= -100 && temp <= 100;
};

// Sanitize city name
export const sanitizeCityName = (city) => {
  if (!city) return '';
  return city.trim().replace(/[^\w\s-]/gi, '');
};

// Validate email (if needed for future features)
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};