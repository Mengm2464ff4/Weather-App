// Format temperature from Celsius to desired unit
export const formatTemperature = (temp, unit = 'C') => {
  if (!temp && temp !== 0) return 'N/A';
  
  if (unit === 'C') {
    return `${Math.round(temp)}°C`;
  }
  return `${Math.round(temp * 9/5 + 32)}°F`;
};

// Format date from timestamp
export const formatDate = (timestamp, timezone) => {
  if (!timestamp) return 'N/A';
  
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Format time from timestamp
export const formatTime = (timestamp, timezone) => {
  if (!timestamp) return 'N/A';
  
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

// Get day name from timestamp
export const formatDay = (timestamp) => {
  if (!timestamp) return 'N/A';
  
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString('en-US', {
    weekday: 'short'
  });
};

// Format wind direction from degrees to cardinal direction
export const formatWindDirection = (degrees) => {
  if (!degrees && degrees !== 0) return 'N/A';
  
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};