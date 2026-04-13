#!/usr/bin/env node

const { program } = require('commander');
const axios = require('axios');

program
  .name('weather')
  .description('CLI to fetch current weather for a location using Open-Meteo')
  .argument('<location>', 'Location name (e.g., "London" or "New York")')
  .option('-c, --count <n>', 'Max geocoding results to try', '1')
  .option('-t, --timezone <tz>', 'Timezone to use (default auto)', 'auto')
  .action(async (location, options) => {
    try {
      // 1) Log the user's query so it's clear what is being searched
      console.log(`Searching for "${location}"...`);

      // 2) Load the helper module that wraps the Open-Meteo HTTP calls
      const weatherApi = require('../src/weather-api');

      // 3) Ask the helper for a match and the current weather for that place
      //    getWeatherForLocation returns an object { place, current_weather } or null
      const result = await weatherApi.getWeatherForLocation(location, { count: options.count, timezone: options.timezone });

      // 4) If geocoding produced no results, inform the user and exit with code 2
      if (!result || !result.place) {
        console.error('Location not found.');
        process.exit(2);
      }

      // 5) Unpack the place and weather objects and format a friendly name
      const place = result.place;
      const cw = result.current_weather;
      const lat = place.latitude;
      const lon = place.longitude;
      const locName = `${place.name}${place.admin1 ? ', ' + place.admin1 : ''}${place.country ? ', ' + place.country : ''}`;
      console.log(`Using location: ${locName} (${lat}, ${lon})`);

      // 6) If the API did not return current_weather, report and exit (user-visible error)
      if (!cw) {
        console.error('Weather data not available.');
        process.exit(2);
      }

      // 7) Print the main current-weather fields returned by Open-Meteo
      console.log('--- Current weather ---');
      console.log(`Temperature: ${cw.temperature} °C`);
      console.log(`Wind speed: ${cw.windspeed} km/h`);
      console.log(`Wind direction: ${cw.winddirection}°`);
      console.log(`Weather code: ${cw.weathercode}`);
    } catch (err) {
      // Any unexpected error -> print a message and exit with code 1 (runtime error)
      console.error('Error:', err.message || err);
      process.exit(1);
    }
  });

program.parse();
