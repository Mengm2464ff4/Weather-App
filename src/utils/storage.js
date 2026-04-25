// Save data to localStorage
export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

// Load data from localStorage
export const loadFromLocalStorage = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
};

// Remove data from localStorage
export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
};

// Save favorite cities
export const saveFavoriteCities = (cities) => {
  return saveToLocalStorage('favoriteCities', cities);
};

// Load favorite cities
export const loadFavoriteCities = () => {
  return loadFromLocalStorage('favoriteCities') || [];
};

// Save search history
export const saveSearchHistory = (history) => {
  return saveToLocalStorage('searchHistory', history);
};

// Load search history
export const loadSearchHistory = () => {
  return loadFromLocalStorage('searchHistory') || [];
};

// Save user preferences
export const savePreferences = (preferences) => {
  return saveToLocalStorage('weatherPreferences', preferences);
};

// Load user preferences
export const loadPreferences = () => {
  const defaults = {
    temperatureUnit: 'C',
    language: 'en',
    theme: 'auto'
  };
  return loadFromLocalStorage('weatherPreferences') || defaults;
};