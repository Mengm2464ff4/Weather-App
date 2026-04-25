// USING FREE OPEN-METEO API - NO API KEY REQUIRED
export const fetchWeatherByCity = async (city) => {
  try {
    // Get coordinates for the city
    const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`);
    const geoData = await geoRes.json();
    
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" not found`);
    }
    
    const { latitude, longitude, name, country_code } = geoData.results[0];
    
    // Get weather data - NO API KEY NEEDED
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relativehumidity_2m,windspeed_10m&daily=sunrise,sunset&timezone=auto`
    );
    const weatherData = await weatherRes.json();
    
    // Calculate sunrise/sunset times
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    
    return {
      name: name,
      sys: { country: country_code || '' },
      main: {
        temp: Math.round(weatherData.current_weather.temperature),
        feels_like: Math.round(weatherData.current_weather.temperature),
        humidity: weatherData.hourly?.relativehumidity_2m?.[0] || 65,
        pressure: 1013,
        temp_min: Math.round(weatherData.current_weather.temperature - 3),
        temp_max: Math.round(weatherData.current_weather.temperature + 3)
      },
      weather: [{
        main: weatherData.current_weather.weathercode === 0 ? 'Clear' : 'Clouds',
        description: weatherData.current_weather.weathercode === 0 ? 'clear sky' : 'partly cloudy',
        icon: weatherData.current_weather.weathercode === 0 ? '01d' : '03d'
      }],
      wind: { speed: weatherData.current_weather.windspeed },
      clouds: { all: 30 },
      visibility: 10000,
      dt: Math.floor(Date.now() / 1000),
      sys: {
        sunrise: weatherData.daily?.sunrise?.[0] ? Math.floor(new Date(weatherData.daily.sunrise[0]).getTime() / 1000) : Math.floor(Date.now() / 1000) - 21600,
        sunset: weatherData.daily?.sunset?.[0] ? Math.floor(new Date(weatherData.daily.sunset[0]).getTime() / 1000) : Math.floor(Date.now() / 1000) + 21600
      },
      forecast: (weatherData.daily?.time || []).slice(0, 5).map((day, i) => ({
        dt: Math.floor(new Date(day).getTime() / 1000),
        main: { 
          temp: Math.round(weatherData.daily?.temperature_2m_max?.[i] || 25)
        },
        weather: [{
          main: 'Clear',
          description: 'clear sky',
          icon: '01d'
        }]
      }))
    };
  } catch (error) {
    console.error('Weather fetch error:', error);
    throw new Error(`Could not find weather for "${city}". Please check the city name.`);
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    // Get weather for coordinates
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=sunrise,sunset&timezone=auto`
    );
    const weatherData = await weatherRes.json();
    
    // Get city name from coordinates
    const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10`);
    const geoData = await geoRes.json();
    const cityName = geoData.address?.city || geoData.address?.town || geoData.address?.village || 'Your Location';
    const countryCode = geoData.address?.country_code?.toUpperCase() || '';
    
    return {
      name: cityName,
      sys: { country: countryCode },
      main: {
        temp: Math.round(weatherData.current_weather.temperature),
        feels_like: Math.round(weatherData.current_weather.temperature),
        humidity: 65,
        pressure: 1013
      },
      weather: [{
        main: weatherData.current_weather.weathercode === 0 ? 'Clear' : 'Clouds',
        description: weatherData.current_weather.weathercode === 0 ? 'clear sky' : 'partly cloudy',
        icon: weatherData.current_weather.weathercode === 0 ? '01d' : '03d'
      }],
      wind: { speed: weatherData.current_weather.windspeed },
      clouds: { all: 30 },
      visibility: 10000,
      dt: Math.floor(Date.now() / 1000),
      sys: {
        sunrise: weatherData.daily?.sunrise?.[0] ? Math.floor(new Date(weatherData.daily.sunrise[0]).getTime() / 1000) : Math.floor(Date.now() / 1000) - 21600,
        sunset: weatherData.daily?.sunset?.[0] ? Math.floor(new Date(weatherData.daily.sunset[0]).getTime() / 1000) : Math.floor(Date.now() / 1000) + 21600
      },
      forecast: []
    };
  } catch (error) {
    throw new Error('Could not get weather for your location');
  }
};