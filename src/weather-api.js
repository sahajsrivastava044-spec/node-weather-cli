const axios = require('axios');

async function geocode(location, count = 1) {
  const resp = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
    params: { name: location, count }
  });
  return resp.data && resp.data.results ? resp.data.results : [];
}

async function getCurrentWeather(lat, lon, timezone = 'auto') {
  const resp = await axios.get('https://api.open-meteo.com/v1/forecast', {
    params: {
      latitude: lat,
      longitude: lon,
      current_weather: true,
      timezone
    }
  });
  return resp.data ? resp.data.current_weather : null;
}

async function getWeatherForLocation(location, options = {}) {
  const results = await geocode(location, options.count || 1);
  if (!results || results.length === 0) return null;
  const place = results[0];
  const cw = await getCurrentWeather(place.latitude, place.longitude, options.timezone || 'auto');
  return { place, current_weather: cw };
}

module.exports = {
  geocode,
  getCurrentWeather,
  getWeatherForLocation
};
